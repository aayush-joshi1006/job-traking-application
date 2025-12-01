import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api",
  withCredentials: true,
});

export const loginUser = (data) => api.post("/user/login", data);
export const registerUser = (data) => api.post("/user/register", data);
export const getCurrentUser = () => api.get("/user");
export const logoutUser = () => api.post("/user/logout");
