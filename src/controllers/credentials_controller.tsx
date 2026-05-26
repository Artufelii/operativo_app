import { invoke } from "@tauri-apps/api/core"

interface Claims {
  numero_empleado: number,
  nombre: string,
  puesto: string,
  exp: number 
}

export default class CredentialsController {
  async verifyToken(token: string | null) {
    if(!token) return null
    const verified = await invoke("verify_token", { token })
    return verified as Claims
  }

  async updateEstado(empleadoId: number, estado:Boolean) {
    const response = await invoke ("update_estado", {empleadoId, estado})
    return response 
  }
}