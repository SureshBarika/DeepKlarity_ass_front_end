import axios from "axios";

const API_BASE = "https://deepklarity-ass-backend.onrender.com/api/resumes";

export const uploadResume = (file) => {
  const formData = new FormData();
  formData.append("file", file);
  return axios.post(`${API_BASE}/upload/`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const listResumes = () => axios.get(`${API_BASE}/`);
export const getResume = (id) => axios.get(`${API_BASE}/${id}/`);
