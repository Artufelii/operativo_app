import { useEffect, useRef, useState } from "react"
import { Usuario } from "../models"
import { Reporte } from "../impresions"
import { useReactToPrint } from "react-to-print"
import { Print } from "@mui/icons-material"
import { useNavigate, useParams } from "react-router"
import ReportsController from "../controllers/reports_controlller"
import { CustomPagination } from "../components"
import "../css/Table.css"

function PrintReports() {
  const [ reportes, setReportes  ] = useState<Usuario[]>([])
  const [ count, setCount  ] = useState<number>(1)
  const [ page, setPage  ] = useState<number>(1)
  const [ selected, setSelected  ] = useState<Usuario[]>([])
  const navigate =  useNavigate()
  const { offset } = useParams()
  const contentRef =  useRef<HTMLDivElement | null>(null)
  const print = useReactToPrint({ contentRef })
  const reportsController = new ReportsController()
  const limit = 30 

  const onChange = (id: number) => {
    const currentReports = [...selected]
    const index = currentReports.findIndex((reporte) => reporte.id === id)
    
    if(index > -1) {
      currentReports.splice(index, 1)
    } else {
      const selectedReport = reportes.find((reporte) => reporte.id === id)
      currentReports.push(selectedReport!)
    }

    setSelected(currentReports)
  }

  const handleChange = async (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)
    navigate(`/imprimir/${value}`)

  }
  
  const handlePrint = () => {
    if(selected.length === 0) return alert("No hay reportes seleccionados para imprimir.")
    print()
  }

  useEffect(() => {
    reportsController
      .index(offset ? parseInt(offset) - 1 : 0, limit)
      .then((response) => setReportes(response))
  }, [offset])

  useEffect(() => {
    reportsController
      .count()
      .then((response) => setCount(Math.ceil(response / limit)))
  }, [])

  return (
    <div className="background-container">
    <button 
      disabled={selected.length >= 0 ? false : true} 
      onClick={handlePrint}
      style={{ position: 'fixed'}}
    >
      <Print />
    </button>
    <div className="table-container">
      <table className="table" style={{ marginTop: '70px' }}>
        <thead>
          <tr className="tr_head">
            <th colSpan={2}>Folio</th>
            <th>Fecha</th>
            <th>Servicio</th>
            <th>Seleccionar</th>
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
                <td>{ reporte.servicio } </td>
                <td style={{textAlign: 'center', cursor: 'pointer'}}><input type="checkbox" onChange={() => onChange(reporte.id)} /></td>
              </tr>
            ))
          }
        </tbody>
      </table>
      <CustomPagination count={count} page={page} onChange={handleChange} />
    </div>
    <div style={{ display: 'none' }}>
      <div ref={contentRef}>
      {selected.map((reporte) => (
        <div key={reporte.id} style={{ padding: 0, margin: 0 }}>
          <Reporte {...reporte} />
        </div>
      ))}
      </div>
    </div>
    </div>
  )
}

export { PrintReports } 