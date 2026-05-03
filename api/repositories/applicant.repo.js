import { db } from "./../services/fire.service.js";

const applicantRepo = {
   getAll: async (req, res, next) => {
        try {
            const docSnapshot = await db.collection('applicants')
                .orderBy("addDate", "desc")
                .get();


            // for attaching interviews related to each applicant
            // so we have a list of applicants and their interview data as well
            const applicantsWithInterviews = [];

            if (!docSnapshot.empty) {
                for (const applicantDoc of docSnapshot.docs) {
                    // document id is not in the data()
                    const applicant = { id: applicantDoc.id, ...applicantDoc.data() };

                    // get interview attached to applicant
                    let interview = null;
                    const interviewSnapshot = await db.collection("interviews")
                        .where("applicantId", "==", applicant.id)
                        .limit(1)
                        .get();

                    if (!interviewSnapshot.empty) {
                        const firstInterviewDoc = interviewSnapshot.docs[0];
                        interview = { id: firstInterviewDoc.id, ...firstInterviewDoc.data() };
                    }

                    // [{applicant, interview}]
                    applicantsWithInterviews.push({
                        ...applicant,
                        interview
                    });
                }
            }

            res.json(applicantsWithInterviews); // always return []
        } 
        catch (err) {
            console.error("Error getting all applicants:", err);
            next(err);
        }
    },
    getById: async (req, res, next) => {
        try {
            const { id } = req.params;
            const docSnapshot = await db.collection('applicants').doc(id).get();
            if (!docSnapshot.exists) return res.status(404).json({ message: "Applicant not found" });

            res.json({id: doc.id, ...doc.data()});
        }
        catch (err) {
            next(err);
        }
    },
    // Insert applicant - will ensure unique email
    insert: async (req, res, next) => {
        try {
            const { id, ...data } = req.body; // discard client-provided 'id'

            // Check if email already exists
            // const { email } = data;
            // const existing = await db.collection(document).where("email", "==", email).limit(1).get();
            // if (!existing.empty) return res.status(400).json({ message: "Email already exists" });

            const applicant = { ...data, addDate: new Date() };
            await db.collection('applicants').add(applicant);

            // const ref = await db.collection(document).add(applicant);
            // const newDoc = await db.collection(document).doc(ref.id).get();
            // res.json({id: newDoc.id, ...newDoc.data()});
            1
            res.json({success: 1});
        }
        catch (err) {
            next(err);
        }
    },

    // Update applicant
    update: async (req, res, next) => {
        try {
            const { id, ...data } = req.body; // discard client-provided 'id' from json received
            // if id is note removed first then the document data will have an additional id field
            await db.collection('applicants').doc(id).update(data);

            // const updatedDocSnapshot = await db.collection(document).doc(id).get();
            // res.json({id: updatedDocSnapshot.id, ...updatedDocSnapshot.data()});

            res.json({success: 1});
        }
        catch (err) {
            next(err);
        }
    },

    // Delete applicant
    delete: async (req, res, next) => {
        try {
            const { id } = req.params;

            // will check if any interview attached to applicant before deleting is allowed
            const interviewSnapshot = await db.collection("interviews").where("applicantId", "==", id).get();
            if(interviewSnapshot.empty) {
                await db.collection("applicants").doc(id).delete();
                res.json({success: 1});
            }
            else {
                res.status(500).json({success: 0, message: "There is an interview attached to this applicant"})
            }
        } 
        catch (err) {
            next(err);
        }
    }
};

export default applicantRepo;
