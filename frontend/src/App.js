import React, { useState, useEffect } from 'react';
import './App.css';
import TanqueVisual from './components/TanqueVisual';
import PanelControl from './components/PanelControl';
import Historial from './components/Historial';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [estado, setEstado] = useState({
    nivel: 50,
    temperatura: 24,
    valvulaEntrada: false,
    valvulaSalida: false,
    resistencia: false,
    alerta: null
  });
  
  const [configuracion, setConfiguracion] = useState({
    temperatura_deseada: 24,
    nivel_minimo: 20,
    nivel_maximo: 80,
    altura_tanque: 100,
    radio_tanque: 30
  });
  
  const [conexionError, setConexionError] = useState(false);

  // Obtener estado del sistema cada 2 segundos
  useEffect(() => {
    const obtenerEstado = async () => {
      try {
        const response = await axios.get(`${API_URL}/estado`);
        setEstado(response.data);
        setConexionError(false);
      } catch (error) {
        console.error('Error al obtener estado:', error);
        setConexionError(true);
      }
    };

    const obtenerConfiguracion = async () => {
      try {
        const response = await axios.get(`${API_URL}/configuracion`);
        setConfiguracion(response.data);
      } catch (error) {
        console.error('Error al obtener configuración:', error);
      }
    };

    obtenerEstado();
    obtenerConfiguracion();

    const intervalo = setInterval(() => {
      obtenerEstado();
    }, 2000);

    return () => clearInterval(intervalo);
  }, []);

  const actualizarConfiguracion = async (nuevaConfig) => {
    try {
      await axios.put(`${API_URL}/configuracion`, nuevaConfig);
      setConfiguracion(nuevaConfig);
      alert('Configuración actualizada correctamente');
    } catch (error) {
      console.error('Error al actualizar configuración:', error);
      alert('Error al actualizar configuración');
    }
  };

  const controlarValvula = async (tipo, accion) => {
    try {
      await axios.post(`${API_URL}/control/valvula`, { tipo, accion });
    } catch (error) {
      console.error('Error al controlar válvula:', error);
    }
  };

  const controlarResistencia = async (accion) => {
    try {
      await axios.post(`${API_URL}/control/resistencia`, { accion });
    } catch (error) {
      console.error('Error al controlar resistencia:', error);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Sistema de Control de Temperatura y Nivel de Agua</h1>
        <p>Proyecto de Ingeniería de Software - T52</p>
      </header>

      {conexionError && (
        <div className="alerta-error">
          Error de conexión con el servidor. Verifica que el backend esté corriendo.
        </div>
      )}

      {estado.alerta && (
        <div className={`alerta-nivel ${estado.alerta.tipo}`}>
          {estado.alerta.mensaje}
        </div>
      )}

      <div className="contenedor-principal">
        <div className="panel-izquierdo">
          <TanqueVisual 
            nivel={estado.nivel} 
            temperatura={estado.temperatura}
            valvulaEntrada={estado.valvulaEntrada}
            valvulaSalida={estado.valvulaSalida}
            resistencia={estado.resistencia}
          />
        </div>

        <div className="panel-derecho">
          <PanelControl 
            configuracion={configuracion}
            estado={estado}
            onActualizarConfig={actualizarConfiguracion}
            onControlarValvula={controlarValvula}
            onControlarResistencia={controlarResistencia}
          />
          
          <Historial />
        </div>
      </div>

      <footer className="App-footer">
        <p>Integrantes: Brandon Sauceda, Fabricio Garcia, Kevin Irias, Luis Lanza</p>
      </footer>
    </div>
  );
}

export default App;
