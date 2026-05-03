
import { z } from "zod";

/**
 * 
 * reply schema from llm to ensure consistent data structure
 * mainly for database crud
 */

// -- 
const GenerateInterViewQuestionSchema = z.object({
    question: z.string(),
    difficulty: z.enum(["Easy", "Intermediate", "Advanced"])
    // type: z.enum(["Easy", "Intermediate", "Advanced"]).optional().default("Easy"),
    // tags: z.array(z.string()).optional(),
});
const GenerateInterviewSchema = z.object({
    questions: z.array(GenerateInterViewQuestionSchema),
});

// -- 
const EvaluationSchema = z.object({
    overallScore: z.number().max(100).min(0),
    summary: z.string().describe("A professional, concise summary of the candidate suitability to the vacancy"),
    sentiment: z.string().describe(`
        provide some brief sentiment of candidate attitude, enthusism and sincerity based on the answers. rate it from 0 to 100.
    `),
    sentimentScore: z.number().max(100).min(0),
    answeredQuestions: z.array(z.object({
        id: z.string(),
        question: z.string(),
        difficulty: z.enum(["Easy", "Intermediate", "Advanced"]),
        candidateAnswer: z.string(),
        modelAnswer: z.string().max(250, "Model answer should be concise (max 250 characters)").describe("A concise answer"),   
        feedback: z.string().describe("feedback on the candidate's speficic answer."),
        score: z.number().max(100).min(0)
    })),
});


// const AnalyticsSchema = z.object({
//     AnalysisByTitle: z.array(
//         z.object({
//             title: z.string(),
//             totalInterviews: z.number(),
//             completedInterviews: z.number(),
//             avarageOverallScore: z.number(),
//             avarageSentimentScore: z.number(),
//             overallAnalysis: z.string(),
//             sentimentAnalysis: z.string(),
//             templateRecommendations: z.string(),
//             topApplicants: z.array(
//                 z.object({
//                     applicantId: z.number(),
//                     applicantEmail: z.string(),
//                     overallScore: z.number(),
//                     sentimentScore: z.number(),
//                     remarks: z.string(),
//                 })
//             ),
//         })
//     ),
// });
const AnalyticsSchema = z.array(        
    z.object({
            title: z.string(),
            totalInterviews: z.number(),
            completedInterviews: z.number(),
            avarageOverallScore: z.number(),
            avarageSentimentScore: z.number(),
            overallAnalysis: z.string(),
            sentimentAnalysis: z.string(),
            templateRecommendations: z.string(),
            topApplicants: z.array(
                z.object({
                    applicantId: z.number(),
                    applicantEmail: z.string(),
                    overallScore: z.number(),
                    sentimentScore: z.number(),
                    remarks: z.string(),
                })
            ),
        })
    );


export { GenerateInterviewSchema, EvaluationSchema, AnalyticsSchema };
