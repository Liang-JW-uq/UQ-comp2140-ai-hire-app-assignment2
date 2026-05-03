import axios from "axios";

// Access the environment variable based on your build tool
const BASE_API_URL = import.meta.env.VITE_API_URL;
const API_URL = `${BASE_API_URL}/interviews`;

const interviewApi = { 
    // Get all interviews
    getAll: async () => {
        debugger;
        const res = await axios.get(API_URL);
        return res.data;
    },
    // Get interview by ID
    getById: async (id) => {
        const res = await axios.get(`${API_URL}/${id}`);
        return res.data;
    },
    // Insert new interview
    insert: async (interview) => {
        debugger;
        const res = await axios.post(API_URL, interview);
        return res.data;
    },
    // Update an interview
    update: async (interview) => {
        debugger;
        const res = await axios.put(`${API_URL}`, interview);
        return res.data;
    },
    submit: async (interview) => {
        debugger;
        const res = await axios.post(`${API_URL}/submit`, interview);
        return res.data;
    },
    // Delete an interview
    delete: async (id) => {
        const res = await axios.delete(`${API_URL}/${id}`);
        return res.data;
    }
};

export default interviewApi;
