import axios from 'axios';

const api = axios.create({
    // @ts-ignore
    baseURL: import.meta.env.VITE_BACKEND_URL, 
    withCredentials: true, 
});
export default api;