import axios from "axios";

// Access the environment variable based on your build tool
const BASE_API_URL = import.meta.env.VITE_API_URL;
const API_URL = `${BASE_API_URL}/analytics`;

const analyticsApi = {
    getApplicantData: async () => {
        const res = await axios.get(`${API_URL}/applicants`);
        return res.data;
    },
    getTemplateData: async () => {
        const res = await axios.get(`${API_URL}/templates`);
        return res.data;
    },
    getStats: async() => {
        const res = await axios.get(`${API_URL}/stats`);
        return res.data;
    }
};

export default analyticsApi;