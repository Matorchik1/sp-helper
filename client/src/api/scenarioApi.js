import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:5001/api/scenarios" });

export const getScenarios = () => API.get("/");
export const createScenario = (data) => API.post("/", data);
export const updateScenario = (id, data) => API.put(`/${id}`, data);
export const deleteScenario = (id) => API.delete(`/${id}`);
