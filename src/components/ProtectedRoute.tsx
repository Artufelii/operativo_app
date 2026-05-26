import { Navigate, Outlet } from "react-router"
import CredentialsController from "../controllers/credentials_controller"

type ProtectedRouteProps = {
  token: string | null,
  redirectPath?: string,
}

export const ProtectedRoute = ({
  token,
  redirectPath = '/login',
}: ProtectedRouteProps) => {

  const { verifyToken } = new CredentialsController()
  
  if(!token) {
    return <Navigate to={redirectPath} replace />
  }

  verifyToken(token)
  .then(response => {
    if(typeof(response) === "string") {
      return <Navigate to={redirectPath} replace />
    }
  })

  return <Outlet />
}
