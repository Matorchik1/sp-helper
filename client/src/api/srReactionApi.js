import axios from "axios";

const API_URL = "http://localhost:5001/api/srreaction";

export const getAllReactions = () => axios.get(API_URL);
export const getReactionsByChat = (chatId) => axios.get(`${API_URL}/${chatId}`);
export const createReaction = (reaction) => axios.post(API_URL, reaction);
export const updateReaction = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteReaction = (id) => axios.delete(`${API_URL}/${id}`);
