export const Departamentos = {
  "Sistemas": "SISTEMAS",
  "Alcantarillado": "ALCA",
  "Agua Potable": "AP",
  "Construccion": "CONST",
  "Pipas": "PIPA"
}

export interface Departamento {
  id: number;
  dependencia: string;
  prefijo: string;
  titular: string;
  created_at: Date;
}

export interface nuevoDepartamento {
  dependencia: string;
  prefijo: string;
  titular: string;
}
