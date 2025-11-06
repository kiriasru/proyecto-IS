# Sistema de Control de Temperatura y Nivel de Agua

## 📋 Descripción del Proyecto

Sistema automático de monitoreo y control de nivel de agua y temperatura dentro de un contenedor cilíndrico, desarrollado con React y MySQL.

**Trabajo Grupal 1 - Ingeniería de Software T52**

### Integrantes:
- Brandon Francisco Sauceda Barahona
- Fabricio Obed Garcia Martinez - T32421004
- Kevin Aaron Irias Ruiz - T32511161
- Luis Fernando Lanza Amador - T32411207

---

## 🚀 Instalación y Configuración

### Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

1. **Node.js** (versión 14 o superior)
   - Descargar desde: https://nodejs.org/
   - Verificar instalación: `node --version`

2. **MySQL** (versión 5.7 o superior)
   - Descargar desde: https://dev.mysql.com/downloads/installer/
   - O usar XAMPP: https://www.apachefriends.org/

3. **Git** (opcional)
   - Descargar desde: https://git-scm.com/

---

## 📦 Instalación Paso a Paso

### PASO 1: Configurar la Base de Datos MySQL

1. **Iniciar MySQL**
   - Si usas XAMPP: Abre XAMPP Control Panel y presiona "Start" en MySQL
   - Si usas MySQL Workbench: Inicia el servicio

2. **Crear la Base de Datos**
   
   Opción A - Desde MySQL Command Line:
   ```bash
   mysql -u root -p
   ```
   (Presiona Enter si no tienes contraseña, o ingresa tu contraseña)

   Opción B - Desde phpMyAdmin (XAMPP):
   - Abre http://localhost/phpmyadmin en tu navegador
   - Haz clic en la pestaña "SQL"

3. **Ejecutar el Script de la Base de Datos**
   
   Copia y pega el contenido del archivo `backend/database/schema.sql`:
   
   ```sql
   CREATE DATABASE IF NOT EXISTS water_control_system;
   USE water_control_system;

   CREATE TABLE IF NOT EXISTS configuracion (
     id INT PRIMARY KEY AUTO_INCREMENT,
     temperatura_deseada DECIMAL(5,2) DEFAULT 25.0,
     nivel_minimo DECIMAL(5,2) DEFAULT 20.0,
     nivel_maximo DECIMAL(5,2) DEFAULT 80.0,
     altura_tanque DECIMAL(10,2) DEFAULT 100.0,
     radio_tanque DECIMAL(10,2) DEFAULT 30.0,
     fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
   );

   CREATE TABLE IF NOT EXISTS lecturas (
     id INT PRIMARY KEY AUTO_INCREMENT,
     nivel_actual DECIMAL(5,2) NOT NULL,
     temperatura_actual DECIMAL(5,2) NOT NULL,
     fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

   CREATE TABLE IF NOT EXISTS acciones (
     id INT PRIMARY KEY AUTO_INCREMENT,
     tipo_accion VARCHAR(100) NOT NULL,
     descripcion TEXT,
     estado VARCHAR(50),
     fecha_accion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

   INSERT INTO configuracion (temperatura_deseada, nivel_minimo, nivel_maximo, altura_tanque, radio_tanque) 
   VALUES (25.0, 20.0, 80.0, 100.0, 30.0);
   ```

4. **Verificar que la base de datos se creó correctamente**
   ```sql
   SHOW DATABASES;
   USE water_control_system;
   SHOW TABLES;
   ```

---

### PASO 2: Configurar el Backend (Servidor Node.js)

1. **Abrir una terminal en la carpeta del backend**
   ```bash
   cd backend
   ```

2. **Instalar las dependencias de Node.js**
   ```bash
   npm install
   ```
   
   Esto instalará:
   - express (servidor web)
   - mysql2 (conexión a MySQL)
   - cors (permitir comunicación entre frontend y backend)
   - dotenv (manejo de variables de entorno)

3. **Configurar las credenciales de MySQL**
   
   Edita el archivo `backend/.env`:
   ```
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=water_control_system
   ```
   
   **IMPORTANTE:** 
   - Si tu MySQL tiene contraseña, agrégala en `DB_PASSWORD=tu_contraseña`
   - Si usas otro usuario, cámbialo en `DB_USER=tu_usuario`

4. **Iniciar el servidor backend**
   ```bash
   npm start
   ```
   
   Deberías ver el mensaje:
   ```
   Servidor backend corriendo en http://localhost:5000
   ```

   **¡NO CIERRES ESTA TERMINAL!** El servidor debe estar corriendo.

---

### PASO 3: Configurar el Frontend (Aplicación React)

1. **Abrir una NUEVA terminal** (deja la del backend corriendo)

2. **Navegar a la carpeta del frontend**
   ```bash
   cd frontend
   ```

3. **Instalar las dependencias de React**
   ```bash
   npm install
   ```
   
   Esto puede tardar unos minutos. Instalará:
   - react y react-dom
   - axios (para comunicarse con el backend)
   - react-scripts (herramientas de desarrollo)

4. **Iniciar la aplicación React**
   ```bash
   npm start
   ```
   
   Esto abrirá automáticamente tu navegador en:
   ```
   http://localhost:3000
   ```

---

## 🎯 Uso del Sistema

### Interfaz Principal

La aplicación se divide en dos paneles:

**Panel Izquierdo - Visualización del Tanque:**
- Muestra el cilindro con el nivel de agua en tiempo real
- Indica la temperatura con colores (azul=frío, rojo=caliente)
- Visualiza el estado de las válvulas (abiertas/cerradas)
- Muestra la resistencia de calentamiento

**Panel Derecho - Controles:**
- **Estado del Sistema:** Indicadores de válvulas y resistencia
- **Configuración:** Ajustar temperatura deseada y niveles mín/máx
- **Control Manual:** Botones para abrir/cerrar válvulas y resistencia
- **Historial:** Tabla con lecturas y acciones registradas

### Funcionalidades

1. **Control Automático:**
   - El sistema mantiene el nivel entre el mínimo y máximo configurado
   - Regula la temperatura automáticamente
   - Protege la resistencia cuando el nivel es muy bajo

2. **Configuración:**
   - Haz clic en "✏️ Editar"
   - Ajusta los parámetros deseados
   - Presiona "✅ Guardar" para aplicar cambios

3. **Control Manual:**
   - Usa los botones para controlar manualmente las válvulas
   - Nota: El sistema automático puede sobrescribir acciones manuales

4. **Historial:**
   - Pestaña "Lecturas": Ver histórico de nivel y temperatura
   - Pestaña "Acciones": Ver registro de operaciones del sistema

---

## 🔧 Solución de Problemas

### Error: "Error de conexión con el servidor"

**Causa:** El backend no está corriendo o hay un problema de conexión.

**Solución:**
1. Verifica que el servidor backend esté corriendo (terminal con `npm start`)
2. Asegúrate de que muestre: "Servidor backend corriendo en http://localhost:5000"
3. Si no está corriendo, ejecuta nuevamente:
   ```bash
   cd backend
   npm start
   ```

---

### Error: "Error al obtener configuración" o "Error 500"

**Causa:** Problema con la conexión a MySQL.

**Solución:**
1. Verifica que MySQL esté corriendo
   - En XAMPP: El botón "MySQL" debe estar verde
   - O ejecuta: `mysql -u root -p` para verificar acceso

2. Revisa las credenciales en `backend/.env`:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=tu_contraseña_si_tienes
   DB_NAME=water_control_system
   ```

3. Verifica que la base de datos exista:
   ```sql
   SHOW DATABASES;
   ```

---

### Error: "npm: command not found"

**Causa:** Node.js no está instalado o no está en el PATH.

**Solución:**
1. Descarga e instala Node.js desde https://nodejs.org/
2. Reinicia la terminal después de instalar
3. Verifica: `node --version` y `npm --version`

---

### El puerto 3000 o 5000 ya está en uso

**Solución:**

Para el frontend (puerto 3000):
- Presiona `Ctrl+C` en la terminal del frontend
- Ejecuta nuevamente `npm start`
- Si pregunta, presiona `Y` para usar otro puerto

Para el backend (puerto 5000):
- Edita `backend/.env` y cambia `PORT=5000` a otro puerto (ej: `PORT=5001`)
- Reinicia el servidor backend

---

### La página está en blanco

**Solución:**
1. Abre la consola del navegador (F12)
2. Busca errores en la pestaña "Console"
3. Si hay errores de CORS, asegúrate de que:
   - El backend esté corriendo en http://localhost:5000
   - El frontend esté corriendo en http://localhost:3000

---

## 📁 Estructura del Proyecto

```
proyecto/
├── backend/                # Servidor Node.js + Express
│   ├── config/
│   │   └── database.js    # Configuración de MySQL
│   ├── database/
│   │   └── schema.sql     # Script de creación de BD
│   ├── .env               # Variables de entorno
│   ├── server.js          # Servidor principal
│   └── package.json       # Dependencias del backend
│
└── frontend/              # Aplicación React
    ├── public/
    │   └── index.html     # HTML principal
    ├── src/
    │   ├── components/    # Componentes React
    │   │   ├── TanqueVisual.js
    │   │   ├── TanqueVisual.css
    │   │   ├── PanelControl.js
    │   │   ├── PanelControl.css
    │   │   ├── Historial.js
    │   │   └── Historial.css
    │   ├── App.js         # Componente principal
    │   ├── App.css
    │   ├── index.js       # Punto de entrada
    │   └── index.css
    └── package.json       # Dependencias del frontend
```

---

## 🌟 Características Implementadas

✅ Visualización gráfica del tanque cilíndrico  
✅ Animaciones de llenado/vaciado en tiempo real  
✅ Control automático de nivel de agua  
✅ Control automático de temperatura  
✅ Protección de la resistencia (no funciona con nivel bajo)  
✅ Panel de configuración editable  
✅ Control manual de válvulas y resistencia  
✅ Registro de lecturas en base de datos MySQL  
✅ Registro de acciones del sistema  
✅ Historial visualizable desde la interfaz  
✅ Indicadores visuales de estado  
✅ Interfaz responsive y amigable  

---

## 📊 API Endpoints

El backend expone los siguientes endpoints:

### GET `/api/test`
Verifica que el servidor esté funcionando.

### GET `/api/configuracion`
Obtiene la configuración actual del sistema.

### PUT `/api/configuracion`
Actualiza la configuración del sistema.

### GET `/api/estado`
Obtiene el estado actual (nivel, temperatura, válvulas, resistencia).

### POST `/api/control/valvula`
Controla una válvula manualmente.
```json
{
  "tipo": "entrada", // o "salida"
  "accion": true     // true=abrir, false=cerrar
}
```

### POST `/api/control/resistencia`
Controla la resistencia manualmente.
```json
{
  "accion": true  // true=encender, false=apagar
}
```

### GET `/api/historial/lecturas`
Obtiene las últimas 50 lecturas de sensores.

### GET `/api/historial/acciones`
Obtiene las últimas 50 acciones del sistema.

---

## 🎓 Tecnologías Utilizadas

### Backend:
- **Node.js**: Entorno de ejecución de JavaScript
- **Express.js**: Framework para crear el servidor web
- **MySQL2**: Driver para conectar con MySQL
- **CORS**: Middleware para permitir peticiones del frontend
- **dotenv**: Manejo de variables de entorno

### Frontend:
- **React**: Biblioteca para interfaces de usuario
- **Axios**: Cliente HTTP para consumir la API
- **CSS3**: Estilos y animaciones

### Base de Datos:
- **MySQL**: Sistema de gestión de bases de datos

---

## 📝 Notas Importantes

- El sistema simula sensores de manera automática
- Los valores se actualizan cada 2 segundos
- El control automático tiene prioridad sobre el manual
- Todos los cambios se registran en la base de datos
- La resistencia no funciona si el nivel es menor al 10%

---

## 🆘 Soporte

Si tienes problemas durante la instalación o ejecución:

1. Verifica que todos los requisitos previos estén instalados
2. Revisa la sección de "Solución de Problemas"
3. Asegúrate de que ambos servidores (backend y frontend) estén corriendo
4. Verifica la consola del navegador (F12) en busca de errores
5. Revisa los logs en las terminales del backend y frontend

---

## ✅ Checklist de Instalación

- [ ] Node.js instalado y funcionando
- [ ] MySQL instalado y corriendo
- [ ] Base de datos `water_control_system` creada
- [ ] Tablas creadas con el script SQL
- [ ] Dependencias del backend instaladas (`npm install` en /backend)
- [ ] Archivo `.env` configurado con credenciales correctas
- [ ] Servidor backend corriendo (puerto 5000)
- [ ] Dependencias del frontend instaladas (`npm install` en /frontend)
- [ ] Aplicación React corriendo (puerto 3000)
- [ ] Navegador abierto en http://localhost:3000
- [ ] Sin errores de conexión en la interfaz

---

## 📅 Fecha de Entrega

**06/11/2025**

---

## 🎉 ¡Listo!

Si todo está configurado correctamente, deberías ver:

1. Terminal 1 (Backend): "Servidor backend corriendo en http://localhost:5000"
2. Terminal 2 (Frontend): La aplicación React compilándose
3. Navegador: La interfaz del sistema en http://localhost:3000
4. Tanque visualizándose con nivel y temperatura
5. Datos actualizándose automáticamente cada 2 segundos

**¡Tu sistema está funcionando! 🚀**
