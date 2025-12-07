// src/api/highlightWordApi.js
import axios from "axios";

// Указываем базовый URL для highlight-words
const API = axios.create({ baseURL: "http://localhost:5001/api/highlight-words" });

// ==================== CRUD ====================
export const getAllWords = () => API.get("/");                     // отримати всі слова
export const createWord = (data) => API.post("/", data);          // створити нове слово
export const updateWord = (id, data) => API.put(`/${id}`, data); // оновити існуюче
export const deleteWord = (id) => API.delete(`/${id}`);          // видалити слово

// ==================== Optional ====================
// можешь добавить поиск слова по тексту
export const getWordByText = (text) => API.get(`/search`, { params: { text } });
