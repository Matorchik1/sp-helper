// src/api/bankApi.js
import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:5001/api/bankStatements" });

export const getBankStatements = () => API.get("/");
export const createBankStatement = (data) => API.post("/", data);
export const updateBankStatement = (id, data) => API.put(`/${id}`, data);
export const deleteBankStatement = (id) => API.delete(`/${id}`);
