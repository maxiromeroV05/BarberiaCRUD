import React, { useState } from 'react';
import CustomButton from '../components/CustomButton';

function Reservas() {
  const [semanaActual, setSemanaActual] = useState(0);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);

  // Horarios disponibles
  const horarios = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  // Simulación de horarios ocupados
  const horariosOcupados = {
    'Lunes': ['10:00', '14:00'],
    'Martes': ['09:00', '11:00', '16:00'],
    'Miércoles': ['13:00', '17:00'],
    'Jueves': ['10:00', '15:00'],
    'Viernes': ['11:00', '14:00', '18:00'],
    'Sábado': ['09:00', '12:00', '15:00']
  };

  const estaOcupado = (dia, hora) => {
    return horariosOcupados[dia]?.includes(hora);
  };

  const manejarReserva = (dia, hora) => {
    if (!estaOcupado(dia, hora)) {
      setReservaSeleccionada({ dia, hora });
      setModalAbierto(true);
    }
  };

  const confirmarReserva = (e) => {
    e.preventDefault();
    alert(`¡Reserva confirmada para el ${reservaSeleccionada.dia} a las ${reservaSeleccionada.hora}!`);
    setModalAbierto(false);
    setReservaSeleccionada(null);
  };

  return (
    <div className="page">
      <section className="reservas">
        <h2>Sistema de Reservas</h2>
        <p className="galeria-descripcion">
          Selecciona la semana y elige el horario que mejor se adapte a tu agenda. 
          Los horarios en verde están disponibles.
        </p>
        
        <div className="semana-selector">
          <CustomButton 
            variant={semanaActual === 0 ? 'primary' : 'secondary'}
            onClick={() => setSemanaActual(0)}
          >
            Esta Semana
          </CustomButton>
          <CustomButton 
            variant={semanaActual === 1 ? 'primary' : 'secondary'}
            onClick={() => setSemanaActual(1)}
          >
            Próxima Semana
          </CustomButton>
          <CustomButton 
            variant={semanaActual === 2 ? 'primary' : 'secondary'}
            onClick={() => setSemanaActual(2)}
          >
            En 2 Semanas
          </CustomButton>
        </div>
        
        <div className="tabla-reservas-container">
          <h3 style={{textAlign: 'center', color: 'var(--dorado)', marginBottom: '2rem'}}>
            Horarios Semana {semanaActual + 1}
          </h3>
          
          <table className="tabla-horarios">
            <thead>
              <tr>
                <th>Hora/Día</th>
                {dias.map(dia => (
                  <th key={dia}>{dia}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {horarios.map(hora => (
                <tr key={hora}>
                  <td style={{fontWeight: 'bold', color: 'var(--dorado)'}}>
                    {hora}
                    <span className="hora-info">hs</span>
                  </td>
                  {dias.map(dia => {
                    const ocupado = estaOcupado(dia, hora);
                    return (
                      <td 
                        key={`${dia}-${hora}`}
                        className={ocupado ? 'hora-ocupada' : 'hora-disponible'}
                        onClick={() => !ocupado && manejarReserva(dia, hora)}
                        title={ocupado ? 'Horario ocupado' : 'Click para reservar'}
                      >
                        {ocupado ? '❌ Ocupado' : '✅ Disponible'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal de Confirmación */}
      {modalAbierto && (
        <div className="modal">
          <div className="modal-contenido">
            <div className="modal-header">
              <h3>Confirmar Reserva</h3>
              <button className="cerrar-modal" onClick={() => setModalAbierto(false)}>
                ×
              </button>
            </div>
            <form onSubmit={confirmarReserva}>
              <p style={{marginBottom: '2rem', textAlign: 'center'}}>
                ¿Confirmar reserva para el <strong>{reservaSeleccionada.dia}</strong> 
                a las <strong>{reservaSeleccionada.hora}</strong>?
              </p>
              
              <div className="input-group">
                <label htmlFor="nombre">Nombre completo</label>
                <input 
                  type="text" 
                  id="nombre" 
                  required 
                  placeholder="Ingresa tu nombre completo"
                />
              </div>
              
              <div className="input-group">
                <label htmlFor="telefono">Teléfono</label>
                <input 
                  type="tel" 
                  id="telefono" 
                  required 
                  placeholder="Ingresa tu teléfono"
                />
              </div>
              
              <div className="input-group">
                <label htmlFor="servicio">Servicio</label>
                <select id="servicio" required>
                  <option value="">Selecciona un servicio</option>
                  <option value="corte">Corte de Pelo - $8.000</option>
                  <option value="corte-barba">Corte y Barba - $12.000</option>
                  <option value="afeitado">Afeitado Tradicional - $7.000</option>
                  <option value="barba">Arreglo de Barba - $6.000</option>
                  <option value="tinte">Tinte - $10.000</option>
                </select>
              </div>
              
              <div style={{display: 'flex', gap: '1rem', marginTop: '2rem'}}>
                <CustomButton type="button" variant="secondary" onClick={() => setModalAbierto(false)}>
                  Cancelar
                </CustomButton>
                <CustomButton type="submit" variant="primary">
                  Confirmar Reserva
                </CustomButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reservas;