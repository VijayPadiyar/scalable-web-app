import axios from "../utils/axios";


export const getTasks = async () => {
  const response = await axios.get("/tasks");
  return response.data;
};


export const createTask = async (taskData) => {
  const response = await axios.post("/tasks", taskData);
  return response.data;
};


export const updateTask = async (id, taskData) => {
  const response = await axios.put(`/tasks/${id}`, taskData);
  return response.data;
};


export const deleteTask = async (id) => {
  await axios.delete(`/tasks/${id}`);
};
