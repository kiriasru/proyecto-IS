# INSTRUCCIONES RÁPIDAS DE INSTALACIÓN

## 🚀 Guía Express para Ejecutar el Proyecto

### 1️⃣ CONFIGURAR MYSQL (SOLO LA PRIMERA VEZ)

**Opción A - Con XAMPP:**
1. Abre XAMPP Control Panel
2. Presiona "Start" en Apache y MySQL
3. Abre http://localhost/phpmyadmin
4. Clic en "SQL"
5. Copia y pega TODO el contenido del archivo `backend/database/schema.sql`
6. Presiona "Continuar"

**Opción B - MySQL Command Line:**
```bash
mysql -u root -p
```
Luego ejecuta el archivo schema.sql completo.

---

### 2️⃣ CONFIGURAR EL BACKEND (SOLO LA PRIMERA VEZ)

Abre una terminal (CMD o PowerShell):

```bash
cd backend
npm install
```

Edita el archivo `backend/.env` si tienes contraseña en MySQL:
```
DB_PASSWORD=tu_contraseña_aqui
```

---

### 3️⃣ CONFIGURAR EL FRONTEND (SOLO LA PRIMERA VEZ)

Abre OTRA terminal nueva:

```bash
cd frontend
npm install
```

---

### 4️⃣ EJECUTAR EL PROYECTO (CADA VEZ QUE LO USES)

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
Espera a ver: "Servidor backend corriendo en http://localhost:5000"

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Se abrirá automáticamente tu navegador en http://localhost:3000

---

## ✅ ¿CÓMO SÉ QUE FUNCIONA?

✔️ Ves el tanque cilíndrico con agua azul  
✔️ El nivel de agua sube y baja  
✔️ Aparecen los controles a la derecha  
✔️ NO hay mensaje de "Error de conexión"  

---

## ❌ PROBLEMAS COMUNES

### "Error de conexión con el servidor"
➜ El backend no está corriendo. Ejecuta `npm start` en la carpeta backend.

### "npm: command not found"
➜ Node.js no está instalado. Descárgalo de https://nodejs.org/

### "Error al conectar con MySQL"
➜ XAMPP no está corriendo o las credenciales en `.env` son incorrectas.

### Puerto en uso
➜ Ya tienes algo corriendo en ese puerto. Cierra otras aplicaciones o usa otro puerto.

---

## 📋 CHECKLIST RÁPIDO

Antes de decir "no funciona", verifica:

- [ ] MySQL está corriendo (XAMPP verde o servicio activo)
- [ ] La base de datos `water_control_system` existe
- [ ] Ejecutaste `npm install` en AMBAS carpetas (backend Y frontend)
- [ ] Tienes DOS terminales abiertas (una para backend, otra para frontend)
- [ ] El backend muestra "Servidor backend corriendo..."
- [ ] No hay errores rojos en las terminales

---

## 🆘 RESETEAR TODO

Si nada funciona, borra todo y empieza de nuevo:

```bash
# En backend/
rm -rf node_modules
npm install

# En frontend/
rm -rf node_modules
npm install
```

En MySQL, borra y recrea la base de datos:
```sql
DROP DATABASE water_control_system;
```
Luego vuelve a ejecutar el schema.sql completo.

---

## 🎯 COMANDOS FINALES PARA EJECUTAR

```bash
# Terminal 1
cd backend
npm start

# Terminal 2 (NUEVA TERMINAL)
cd frontend
npm start
```

**¡Y LISTO!** 🎉
