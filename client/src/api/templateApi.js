import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:5001/api/templates" });

export const getTemplates = () => API.get("/");
export const createTemplate = (data) => API.post("/", data);
export const updateTemplate = (id, data) => API.put(`/${id}`, data);
export const deleteTemplate = (id) => API.delete(`/${id}`);
