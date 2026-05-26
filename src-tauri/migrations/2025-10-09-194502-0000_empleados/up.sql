CREATE TABLE empleados (
  id INT AUTO_INCREMENT PRIMARY KEY,
  numero_empleado INT NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  puesto VARCHAR(100) NOT NULL,
  departamento VARCHAR(100) NOT NULL,
  password_hash VARCHAR(500) NOT NULL,
  ultima_conexion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  estado_conexion BOOLEAN DEFAULT FALSE
);