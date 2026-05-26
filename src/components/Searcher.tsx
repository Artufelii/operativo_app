import { Cancel, CheckCircle, EditDocument, Print, Warning } from "@mui/icons-material"
import { Usuario } from "../models"
import { useRef, useState } from "react"
import ReportsController from "../controllers/reports_controlller"
import { WebviewWindow } from "@tauri-apps/api/webviewWindow"
import { Reporte } from "../impresions"
import { useReactToPrint } from "react-to-print"
import "../css/Table.css"
import "../css/ReportForm.css"

function Searcher() {
  const [reportes, setReportes] = useState<Usuario[]>([])
  const [reportToPrint, setReportToPrint] = useState<Usuario[]>([])
  const [busqueda, setBusqueda] = useState({})
  const buscadorRef = useRef<HTMLFormElement>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const print = useReactToPrint({ contentRef })
  const { search_by_id, search } = new ReportsController()

  const handleSearh = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBusqueda({
      [e.target.name]: e.target.value
    })
  }

  const handlePrint = (reporte: Usuario) => () => {
    setReportToPrint([reporte])

    setTimeout(() => {
      print()
    }, 500)

  }

  const daysPassed = (reportDate: Date, currentDate: Date) => {
    return Math.round((currentDate.getTime() - reportDate.getTime()) / 86400000)
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busqueda.hasOwnProperty('search_by_id')) {
        const res = await search_by_id(Number((busqueda as any).search_by_id))
        setReportes(res)
    }

    if (busqueda.hasOwnProperty('search')) {
      const res = await search((busqueda as any).search)
      setReportes(res)
    }

    buscadorRef.current?.reset()
  }

  const editarDocumento = (id: number) => {
    new WebviewWindow("actualizar-reporte", {
      url: `reportes/actualizar/${id}`,
      title: "Actualizar Reporte",
      width: 750,
      height: 420 
    })
  }

  return (
    <div className="reportForm-container">
      <form className="searcher" ref={buscadorRef} name="search" action="post" onSubmit={onSubmit}>
        <h1>Buscar Reporte</h1>
        <input type="number" name="search_by_id" placeholder="Buscar número de reporte..." onChange={handleSearh}/>
        <input type="text" name="search" placeholder="Buscar Usuario, Direccion o Colonia..." onChange={handleSearh} />
        <button type="submit">Buscar</button>
      </form>
      <div className="table-container">
        <table className="table" style={{ marginTop: '70px' }}>
          <thead>
            <tr className="tr_head">
              <th colSpan={2}>Folio</th>
              <th>Fecha</th>
              <th>Usuario</th>
              <th>Direccion</th>
              <th>Colonia</th>
              <th>Telefono</th>
              <th>Servicio</th>
              <th>Estatus</th>
              <th>Imprimir</th>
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
                  <td>{ reporte.fecha_registro ? new Date(reporte.fecha_registro.toString()).toLocaleDateString() : 'Fecha no disponible' }</td>
                  <td>{ reporte.usuario } </td>
                  <td>{ reporte.direccion } </td>
                  <td>{ reporte.colonia } </td>
                  <td>{ reporte.telefono } </td>
                  <td>{ reporte.servicio } </td>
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
                      reporte.atendido ? <CheckCircle style={{ color: 'green', fontSize: 30}} /> : 
                        <span className="estatus"></span> 
                    }
                  </td>
                  <td style={{textAlign: 'center', cursor: 'pointer'}}><Print onClick={handlePrint(reporte)} /></td>
                  <td style={{textAlign: 'center', cursor: 'pointer'}}><EditDocument onClick={() => editarDocumento(reporte.id)} /></td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
      <div style={{display: 'none'}}>
        <div ref={contentRef} >
          {reportToPrint.map((reporte) => (
            <div key={reporte.id} style={{ padding: 0, margin: 0 }}>
              <Reporte {...reporte} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export { Searcher }