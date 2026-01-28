import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import useAuth from "../hooks/useAuth"
import taskService from "../services/taskService"
import TaskForm from "../components/TaskForm"
import TaskItem from "../components/TaskItem"

const Dashboard = () => {
  const { user, logout } = useAuth()
  const [tasks, setTasks] = useState([])
  const [view, setView] = useState("my") // 'my' or 'team'
  const [loading, setLoading] = useState(true)

  // Fetch tasks when view changes
  useEffect(() => {
    fetchTasks()
  }, [view])

  const fetchTasks = async () => {
    setLoading(true)
    try {
      const data =
        view === "my"
          ? await taskService.getMyTasks()
          : await taskService.getTeamTasks()
      setTasks(data)
    } catch (error) {
      console.log(error)
      toast.error("Erro ao carregar tarefas")
    } finally {
      setLoading(false)
    }
  }

  const handleTaskAdded = (newTask) => {
    setTasks([newTask, ...tasks])
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir?")) return
    try {
      await taskService.deleteTask(id)
      setTasks(tasks.filter((task) => task._id !== id))
      toast.success("Tarefa removida")
    } catch (error) {
      console.log(error)
      toast.error("Erro ao remover tarefa")
    }
  }

  const handleUpdate = async (id, updatedData) => {
    try {
      const updatedTask = await taskService.updateTask(id, updatedData)

      setTasks(tasks.map((task) => (task._id === id ? updatedTask : task)))
    } catch (error) {
      console.log(error)
      toast.error("Erro ao atualizar tarefa")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold text-gray-800">TaskBoard</h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-sm text-gray-600">
            Logado como{" "}
            <span className="font-semibold text-gray-900">
              {user?.username}
            </span>
          </div>
          <button
            onClick={logout}
            className="text-sm bg-white border border-gray-200 text-gray-600 px-3 py-1 rounded hover:bg-gray-50 transition"
          >
            Sair
          </button>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto mt-8 p-4">
        <div className="flex gap-4 mb-6 border-b border-gray-200 pb-2">
          <button
            onClick={() => setView("my")}
            className={`pb-2 px-1 text-sm font-medium transition ${view === "my" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
          >
            Minhas Tarefas
          </button>
          <button
            onClick={() => setView("team")}
            className={`pb-2 px-1 text-sm font-medium transition ${view === "team" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
          >
            Time (Todos)
          </button>
        </div>

        <TaskForm onTaskAdded={handleTaskAdded} />

        <div className="space-y-3">
          {loading ? (
            <p className="text-center text-gray-500 py-4">Carregando...</p>
          ) : tasks.length > 0 ? (
            tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                user={user}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))
          ) : (
            <div className="text-center py-10 bg-white rounded-lg border border-dashed border-gray-300">
              <p className="text-gray-500">Nenhuma tarefa encontrada.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default Dashboard
