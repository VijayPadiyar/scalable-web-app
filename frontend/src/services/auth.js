import axios from "../utils/axios";


export const registerUser = async (userData) => {
  const response = await axios.post("/auth/register", userData);
  return response.data;
};


export const loginUser = async (credentials) => {
  const response = await axios.post("/auth/login", credentials);
  return response.data;
};


export const getProfile = async () => {
  const response = await axios.get("/auth/me");
  return response.data;
};
