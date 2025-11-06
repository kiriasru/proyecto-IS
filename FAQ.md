# ❓ PREGUNTAS FRECUENTES (FAQ)

## Sobre la Instalación

### P: ¿Necesito instalar algo más aparte de Node.js y MySQL?
**R:** No, solo necesitas Node.js y MySQL. El resto de dependencias se instalan automáticamente con `npm install`.

### P: ¿Puedo usar otro gestor de paquetes como Yarn?
**R:** Sí, puedes usar Yarn si lo prefieres. Simplemente usa `yarn install` en lugar de `npm install`.

### P: ¿Funciona en Mac o Linux?
**R:** Sí, el proyecto funciona en cualquier sistema operativo. Los archivos `.bat` son solo para Windows, pero puedes ejecutar los comandos manualmente en Mac/Linux.

### P: ¿Necesito internet para instalar?
**R:** Sí, necesitas internet la PRIMERA vez para descargar las dependencias con `npm install`. Después puedes ejecutarlo sin internet.

---

## Sobre la Base de Datos

### P: ¿Puedo usar otra base de datos en lugar de MySQL?
**R:** Sí, pero tendrías que modificar el código. MySQL es la más fácil de configurar para este proyecto.

### P: ¿Los datos se borran cuando cierro el programa?
**R:** No, todos los datos quedan guardados en MySQL y persisten entre sesiones.

### P: ¿Cómo veo los datos guardados en MySQL?
**R:** 
- **XAMPP:** Ve a http://localhost/phpmyadmin
- **MySQL Workbench:** Abre la base de datos `water_control_system`
- **Terminal:** `mysql -u root -p` → `USE water_control_system;` → `SELECT * FROM lecturas;`

### P: ¿Puedo borrar datos antiguos?
**R:** Sí, puedes ejecutar:
```sql
DELETE FROM lecturas WHERE fecha_registro < DATE_SUB(NOW(), INTERVAL 7 DAY);
```
Esto borrará lecturas de hace más de 7 días.

---

## Sobre el Funcionamiento

### P: ¿El sistema funciona con sensores reales?
**R:** Este proyecto simula los sensores. Para usar sensores reales, necesitarías conectar hardware (Arduino, Raspberry Pi, etc.) y modificar el código.

### P: ¿Por qué el nivel sube y baja automáticamente?
**R:** El sistema tiene un control automático que mantiene el nivel entre el mínimo y máximo configurado.

### P: ¿Puedo desactivar el control automático?
**R:** Actualmente no, pero podrías modificar el código en `backend/server.js` comentando la función `controlAutomatico()`.

### P: ¿Cada cuánto se actualiza la información?
**R:** El frontend consulta el backend cada 2 segundos. Puedes cambiar esto en `App.js` modificando el intervalo.

### P: ¿Por qué la resistencia no se enciende?
**R:** La resistencia solo se enciende cuando:
1. El nivel de agua es mayor al 10% (protección)
2. La temperatura actual es menor a la temperatura deseada

---

## Sobre la Configuración

### P: ¿Qué pasa si configuro un nivel mínimo mayor al máximo?
**R:** El sistema no valida esto actualmente. Asegúrate de que el nivel mínimo sea menor que el máximo.

### P: ¿Puedo cambiar el puerto del servidor?
**R:** Sí, edita el archivo `backend/.env` y cambia `PORT=5000` al puerto que quieras.

### P: ¿Puedo acceder desde otro dispositivo en la red?
**R:** Sí, pero necesitas cambiar `localhost` por la IP de tu computadora en el archivo `App.js` del frontend. Por ejemplo: `http://192.168.1.100:5000/api`

---

## Problemas Comunes

### P: ¿Por qué aparece "Error de conexión con el servidor"?
**R:** El backend no está corriendo o está en otro puerto. Verifica que la terminal del backend muestre "Servidor backend corriendo en http://localhost:5000".

### P: ¿Por qué veo un error de CORS?
**R:** Asegúrate de que:
1. El backend esté corriendo en http://localhost:5000
2. El frontend esté corriendo en http://localhost:3000
3. Ambos servidores estén activos simultáneamente

### P: ¿Qué hago si npm install falla?
**R:** 
1. Verifica tu conexión a internet
2. Ejecuta: `npm cache clean --force`
3. Borra la carpeta `node_modules` si existe
4. Vuelve a ejecutar `npm install`

### P: ¿Por qué tarda tanto en arrancar?
**R:** La primera vez que ejecutas `npm start` en el frontend, puede tardar 30-60 segundos compilando. Las siguientes veces será más rápido.

---

## Sobre las Funcionalidades

### P: ¿Cómo funciona el historial?
**R:** Cada vez que el sistema lee los sensores (cada 2 segundos), guarda:
- Una fila en la tabla `lecturas` con nivel y temperatura
- Una fila en la tabla `acciones` cuando cambia algo (válvula, resistencia, etc.)

### P: ¿Puedo exportar los datos del historial?
**R:** Sí, desde phpMyAdmin o MySQL Workbench puedes exportar las tablas a CSV o Excel.

### P: ¿El sistema tiene límite de registros?
**R:** No, pero el frontend solo muestra los últimos 50. Todos los demás quedan en la base de datos.

### P: ¿Puedo cambiar los colores o el diseño?
**R:** Sí, puedes modificar los archivos CSS en `frontend/src/components/` para cambiar colores, tamaños, animaciones, etc.

---

## Sobre el Código

### P: ¿Dónde está la lógica del control automático?
**R:** En `backend/server.js`, en la función `controlAutomatico()`.

### P: ¿Cómo agrego una nueva funcionalidad?
**R:** Depende de qué quieras agregar:
- **Nueva tabla en BD:** Modifica `schema.sql` y crea la tabla
- **Nuevo endpoint:** Agrega una ruta en `server.js`
- **Nuevo componente visual:** Crea un nuevo archivo en `frontend/src/components/`

### P: ¿Puedo conectar sensores reales?
**R:** Sí, necesitarías:
1. Hardware (Arduino, Raspberry Pi, ESP32, etc.)
2. Leer los sensores en el hardware
3. Enviar los datos al backend vía HTTP POST
4. Modificar `server.js` para recibir datos reales en lugar de simularlos

### P: ¿Cómo agrego autenticación de usuarios?
**R:** Necesitarías:
1. Instalar `bcrypt` y `jsonwebtoken`
2. Crear tabla de usuarios en MySQL
3. Agregar endpoints de login/register
4. Implementar middleware de autenticación
5. Agregar pantalla de login en React

---

## Sobre el Despliegue

### P: ¿Puedo subirlo a internet?
**R:** Sí, puedes desplegar:
- **Frontend:** En Netlify, Vercel, GitHub Pages
- **Backend:** En Heroku, Railway, DigitalOcean
- **Base de Datos:** En AWS RDS, PlanetScale, Railway

### P: ¿Cómo compilo para producción?
**R:** 
```bash
# En frontend/
npm run build
```
Esto genera una carpeta `build/` con archivos optimizados.

### P: ¿Puedo hacer que arranque automáticamente al iniciar Windows?
**R:** Sí, puedes:
1. Crear un acceso directo de `iniciar-proyecto.bat`
2. Copiarlo a: `C:\ProgramData\Microsoft\Windows\Start Menu\Programs\StartUp`

---

## Sobre el Rendimiento

### P: ¿Cuánta memoria RAM usa?
**R:** Aproximadamente:
- Backend: 50-100 MB
- Frontend: 200-300 MB
- MySQL: 100-200 MB
- Total: ~500 MB

### P: ¿Cuántos datos puede almacenar?
**R:** Depende de tu disco. Una lectura cada 2 segundos genera:
- ~43,200 registros por día
- ~1.3 millones por mes
- Cada registro ocupa ~100 bytes
- Total: ~130 MB por mes

### P: ¿Cómo limpio datos antiguos automáticamente?
**R:** Puedes crear un evento en MySQL:
```sql
CREATE EVENT limpiar_datos_viejos
ON SCHEDULE EVERY 1 DAY
DO
  DELETE FROM lecturas WHERE fecha_registro < DATE_SUB(NOW(), INTERVAL 30 DAY);
```

---

## Sobre Seguridad

### P: ¿Es seguro dejar MySQL sin contraseña?
**R:** Para desarrollo local está bien. Para producción, SIEMPRE usa contraseña.

### P: ¿Puedo cambiar la contraseña de MySQL después?
**R:** Sí, cámbiala en MySQL y actualiza el archivo `.env`.

### P: ¿El sistema está protegido contra inyección SQL?
**R:** Sí, usamos consultas preparadas (`?` placeholders) que previenen SQL injection.

---

## Modificaciones y Personalización

### P: ¿Cómo cambio el color del agua?
**R:** Edita `frontend/src/components/TanqueVisual.js`, función `getColorAgua()`.

### P: ¿Cómo agrego más válvulas?
**R:** 
1. Agrega estado en `server.js`: `valvulaTercera: false`
2. Agrega control en `TanqueVisual.js`
3. Crea endpoint en `server.js` para controlarla
4. Agrega botón en `PanelControl.js`

### P: ¿Cómo cambio la velocidad de llenado/vaciado?
**R:** En `server.js`, función `controlAutomatico()`, cambia los valores `+2` y `-2` por otros números.

### P: ¿Puedo agregar gráficas?
**R:** Sí, instala una librería de gráficos:
```bash
npm install recharts
```
Y crea un componente nuevo con gráficas de los datos históricos.

---

## Errores Específicos

### P: "Cannot find module 'express'"
**R:** No se instalaron las dependencias. Ejecuta `npm install` en la carpeta backend.

### P: "Access denied for user 'root'@'localhost'"
**R:** Contraseña incorrecta en `.env`. Verifica tus credenciales de MySQL.

### P: "Port 5000 is already in use"
**R:** Ya hay algo usando el puerto 5000. Cambia el puerto en `.env` o cierra la otra aplicación.

### P: "React is not defined"
**R:** Falta importar React. Agrega `import React from 'react';` al inicio del archivo.

---

## Para la Presentación del Proyecto

### P: ¿Qué debo mostrar en la presentación?
**R:** 
1. El tanque llenándose/vaciándose
2. El cambio de temperatura y color
3. Los controles manuales funcionando
4. El historial de datos
5. La configuración de parámetros

### P: ¿Cómo hago una demo sin internet?
**R:** Una vez instalado todo, no necesitas internet para ejecutarlo localmente.

### P: ¿Puedo grabar un video de la demo?
**R:** Sí, usa herramientas como OBS Studio, Loom, o la grabación de pantalla de Windows (Win+G).

---

## Recursos Adicionales

### P: ¿Dónde aprendo más sobre React?
**R:** 
- Documentación oficial: https://react.dev/
- Tutorial interactivo: https://react.dev/learn

### P: ¿Dónde aprendo más sobre Express?
**R:** 
- Documentación oficial: https://expressjs.com/
- Guía en español: https://expressjs.com/es/

### P: ¿Dónde aprendo más sobre MySQL?
**R:** 
- Documentación oficial: https://dev.mysql.com/doc/
- Tutorial en español: https://www.mysqltutorial.org/

---

## Contribuciones y Mejoras

### P: ¿Puedo modificar el código para mi proyecto?
**R:** Sí, el código está disponible para que lo uses y modifiques como necesites.

### P: ¿Qué mejoras puedo agregar?
**R:** Ideas:
- Sistema de alertas por email/SMS
- Gráficas de tendencias
- Múltiples tanques
- Predicción de niveles con IA
- App móvil
- Panel de administración
- Exportar reportes PDF
- Dashboard con estadísticas

---

¿Tienes más preguntas? Consulta el `README.md` para más detalles o revisa el código fuente con comentarios explicativos.
