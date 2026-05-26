import { useEffect, useState } from "react"
import { MainLayout } from "../layouts"
import DepartamentosController from "../controllers/departments_controller"
import { Departamento } from "../models"
import { Cached, Delete, DomainAdd, EditDocument } from "@mui/icons-material"
import { WebviewWindow } from "@tauri-apps/api/webviewWindow"

export const Departamentos = () => {
  const [ departamentos, setDepartamentos ] = useState<Departamento[] | []>([])
  const { index } = new DepartamentosController()

  const nuevoDepartemento = () => new WebviewWindow("nuevo-departamento", {
    url: "/admin/nuevo-departamento",
    title: "Nuevo Departamento",
    width: 750,
    height: 300
  })

  useEffect(() => {
    index().then((data) => {
      setDepartamentos(data)
    })
  }, [])

  return (
    <MainLayout>
      <div style={{ textAlign: "right", padding: "0 15px"}}>
        <span style={{margin: "0 5px"}} title="Agregar empleado">
          <DomainAdd 
            style={{ fontSize: 30, cursor: "pointer"}}
            onClick={nuevoDepartemento} 
          />
        </span>
        <span style={{margin: "0 5px"}}  title="Actualizar pagina">
          <Cached 
            style={{ fontSize: 30, cursor: "pointer"}}
            // onClick={refrescar} 
          />
        </span>
      </div>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr className="tr_head">
              <th>ID</th>
              <th>Prefijo</th>
              <th>Dependencia</th>
              <th>Titular</th>
              <th>Editar Departamento</th>
              <th>Eliminar</th>
            </tr>
          </thead>
          <tbody>
            {
              departamentos.map((departamento: Departamento) => (
                <tr className="tr" key={departamento.id}>
                  <td>{departamento.id}</td>
                  <td>{departamento.prefijo}</td>
                  <td>{departamento.dependencia}</td>
                  <td>{departamento.titular}</td>
                  <td style={{ cursor: "pointer", textAlign: "center"}}><EditDocument />
                  </td>
                  <td style={{ cursor: "pointer", textAlign: "center"}}><Delete />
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
