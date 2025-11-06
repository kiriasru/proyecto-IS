#  EMPIEZA AQUÍ - PRIMEROS PASOS

## ¡Bienvenido al Sistema de Control de Temperatura y Nivel de Agua!

Este documento te guiará paso a paso para ejecutar el proyecto **lo más rápido posible**.

---

## ANTES DE EMPEZAR - LEE ESTO

Tienes varios archivos de documentación. Aquí te digo cuándo usar cada uno:

1. **LEEME_PRIMERO.md** (este archivo) ← 👈 **EMPIEZA AQUÍ**
2. **INSTALACION_RAPIDA.md** ← Guía express si tienes prisa
3. **README.md** ← Documentación completa y detallada
4. **GUIA_VISUAL.md** ← Guía con capturas e imágenes explicativas
5. **FAQ.md** ← Preguntas frecuentes y solución de problemas

---

## ⏱️ ¿CUÁNTO TIEMPO TOMARÁ?

- **Primera instalación:** 15-20 minutos
- **Arrancar el proyecto (después):** 1-2 minutos
- **Navegar y probar:** 5 minutos

**Total la primera vez:** ~30 minutos

---

## ✅ LISTA DE VERIFICACIÓN PRE-INSTALACIÓN

Antes de comenzar, asegúrate de tener:

- [ ] **Node.js instalado** - Descarga: https://nodejs.org/
- [ ] **MySQL instalado y corriendo** - XAMPP o MySQL Server
- [ ] **Conexión a internet** (solo para la instalación)
- [ ] **Espacio en disco:** ~500 MB libres
- [ ] **Una terminal** (CMD, PowerShell, Git Bash)

---

## 🎯 RUTA RÁPIDA (SI TIENES TODO INSTALADO)

Si ya tienes Node.js y MySQL instalados:

1. **Haz doble clic en:** `instalar-dependencias.bat`
2. **Configura MySQL:** Ejecuta el archivo `backend/database/schema.sql` en phpMyAdmin
3. **Edita credenciales:** Abre `backend/.env` y ajusta la contraseña de MySQL si es necesario
4. **Haz doble clic en:** `iniciar-proyecto.bat`
5. **¡Listo!** El navegador se abrirá automáticamente

---

## 📖 RUTA COMPLETA (SI ES TU PRIMERA VEZ)

### PASO 1: Instalar Node.js

1. Ve a: https://nodejs.org/
2. Descarga la versión **LTS** (recomendada)
3. Ejecuta el instalador
4. Acepta todo con las opciones por defecto
5. **REINICIA TU COMPUTADORA** (importante)
6. Abre una terminal y verifica:
   ```bash
   node --version
   npm --version
   ```
   Deberías ver números de versión.

---

### PASO 2: Instalar y Configurar MySQL

**Opción A - XAMPP (Recomendado para principiantes):**

1. Descarga XAMPP: https://www.apachefriends.org/
2. Instala XAMPP
3. Abre "XAMPP Control Panel"
4. Presiona "Start" en MySQL
5. El botón debe ponerse VERDE

**Opción B - MySQL Server:**

1. Descarga MySQL: https://dev.mysql.com/downloads/installer/
2. Instala MySQL Server
3. Configura una contraseña (o déjala en blanco)
4. Asegúrate de que el servicio esté corriendo

---

### PASO 3: Crear la Base de Datos

**Con XAMPP:**

1. Abre tu navegador
2. Ve a: http://localhost/phpmyadmin
3. Haz clic en la pestaña "SQL"
4. Abre el archivo `backend/database/schema.sql` con el Bloc de notas
5. **Copia TODO el contenido** (Ctrl+A, Ctrl+C)
6. **Pégalo** en la ventana SQL de phpMyAdmin (Ctrl+V)
7. Presiona el botón "Continuar" o "Go"
8. Deberías ver mensajes verdes de éxito

---

### PASO 4: Configurar Credenciales

1. Abre el archivo: `backend/.env` con el Bloc de notas
2. Si tu MySQL **NO tiene contraseña** (XAMPP por defecto), déjalo así:
   ```
   DB_PASSWORD=
   ```
3. Si tu MySQL **SÍ tiene contraseña**, cámbialo a:
   ```
   DB_PASSWORD=tu_contraseña_aqui
   ```
4. Guarda el archivo

---

### PASO 5: Instalar Dependencias del Proyecto

**Opción Automática (Windows):**

1. Haz doble clic en: `instalar-dependencias.bat`
2. Espera a que termine (2-5 minutos)
3. Deberías ver: "Instalación completada exitosamente!"

**Opción Manual:**

Abre una terminal en la carpeta del proyecto:

```bash
# Instalar backend
cd backend
npm install

# Volver y instalar frontend
cd ..
cd frontend
npm install
```

---

### PASO 6: ¡EJECUTAR EL PROYECTO!

**Opción Automática (Windows):**

1. Haz doble clic en: `iniciar-proyecto.bat`
2. Se abrirán 2 ventanas de terminal
3. Espera 10-20 segundos
4. Tu navegador se abrirá en: http://localhost:3000

**Opción Manual:**

Abre **DOS terminales** diferentes:

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
Espera hasta ver: "Servidor backend corriendo en http://localhost:5000"

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
El navegador se abrirá automáticamente.

---

## ✅ VERIFICAR QUE FUNCIONA

Cuando veas la aplicación en el navegador, deberías ver:

1. ✅ Título: "Sistema de Control de Temperatura y Nivel de Agua"
2. ✅ Un cilindro (tanque) con agua de color azul
3. ✅ El nivel del agua subiendo/bajando
4. ✅ Temperatura mostrándose en tiempo real
5. ✅ Controles en el panel derecho
6. ✅ **SIN mensajes de error rojos**

### ¿Ves todo eso? ¡FELICIDADES! ✨

---

## ❌ SI ALGO FALLA

### 1. Error: "Error de conexión con el servidor"

→ El backend no está corriendo. Verifica la terminal del backend.

### 2. Error: "Cannot connect to MySQL"

→ MySQL no está corriendo o las credenciales en `.env` son incorrectas.

### 3. Error: "npm: command not found"

→ Node.js no está instalado correctamente. Reinstala Node.js.

### 4. La página está en blanco

→ Abre la consola del navegador (F12) y revisa errores.

**Para más soluciones:** Consulta el archivo `FAQ.md`

---

## 🎮 USANDO EL SISTEMA

### Panel de Control:

1. **Ver el tanque:** Observa cómo sube y baja el agua automáticamente
2. **Cambiar temperatura:** Haz clic en "✏️ Editar", cambia valores, presiona "✅ Guardar"
3. **Control manual:** Usa los botones para abrir/cerrar válvulas
4. **Ver historial:** Revisa las pestañas "Lecturas" y "Acciones"

### Para Detener el Sistema:

- Cierra las 2 ventanas de terminal que se abrieron
- O presiona `Ctrl+C` en cada terminal

### Para Volver a Iniciar:

- Ejecuta `iniciar-proyecto.bat` de nuevo
- O ejecuta los comandos manuales

---

## 📂 ESTRUCTURA DEL PROYECTO

```
proyecto/
│
├── backend/                    # Servidor Node.js
│   ├── config/                # Configuración
│   ├── database/              # Scripts SQL
│   ├── .env                   # Credenciales (EDITA AQUÍ)
│   ├── server.js              # Código del servidor
│   └── package.json           # Dependencias
│
├── frontend/                   # Aplicación React
│   ├── public/                # Archivos públicos
│   ├── src/                   # Código fuente
│   │   ├── components/        # Componentes React
│   │   ├── App.js             # Componente principal
│   │   └── index.js           # Punto de entrada
│   └── package.json           # Dependencias
│
├── LEEME_PRIMERO.md           # Este archivo
├── README.md                  # Documentación completa
├── INSTALACION_RAPIDA.md      # Guía express
├── GUIA_VISUAL.md             # Guía con imágenes
├── FAQ.md                     # Preguntas frecuentes
│
├── instalar-dependencias.bat  # Instalar todo automático
└── iniciar-proyecto.bat       # Ejecutar todo automático
```

---

## 🎯 OBJETIVOS DEL PROYECTO (Para tu Presentación)

Este sistema cumple con:

✅ Control automático de nivel de agua  
✅ Control automático de temperatura  
✅ Visualización en tiempo real  
✅ Interfaz amigable con React  
✅ Registro en base de datos MySQL  
✅ Historial de lecturas y acciones  
✅ Control manual de válvulas  
✅ Protección de la resistencia  
✅ Configuración editable  
✅ Alertas visuales  

---

## 📊 TECNOLOGÍAS USADAS

- **Frontend:** React 18, CSS3, Axios
- **Backend:** Node.js, Express.js
- **Base de Datos:** MySQL
- **Arquitectura:** REST API
- **Modelo:** Cliente-Servidor

---

## 🎓 PARA LA ENTREGA

### Archivos importantes para presentar:

1. **Código fuente:** Todo está en las carpetas `backend/` y `frontend/`
2. **Base de datos:** Script en `backend/database/schema.sql`
3. **Documentación:** Los archivos `.md` (README, etc.)
4. **Capturas:** Toma screenshots del sistema funcionando
5. **Video demo:** Graba 2-3 minutos mostrando las funcionalidades

### Puntos clave para la presentación:

- Muestra el tanque llenándose/vaciándose
- Demuestra el control de temperatura
- Enseña el historial de datos
- Explica cómo funciona la base de datos
- Habla sobre la arquitectura cliente-servidor

---

## 💡 TIPS FINALES

1. **Prueba todo ANTES** de la presentación
2. **Ten las terminales abiertas** durante la demo
3. **Prepara datos** en la base de datos con anticipación
4. **Practica** la navegación en la interfaz
5. **Ten un plan B** (capturas de pantalla o video) por si falla algo

---

## 🆘 AYUDA RÁPIDA

- **No funciona nada:** Lee `GUIA_VISUAL.md`
- **Error específico:** Busca en `FAQ.md`
- **Quiero personalizar:** Lee `README.md`
- **Tengo prisa:** Lee `INSTALACION_RAPIDA.md`

---

## ✨ ¡BUENA SUERTE CON TU PROYECTO!

Recuerda:

1. Sigue los pasos EN ORDEN
2. No te saltes la configuración de MySQL
3. Verifica que ambos servidores estén corriendo
4. Revisa la documentación si tienes dudas

**¡Mucho éxito con tu entrega! 🎊**

---

### Integrantes del Proyecto:

- Brandon Francisco Sauceda Barahona
- Fabricio Obed Garcia Martinez - T32421004
- Kevin Aaron Irias Ruiz - T32511161
- Luis Fernando Lanza Amador - T32411207

**Curso:** Ingeniería de Software - T52  
**Fecha:** 06/11/2025  
**Proyecto:** Sistema Medidor y Controlador de Temperatura y Nivel de Agua
