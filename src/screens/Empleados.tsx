import { useEffect, useState } from "react";
import { MainLayout } from "../layouts";
import { Empleado } from "../models";
import EmployesController from "../controllers/employes_controller";
import "../css/Table.css";
import { Cached, Delete, GroupAdd, Logout } from "@mui/icons-material";
import { WebviewWindow } from "@tauri-apps/api/webviewWindow";
import CredentialsController from "../controllers/credentials_controller";

export function Empleados() {
  const employesController = new EmployesController()
  const { updateEstado } = new CredentialsController()
  const [empleados, setEmpleados] = useState<Empleado[]>([])
  
  const nuevoEmpleado = () => new WebviewWindow("nuevo-empleado", {
    url: "/admin/nuevo-empleado",
    title: "Nuevo Empleado",
    width: 750,
    height: 300
  })

  const refrescar = async () => {
    const response = await employesController.index()
    setEmpleados(response)
  }

  const deleteEmpleado = async (empleadoId: number) => {
    const response = await employesController.delete(empleadoId)
    alert(response)
    refrescar()
  }

  const updateEstadoConexion = async (empleadoId: number, estado: boolean) => {
    const response = await updateEstado(empleadoId, estado)
    response === 0 || typeof(response) === "string"
      ? alert("Error al actualizar el estado de conexión") 
      : alert("Estado de conexión actualizado correctamente")

    refrescar()
  }

  const localHour = (DBDate: Date) => {
    const horaActual = new Date(DBDate).getTime()
    const resta = 6 * 60 * 60 * 1000
    return new Date(horaActual - resta).toLocaleTimeString("en-MX")
  }
  
  useEffect(() => {
    employesController
      .index()
      .then((empleados) => {
        setEmpleados(empleados)
      })
  }, [])

  return (
    <MainLayout>
      <div style={{ textAlign: "right", padding: "0 15px"}}>
        <span style={{margin: "0 5px"}} title="Agregar empleado">
          <GroupAdd 
            style={{ fontSize: 30, cursor: "pointer"}}
            onClick={nuevoEmpleado} 
          />
        </span>
        <span style={{margin: "0 5px"}}  title="Actualizar pagina">
          <Cached 
            style={{ fontSize: 30, cursor: "pointer"}}
            onClick={refrescar} 
          />
        </span>
      </div>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr className="tr_head">
              <th>Número de empleado</th>
              <th>Nombre</th>
              <th>Puesto</th>
              <th>Departamento</th>
              <th colSpan={2}>Ultima Conexión</th>
              <th>Estado de Conexión</th>
              <th>Desconectar</th>
              <th>Eliminar</th>
            </tr>
          </thead>
          <tbody>
            {
              empleados.map((empleado: Empleado) => (
                <tr className="tr" key={empleado.id}>
                  <td>{empleado.numero_empleado}</td>
                  <td>{empleado.nombre}</td>
                  <td>{empleado.puesto}</td>
                  <td>{empleado.departamento}</td>
                  <td>{ empleado.ultima_conexion ? new Date(empleado.ultima_conexion).toLocaleDateString() : "Fecha no disponible" }</td>
                  <td>{ empleado.ultima_conexion ? localHour(empleado.ultima_conexion) : "hora no disponible" }</td>
                  <td>{empleado.estado_conexion ? "Conectado" : "Desconectado"}</td>
                  <td style={{ cursor: "pointer", textAlign: "center"}}><Logout 
                      onClick={() => {
                        updateEstadoConexion(empleado.numero_empleado, false)
                      }} 
                    />
                  </td>
                  <td style={{ cursor: "pointer", textAlign: "center"}}><Delete 
                      onClick={() => deleteEmpleado(empleado.id)} 
                    />
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </MainLayout>
  )
}
