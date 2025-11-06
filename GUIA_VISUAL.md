# 🎯 GUÍA VISUAL - INSTALACIÓN DEL PROYECTO

## ¿QUÉ NECESITAS?

### 1. Node.js
- 🔗 https://nodejs.org/
- Descarga la versión LTS (recomendada)
- Instala con todas las opciones por defecto
- Reinicia tu computadora después de instalar

### 2. MySQL (elige UNA opción)

**Opción A - XAMPP (MÁS FÁCIL):**
- 🔗 https://www.apachefriends.org/
- Descarga e instala
- Solo necesitas MySQL, pero puedes instalar todo

**Opción B - MySQL Server:**
- 🔗 https://dev.mysql.com/downloads/installer/
- Descarga MySQL Installer
- Instala MySQL Server

---

## 📋 PASOS DE INSTALACIÓN

### PASO 1: Verificar que Node.js está instalado

Abre una terminal (CMD o PowerShell) y escribe:

```bash
node --version
```

Deberías ver algo como: `v18.17.0` o similar.

Si dice "no se reconoce el comando", Node.js no está instalado correctamente.

---

### PASO 2: Verificar que MySQL está corriendo

**Si usas XAMPP:**
1. Abre XAMPP Control Panel
2. Presiona el botón "Start" al lado de "MySQL"
3. El texto debe ponerse VERDE
4. Debe decir "Running" en el estado

**Si usas MySQL Server:**
1. Abre "Servicios" de Windows (Win + R, escribe `services.msc`)
2. Busca "MySQL" en la lista
3. Debe decir "En ejecución" o "Running"
4. Si no, haz clic derecho → Iniciar

---

### PASO 3: Crear la Base de Datos

**Si usas XAMPP:**

1. Abre tu navegador
2. Ve a: `http://localhost/phpmyadmin`
3. Haz clic en la pestaña "SQL" (arriba)
4. Abre el archivo `backend/database/schema.sql` con el Bloc de notas
5. Copia TODO el contenido
6. Pégalo en phpMyAdmin
7. Presiona el botón "Continuar" o "Go"
8. Deberías ver un mensaje verde de éxito

**Si usas MySQL Workbench:**

1. Abre MySQL Workbench
2. Conecta a tu servidor local
3. Abre el archivo `backend/database/schema.sql`
4. Presiona el rayo ⚡ para ejecutar
5. Deberías ver "Query completed successfully"

---

### PASO 4: Configurar Credenciales de MySQL

1. Ve a la carpeta `backend/`
2. Abre el archivo `.env` con el Bloc de notas
3. Si TU MySQL tiene contraseña, cámbiala:

```
DB_PASSWORD=tu_contraseña_aqui
```

Si usas XAMPP sin configurar, déjalo vacío:

```
DB_PASSWORD=
```

4. Guarda el archivo

---

### PASO 5: Instalar Dependencias

**Opción A - AUTOMÁTICA (Windows):**

1. Haz doble clic en `instalar-dependencias.bat`
2. Espera a que termine (puede tardar 2-3 minutos)
3. Cuando veas "Instalación completada exitosamente!", presiona cualquier tecla

**Opción B - MANUAL:**

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
# Instalar backend
cd backend
npm install

# Instalar frontend
cd ../frontend
npm install
```

---

### PASO 6: Ejecutar el Proyecto

**Opción A - AUTOMÁTICA (Windows):**

1. Haz doble clic en `iniciar-proyecto.bat`
2. Se abrirán 2 ventanas de terminal
3. Espera 10-15 segundos
4. Tu navegador se abrirá automáticamente en http://localhost:3000

**Opción B - MANUAL:**

Abre DOS terminales diferentes:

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

Se abrirá automáticamente el navegador.

---

## ✅ VERIFICAR QUE FUNCIONA

Cuando abras http://localhost:3000 deberías ver:

1. ✅ Un título: "Sistema de Control de Temperatura y Nivel de Agua"
2. ✅ Un cilindro (tanque) con agua azul
3. ✅ El nivel del agua moviéndose
4. ✅ Controles a la derecha
5. ✅ NO debe aparecer ningún error rojo

---

## ❌ SI ALGO SALE MAL

### Error: "No se reconoce node como comando"

**Problema:** Node.js no está instalado o no está en el PATH

**Solución:**
1. Reinstala Node.js desde https://nodejs.org/
2. Reinicia tu computadora
3. Abre una NUEVA terminal
4. Verifica con `node --version`

---

### Error: "Error de conexión con el servidor"

**Problema:** El backend no está corriendo

**Solución:**
1. Asegúrate de tener la terminal del backend abierta
2. Debe decir: "Servidor backend corriendo en http://localhost:5000"
3. Si no dice eso, presiona Ctrl+C y ejecuta `npm start` de nuevo

---

### Error: "Cannot connect to MySQL"

**Problema:** MySQL no está corriendo o las credenciales son incorrectas

**Solución:**
1. Verifica que MySQL esté corriendo (XAMPP verde, o servicio activo)
2. Revisa el archivo `backend/.env`
3. Asegúrate de que `DB_PASSWORD` coincida con tu contraseña de MySQL
4. Si usas XAMPP sin configurar, déjalo vacío: `DB_PASSWORD=`

---

### Error: "Port 3000/5000 already in use"

**Problema:** Ya hay algo corriendo en ese puerto

**Solución:**

**Para puerto 5000 (backend):**
1. Edita `backend/.env`
2. Cambia `PORT=5000` a `PORT=5001`
3. Reinicia el backend

**Para puerto 3000 (frontend):**
1. Cuando inicie, preguntará si quieres usar otro puerto
2. Presiona `Y` para aceptar

---

### La página está en blanco

**Problema:** Error en el frontend o problemas de CORS

**Solución:**
1. Presiona F12 en el navegador
2. Ve a la pestaña "Console"
3. Lee los errores (generalmente en rojo)
4. Si dice "CORS", verifica que:
   - Backend esté en http://localhost:5000
   - Frontend esté en http://localhost:3000

---

## 🎓 COMANDOS ÚTILES

### Ver si algo está corriendo en un puerto:

```bash
# Windows
netstat -ano | findstr :5000
netstat -ano | findstr :3000
```

### Matar un proceso en un puerto:

```bash
# Windows (reemplaza PID con el número que te dio netstat)
taskkill /PID <número> /F
```

### Reinstalar dependencias:

```bash
# En backend/
rm -rf node_modules
npm install

# En frontend/
rm -rf node_modules
npm install
```

---

## 📞 ÚLTIMA OPCIÓN

Si NADA funciona:

1. Borra las carpetas `node_modules` de backend Y frontend
2. Borra la base de datos en MySQL
3. Empieza desde PASO 3 nuevamente

---

## 🎉 CUANDO TODO FUNCIONE

Deberías ver:

- **Terminal Backend:** "Servidor backend corriendo en http://localhost:5000"
- **Terminal Frontend:** Compilación exitosa, la app se está ejecutando
- **Navegador:** El sistema completo con el tanque y controles
- **MySQL:** Nuevas filas apareciendo en las tablas cuando el sistema funciona

**¡FELICIDADES! YA ESTÁ FUNCIONANDO! 🎊**

---

## 💡 CONSEJOS FINALES

1. **NO cierres las terminales** mientras uses el sistema
2. **Para detener todo:** Presiona Ctrl+C en cada terminal
3. **Para volver a iniciar:** Ejecuta `iniciar-proyecto.bat` o los comandos manuales
4. **Guarda tu trabajo:** Los datos se guardan automáticamente en MySQL

---

## 🆘 CONTACTO DE EMERGENCIA

Si después de seguir TODOS estos pasos aún no funciona:

1. Toma captura de pantalla del ERROR exacto
2. Toma captura de las terminales (backend y frontend)
3. Verifica que seguiste TODOS los pasos en orden
4. Revisa el archivo `README.md` para más detalles

**¡Suerte con tu proyecto! 🚀**
