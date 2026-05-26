import { invoke } from "@tauri-apps/api/core";
import { Departamento, nuevoDepartamento } from "../models";

export default class DepartamentosController {
  async index(){
    const response: Departamento[] = await invoke("index_departamentos")
    return response
  }

  async store(nuevoDepartamento: nuevoDepartamento){
    const response: Departamento = await invoke("store_departamento", { nuevoDepartamento })
    return response
  }
}