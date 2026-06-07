import axios from "axios";

const api = axios.create({
 baseURL: "https://travel-explorer-project.onrender.com"
});

export default api;
