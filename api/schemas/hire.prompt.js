import { ChatPromptTemplate } from "@langchain/core/prompts";

/**
*
* 
*/
const interviewPrompt = ChatPromptTemplate.fromMessages([
    [
        "system",
        `You are an HR assistant. Generate professional interview questions and their sample answers in JSON format only.`
    ],
    [
        "human",
        `
        Job Title: {title}
        Role: {role}
        Description: {description}
        Number of Questions: {numQuestions}

        Return strictly as JSON in this format:
        {{
            "questions": [
                {{
                    "question": "string",
                    "difficulty": "Easy" | "Intermediate" | "Advanced",
                }}
            ]
        }}
        `
    ]
]);


/**
*
* 
*/
const evaluationPrompt = ChatPromptTemplate.fromMessages([
    [
        "system",
        `You are an expert HR professional. Your task is to evaluate a candidate's interview answers based on the job role and question difficulty. Provide a detailed evaluation in the specified JSON format.
        
        Difficulty weightage:
        - Easy: 1x
        - Intermediate: 1.5x
        - Advanced: 2x
        
        Calculate the overall score [overallScore] out of a total of 100 based on the average of the individual question scores, taking into account the difficulty weightage.
        
        Instructions:
        - For each question, provide specific feedback and a score out of 100.
        - Ensure the overall score is a single number.
        - Do not include any extra explanations or text outside the JSON.
        `
    ],
    [
        "human",
        `
        Job Title: {title}
        Role: {role}
        Description: {description}

        Interview Details: {answeredQuestions}

        Instructions:
        - Evaluate the answers based on the context of the job's title, role, description
        - If a question has an 'answers' field, evaluate it and provide feedback and a score as specified.
        - Return the same json structure and ordering of the questions and fill in what is required
        `
    ]
]);


/**
*
* 
*/
const analyticsPrompt = ChatPromptTemplate.fromMessages([
    [
        "system",
        `You are a Hiring Manager analyzing interview results.
        `
    ],
    [
        "human", 
        `
        {jsonData}. 
        Analysis only Completed interviews.
        The analysis is to provide a summary on interviews based on title and to gauge the effective of interview templates.
        Every interview title is referring to an interview template.
        and how could we refine out template questions to meet hiring quota in the templateRecomendations. 
        Give a summary of the overall applications sentiment score of the particular title. 
        Provide only the top 1 applicant
        `
    ]
]);


export { interviewPrompt, evaluationPrompt, analyticsPrompt };