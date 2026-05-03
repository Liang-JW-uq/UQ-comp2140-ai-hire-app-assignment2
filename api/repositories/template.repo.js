import { admin, db } from "./../services/fire.service.js";

const templateRepo = {
    // Get all templates with their questions
    getAll: async (req, res, next) => {
        try {
            const docSnapshot = await db.collection("templates").orderBy("addDate", "desc").get();

            const templates = [];
            for (const doc of docSnapshot.docs) {
                const template = { id: doc.id, ...doc.data() };

                // --> get template subcollection of questions
                const questionsSnapshot = await doc.ref.collection("questions").orderBy("addDate").get();
                template.questions = questionsSnapshot.docs.map(qDoc => ({ id: qDoc.id, ...qDoc.data() }));
                // --> get all interviews using this template
                const interviewSnapshot = await db.collection("interviews").where("templateId", "==", template.id).get();
                // template.interviews = interviewSnapshot.docs.map(i => ({id: i.id, status: i.status}));
                template.interviews = interviewSnapshot.docs.map(i => {                    
                    return {id: i.id, status: i.data().status}
                });

                templates.push(template);
            }

            res.json(templates);
        } 
        catch (err) {
            next(err);
        }
    },

    // Get a template by ID with its questions
    getById: async (req, res, next) => {
        try {
            const { id } = req.params;
            const docSnapshot = await db.collection("templates").doc(id).get();

            if (!docSnapshot.exists) return res.status(404).json({ message: "Template not found" });

            const questionsSnapshot = await snapshot.ref.collection("questions").orderBy("addDate").get();
            const questions = questionsSnapshot.docs.map(qDoc => ({ id: qDoc.id, ...qDoc.data() }));

            res.json({ id: snapshot.id, ...snapshot.data(), questions });
        } 
        catch (err) {
            next(err);
        }
    },

    insert: async (req, res, next) => {
        try {
            // have to split and insert seperately
            const { id: id, questions, ...template } = req.body;

            const templateWithDate = {
                ...template,
                status: "Draft",
                addDate: admin.firestore.FieldValue.serverTimestamp(),
            };

            const templateRef = await db.collection("templates").add(templateWithDate);
            const newTemplateId = templateRef.id;   // get the new id from 

            // const insertedQuestions = [];
            if (questions && questions.length) {
                for (const q of questions) {
                    // THE ORIGINAL WRONG WITH ADDITIONAL ID IN THE q
                    //const questionData = { ...q, templateId: newTemplateId, addDate: new Date() };
                    // CORRECTED ONE, CLEAR THE ID FROM THE Q, AND USE QUESTION FOR INSERTION
                    const { id, ...question } = q;
                    const questionData = { 
                        ...question, 
                        templateId: newTemplateId, 
                        addDate: admin.firestore.FieldValue.serverTimestamp(),                    
                    };

                    await templateRef.collection("questions").add(questionData);

                    // const docRef = await templateRef.collection("questions").add(questionData);
                    // insertedQuestions.push({ id: docRef.id, ...questionData });
                }
            }

            // res.json({ id: newTemplateId, ...templateWithDate, questions: insertedQuestions });
            res.json({success: 1});
        } 
        catch (err) {
            next(err);
        }
    },

    // --- Update template and replace its questions
    update: async (req, res, next) => {
        try {
            const { id, questions, ...template } = req.body;

            // const documentRef = db.collection("templates").doc(id);
            // const writeRes = await documentRef.update(template);
            await db.collection("templates").doc(id).update(template); // update the template details first

            if (questions) {
                // const questionsCollectionRef = templateRef.collection("questions");
                const existingQuestionsSnapshot = await db.collection("templates").doc(id).collection("questions").get();

                // Delete existing questions sequentially
                // a simpler and direct update without comparing results from firestore
                for (const questionDoc of existingQuestionsSnapshot.docs) {
                    // await questionsCollectionRef.doc(questionDoc.id).delete();
                    await db.collection("templates").doc(id).collection("questions").doc(questionDoc.id).delete();
                }

                // Add new questions sequentially
                for (const question of questions) {
                    const { id: questionId, ...questionData } = question;
                    await db.collection("templates").doc(id)
                                .collection("questions").add({ 
                                    ...questionData, templateId: id, addDate: new Date() 
                                });
                }
            }

            res.json({success: 1});

        } 
        catch (err) {
            next(err);
        }
    },

    // --- Delete a template
    delete: async (req, res, next) => {
        try {
            const { id } = req.params;
            const templateRef = db.collection("templates").doc(id);

            const templateDoc = await templateRef.get();
            if(!templateDoc.exists) {
                res.status(500).json({success: 0, message: 'Invalid template'})
            }
            else {
                const interviewSnapshot = await db.collection("interviews")
                                                        .where("templateId", "==", id).get();
                if(interviewSnapshot.empty) {
                    await db.collection("templates").doc(id).delete();
                    res.json({success: 1});
                }
                else {
                    res.json({success: 0, message: "There is an interview generated for this template"})
                }   
            }
        } 
        catch (err) {   
            next(err);
        }
    }
};

export default templateRepo;
