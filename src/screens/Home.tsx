import { useContext, useEffect } from "react"
import { MainLayout } from "../layouts"
import EmployesController from "../controllers/employes_controller"
import CredentialsController from "../controllers/credentials_controller"
import { Departamentos } from "../models"
import { useNavigate } from "react-router"
import { AuthContext } from "../App"
import { getCurrentWindow } from "@tauri-apps/api/window"

export function Home() {
  const {empleado , setEmpleado, token} = useContext(AuthContext)
  const { show } = new EmployesController()
  const { verifyToken } = new CredentialsController()
  const pendientes = empleado.usuarios ? empleado.usuarios.filter((usuario) => usuario.atendido === false) : []
  const departamento = Object.keys(Departamentos).find(key => Departamentos[key as keyof typeof Departamentos] === empleado.departamento) 
  const navigate = useNavigate()

  useEffect(() => {

    if(token) {
      getCurrentWindow().maximize()
      getCurrentWindow().setDecorations(true)
    }

    if(!token) {
      navigate('/login')
      return
    }

    verifyToken(token)
      .then((verified) => {
        if(!verified || typeof(verified) === "string") {
          navigate('/login')
          return
        } 
        show(verified.numero_empleado)
          .then((empleado) => {
            setEmpleado(empleado)
          })
      })

    return () => {
      getCurrentWindow().maximize()
      getCurrentWindow().setDecorations(true)
    }

  },[token])

  return (
    <MainLayout>
      <h1>¡Hola {empleado.nombre}!</h1>
      <ul>
        <li>Numero de empleado: {empleado.numero_empleado} </li>
        <li>Departamento: {departamento} </li>
        <li>Puesto: {empleado.puesto} </li>
        <li>Estado: {empleado.estado_conexion ? "Conectado" : "Desconectado"} </li>
        <li>Ultima conexión: {empleado.ultima_conexion ? new Date(empleado.ultima_conexion).toLocaleDateString() : "Fecha no disponible"} </li>
        <li>Reportes pendientes: {pendientes.length} </li>
      </ul>
    </MainLayout> 
  )
}
