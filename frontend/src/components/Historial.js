import React, { useState, useEffect } from 'react';
import './Historial.css';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function Historial() {
  const [tipoHistorial, setTipoHistorial] = useState('lecturas'); // 'lecturas' o 'acciones'
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    cargarHistorial();
  }, [tipoHistorial]);

  const cargarHistorial = async () => {
    setCargando(true);
    try {
      const endpoint = tipoHistorial === 'lecturas' ? '/historial/lecturas' : '/historial/acciones';
      const response = await axios.get(`${API_URL}${endpoint}`);
      setDatos(response.data);
    } catch (error) {
      console.error('Error al cargar historial:', error);
    }
    setCargando(false);
  };

  const formatearFecha = (fecha) => {
    const date = new Date(fecha);
    return date.toLocaleString('es-HN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="historial-container">
      <h2>Historial del Sistema</h2>

      <div className="tabs">
        <button
          className={`tab ${tipoHistorial === 'lecturas' ? 'activo' : ''}`}
          onClick={() => setTipoHistorial('lecturas')}
        >
          Lecturas
        </button>
        <button
          className={`tab ${tipoHistorial === 'acciones' ? 'activo' : ''}`}
          onClick={() => setTipoHistorial('acciones')}
        >
          Acciones
        </button>
      </div>

      <div className="tabla-container">
        {cargando ? (
          <div className="cargando">Cargando datos...</div>
        ) : datos.length === 0 ? (
          <div className="sin-datos">No hay datos registrados</div>
        ) : (
          <table className="tabla-historial">
            <thead>
              <tr>
                {tipoHistorial === 'lecturas' ? (
                  <>
                    <th>Fecha y Hora</th>
                    <th>Nivel (%)</th>
                    <th>Temperatura (°C)</th>
                  </>
                ) : (
                  <>
                    <th>Fecha y Hora</th>
                    <th>Acción</th>
                    <th>Estado</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {datos.map((dato, index) => (
                <tr key={index}>
                  {tipoHistorial === 'lecturas' ? (
                    <>
                      <td>{formatearFecha(dato.fecha_registro)}</td>
                      <td>{parseFloat(dato.nivel_actual).toFixed(1)}%</td>
                      <td>{parseFloat(dato.temperatura_actual).toFixed(1)}°C</td>
                    </>
                  ) : (
                    <>
                      <td>{formatearFecha(dato.fecha_accion)}</td>
                      <td>{dato.tipo_accion}</td>
                      <td>
                        <span className={`estado-badge ${dato.estado ? dato.estado.toLowerCase() : ''}`}>
                          {dato.estado || dato.descripcion}
                        </span>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <button className="btn-actualizar" onClick={cargarHistorial}>
        Actualizar
      </button>
    </div>
  );
}

export default Historial;
