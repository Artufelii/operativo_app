import { useEffect, useState } from "react"
import { Controls, Table } from "../components"
import { MainLayout } from "../layouts"
import { Usuario } from "../models"
import ReportsController from "../controllers/reports_controlller"

function ActualReports() {
  const [reportesActuales, setReportesActuales] = useState<Usuario[]>([])
  const { index } = new ReportsController()

  useEffect(() =>{
    index(0, 100)
      .then((response) => {
        const todayReports = response.filter((reporte) => {
          if (!reporte.fecha_registro) return false
          return new Date(reporte.fecha_registro).toDateString() === new Date().toDateString()
        })
        setReportesActuales(todayReports)
      })
  }, [index])
  
  return (
    <MainLayout>
      <Controls setReportes={setReportesActuales} id={0} />
      <Table reportes={reportesActuales} />
    </MainLayout> 
  )
}

export { ActualReports } 