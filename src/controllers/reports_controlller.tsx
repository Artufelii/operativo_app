import { invoke } from "@tauri-apps/api/core"
import { Usuario } from "../models"

export default class ReportsController {

  async index(offset: number, limit: number): Promise<Usuario[]> {
    const response: Usuario[] =  await invoke("index_reportes", { offset, limit })
    return response
  }

  async count(): Promise<number> {
    const response: number = await invoke("count_reportes")
    return response
  }

  async store(nuevoUsuario: any): Promise<string> {
    const response: string = await invoke("store_reporte", { nuevoUsuario })
    return response
  }

  async show(usuarioId: number): Promise<Usuario> {
    const response: Usuario = await invoke("show_reporte", { usuarioId })
    return response
  }

  async update(actualizaciones: Usuario): Promise<string> {
    const response: string = await invoke("update_reporte", { actualizaciones })
    return response
  }

  async search_by_id(searchId: number): Promise<Usuario[]> {
    const response: Usuario[] = await invoke("search_reporte_by_id", { searchId })
    return response
  }

  async search(search: string): Promise<Usuario[]> {
    const response: Usuario[] = await invoke("search_reporte", { search })
    return response
  }

}