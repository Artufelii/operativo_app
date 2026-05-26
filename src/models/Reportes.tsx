export interface Usuario {
  id: number,
  usuario: string,
  direccion: string,
  colonia: string,
  telefono: string,
  servicio: string,
  departamento: string,
  observaciones?: string,
  fecha_registro?: Date,
  atendido?: boolean,
  creado_por: number,
}