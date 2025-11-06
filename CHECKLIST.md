# ✅ CHECKLIST DE VERIFICACIÓN FINAL

Usa este checklist para asegurarte de que todo funciona correctamente antes de la presentación.

---

## 📋 ANTES DE EMPEZAR

### Requisitos del Sistema

- [ ] **Node.js instalado**
  - Comando: `node --version`
  - Debe mostrar: v14.0.0 o superior
  
- [ ] **npm instalado**
  - Comando: `npm --version`
  - Debe mostrar: v6.0.0 o superior

- [ ] **MySQL corriendo**
  - XAMPP: Botón verde en MySQL
  - O servicio MySQL activo en Windows

- [ ] **Espacio en disco**
  - Mínimo 500 MB libres

---

## 🗄️ BASE DE DATOS

- [ ] **Base de datos creada**
  - Comando: `SHOW DATABASES;`
  - Debe aparecer: `water_control_system`

- [ ] **Tablas creadas**
  - Comando: `USE water_control_system; SHOW TABLES;`
  - Debe mostrar: `configuracion`, `lecturas`, `acciones`

- [ ] **Datos iniciales insertados**
  - Comando: `SELECT * FROM configuracion;`
  - Debe mostrar: 1 fila con valores por defecto

- [ ] **Permisos correctos**
  - Usuario: root (o el que uses)
  - Contraseña: configurada en `.env`

---

## 🖥️ BACKEND

- [ ] **Carpeta backend existe**
  - Debe contener: config/, database/, .env, server.js, package.json

- [ ] **Archivo .env configurado**
  - DB_HOST=localhost ✓
  - DB_USER=root ✓
  - DB_PASSWORD=(tu contraseña) ✓
  - DB_NAME=water_control_system ✓
  - PORT=5000 ✓

- [ ] **Dependencias instaladas**
  - Carpeta `node_modules/` existe en backend/
  - Comando: `cd backend && npm list --depth=0`
  - Debe mostrar: express, mysql2, cors, dotenv

- [ ] **Servidor arranca sin errores**
  - Comando: `cd backend && npm start`
  - Debe mostrar: "Servidor backend corriendo en http://localhost:5000"
  - **NO debe mostrar errores rojos**

- [ ] **Conexión a MySQL funciona**
  - Al arrancar el servidor NO debe decir "Cannot connect to MySQL"

- [ ] **API responde**
  - Abre: http://localhost:5000/api/test
  - Debe mostrar: `{"message":"Backend funcionando correctamente"}`

---

## 🌐 FRONTEND

- [ ] **Carpeta frontend existe**
  - Debe contener: public/, src/, package.json

- [ ] **Componentes creados**
  - src/components/TanqueVisual.js ✓
  - src/components/TanqueVisual.css ✓
  - src/components/PanelControl.js ✓
  - src/components/PanelControl.css ✓
  - src/components/Historial.js ✓
  - src/components/Historial.css ✓

- [ ] **Archivos principales**
  - src/App.js ✓
  - src/App.css ✓
  - src/index.js ✓
  - src/index.css ✓

- [ ] **Dependencias instaladas**
  - Carpeta `node_modules/` existe en frontend/
  - Comando: `cd frontend && npm list --depth=0`
  - Debe mostrar: react, react-dom, axios, react-scripts

- [ ] **Aplicación compila sin errores**
  - Comando: `cd frontend && npm start`
  - Debe compilar exitosamente
  - **NO debe mostrar errores rojos en la terminal**

- [ ] **Navegador se abre automáticamente**
  - Se abre: http://localhost:3000
  - Si no, abrelo manualmente

---

## 🎨 INTERFAZ DE USUARIO

- [ ] **Página carga correctamente**
  - No hay pantalla blanca
  - No hay mensaje "Cannot connect"
  - No hay errores en consola (F12)

- [ ] **Header visible**
  - Título: "🌡️ Sistema de Control de Temperatura y Nivel de Agua"
  - Subtítulo: "Proyecto de Ingeniería de Software - T52"

- [ ] **Panel Izquierdo - Tanque**
  - Se ve el cilindro gris
  - Hay agua azul dentro
  - Se ven los marcadores de nivel (100%, 75%, 50%...)
  - Hay indicadores de válvulas
  - Se muestra nivel y temperatura abajo

- [ ] **Panel Derecho - Controles**
  - Panel "Estado del Sistema" con 3 indicadores
  - Panel "Configuración" con 5 campos
  - Botón "✏️ Editar"
  - Panel "Control Manual" con 3 botones

- [ ] **Historial**
  - Dos pestañas: "📈 Lecturas" y "⚡ Acciones"
  - Tabla visible
  - Botón "🔄 Actualizar"

---

## 🔄 FUNCIONALIDAD EN TIEMPO REAL

- [ ] **Nivel de agua cambia**
  - Espera 5-10 segundos
  - El nivel del agua sube o baja
  - El porcentaje cambia

- [ ] **Temperatura cambia**
  - La temperatura aumenta o disminuye
  - El color del agua puede cambiar

- [ ] **Indicadores de estado actualizan**
  - "Válvula Entrada" cambia entre ABIERTA/CERRADA
  - "Válvula Salida" cambia entre ABIERTA/CERRADA
  - "Resistencia" cambia entre ENCENDIDA/APAGADA

- [ ] **Animaciones funcionan**
  - El agua tiene efecto de olas
  - Las válvulas muestran gotas cuando están abiertas
  - La resistencia brilla cuando está encendida

---

## ⚙️ CONTROLES

- [ ] **Editar configuración**
  - Clic en "✏️ Editar"
  - Los campos se habilitan
  - Cambiar temperatura deseada a 30
  - Clic en "✅ Guardar"
  - Debe decir "Configuración actualizada correctamente"

- [ ] **Control manual - Válvula Entrada**
  - Clic en botón de Válvula Entrada
  - El estado cambia
  - El botón cambia de texto

- [ ] **Control manual - Válvula Salida**
  - Clic en botón de Válvula Salida
  - El estado cambia
  - El botón cambia de texto

- [ ] **Control manual - Resistencia**
  - Clic en botón de Resistencia
  - El estado cambia
  - Si está encendida, brilla en el tanque

---

## 📊 HISTORIAL

- [ ] **Pestaña Lecturas**
  - Clic en "📈 Lecturas"
  - Se muestra tabla con datos
  - Columnas: Fecha y Hora, Nivel (%), Temperatura (°C)
  - Hay al menos 1 fila de datos

- [ ] **Pestaña Acciones**
  - Clic en "⚡ Acciones"
  - Se muestra tabla con datos
  - Columnas: Fecha y Hora, Acción, Estado
  - Hay al menos 1 fila de datos

- [ ] **Actualizar historial**
  - Clic en "🔄 Actualizar"
  - Los datos se recargan
  - Aparecen datos más recientes

---

## 💾 BASE DE DATOS (Verificación)

- [ ] **Se guardan lecturas**
  - Ejecuta en MySQL: `SELECT COUNT(*) FROM lecturas;`
  - El número aumenta cada 2 segundos
  - Vuelve a ejecutar: debe haber más filas

- [ ] **Se guardan acciones**
  - Abre una válvula desde la interfaz
  - Ejecuta: `SELECT * FROM acciones ORDER BY fecha_accion DESC LIMIT 5;`
  - Debe aparecer la acción reciente

- [ ] **Se actualiza configuración**
  - Cambia temperatura en la interfaz
  - Ejecuta: `SELECT temperatura_deseada FROM configuracion;`
  - Debe mostrar el nuevo valor

---

## 🎨 VISUAL

- [ ] **Colores correctos**
  - Agua fría (< 20°C): azul claro
  - Agua tibia (20-30°C): azul medio
  - Agua caliente (30-40°C): naranja
  - Agua muy caliente (> 40°C): rojo

- [ ] **Válvulas visuales**
  - Cuando ABIERTA: muestra gotas 💧
  - Cuando CERRADA: no muestra gotas

- [ ] **Resistencia visual**
  - Cuando ENCENDIDA: brilla en rojo con 🔥
  - Cuando APAGADA: gris sin brillo

- [ ] **Responsive**
  - Reduce el tamaño de la ventana
  - Los elementos se reorganizan
  - Todo sigue siendo legible

---

## 🧪 PRUEBAS DE FUNCIONALIDAD

### Prueba 1: Control Automático de Nivel

- [ ] Configura nivel mínimo: 20%, máximo: 80%
- [ ] Espera a que el nivel baje de 20%
- [ ] La válvula de entrada se abre automáticamente
- [ ] El nivel sube hasta 80%
- [ ] La válvula se cierra

### Prueba 2: Control Automático de Temperatura

- [ ] Configura temperatura deseada: 30°C
- [ ] La temperatura actual está en 20°C
- [ ] La resistencia se enciende automáticamente
- [ ] La temperatura sube gradualmente
- [ ] Al llegar a 30°C, la resistencia se apaga

### Prueba 3: Protección de Resistencia

- [ ] Espera a que el nivel baje por debajo del 10%
- [ ] Intenta encender la resistencia manualmente
- [ ] El sistema NO debe permitirlo o debe apagarla
- [ ] Es una protección de seguridad

### Prueba 4: Persistencia de Datos

- [ ] Cambia la configuración (ej: temp = 35°C)
- [ ] Detén el servidor (Ctrl+C en ambas terminales)
- [ ] Vuelve a iniciar el proyecto
- [ ] La configuración debe seguir en 35°C

---

## 🐛 VERIFICAR QUE NO HAY ERRORES

- [ ] **Consola del navegador (F12) limpia**
  - No hay errores en rojo
  - Puede haber warnings (amarillo) - OK
  - No dice "Failed to fetch" repetidamente

- [ ] **Terminal del backend sin errores**
  - Solo dice "Servidor backend corriendo..."
  - No hay mensajes rojos de error
  - Puede haber logs de peticiones - OK

- [ ] **Terminal del frontend sin errores**
  - Dice "Compiled successfully!"
  - No hay errores de compilación
  - Puede haber warnings - OK

- [ ] **MySQL sin errores**
  - phpMyAdmin accesible
  - Tablas visibles
  - Datos insertándose correctamente

---

## 📱 PRUEBAS ADICIONALES

- [ ] **Refrescar página (F5)**
  - La página recarga
  - Todo sigue funcionando
  - No hay pérdida de datos

- [ ] **Abrir en otra pestaña**
  - Copia la URL
  - Abre en pestaña nueva
  - Ambas muestran los mismos datos
  - Ambas se actualizan en tiempo real

- [ ] **Cambios en múltiples pestañas**
  - Cambia config en pestaña 1
  - Se refleja en pestaña 2
  - Funciona sincronizado

---

## 🎥 PARA LA PRESENTACIÓN

- [ ] **Captura de pantalla del sistema funcionando**
  - Con nivel al 50-60%
  - Con temperatura visible
  - Con indicadores activos

- [ ] **Captura de phpMyAdmin**
  - Mostrando las 3 tablas
  - Con algunos registros

- [ ] **Video de demo (opcional)**
  - 2-3 minutos
  - Mostrando todas las funcionalidades
  - Explicando mientras grabas

- [ ] **Código preparado para mostrar**
  - `server.js` abierto en VS Code
  - `App.js` abierto en otra pestaña
  - Listo para explicar partes clave

---

## 📝 DOCUMENTACIÓN

- [ ] **Todos los archivos .md creados**
  - LEEME_PRIMERO.md ✓
  - README.md ✓
  - INSTALACION_RAPIDA.md ✓
  - GUIA_VISUAL.md ✓
  - FAQ.md ✓
  - COMANDOS_MYSQL.md ✓
  - RESUMEN_PROYECTO.md ✓
  - CHECKLIST.md (este archivo) ✓

- [ ] **Scripts de instalación**
  - instalar-dependencias.bat ✓
  - iniciar-proyecto.bat ✓

- [ ] **Archivos de configuración**
  - .gitignore ✓
  - .env ✓

---

## ✅ CHECKLIST FINAL ANTES DE ENTREGAR

- [ ] Todo el código funciona sin errores
- [ ] La documentación está completa
- [ ] Tienes capturas de pantalla
- [ ] Has probado todo al menos una vez
- [ ] Conoces dónde está cada funcionalidad
- [ ] Puedes explicar cómo funciona
- [ ] Tienes un plan B (capturas/video) por si falla algo
- [ ] Has practicado la demo al menos 2 veces

---

## 🎯 CUANDO TODO ESTÉ ✅

**¡FELICIDADES!** Tu proyecto está listo para:

✅ Presentarse  
✅ Entregar  
✅ Obtener excelente calificación  
✅ Impresionar a todos  

---

## 📊 RESUMEN VISUAL

```
┌─────────────────────────────────────────┐
│  SISTEMA DE CONTROL                     │
│  Temperatura y Nivel de Agua            │
├─────────────────────────────────────────┤
│                                         │
│  ┌───────────┐     ┌─────────────────┐ │
│  │           │     │ Estado          │ │
│  │  TANQUE   │     │ • Válvulas      │ │
│  │  VISUAL   │     │ • Resistencia   │ │
│  │           │     ├─────────────────┤ │
│  │    💧     │     │ Configuración   │ │
│  │           │     │ • Temp: 25°C    │ │
│  │           │     │ • Nivel: 20-80% │ │
│  └───────────┘     ├─────────────────┤ │
│                    │ Control Manual   │ │
│  📊 50%  🌡️ 22°C  │ [Botones]       │ │
│                    └─────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ HISTORIAL                         │ │
│  │ [Lecturas] [Acciones]             │ │
│  │ ┌──────┬────────┬──────────────┐  │ │
│  │ │ Hora │ Nivel  │ Temperatura  │  │ │
│  │ ├──────┼────────┼──────────────┤  │ │
│  │ │ ...  │ ...    │ ...          │  │ │
│  │ └──────┴────────┴──────────────┘  │ │
│  └───────────────────────────────────┘ │
└─────────────────────────────────────────┘

Backend (Node.js) ↔ MySQL
Frontend (React) ↔ Backend (API REST)
```

---

**¡USA ESTE CHECKLIST ANTES DE LA PRESENTACIÓN!** ✅

Marca cada ítem conforme lo verificas. Si todos están marcados, ¡estás listo! 🚀
