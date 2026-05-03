import axios from "axios";

// Access the environment variable based on your build tool
const BASE_API_URL = import.meta.env.VITE_API_URL;
const API_URL = `${BASE_API_URL}/applicants`;

const applicantApi = {
    // Get all applicants
    getAll: async () => {
        const res = await axios.get(API_URL);
        return res.data;
    },
    // Get applicant by ID
    getById: async (id) => {
        const res = await axios.get(`${API_URL}/${id}`);
        return res.data;
    },

    // Get applicant by Email
    getByEmail: async (email) => {
        const res = await axios.get(`${API_URL}/email/${email}`);
        return res.data;
    },

    // Insert new applicant
    insert: async (applicant) => {
        const res = await axios.post(API_URL, applicant);
        return res.data;
    },

    // Update applicant
    update: async (applicant) => {
        const res = await axios.put(`${API_URL}`, applicant);
        return res.data;
    },

    // Delete applicant
    delete: async (id) => {
        const res = await axios.delete(`${API_URL}/${id}`);
        return res.data;
    },
};

export default applicantApi;