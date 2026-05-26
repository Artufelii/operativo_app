import { MainLayout } from "../layouts"
import { useContext, useEffect, useRef, useState } from "react"
import ReportsController from "../controllers/reports_controlller"
import { AuthContext } from "../App"
import "../css/ReportForm.css"

function NewReport() {
  const [ nuevoUsuario, setNuevoUsuario ] = useState({
    usuario: "",
    direccion: "",
    colonia: "",
    telefono: "",
    servicio: "",
    departamento: "",
    observaciones: "",
    creado_por: 1
  })
  const [ loading, setLoading ] = useState(false)
  const { empleado } = useContext(AuthContext)
  const formRef = useRef<HTMLFormElement>(null)
  const { store } = new ReportsController()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setNuevoUsuario({
      ...nuevoUsuario,
      [e.target.name]: e.target.value
    })
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const response = await store(nuevoUsuario)
    alert(response)
    setLoading(false)
    formRef.current?.reset()
  }

  useEffect(() => {
    setNuevoUsuario({
      ...nuevoUsuario,
      creado_por: empleado.id
    })
  }, [empleado])

  return (
    <MainLayout>
      <form ref={formRef} className="report" action="post" onSubmit={onSubmit}>
        <div className="input_container">
          <label htmlFor="usuario">Nombre:</label>
          <input id="usuario" name="usuario" type="text" onChange={handleChange} />
        </div>
        <div className="input_container">
          <label htmlFor="direccion">Dirección:</label>
          <input id="direccion" name="direccion" type="text"  onChange={handleChange}/>
          <label htmlFor="colonia">Colonia:</label>
          <input id="colonia" name="colonia" type="text" onChange={handleChange} />
        </div>
        <div className="input_container">
          <label htmlFor="telefono">Telefono:</label>
          <input id="telefono" name="telefono" type="text" onChange={handleChange} />
        </div>
        <div className="input_container">
          <label htmlFor="servicio">Servicio:</label>
          <input id="servicio" name="servicio" type="text" onChange={handleChange} />
          <select className="custom-select" name="departamento" id="departamento" onChange={handleChange}>
            <option value="0">Departamento:</option>
            <option value="ALCA">Alcantarillado</option>
            <option value="AP">Agua Potable</option>
            <option value="CONST">Construccion</option>
            <option value="PIPA">Pipas</option>
          </select>
        </div>
        <div className="textarea_container">
          <label htmlFor="observaciones">Observaciones:</label>
          <textarea name="observaciones" id="observaciones" onChange={handleChange}></textarea>
        </div>
        <button 
          type="submit"
          disabled={loading}
        >
          {
            loading ? "...Guardando" : "Guardar"
          }
        </button>
      </form>
    </MainLayout>
  )
}

export { NewReport } 