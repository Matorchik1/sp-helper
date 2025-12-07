import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:5001/api/hashtags" });

export const getHashtags = () => API.get("/");
export const createHashtag = (data) => API.post("/", data);
export const updateHashtag = (id, data) => API.put(`/${id}`, data);
export const deleteHashtag = (id) => API.delete(`/${id}`);
