import { db } from "./../services/fire.service.js";
import generatorHelper from './../helpers/generator.helper.js';

const document = "interviews";

const interviewRepo = {
    // Get all interviews with answeredQuestions and applicant
    getAll: async (req, res, next) => {
        try {
            const docSnapshot = await db.collection(document).get();

            const allInterviews = [];   // array to hold interwiews and its subcollection of questions

            for (const interviewDoc of docSnapshot.docs) {
                // array of answeredquestions for the interview
                const answeredQuestionsSnapshot = await interviewDoc.ref.collection("answeredQuestions").get();
                const answeredQuestions = answeredQuestionsSnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                // get the applicant from the interview applicantId
                let applicant = null;
                const applicantId = interviewDoc.data().applicantId;
                if (applicantId) {
                    const applicantDoc = await db.collection("applicants").doc(applicantId).get();
                    if (applicantDoc.exists) {
                        applicant = { id: applicantDoc.id, ...applicantDoc.data() };
                    }
                }

                // now build the collection of interviews with questions and the applicant details
                allInterviews.push({
                    id: interviewDoc.id,
                    ...interviewDoc.data(),
                    answeredQuestions,
                    applicant
                });
            }

            res.json(allInterviews);
        } catch (err) {
            console.error("Error getting all interviews:", err);
            next(err);
        }
    },

    // Get interview by ID
    getById: async (req, res, next) => {
        try {
            const { id } = req.params;
            const docReference = db.collection(document).doc(id);
            const docSnapshot = await docReference.get();

            // if (!docSnapshot.exists) {
            //     return res.status(404).json({ message: "Interview not found" });
            // }

            if(docSnapshot.exists) {
                const answeredQuestionsSnapshot = await docReference.collection("answeredQuestions").get();
                const answeredQuestions = answeredQuestionsSnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                // get the applicant from the interview applicantId
                let applicant = null;
                const applicantId = docSnapshot.data().applicantId;
                if (applicantId) {
                    const applicantDoc = await db.collection("applicants").doc(applicantId).get();
                    if (applicantDoc.exists) {
                        applicant = { id: applicantDoc.id, ...applicantDoc.data() };
                    }
                }

                res.json({
                    id: docSnapshot.id,
                    ...docSnapshot.data(),
                    answeredQuestions,
                    applicant
                });
            }
            else {
                res.json(null) 

            }
        } 
        catch (err) {
            console.error("Error getting interview by ID:", err);
            next(err);
        }
    },

    update: async (req, res, next) => {
        try {
            const { id, answeredQuestions = [], ...interview } = req.body;

            const interviewRef = db.collection("interviews").doc(id);

            // 1. Update the main interview document
            await interviewRef.update({
                ...interview,
                updateDate: new Date()
            });

            // 2. Get existing answeredQuestions
            const existingQuestionsSnapshot = await interviewRef.collection("answeredQuestions").get();

            // 3. Delete existing answeredQuestions
            for (const doc of existingQuestionsSnapshot.docs) {
                await interviewRef.collection("answeredQuestions").doc(doc.id).delete();
            }

            // 4. Insert new answeredQuestions
            for (const q of answeredQuestions) {
                const { id: qid, ...qData } = q; // strip id if present
                await interviewRef.collection("answeredQuestions").add({
                    ...qData,
                    interviewId: id,
                    addDate: new Date()
                });
            }

            res.json({ success: 1 });
        } 
        catch (err) {
            console.error("Error updating interview:", err);
            next(err);
        }
    },

    // Insert interview with answeredQuestions
    insert: async (req, res, next) => {
        try {
            const { id: id, answeredQuestions = [], ...interview } = req.body;

            // to include an addDate and set the status
            const newInterview = { ...interview, status: "Not Started", addDate: new Date() };

            const interviewRef = await db.collection(document).add(newInterview);
            // interviewRef is a documentReference, can only point to location and has id but no data
            // to get data have to use a get again
            const newInterviewId = interviewRef.id;

            // const insertedQuestions = [];
            for (const q of answeredQuestions) {
                await interviewRef.collection("answeredQuestions").add({ candidateAnswer:'', modelAnswer: '', feedback: '', score: 0, ...q });
                // const docRef = await interviewRef.collection("answeredQuestions").add({ ...q });
                // insertedQuestions.push({ id: docRef.id, ...q });
            }
            // res.json({ id: newInterviewId, ...interview, answeredQuestions: insertedQuestions });
            res.json({success: 1});
        } 
        catch (err) {
            console.error("Error inserting interview:", err);
            next(err);
        }
    },

    // Submit answers and evaluate by ai
    submit: async (req, res, next) => {
        try {
            // req.body { interview }   
            const { id, ...interview} = req.body;
            // sent to llm for review of candidate answers
            const aiReview = await generatorHelper.evaluateAnswers(interview);

            // -- split aiReview to { review, answeredQuestiosn };
            const { answeredQuestions, ...reviewSummary } = aiReview;
            // get the interview doc from interviews collection
            const interviewRef = db.collection(document).doc(id);
            await interviewRef.update({...reviewSummary});  // update

            // will loop thru the answeredQuestions and update the answers 
            const answeredQuestionsRef = interviewRef.collection("answeredQuestions");
            for (const ans of answeredQuestions) {
                // get the answerQuestion document from the interview subcollection and update
                await answeredQuestionsRef.doc(ans.id).update({ 
                    modelAnswer: ans.modelAnswer,
                    candidateAnswer: ans.candidateAnswer,   // ?????? why
                    feedback: ans.feedback,
                    score: ans.score
                });
            }
            // finally, mark the interview as completed
            await interviewRef.update({ status: "Completed" });

            res.json({ success: 1 });
        } 
        catch (err) {
            console.error("Error submitting interview:", err);
            next(err);
        }
    },

    // Delete interview and its answeredQuestions
    delete: async (req, res, next) => {
        try {
            const { id } = req.params;
            const interviewRef = db.collection(document).doc(id);

            const interviewDoc = await interviewRef.get();
            if(!interviewDoc.exists) {
                res.json({ success: 0 , message: "Invalid Interview id" });
            }
            else {
                if(interviewDoc.data().status = "Completed") {
                    res.json({ success: 1, message: "Interview has already completed" });
                }
            }

            const answeredQuestionsRef = interviewRef.collection("answeredQuestions");
            const answeredQuestionsSnapshot = await answeredQuestionsRef.get();

            for (const doc of answeredQuestionsSnapshot.docs) {
                await answeredQuestionsRef.doc(doc.id).delete();
            }

            await interviewRef.delete();

            // res.json({ message: "Interview and its answered questions deleted successfully" });
            res.json({success: 1});
        } 
        catch (err) {
            console.error("Error deleting interview:", err);
            next(err);
        }
    }
};

export default interviewRepo;
