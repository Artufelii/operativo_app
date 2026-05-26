import { Controls, CustomPagination, Table } from "../components"
import { MainLayout } from "../layouts"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { Usuario } from "../models"
import ReportsController from "../controllers/reports_controlller"

function ArchiveReports() {
  const [reportesArchivados, setReportesArchivados] = useState<Usuario[]>([])
  const [page, setPage] = useState(1)
  const [count, setCount] = useState(1)
  const navigate = useNavigate()
  const { id } = useParams()
  const reportsController = new ReportsController()
  const limit = 10

  const handleChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)
    navigate(`/reportes/archivo/${value}`)
  }

  useEffect(() => {
    reportsController
      .count()
      .then((response) => setCount(Math.ceil(response / limit)))
  }, [])

  useEffect(() => {
    const offset = id ? parseInt(id) - 1 : 0
    reportsController
      .index(offset, limit)
      .then((response) => setReportesArchivados(response))

    setPage(id ? parseInt(id) : 1)
  }, [id])

  return (
    <MainLayout>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding:'0 10px'}}>
        <CustomPagination count={count} page={page} onChange={handleChange} />
        <Controls setReportes={setReportesArchivados} id={id ? parseInt(id) : 0} />
      </div>
      <Table reportes={reportesArchivados}  />
    </MainLayout> 
  )
}

export  { ArchiveReports }