import axios from 'axios';

// Access the environment variable based on your build tool
const BASE_API_URL = import.meta.env.VITE_API_URL;
const API_URL = `${BASE_API_URL}/generators`;


const generatorApi = {
    getAIQuestions: async ({title, role, description, numQuestions}) => {
        debugger;
        const res = await axios.post(`${API_URL}/generate/questions`, {title, role, description, numQuestions});
        return res.data;
    }
}

export default generatorApi;