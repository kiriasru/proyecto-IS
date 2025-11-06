# 🗄️ COMANDOS ÚTILES DE MYSQL

Este archivo contiene comandos útiles para trabajar con la base de datos del proyecto.

---

## 📋 COMANDOS BÁSICOS

### Conectar a MySQL desde terminal

```bash
mysql -u root -p
```

Si no tienes contraseña (XAMPP por defecto):
```bash
mysql -u root
```

---

## 🔍 VERIFICAR LA BASE DE DATOS

### Ver todas las bases de datos
```sql
SHOW DATABASES;
```

### Usar la base de datos del proyecto
```sql
USE water_control_system;
```

### Ver todas las tablas
```sql
SHOW TABLES;
```

### Ver la estructura de una tabla
```sql
DESCRIBE configuracion;
DESCRIBE lecturas;
DESCRIBE acciones;
```

---

## 📊 CONSULTAR DATOS

### Ver configuración actual
```sql
SELECT * FROM configuracion;
```

### Ver últimas 10 lecturas
```sql
SELECT * FROM lecturas 
ORDER BY fecha_registro DESC 
LIMIT 10;
```

### Ver últimas 10 acciones
```sql
SELECT * FROM acciones 
ORDER BY fecha_accion DESC 
LIMIT 10;
```

### Contar cuántas lecturas hay
```sql
SELECT COUNT(*) as total_lecturas FROM lecturas;
```

### Ver lecturas de hoy
```sql
SELECT * FROM lecturas 
WHERE DATE(fecha_registro) = CURDATE()
ORDER BY fecha_registro DESC;
```

### Ver lecturas de las últimas 24 horas
```sql
SELECT * FROM lecturas 
WHERE fecha_registro >= DATE_SUB(NOW(), INTERVAL 24 HOUR)
ORDER BY fecha_registro DESC;
```

### Temperatura promedio del día
```sql
SELECT AVG(temperatura_actual) as temperatura_promedio,
       MIN(temperatura_actual) as temperatura_minima,
       MAX(temperatura_actual) as temperatura_maxima
FROM lecturas 
WHERE DATE(fecha_registro) = CURDATE();
```

### Nivel promedio del día
```sql
SELECT AVG(nivel_actual) as nivel_promedio,
       MIN(nivel_actual) as nivel_minimo,
       MAX(nivel_actual) as nivel_maximo
FROM lecturas 
WHERE DATE(fecha_registro) = CURDATE();
```

---

## 📈 CONSULTAS AVANZADAS

### Lecturas por hora del día actual
```sql
SELECT HOUR(fecha_registro) as hora,
       AVG(nivel_actual) as nivel_promedio,
       AVG(temperatura_actual) as temperatura_promedio,
       COUNT(*) as total_lecturas
FROM lecturas 
WHERE DATE(fecha_registro) = CURDATE()
GROUP BY HOUR(fecha_registro)
ORDER BY hora;
```

### Acciones más frecuentes
```sql
SELECT tipo_accion, COUNT(*) as veces
FROM acciones
GROUP BY tipo_accion
ORDER BY veces DESC;
```

### Últimas veces que se abrió una válvula
```sql
SELECT * FROM acciones 
WHERE tipo_accion LIKE '%VALVULA%' 
  AND estado = 'ABIERTA'
ORDER BY fecha_accion DESC 
LIMIT 10;
```

### Tiempo que la resistencia ha estado encendida hoy
```sql
SELECT COUNT(*) * 2 as segundos_aproximados,
       (COUNT(*) * 2) / 60 as minutos_aproximados
FROM acciones
WHERE tipo_accion = 'RESISTENCIA' 
  AND estado = 'ENCENDIDA'
  AND DATE(fecha_accion) = CURDATE();
```

---

## ✏️ MODIFICAR DATOS

### Actualizar la configuración
```sql
UPDATE configuracion 
SET temperatura_deseada = 30.0, 
    nivel_minimo = 25.0, 
    nivel_maximo = 85.0 
WHERE id = 1;
```

### Resetear la configuración a valores por defecto
```sql
UPDATE configuracion 
SET temperatura_deseada = 25.0,
    nivel_minimo = 20.0,
    nivel_maximo = 80.0,
    altura_tanque = 100.0,
    radio_tanque = 30.0
WHERE id = 1;
```

---

## 🗑️ BORRAR DATOS

### Borrar todas las lecturas
```sql
DELETE FROM lecturas;
```

### Borrar todas las acciones
```sql
DELETE FROM acciones;
```

### Borrar lecturas de hace más de 7 días
```sql
DELETE FROM lecturas 
WHERE fecha_registro < DATE_SUB(NOW(), INTERVAL 7 DAY);
```

### Borrar lecturas de hace más de 30 días
```sql
DELETE FROM lecturas 
WHERE fecha_registro < DATE_SUB(NOW(), INTERVAL 30 DAY);
```

### Borrar solo lecturas específicas (por ID)
```sql
DELETE FROM lecturas WHERE id > 1000;
```

---

## 🔄 REINICIAR TABLAS

### Vaciar una tabla completamente (CUIDADO)
```sql
TRUNCATE TABLE lecturas;
TRUNCATE TABLE acciones;
```

**NOTA:** TRUNCATE es más rápido que DELETE, pero no se puede deshacer.

---

## 💾 RESPALDOS Y EXPORTACIÓN

### Exportar datos a CSV (desde phpMyAdmin)
1. Selecciona la tabla
2. Haz clic en "Exportar"
3. Elige formato "CSV"
4. Descarga el archivo

### Respaldar base de datos completa (desde terminal)
```bash
mysqldump -u root -p water_control_system > respaldo.sql
```

### Restaurar desde respaldo
```bash
mysql -u root -p water_control_system < respaldo.sql
```

---

## 📅 MANTENIMIENTO AUTOMÁTICO

### Crear evento para limpiar datos antiguos automáticamente
```sql
-- Primero, activar el planificador de eventos
SET GLOBAL event_scheduler = ON;

-- Crear evento que limpia lecturas de hace más de 30 días
CREATE EVENT IF NOT EXISTS limpiar_lecturas_viejas
ON SCHEDULE EVERY 1 DAY
STARTS CURRENT_DATE + INTERVAL 1 DAY
DO
  DELETE FROM lecturas 
  WHERE fecha_registro < DATE_SUB(NOW(), INTERVAL 30 DAY);

-- Crear evento que limpia acciones de hace más de 60 días
CREATE EVENT IF NOT EXISTS limpiar_acciones_viejas
ON SCHEDULE EVERY 1 DAY
STARTS CURRENT_DATE + INTERVAL 1 DAY
DO
  DELETE FROM acciones 
  WHERE fecha_accion < DATE_SUB(NOW(), INTERVAL 60 DAY);
```

### Ver eventos activos
```sql
SHOW EVENTS;
```

### Desactivar un evento
```sql
ALTER EVENT limpiar_lecturas_viejas DISABLE;
```

### Activar un evento
```sql
ALTER EVENT limpiar_lecturas_viejas ENABLE;
```

### Eliminar un evento
```sql
DROP EVENT IF EXISTS limpiar_lecturas_viejas;
```

---

## 🔐 SEGURIDAD Y USUARIOS

### Crear un usuario específico para la aplicación
```sql
CREATE USER 'water_app'@'localhost' IDENTIFIED BY 'password123';
```

### Dar permisos solo a la base de datos del proyecto
```sql
GRANT SELECT, INSERT, UPDATE, DELETE 
ON water_control_system.* 
TO 'water_app'@'localhost';
```

### Aplicar cambios
```sql
FLUSH PRIVILEGES;
```

### Cambiar la contraseña de un usuario
```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY 'nueva_password';
```

---

## 📊 ESTADÍSTICAS Y ANÁLISIS

### Tamaño de las tablas
```sql
SELECT 
    table_name AS 'Tabla',
    ROUND(((data_length + index_length) / 1024 / 1024), 2) AS 'Tamaño (MB)'
FROM information_schema.TABLES
WHERE table_schema = 'water_control_system'
ORDER BY (data_length + index_length) DESC;
```

### Número de registros por tabla
```sql
SELECT 'lecturas' as tabla, COUNT(*) as registros FROM lecturas
UNION ALL
SELECT 'acciones' as tabla, COUNT(*) as registros FROM acciones
UNION ALL
SELECT 'configuracion' as tabla, COUNT(*) as registros FROM configuracion;
```

### Estadísticas generales del sistema
```sql
SELECT 
    (SELECT COUNT(*) FROM lecturas) as total_lecturas,
    (SELECT COUNT(*) FROM acciones) as total_acciones,
    (SELECT AVG(temperatura_actual) FROM lecturas WHERE DATE(fecha_registro) = CURDATE()) as temp_promedio_hoy,
    (SELECT AVG(nivel_actual) FROM lecturas WHERE DATE(fecha_registro) = CURDATE()) as nivel_promedio_hoy;
```

---

## 🐛 DEBUGGING Y SOLUCIÓN DE PROBLEMAS

### Ver si hay conexiones activas
```sql
SHOW PROCESSLIST;
```

### Ver variables del servidor
```sql
SHOW VARIABLES LIKE 'max_connections';
SHOW VARIABLES LIKE 'wait_timeout';
```

### Ver el estado del servidor
```sql
SHOW STATUS;
```

### Ver últimos errores (si los hay)
```sql
SHOW ERRORS;
SHOW WARNINGS;
```

---

## 🔄 RESETEAR TODO EL PROYECTO

Si quieres empezar de cero:

```sql
-- Borrar la base de datos
DROP DATABASE IF EXISTS water_control_system;

-- Volver a crearla y usar
CREATE DATABASE water_control_system;
USE water_control_system;

-- Ejecutar el schema.sql completo de nuevo
-- (Copia y pega el contenido del archivo backend/database/schema.sql)
```

---

## 💡 TIPS Y MEJORES PRÁCTICAS

### 1. Siempre hacer respaldo antes de borrar
```sql
-- Respaldar antes de limpiar
CREATE TABLE lecturas_respaldo AS SELECT * FROM lecturas;

-- Si algo sale mal, restaurar
INSERT INTO lecturas SELECT * FROM lecturas_respaldo;

-- Cuando estés seguro, borrar el respaldo
DROP TABLE lecturas_respaldo;
```

### 2. Usar transacciones para cambios importantes
```sql
START TRANSACTION;

-- Tus cambios aquí
DELETE FROM lecturas WHERE id > 1000;

-- Si todo está bien
COMMIT;

-- Si algo salió mal
-- ROLLBACK;
```

### 3. Verificar antes de borrar
```sql
-- Primero VER qué se va a borrar
SELECT * FROM lecturas 
WHERE fecha_registro < DATE_SUB(NOW(), INTERVAL 7 DAY);

-- Si está bien, entonces borrar
DELETE FROM lecturas 
WHERE fecha_registro < DATE_SUB(NOW(), INTERVAL 7 DAY);
```

---

## 📝 NOTAS IMPORTANTES

- **Siempre** haz respaldos antes de borrar datos
- **Verifica** las consultas con SELECT antes de usar DELETE o UPDATE
- **Ten cuidado** con TRUNCATE y DROP (no se pueden deshacer)
- **Usa transacciones** para operaciones críticas
- **Programa limpiezas** automáticas para no quedarte sin espacio

---

## 🆘 AYUDA RÁPIDA

### ¿Olvidaste la contraseña de root?

En XAMPP, puedes resetearla:

1. Para el servicio MySQL
2. Edita el archivo `my.ini`
3. Agrega `skip-grant-tables` bajo `[mysqld]`
4. Reinicia MySQL
5. Conecta sin contraseña y cámbiala
6. Quita `skip-grant-tables` y reinicia de nuevo

### ¿La base de datos no responde?

```sql
-- Ver procesos que están bloqueando
SHOW PROCESSLIST;

-- Matar un proceso específico (reemplaza X con el ID)
KILL X;
```

---

**¡Estos comandos te ayudarán a administrar la base de datos del proyecto!** 🗄️
