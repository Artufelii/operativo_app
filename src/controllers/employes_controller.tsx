import { invoke } from "@tauri-apps/api/core"
import { Empleado } from "../models"

export default class EmployesController {
  async index(): Promise<Empleado[]> {
    const response: Empleado[] =  await invoke("index_empleados")
    return response
  }

  async count(): Promise<number> {
    const response: number = await invoke("count_empleados")
    return response
  }

  async store(nuevoEmpleado: any): Promise<string> {
    const response: string = await invoke("store_reporte", { nuevoEmpleado })
    return response
  }

  async show(empleadoId: number): Promise<Empleado> {
    const response: Empleado = await invoke("show_empleado", { empleadoId })
    return response
  }

  async update(actualizaciones: Empleado): Promise<string> {
    const response: string = await invoke("update_empleado", { actualizaciones })
    return response
  }

  async delete(empleadoId: number): Promise<string> {
    const response: string = await invoke("delete_empleado", { empleadoId })
    return response
  }
}