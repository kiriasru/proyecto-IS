import React from 'react';
import './TanqueVisual.css';

function TanqueVisual({ nivel, temperatura, valvulaEntrada, valvulaSalida, resistencia }) {
  // Calcular color del agua según temperatura
  const getColorAgua = () => {
    if (temperatura < 20) return '#4FC3F7'; // Azul frío
    if (temperatura < 30) return '#29B6F6'; // Azul medio
    if (temperatura < 40) return '#FFA726'; // Naranja
    return '#FF5722'; // Rojo caliente
  };

  return (
    <div className="tanque-container">
      <h2>Tanque de Agua</h2>
      
      {/* Válvula de entrada */}
      <div className={`valvula-entrada ${valvulaEntrada ? 'activa' : ''}`}>
        <div className="tuberia-entrada"></div>
        <span className="valvula-label">
          Válvula Entrada: {valvulaEntrada ? 'ABIERTA' : 'CERRADA'}
        </span>
      </div>

      {/* Contenedor del tanque */}
      <div className="tanque-cilindro">
        {/* Marcadores de nivel */}
        <div className="marcadores">
          <div className="marcador" style={{top: '0%'}}>100%</div>
          <div className="marcador" style={{top: '25%'}}>75%</div>
          <div className="marcador" style={{top: '50%'}}>50%</div>
          <div className="marcador" style={{top: '75%'}}>25%</div>
          <div className="marcador" style={{top: '100%'}}>0%</div>
        </div>

        {/* Agua dentro del tanque */}
        <div 
          className="agua"
          style={{
            height: `${nivel}%`,
            background: getColorAgua()
          }}
        >
          <div className="olas"></div>
        </div>

        {/* Resistencia de calentamiento */}
        <div className={`resistencia ${resistencia ? 'activa' : ''}`}>
          <div className="elemento-resistencia"></div>
          {resistencia && (
            <>
              <div className="calor-onda"></div>
              <span className="resistencia-label">CALENTANDO</span>
            </>
          )}
        </div>
      </div>

      {/* Válvula de salida */}
      <div className={`valvula-salida ${valvulaSalida ? 'activa' : ''}`}>
        <div className="tuberia-salida"></div>
        <span className="valvula-label">
          Válvula Salida: {valvulaSalida ? 'ABIERTA' : 'CERRADA'}
        </span>
      </div>

      {/* Información del tanque */}
      <div className="info-tanque">
        <div className="dato-tanque">
          <span className="valor">{nivel.toFixed(1)}%</span>
          <span className="label">Nivel</span>
        </div>
        <div className="dato-tanque">
          <span className="valor">{temperatura.toFixed(1)}°C</span>
          <span className="label">Temperatura</span>
        </div>
      </div>
    </div>
  );
}

export default TanqueVisual;
