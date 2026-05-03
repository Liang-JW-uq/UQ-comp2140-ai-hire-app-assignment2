import { ai } from "./../services/ai.service.js";

import { interviewPrompt, evaluationPrompt, analyticsPrompt } from './../schemas/hire.prompt.js';
import { GenerateInterviewSchema, EvaluationSchema, AnalyticsSchema } from "./../schemas/hire.schema.js";

const generatorHelper = {
    generateQuestions: async (interview) => {
        const { title, role, description, numQuestions = 5} = interview;

        if (!title || !role || !description) {
            return {error: "title, role, and description are required"};
        }

        // Wrap the LLM with structured output
        const modelWithSchema = ai.withStructuredOutput(GenerateInterviewSchema, {
            name: "interview",
            strict: true, // enforce exact schema
        });

        // Connect the prompt template to the model
        const chain = interviewPrompt.pipe(modelWithSchema);

        // Invoke the chain
        const result = await chain.invoke({ title, role, description, numQuestions });

        return result;
    },
    
    evaluateAnswers: async (interview) => {
        const { title, role, description, answeredQuestions } = interview;

        if (!title || !role || !description || !answeredQuestions || !Array.isArray(answeredQuestions)) {
            throw new Error("title, role, description, and questions are required");
        }

        try {
            // Stringify the questions array, which now contains the answers
            const ansQuestions = JSON.stringify(answeredQuestions);
            
            // Wrap the LLM with structured output
            const modelWithSchema = ai.withStructuredOutput(EvaluationSchema);

            // Connect the prompt template to the model
            const chain = evaluationPrompt.pipe(modelWithSchema);

            // Invoke the chain
            const result = await chain.invoke({ 
                title, 
                role, 
                description, 
                answeredQuestions: ansQuestions,
            });

            return result;
        }
        catch(err) { 
            console.log(err.message);
        }
    },

    analyse: async(data) => {
        try {
            // complete list of interviews with applicants/templates ids
            const jsonData = JSON.stringify(data, null, 2);
            
            // Wrap the LLM with structured output
            const modelWithSchema = ai.withStructuredOutput(AnalyticsSchema);
            // Connect the prompt template to the model
            const chain = analyticsPrompt.pipe(modelWithSchema);

            // Invoke the chain
            const result = await chain.invoke({ 
                jsonData: jsonData
           });

            return result;
        }
        catch(err) {
            console.log(err);
        }
        finally {}
    }
}


export default generatorHelper;
