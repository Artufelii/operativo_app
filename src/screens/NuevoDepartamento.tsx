import { useState } from "react";
import { nuevoDepartamento } from "../models";
import DepartamentosController from "../controllers/departments_controller";

export const NuevoDepartamento = () => {
  const { store } = new DepartamentosController();
  const [nuevoDepartamento, setNuevoDepartamento] = useState<nuevoDepartamento>({
    dependencia: "",
    prefijo: "",
    titular: ""
  });

  const onSubmit = async(e: React.FormEvent) => {
    e.preventDefault();
    const response = await store(nuevoDepartamento)
    alert(response)
  }

  const hancleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNuevoDepartamento({
      ...nuevoDepartamento,
      [e.target.id]: e.target.value
    })
  }

  return (
    <form onSubmit={onSubmit}>
      <div>
        <label htmlFor="dependencia">Dependencia</label>
        <input type="text" placeholder="Dependencia" id="dependencia" name="dependencia" onChange={hancleChange} />
      </div>
      <div>
        <label htmlFor="prefijo">Prefijo</label>
        <input type="text" placeholder="Prefijo" id="prefijo" name="prefijo" onChange={hancleChange} />
      </div>
      <div>
        <label htmlFor="titular">Titular</label>
        <input type="text" placeholder="Titular" id="titular" name="titular" onChange={hancleChange} />
      </div>
      <button type="submit">Guardar</button>
    </form>
  )
}
