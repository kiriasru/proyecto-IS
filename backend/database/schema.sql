-- Crear base de datos
CREATE DATABASE IF NOT EXISTS water_control_system;
USE water_control_system;

-- Tabla de configuración del sistema
CREATE TABLE IF NOT EXISTS configuracion (
  id INT PRIMARY KEY AUTO_INCREMENT,
  temperatura_deseada DECIMAL(5,2) DEFAULT 24.0,
  nivel_minimo DECIMAL(5,2) DEFAULT 20.0,
  nivel_maximo DECIMAL(5,2) DEFAULT 80.0,
  altura_tanque DECIMAL(10,2) DEFAULT 100.0,
  radio_tanque DECIMAL(10,2) DEFAULT 30.0,
  fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de lecturas de sensores
CREATE TABLE IF NOT EXISTS lecturas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nivel_actual DECIMAL(5,2) NOT NULL,
  temperatura_actual DECIMAL(5,2) NOT NULL,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de acciones del sistema
CREATE TABLE IF NOT EXISTS acciones (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tipo_accion VARCHAR(100) NOT NULL,
  descripcion TEXT,
  estado VARCHAR(50),
  fecha_accion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar configuración inicial
INSERT INTO configuracion (temperatura_deseada, nivel_minimo, nivel_maximo, altura_tanque, radio_tanque) 
VALUES (24.0, 20.0, 80.0, 100.0, 30.0);
