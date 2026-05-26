import { useEffect, useRef, useState } from "react"
import { useParams } from "react-router"
import { Usuario } from "../models"
import ReportsController from "../controllers/reports_controlller"
import "../css/ReportForm.css"

function UpdateReport() {
  const [ actualizaciones, setActualizaciones ] = useState<Usuario>({
    id: 0,
    usuario: "",
    direccion: "",
    colonia: "",
    telefono: "",
    servicio: "",
    departamento: "",
    observaciones: "",
    atendido: false,
    creado_por: 1
  })
  const [ loading, setLoading ] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const { id } = useParams(); 
  const { show, update } = new ReportsController()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (e.target.name === "atendido") {
      setActualizaciones({
        ...actualizaciones,
        atendido: e.target.value === "1" ? true : false
      })
    } else {
      setActualizaciones({
        ...actualizaciones,
        [e.target.name]: e.target.value
      })
    }
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const response = await update(actualizaciones)
    setLoading(false)
    formRef.current?.reset()
    alert(response)
  }

  useEffect(() => {
    if (!id) return
      show(parseInt(id))
        .then((response) => setActualizaciones(response))
  }, [])

  return (
    <div className="reportForm-container">
      <form ref={formRef} className="report" action="post" onSubmit={onSubmit}>
        <div className="input_container">
          <label htmlFor="usuario">Nombre:</label>
          <input id="usuario" name="usuario" type="text" onChange={handleChange} defaultValue={actualizaciones.usuario}/>
        </div>
        <div className="input_container">
          <label htmlFor="direccion">Dirección:</label>
          <input id="direccion" name="direccion" type="text" onChange={handleChange} defaultValue={actualizaciones.direccion}/>
          <label htmlFor="colonia">Colonia:</label>
          <input id="colonia" name="colonia" type="text" onChange={handleChange} defaultValue={actualizaciones.colonia}/>
        </div>
        <div className="input_container">
          <label htmlFor="telefono">Telefono:</label>
          <input id="telefono" name="telefono" type="text" onChange={handleChange} defaultValue={actualizaciones.telefono}/>
        </div>
        <div className="input_container">
          <label htmlFor="servicio">Servicio:</label>
          <input id="servicio" name="servicio" type="text" onChange={handleChange} defaultValue={actualizaciones.servicio} />
          <select className="custom-select" name="departamento" id="departamento" onChange={handleChange}>
            <option value="0">Departamento:</option>
            <option value="ALCA">Alcantarillado</option>
            <option value="AP">Agua Potable</option>
            <option value="CONST">Construccion</option>
            <option value="PIPA">Pipas</option>
          </select>
          <select className="custom-select" name="atendido" id="atendido" onChange={handleChange}>
            <option value="Estatus">Estatus:</option>
            <option value={1}>atendido</option>
            <option value={0}>pendiente</option>
          </select>
        </div>
        <div className="textarea_container">
          <label htmlFor="observaciones">Observaciones:</label>
          <textarea name="observaciones" id="observaciones" onChange={handleChange} defaultValue={actualizaciones.observaciones}></textarea>
        </div>
        <button 
          type="submit"
          disabled={loading}
        >
          {loading ? "...Guardando" : "Guardar"}
        </button>
      </form>
    </div>
  )
}

export { UpdateReport } 