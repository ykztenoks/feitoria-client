import { format } from "date-fns"
import { FaTrash, FaCheck } from "react-icons/fa"
const TaskItem = ({ task, user, onDelete, onUpdate }) => {
  const isOwner = task.user === user._id || task.user._id === user._id

  const toggleStatus = () => {
    if (!isOwner) return
    const newStatus = task.status === "completo" ? "para começar" : "completo"
    onUpdate(task._id, { status: newStatus })
  }

  return (
    <div
      className={`bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center ${task.status === "completo" ? "opacity-75" : ""}`}
    >
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h3
            className={`font-medium text-gray-800 ${task.status === "completo" ? "line-through text-gray-500" : ""}`}
          >
            {task.title}
          </h3>

          {task.user.username && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
              {task.user.username}
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 mt-1">
          {format(new Date(task.createdAt), "dd/MM/yyyy HH:mm")}
        </p>
      </div>

      <div className="flex gap-2">
        {isOwner && (
          <>
            <button
              onClick={toggleStatus}
              className={`p-2 rounded hover:bg-green-50 transition ${task.status === "completo" ? "text-green-600" : "text-gray-400"}`}
              title={task.status === "completo" ? "Reabrir" : "Concluir"}
            >
              <FaCheck />
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition"
              title="Excluir"
            >
              <FaTrash />
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TaskItem
