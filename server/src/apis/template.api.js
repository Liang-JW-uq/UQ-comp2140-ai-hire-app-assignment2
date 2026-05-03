import axios from "axios";

// Access the environment variable based on your build tool
const BASE_API_URL = import.meta.env.VITE_API_URL;
const API_URL = `${BASE_API_URL}/templates`;

const templateApi = {
    getAll: async () => {
        debugger;
        const res = await axios.get(API_URL);
        return res.data;
    },
    getById: async (id) => {
        const res = await axios.get(`${API_URL}/${id}`);
        return res.data;
    },

    // Insert new template
    insert: async (template) => {
        const res = await axios.post(API_URL, template);
        return res.data;
    },

    // Update an template
    update: async (template) => {
        const res = await axios.put(`${API_URL}`, template);
        return res.data;
    },

    // Delete an template
    delete: async (template) => {
        const id = template.id;
        const res = await axios.delete(`${API_URL}/${id}`);
        return res.data;
    },
};


export default templateApi;