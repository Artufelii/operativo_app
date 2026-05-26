CREATE TABLE usuarios (
  id INTEGER AUTO_INCREMENT PRIMARY KEY,
  usuario VARCHAR(255) NOT NULL,
  direccion VARCHAR(255) NOT NULL,
  colonia VARCHAR(255) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  servicio VARCHAR(255) NOT NULL,
  departamento VARCHAR(255) NOT NULL,
  observaciones TEXT,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atendido BOOLEAN DEFAULT FALSE,
  creado_por INTEGER NOT NULL,
  FOREIGN KEY (creado_por) REFERENCES empleados(id)
)