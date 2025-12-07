// src/api/siteApi.js
import axios from "axios";

const API_URL = "http://localhost:5001/api/sites";

export const getAllSites = () => axios.get(API_URL);
export const createSite = (site) => axios.post(API_URL, site);
export const updateSite = (id, site) => axios.put(`${API_URL}/${id}`, site);
export const deleteSite = (id) => axios.delete(`${API_URL}/${id}`);
