import { useState } from "react"
import toast from "react-hot-toast"
import taskService from "../services/taskService"

const TaskForm = ({ onTaskAdded }) => {
  const [title, setTitle] = useState("")

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim()) return

    try {
      const newTask = await taskService.createTask({ title })
      onTaskAdded(newTask)
      setTitle("")
      toast.success("Tarefa adicionada!")
    } catch (error) {
      console.log(error)
      toast.error("Erro ao criar tarefa")
    }
  }

  return (
    <form onSubmit={onSubmit} className="mb-6 flex gap-2">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="O que precisa ser feito?"
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm font-medium"
      >
        Adicionar
      </button>
    </form>
  )
}

export default TaskForm
