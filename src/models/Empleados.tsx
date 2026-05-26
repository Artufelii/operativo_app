import { Usuario } from "./Reportes";

export interface Empleado {
  id: number,
  numero_empleado: number,
  nombre: string,
  puesto: string,
  departamento: string,
  ultima_conexion?: Date,
  estado_conexion: boolean,
  // foto_perfil?: Uint8Array,
  usuarios: Usuario[]
}