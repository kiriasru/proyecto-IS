import React, { useState } from 'react';
import './PanelControl.css';

function PanelControl({ configuracion, estado, onActualizarConfig, onControlarValvula, onControlarResistencia }) {
  const [editando, setEditando] = useState(false);
  const [configTemp, setConfigTemp] = useState(configuracion);

  const handleGuardarConfig = () => {
    // Validaciones finales antes de guardar
    if (configTemp.temperatura_deseada < 24 || configTemp.temperatura_deseada > 45) {
      alert('La temperatura debe estar entre 24°C (ambiente) y 45°C (máximo seguro)');
      return;
    }
    if (configTemp.nivel_minimo < 10 || configTemp.nivel_minimo > 90) {
      alert('El nivel mínimo debe estar entre 10% y 90%');
      return;
    }
    if (configTemp.nivel_maximo < 10 || configTemp.nivel_maximo > 90) {
      alert('El nivel máximo debe estar entre 10% y 90%');
      return;
    }
    if (configTemp.nivel_minimo >= configTemp.nivel_maximo) {
      alert('El nivel mínimo debe ser menor que el nivel máximo');
      return;
    }
    if (configTemp.altura_tanque <= 0) {
      alert('La altura del tanque debe ser mayor a 0');
      return;
    }
    if (configTemp.radio_tanque <= 0) {
      alert('El radio del tanque debe ser mayor a 0');
      return;
    }
    
    onActualizarConfig(configTemp);
    setEditando(false);
  };

  const handleCancelar = () => {
    setConfigTemp(configuracion);
    setEditando(false);
  };

  // Actualizar configTemp cuando cambie la configuración externa
  React.useEffect(() => {
    if (!editando) {
      setConfigTemp(configuracion);
    }
  }, [configuracion, editando]);

  return (
    <div className="panel-control">
      <h2>Panel de Control</h2>

      {/* Estado actual */}
      <div className="seccion-estado">
        <h3>Estado del Sistema</h3>
        <div className="indicadores">
          <div className={`indicador ${estado.valvulaEntrada ? 'activo' : 'inactivo'}`}>
            <span className="texto">Válvula Entrada</span>
            <span className="estado-texto">{estado.valvulaEntrada ? 'ABIERTA' : 'CERRADA'}</span>
          </div>
          <div className={`indicador ${estado.valvulaSalida ? 'activo' : 'inactivo'}`}>
            <span className="texto">Válvula Salida</span>
            <span className="estado-texto">{estado.valvulaSalida ? 'ABIERTA' : 'CERRADA'}</span>
          </div>
          <div className={`indicador ${estado.resistencia ? 'activo' : 'inactivo'}`}>
            <span className="texto">Resistencia</span>
            <span className="estado-texto">{estado.resistencia ? 'ENCENDIDA' : 'APAGADA'}</span>
          </div>
        </div>
      </div>

      {/* Configuración */}
      <div className="seccion-configuracion">
        <div className="header-config">
          <h3>Configuración</h3>
          {!editando ? (
            <button className="btn-editar" onClick={() => setEditando(true)}>
              Editar
            </button>
          ) : (
            <div className="botones-edicion">
              <button className="btn-guardar" onClick={handleGuardarConfig}>
                Guardar
              </button>
              <button className="btn-cancelar" onClick={handleCancelar}>
                Cancelar
              </button>
            </div>
          )}
        </div>

        <div className="form-configuracion">
          <div className="campo">
            <label>Temperatura Deseada (°C):</label>
            <input
              type="number"
              value={editando ? configTemp.temperatura_deseada : configuracion.temperatura_deseada}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (!isNaN(val) && val >= 24 && val <= 45) {
                  setConfigTemp({...configTemp, temperatura_deseada: val});
                }
              }}
              disabled={!editando}
              min="24"
              max="45"
              step="0.5"
            />
            <small style={{ color: '#666', fontSize: '0.75rem' }}>Rango: 24°C (ambiente) a 45°C (máximo seguro)</small>
          </div>

          <div className="campo">
            <label>Nivel Mínimo (%):</label>
            <input
              type="number"
              value={editando ? configTemp.nivel_minimo : configuracion.nivel_minimo}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (!isNaN(val) && val >= 10 && val <= 90) {
                  setConfigTemp({...configTemp, nivel_minimo: val});
                }
              }}
              disabled={!editando}
              min="10"
              max="90"
              step="1"
            />
            <small style={{ color: '#666', fontSize: '0.75rem' }}>Mínimo: 10%</small>
          </div>

          <div className="campo">
            <label>Nivel Máximo (%):</label>
            <input
              type="number"
              value={editando ? configTemp.nivel_maximo : configuracion.nivel_maximo}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (!isNaN(val) && val >= 10 && val <= 90) {
                  setConfigTemp({...configTemp, nivel_maximo: val});
                }
              }}
              disabled={!editando}
              min="10"
              max="90"
              step="1"
            />
            <small style={{ color: '#666', fontSize: '0.75rem' }}>Máximo: 90%</small>
          </div>

          <div className="campo">
            <label>Altura del Tanque (cm):</label>
            <input
              type="number"
              value={editando ? configTemp.altura_tanque : configuracion.altura_tanque}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (!isNaN(val) && val > 0) {
                  setConfigTemp({...configTemp, altura_tanque: val});
                }
              }}
              disabled={!editando}
              min="1"
              max="500"
            />
            <small style={{ color: '#666', fontSize: '0.75rem' }}>Debe ser mayor a 0</small>
          </div>

          <div className="campo">
            <label>Radio del Tanque (cm):</label>
            <input
              type="number"
              value={editando ? configTemp.radio_tanque : configuracion.radio_tanque}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (!isNaN(val) && val > 0) {
                  setConfigTemp({...configTemp, radio_tanque: val});
                }
              }}
              disabled={!editando}
              min="1"
              max="200"
            />
            <small style={{ color: '#666', fontSize: '0.75rem' }}>Debe ser mayor a 0</small>
          </div>
        </div>
      </div>

      {/* Control manual - Válvulas y Calentador */}
      <div className="seccion-control-manual">
        <h3>Control Manual</h3>
        <div className="botones-control">
          <button 
            className="btn-control entrada"
            onClick={() => onControlarValvula('entrada', !estado.valvulaEntrada)}
          >
            {estado.valvulaEntrada ? 'Cerrar' : 'Abrir'} Válvula Entrada
          </button>
          
          <button 
            className="btn-control salida"
            onClick={() => onControlarValvula('salida', !estado.valvulaSalida)}
          >
            {estado.valvulaSalida ? 'Cerrar' : 'Abrir'} Válvula Salida
          </button>

          <button 
            className="btn-control entrada"
            style={{ background: '#F44336' }}
            onClick={() => onControlarResistencia(!estado.resistencia)}
          >
            {estado.resistencia ? 'Apagar' : 'Encender'} Calentador
          </button>
        </div>
        
        <p className="nota-control">Las válvulas se cierran automáticamente al alcanzar los límites configurados (10%-90%). El calentador tiene límite de 45°C por seguridad.</p>
      </div>
    </div>
  );
}

export default PanelControl;
