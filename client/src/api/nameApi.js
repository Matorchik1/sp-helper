// src/api/nameApi.js
import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5001/api/names" });

// ==================== CRUD ====================
export const getAllNames = () => API.get("/");                     // отримати всі імена
export const getNameById = (id) => API.get(`/${id}`);             // отримати ім'я по id
export const createName = (data) => API.post("/", data);          // створити нове ім'я
export const updateName = (id, data) => API.put(`/${id}`, data); // оновити існуюче
export const deleteName = (id) => API.delete(`/${id}`);          // видалити ім'я

// ==================== GET BY VARIANT ====================
// шукає українську форму по будь-якому варіанту (ukName або ruVariants)
export const getNameByVariant = (variant) => API.get(`/variant/${variant}`);

export const getVocativeByName = (name) => API.get(`/vocative`, { params: { name } });