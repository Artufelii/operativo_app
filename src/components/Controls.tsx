import { Cached, Print, Search } from "@mui/icons-material"
import { WebviewWindow } from "@tauri-apps/api/webviewWindow"
import { Dispatch } from "react"
import { Usuario } from "../models"
import ReportsController from "../controllers/reports_controlller"
import "../css/Controls.css"

function Controls({ setReportes, id }: { setReportes: Dispatch<React.SetStateAction<any[]>>, id: number }) {

  const { index } = new ReportsController()
  const reloadPage = async (id: number) => {
    let reports: Usuario|any = [] 

    if(id !== 0) {
      const offset = id - 1 
      const limit = 10
      reports = await index(offset, limit) 
      setReportes(reports)
      return
    }

    reports = await index(0, 100) 
    reports = reports.filter((reporte: Usuario) => {
      if (!reporte.fecha_registro) return false
      const fechaRegistro = new Date(reporte.fecha_registro)
      const hoy = new Date()
      return fechaRegistro.toDateString() === hoy.toDateString()
    })
    setReportes(reports)
  }

  const print = () => {
    new WebviewWindow("print-view", {
      url: '/imprimir/1',
      title: "Imprimir",
      width: 750,
      height: 420
    })
  }

  const search = () => {
    new WebviewWindow("search-view", {
      url: '/buscar',
      title: "Buscar Reporte",
      width: 1000,
      height: 500
    })
  }

  return (
    <div className="controles">
      <span title="Buscar Reporte"><Search onClick={search} /> </span>
      <span title="Imprimir Reportes"><Print onClick={print} /> </span>
      <span title="Recargar Reportes"><Cached onClick={() => reloadPage(id)} /> </span>
    </div>
  )
}

export  { Controls }