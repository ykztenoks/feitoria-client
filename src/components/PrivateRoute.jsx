import { Navigate, Outlet } from "react-router-dom"
import useAuth from "../hooks/useAuth"
const PrivateRoute = () => {
  const { user, loading } = useAuth()

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        Carregando...
      </div>
    )

  return user ? <Outlet /> : <Navigate to="/login" />
}

export default PrivateRoute
