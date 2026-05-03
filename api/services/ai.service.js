
import { ChatOpenAI } from "@langchain/openai";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

import dotenv from "dotenv";
dotenv.config();        // this will all configurations to process.env

const provider = process.env.AI_PROVIDER;
let ai;

// -- setup ai models
if (provider === "OPENAI") {
    ai = new ChatOpenAI({
          model: process.env.AI_MODEL || "gpt-4o-mini",
          temperature: 0.7,
          apiKey: process.env.AI_KEY,
    });
} 
else if (provider === "GEMINI") {
    ai = new ChatGoogleGenerativeAI({
          model: process.env.AI_MODEL || "gemini-2.5-flash",
          temperature: 0.7,
          apiKey: process.env.AI_KEY,
    });
} 
else {
    throw new Error(`Unsupported AI provider: ${provider}`);
}



export { ai };
