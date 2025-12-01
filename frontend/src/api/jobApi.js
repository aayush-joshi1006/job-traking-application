// src/api/jobApi.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api", // update if needed
  withCredentials: true,
});

export const getJobs = (params) => api.get("/job-application", { params });
export const createJob = (data) => api.post("/job-application", data);
export const updateJobStatus = (id, data) =>
  api.put(`/job-application/${id}`, data);
export const deleteJob = (id) => api.delete(`/job-application/${id}`);
