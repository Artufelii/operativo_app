import { invoke } from "@tauri-apps/api/core"
import { useState } from "react"
import '../css/ReportForm.css'

export function NuevoEmpleado() {
  const [nuevoEmpleado, setNuevoEmpleado] =  useState({
    numero_empleado: 0,
    nombre: "",
    password_hash: "",
    puesto: "",
    departamento: "",
    // foto_perfil: new Uint8Array()
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setNuevoEmpleado({
      ...nuevoEmpleado,
      [e.target.name]: e.target.type === "number" ? Number(e.target.value) : e.target.value
    })
  }

  // TODO: Agregar foto de perfil al perfil de empleado
  // const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files ? e.target.files[0] : null
  //   const byteFile = file ? await file.arrayBuffer() : ""
  //   const content = new Uint8Array(byteFile as ArrayBuffer)
  //   const response = await invoke("store_foto_perfil", { image: Array.from(content) })
  //   console.log(response)
  //   setNuevoEmpleado({
  //     ...nuevoEmpleado,
  //     ["foto_perfil"]: content 
  //   })
  // }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const response = await invoke("store_empleado", { nuevoEmpleado })
    alert(response)
  }

  return (
    <div className="reportForm-container">
      <form className="report" onSubmit={onSubmit}>
        <div className="input_container">
          <label htmlFor="numero_empleado">N° de empleado:</label>
          <input type="number" id="numero_empleado" name="numero_empleado" onChange={handleChange} placeholder="Número de empleado"/>
          <select className="custom-select" name="puesto" id="puesto" onChange={handleChange}>
            <option value="0">Puesto:</option>
            <option value="admin">Administrador</option>
            <option value="jefe">Jefe de Departamento</option>
            <option value="auxiliar">Auxiliar Administrativo</option>
            <option value="gerente">Gerente</option>
          </select>
        </div>
        <div className="input_container">
          <label htmlFor="nombre">Nombre completo:</label>
          <input type="text" name="nombre" onChange={handleChange} placeholder="Nombre" />
          <select className="custom-select" name="departamento" id="departamento" onChange={handleChange}>
            <option value="0">Departamento:</option>
            <option value="SISTEMAS">Sistemas</option>
            <option value="ALCA">Alcantarillado</option>
            <option value="AP">Agua Potable</option>
            <option value="CONST">Contruccción</option>
            <option value="Pipas">Pipas</option>
          </select>
        </div>
        <div className="input_container">
          <label htmlFor="password">Nueva contraseña:</label>
          <input type="password" name="password_hash" onChange={handleChange} placeholder="Contraseña"/>
        </div>
        <button type="submit">Guardar</button>
      </form>
    </div>
  )
}
