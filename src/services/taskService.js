import api from "./api"

const createTask = async (taskData) => {
  const response = await api.post("/tasks", taskData)
  return response.data
}

const getMyTasks = async () => {
  const response = await api.get("/tasks")
  return response.data
}

const getTeamTasks = async () => {
  const response = await api.get("/tasks/all")
  return response.data
}

const deleteTask = async (taskId) => {
  const response = await api.delete(`/tasks/${taskId}`)
  return response.data
}

const updateTask = async (taskId, taskData) => {
  const response = await api.put(`/tasks/${taskId}`, taskData)
  return response.data
}

const taskService = {
  createTask,
  getMyTasks,
  getTeamTasks,
  deleteTask,
  updateTask,
}

export default taskService
