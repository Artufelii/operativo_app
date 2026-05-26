import { Cancel, CheckCircle, EditDocument, Warning } from "@mui/icons-material"
import "../css/Table.css"
import { Usuario } from "../models"
import { WebviewWindow } from "@tauri-apps/api/webviewWindow"

function Table({ reportes }: { reportes: Usuario[] }) {

  const daysPassed = (reportDate: Date, currentDate: Date) => {
    return Math.round((currentDate.getTime() - reportDate.getTime()) / 86400000)
  }

  const editarDocumento = (id: number) => {
    new WebviewWindow("actualizar-reporte", {
      url: `reportes/actualizar/${id}`,
      title: "Actualizar Reporte",
      width: 750, 
      height: 420,
    })
  }

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr className="tr_head">
            <th colSpan={2}>Folio</th>
            <th>Fecha</th>
            <th>Usuario</th>
            <th>Dirección</th>
            <th>Colonia</th>
            <th>Teléfono</th>
            <th>Servicio</th>
            <th>Observaciones</th>
            <th>Estatus</th>
            <th>Editar</th>
          </tr>
        </thead>
        <tbody>
          {
            reportes.map((reporte: Usuario) => (
              <tr className="tr" key={reporte.id}>
                <td>{reporte.departamento}</td> 
                <td>
                  {
                    reporte.id < 10000 ? `0000${reporte.id}` :
                    reporte.id < 1000 ? `000${reporte.id}` :
                    reporte.id < 100 ? `00${reporte.id}` :
                    reporte.id < 10 ? `0${reporte.id}` :
                    reporte.id
                  }
                </td> 
                <td>{ reporte.fecha_registro ? new Date(reporte.fecha_registro.toString()).toLocaleDateString() : "Fecha no disponible" }</td>
                <td>{ reporte.usuario }</td>
                <td>{ reporte.direccion }</td>
                <td>{ reporte.colonia }</td>
                <td>{ reporte.telefono }</td>
                <td>{ reporte.servicio } </td>
                <td>{ reporte.observaciones }</td>
                <td style={{textAlign: 'center'}}>
                  {
                    daysPassed(new Date(reporte.fecha_registro ? reporte.fecha_registro : ""), 
                      new Date()) >= 5 && 
                    !reporte.atendido ? 
                      <Cancel style={{color: 'red', fontSize: 30}} /> :
                    daysPassed(new Date(reporte.fecha_registro ? reporte.fecha_registro : ""), 
                      new Date()) >= 2 && 
                    !reporte.atendido  ? 
                      <Warning style={{color: 'yellow', fontSize: 30}} /> :
                    reporte.atendido ? 
                      <CheckCircle style={{ color: 'green', fontSize: 30}} /> : 
                      <span className="estatus"></span> 
                  }
                </td>
                <td style={{textAlign: 'center', cursor: 'pointer'}}><EditDocument onClick={() => editarDocumento(reporte.id)} /></td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}

export { Table } 