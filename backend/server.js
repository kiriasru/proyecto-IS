const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Estado actual del sistema (simulado)
let sistemaEstado = {
  nivel: 50,
  temperatura: 24,
  valvulaEntrada: false,
  valvulaSalida: false,
  resistencia: false
};

// Control de modo manual
let modoManual = {
  valvulaEntrada: false,
  valvulaSalida: false,
  resistencia: false
};

// Ruta de prueba
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend funcionando correctamente' });
});

// Obtener configuración actual
app.get('/api/configuracion', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM configuracion ORDER BY id DESC LIMIT 1');
    res.json(rows[0] || {});
  } catch (error) {
    console.error('Error al obtener configuración:', error);
    res.status(500).json({ error: 'Error al obtener configuración' });
  }
});

// Actualizar configuración
app.put('/api/configuracion', async (req, res) => {
  try {
    const { temperatura_deseada, nivel_minimo, nivel_maximo, altura_tanque, radio_tanque } = req.body;
    
    // Validaciones del servidor
    if (temperatura_deseada < 24 || temperatura_deseada > 45) {
      return res.status(400).json({ error: 'La temperatura debe estar entre 24°C y 45°C' });
    }
    if (nivel_minimo < 10 || nivel_minimo > 90) {
      return res.status(400).json({ error: 'El nivel mínimo debe estar entre 10% y 90%' });
    }
    if (nivel_maximo < 10 || nivel_maximo > 90) {
      return res.status(400).json({ error: 'El nivel máximo debe estar entre 10% y 90%' });
    }
    if (nivel_minimo >= nivel_maximo) {
      return res.status(400).json({ error: 'El nivel mínimo debe ser menor que el nivel máximo' });
    }
    if (altura_tanque <= 0) {
      return res.status(400).json({ error: 'La altura del tanque debe ser mayor a 0' });
    }
    if (radio_tanque <= 0) {
      return res.status(400).json({ error: 'El radio del tanque debe ser mayor a 0' });
    }
    
    // Verificar si existe configuración
    const [existing] = await db.query('SELECT id FROM configuracion LIMIT 1');
    
    if (existing.length > 0) {
      // Actualizar configuración existente
      await db.query(
        'UPDATE configuracion SET temperatura_deseada = ?, nivel_minimo = ?, nivel_maximo = ?, altura_tanque = ?, radio_tanque = ? WHERE id = ?',
        [temperatura_deseada, nivel_minimo, nivel_maximo, altura_tanque, radio_tanque, existing[0].id]
      );
    } else {
      // Insertar nueva configuración si no existe
      await db.query(
        'INSERT INTO configuracion (temperatura_deseada, nivel_minimo, nivel_maximo, altura_tanque, radio_tanque) VALUES (?, ?, ?, ?, ?)',
        [temperatura_deseada, nivel_minimo, nivel_maximo, altura_tanque, radio_tanque]
      );
    }
    
    // Registrar acción
    await db.query(
      'INSERT INTO acciones (tipo_accion, descripcion) VALUES (?, ?)',
      ['CONFIGURACION_ACTUALIZADA', `Temp: ${temperatura_deseada}°C, Nivel: ${nivel_minimo}-${nivel_maximo}%`]
    );
    
    res.json({ message: 'Configuración actualizada correctamente' });
  } catch (error) {
    console.error('Error al actualizar configuración:', error);
    res.status(500).json({ error: 'Error al actualizar configuración' });
  }
});

// Obtener estado actual del sistema
app.get('/api/estado', async (req, res) => {
  try {
    // Obtener configuración
    const [config] = await db.query('SELECT * FROM configuracion ORDER BY id DESC LIMIT 1');
    const configuracion = config[0];
    
    // Simular lectura de sensores y control automático
    controlAutomatico(configuracion);
    
    // Determinar alertas según el nivel
    let alerta = null;
    const nivel = sistemaEstado.nivel;
    
    if (nivel <= 10) {
      alerta = { tipo: 'critico', mensaje: 'NIVEL CRÍTICO: El tanque está al 10% o menos' };
    } else if (nivel <= 25) {
      alerta = { tipo: 'advertencia', mensaje: 'ADVERTENCIA: El tanque está al 25% o menos' };
    } else if (nivel >= 90) {
      alerta = { tipo: 'advertencia', mensaje: 'ADVERTENCIA: El tanque está al 90% o más' };
    } else if (nivel >= 50 && nivel < 55) {
      alerta = { tipo: 'info', mensaje: 'INFO: El tanque está al 50%' };
    }
    
    // Guardar lectura
    await db.query(
      'INSERT INTO lecturas (nivel_actual, temperatura_actual) VALUES (?, ?)',
      [sistemaEstado.nivel, sistemaEstado.temperatura]
    );
    
    res.json({ ...sistemaEstado, alerta });
  } catch (error) {
    console.error('Error al obtener estado:', error);
    res.status(500).json({ error: 'Error al obtener estado' });
  }
});

// Control manual de válvulas
app.post('/api/control/valvula', async (req, res) => {
  try {
    const { tipo, accion } = req.body; // tipo: 'entrada' o 'salida', accion: true/false
    
    if (tipo === 'entrada') {
      sistemaEstado.valvulaEntrada = accion;
      modoManual.valvulaEntrada = true; // Activar modo manual
      await db.query(
        'INSERT INTO acciones (tipo_accion, descripcion, estado) VALUES (?, ?, ?)',
        ['VALVULA_ENTRADA', 'Control manual de válvula de entrada', accion ? 'ABIERTA' : 'CERRADA']
      );
    } else if (tipo === 'salida') {
      sistemaEstado.valvulaSalida = accion;
      modoManual.valvulaSalida = true; // Activar modo manual
      await db.query(
        'INSERT INTO acciones (tipo_accion, descripcion, estado) VALUES (?, ?, ?)',
        ['VALVULA_SALIDA', 'Control manual de válvula de salida', accion ? 'ABIERTA' : 'CERRADA']
      );
    }
    
    res.json({ message: 'Válvula controlada', estado: sistemaEstado });
  } catch (error) {
    console.error('Error al controlar válvula:', error);
    res.status(500).json({ error: 'Error al controlar válvula' });
  }
});

// Control manual de resistencia
app.post('/api/control/resistencia', async (req, res) => {
  try {
    const { accion } = req.body;
    
    sistemaEstado.resistencia = accion;
    modoManual.resistencia = true; // Activar modo manual
    await db.query(
      'INSERT INTO acciones (tipo_accion, descripcion, estado) VALUES (?, ?, ?)',
      ['RESISTENCIA', 'Control manual de resistencia', accion ? 'ENCENDIDA' : 'APAGADA']
    );
    
    res.json({ message: 'Resistencia controlada', estado: sistemaEstado });
  } catch (error) {
    console.error('Error al controlar resistencia:', error);
    res.status(500).json({ error: 'Error al controlar resistencia' });
  }
});

// Activar/desactivar modo automático
app.post('/api/control/modo-automatico', async (req, res) => {
  try {
    const { componente, automatico } = req.body; // componente: 'valvulas' o 'resistencia'
    
    if (componente === 'valvulas') {
      modoManual.valvulaEntrada = !automatico;
      modoManual.valvulaSalida = !automatico;
    } else if (componente === 'resistencia') {
      modoManual.resistencia = !automatico;
    }
    
    res.json({ message: 'Modo actualizado', modoManual });
  } catch (error) {
    console.error('Error al cambiar modo:', error);
    res.status(500).json({ error: 'Error al cambiar modo' });
  }
});

// Obtener historial de lecturas
app.get('/api/historial/lecturas', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM lecturas ORDER BY fecha_registro DESC LIMIT 50'
    );
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener historial:', error);
    res.status(500).json({ error: 'Error al obtener historial' });
  }
});

// Obtener historial de acciones
app.get('/api/historial/acciones', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM acciones ORDER BY fecha_accion DESC LIMIT 50'
    );
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener acciones:', error);
    res.status(500).json({ error: 'Error al obtener acciones' });
  }
});

// Función de control automático
function controlAutomatico(configuracion) {
  if (!configuracion) return;
  
  const { temperatura_deseada, nivel_minimo, nivel_maximo } = configuracion;
  const TEMP_AMBIENTE = 24; // Temperatura ambiente constante
  const TEMP_AGUA_FRIA = 18; // Temperatura del agua que entra
  const TEMP_MAX_SEGURA = 45; // Temperatura máxima segura (agua caliente pero no quema)
  
  // Guardar nivel anterior para detectar cambios
  const nivelAnterior = sistemaEstado.nivel;
  
  // Simular cambio de nivel ANTES de verificar límites
  if (sistemaEstado.valvulaEntrada) {
    sistemaEstado.nivel = Math.min(100, sistemaEstado.nivel + 2);
    
    // Si entra agua nueva, la temperatura baja (efecto de mezcla)
    if (sistemaEstado.nivel > nivelAnterior && sistemaEstado.temperatura > TEMP_AGUA_FRIA) {
      const factorEnfriamiento = 0.3; // Cuánto enfría el agua nueva
      sistemaEstado.temperatura = Math.max(TEMP_AGUA_FRIA, sistemaEstado.temperatura - factorEnfriamiento);
    }
  }
  if (sistemaEstado.valvulaSalida) {
    sistemaEstado.nivel = Math.max(0, sistemaEstado.nivel - 2);
  }
  
  // CERRAR VÁLVULAS AUTOMÁTICAMENTE cuando se alcanzan los límites (incluso en modo manual)
  if (sistemaEstado.valvulaEntrada && sistemaEstado.nivel >= nivel_maximo) {
    sistemaEstado.valvulaEntrada = false;
    modoManual.valvulaEntrada = false; // Desactivar modo manual al cerrar automáticamente
  }
  
  if (sistemaEstado.valvulaSalida && sistemaEstado.nivel <= nivel_minimo) {
    sistemaEstado.valvulaSalida = false;
    modoManual.valvulaSalida = false; // Desactivar modo manual al cerrar automáticamente
  }
  
  // Control de nivel de agua (solo si no está en modo manual)
  if (!modoManual.valvulaEntrada && !modoManual.valvulaSalida) {
    if (sistemaEstado.nivel < nivel_minimo) {
      sistemaEstado.valvulaEntrada = true;
      sistemaEstado.valvulaSalida = false;
    } else if (sistemaEstado.nivel > nivel_maximo) {
      sistemaEstado.valvulaEntrada = false;
      sistemaEstado.valvulaSalida = true;
    } else {
      sistemaEstado.valvulaEntrada = false;
      sistemaEstado.valvulaSalida = false;
    }
  }
  
  // Control de temperatura - LA TEMPERATURA NO SE PUEDE MANIPULAR, SOLO SE MANTIENE A TEMPERATURA AMBIENTE
  if (!modoManual.resistencia) {
    // En modo automático, mantener la temperatura deseada
    if (sistemaEstado.nivel > 10) { // Solo calentar si hay suficiente agua
      if (sistemaEstado.temperatura < temperatura_deseada) {
        sistemaEstado.resistencia = true;
        sistemaEstado.temperatura = Math.min(TEMP_MAX_SEGURA, sistemaEstado.temperatura + 0.5);
      } else if (sistemaEstado.temperatura >= temperatura_deseada) {
        sistemaEstado.resistencia = false;
      }
    } else {
      sistemaEstado.resistencia = false; // Protección de la resistencia
    }
  } else {
    // En modo manual, si la resistencia está encendida, calentar PERO con límite
    if (sistemaEstado.resistencia && sistemaEstado.nivel > 10) {
      if (sistemaEstado.temperatura < TEMP_MAX_SEGURA) {
        sistemaEstado.temperatura = Math.min(TEMP_MAX_SEGURA, sistemaEstado.temperatura + 0.5);
      } else {
        // Protección: apagar resistencia si se alcanza temperatura máxima
        sistemaEstado.resistencia = false;
        modoManual.resistencia = false;
      }
    }
  }
  
  // Enfriamiento natural hacia temperatura ambiente
  if (sistemaEstado.temperatura > TEMP_AMBIENTE) {
    sistemaEstado.temperatura = Math.max(TEMP_AMBIENTE, sistemaEstado.temperatura - 0.1);
  } else if (sistemaEstado.temperatura < TEMP_AMBIENTE) {
    sistemaEstado.temperatura = Math.min(TEMP_AMBIENTE, sistemaEstado.temperatura + 0.05);
  }
}

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
