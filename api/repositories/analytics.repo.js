import { db } from "./../services/fire.service.js";
import generatorHelper from "../helpers/generator.helper.js";

// for testing
import interviewsData from './../data/interviews.json' with { type: 'json' };
import analysedData from './../data/analysedData.json' with { type: 'json' };


const analyticsRepo = {
    getApplicantStats: async(req, res, next) => {
        // get parallel
        // REF: https://blog.openreplay.com/promises-in-parallel/
        const [applicants, interviews] = await Promise.all([
            db.collection("applicants").get(),
            db.collection("interviews").get(),
        ]);

        // lookup interviews from applicants
        const applicantStats = applicants.docs.reduce((acc, doc) => {
            acc.total ++;   // total applicants

            // check if an interview has already been assigned
            const interview = interviews.docs.find(
                i => i.data().applicantId === doc.id
            );

            // checking applicants against any interviews assigned
            if (!interview) {
                acc.notAssigned++;
            } 
            else if (interview.data().status === "Not Started") {
                acc.notStarted++;
            } 
            else if (interview.data().status === "Completed") {
                acc.completed++;
            }

            return acc;
        }, { total: 0, notAssigned: 0, notStarted: 0, completed: 0 });

        setTimeout(() => {
        res.json(applicantStats);

        },3500);

    },
    getTemplateStats: async(req, res, next) => {
        // get parallel
        // REF: https://blog.openreplay.com/promises-in-parallel/
        const [templates, interviews] = await Promise.all([
            db.collection("templates").get(),
            db.collection("interviews").get(),
        ]);

        // lookup interviews from templates
        const templateStats = templates.docs.reduce((acc, doc) => {
            acc.total++;    // total templates

            if (doc.data().status === "Draft") acc.draft++;
            if (doc.data().status === "Published") acc.published++;

            // loop interviews with the templateId
            const interview = interviews.docs.find(
                i => i.data().templateId === doc.id
            );

            if (interview) { 
                acc.assigned++;
            }
            else acc.notAssigned++;

            return acc;
        }, { total: 0, draft: 0, published: 0, assigned: 0, notAssigned: 0 });

                setTimeout(() => {
        res.json(templateStats);

        },5500);


        // res.json(templateStats);
    },    
    getAnalysis: async(req, res, next) => {
        try {
            // const applicantCount = await db.collection("applicants").count().get();
            // const templateCount = await db.collection("templates").count().get();
            
            const interviewSnapshot = await db.collection("interviews").where("status", "==", "Completed").get();

            const result = [];
            for (const doc of interviewSnapshot.docs) {
                const interview = { id: doc.id, ...doc.data() };
                //
                // const ansQuestionSnapshow = await db.collection("interviews").doc(interview.id).collection("answeredQuestions").get();
                // const answeredQuestions = ansQuestionSnapshow.docs.map(a => ({ ...a.data()}));
                // 
                const applicantSnap = await db.collection("applicants").doc(interview.applicantId).get();
                const applicant = { id: applicantSnap.id, ...applicantSnap.data() };
                const templateSnapshot = await db.collection("templates").doc(interview.templateId).get();
                const template = { id: templateSnapshot.id, ...templateSnapshot.data() };

                // result.push({ answeredQuestions, ...interview,  ...applicantSnap.data() });

                const { addDate, description, ...interviewData } = interview; // remove addDate, description
                result.push({
                    interviewStatus: interviewData.status, // rename to interviewStatus
                    ...interviewData,                 // all other fields
                    templateStatus: template.status,
                    templateId: template.id,
                    applicantId: applicant.id,
                    applicantName: applicant.firstName + " " + applicant.surName,
                    applicantEmail: applicant.email
                });
            }


            // --- check interviews json
            // res.json(result);

            // ---- generate analysis - firestore data
            const analysedData = await generatorHelper.analyse(result);
            res.json(analysedData);

            // --- generate analysus - mock data
            // const analysedData = await generatorHelper.analyse(interviewsData);
            // res.json(analysedData);



            // const result = await Promise.all(
            // interviewSnapshot.docs.map(async (i) => {
            //     const interview = { ...i.data() };
            //     const applicant = await db.collection("applicants").doc(interview.applicantId).get();
            //     return { ...interview, ...applicant.data() };
            // })
            // );
            // res.json(result);

            // const [interviewsSnap, applicantsSnap] = await Promise.all([
            // db.collection("interviews").get(),
            // db.collection("applicants").get()
            // ]);
            // const applicants = {};
            // applicantsSnap.forEach(a => {
            // applicants[a.id] = a.data();
            // });
            // const result = interviewsSnap.docs.map(i => {
            // const interview = { ...i.data() };
            // return { ...interview, ...applicants[interview.applicantId] };
            // });
            // res.json(result);

            // const analysedData = await generatorHelper.analyse(interviews);
            // res.json(analysedData);
        }
        catch(err) {
            console.log(err.message);
            res.json([]);
        }
    },

    // ---- tests
    getMockData: async(req, res, next) => {
        // -- 1 submit sample interviews and get summary from ai 
        // const analysedData = await generatorHelper.analyse(interviewsData);
        // res.json(analysedData);
        // -- 2 get existing summary
        res.json(analysedData);
    }
}

export default analyticsRepo;