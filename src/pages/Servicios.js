import React from 'react';
import CustomButton from '../components/CustomButton';

function Servicios() {
  const servicios = [
    { 
      nombre: 'Corte de Pelo', 
      precio: '$8.000',
      duracion: '30 min',
      descripcion: 'Corte profesional adaptado a tu estilo y tipo de cabello',
      caracteristicas: ['Técnicas modernas', 'Acompañamiento personalizado', 'Productos premium'],
      icono: '✂️'
    },
    { 
      nombre: 'Corte y Barba', 
      precio: '$12.000',
      duracion: '45 min',
      descripcion: 'Combo completo para un look renovado y elegante',
      caracteristicas: ['Corte personalizado', 'Arreglo de barba', 'Mascarilla nutritiva'],
      icono: '🧔'
    },
    { 
      nombre: 'Afeitado Tradicional', 
      precio: '$7.000',
      duracion: '25 min',
      descripcion: 'Afeitado clásico con navaja y productos de primera calidad',
      caracteristicas: ['Navaja profesional', 'Toallas calientes', 'After shave premium'],
      icono: '🪒'
    },
    { 
      nombre: 'Arreglo de Barba', 
      precio: '$6.000',
      duracion: '20 min',
      descripcion: 'Perfilado y cuidado especializado para tu barba',
      caracteristicas: ['Diseño personalizado', 'Aceites naturales', 'Terminación perfecta'],
      icono: '💈'
    },
    { 
      nombre: 'Tinte Capilar', 
      precio: '$10.000',
      duracion: '40 min',
      descripcion: 'Coloración profesional con productos de alta calidad',
      caracteristicas: ['Productos no dañinos', 'Asesoría de color', 'Resultado natural'],
      icono: '🎨'
    },
    { 
      nombre: 'Tratamiento Facial', 
      precio: '$9.000',
      duracion: '35 min',
      descripcion: 'Limpieza profunda y cuidado especial para tu piel',
      caracteristicas: ['Limpieza profunda', 'Hidratación', 'Relajación facial'],
      icono: '🧴'
    }
  ];

  return (
    <div className="page">
      <section className="servicios">
        <h2>Nuestros Servicios Premium</h2>
        <p className="servicios-descripcion">
          Ofrecemos una experiencia única con servicios de alta calidad realizados por expertos. 
          Cada servicio incluye asesoramiento personalizado y productos premium.
        </p>
        
        <div className="servicios-grid">
          {servicios.map((servicio, index) => (
            <div key={index} className="servicio-card">
              <div className="servicio-header">
                <div className="servicio-icono">{servicio.icono}</div>
                <h3>{servicio.nombre}</h3>
              </div>
              
              <div className="servicio-precio">
                {servicio.precio}
                <span className="servicio-duracion"> • {servicio.duracion}</span>
              </div>
              
              <p className="servicio-descripcion">{servicio.descripcion}</p>
              
              <ul className="servicio-caracteristicas">
                {servicio.caracteristicas.map((caracteristica, idx) => (
                  <li key={idx}>✓ {caracteristica}</li>
                ))}
              </ul>
              
              <div className="servicio-actions">
                <CustomButton variant="primary" size="small">
                  Reservar
                </CustomButton>
              </div>
            </div>
          ))}
        </div>
        
        <div className="servicios-info-adicional">
          <div className="info-card">
            <h4>🎯 Calidad Garantizada</h4>
            <p>Todos nuestros servicios utilizan productos de primera calidad y técnicas profesionales</p>
          </div>
          <div className="info-card">
            <h4>⏰ Puntualidad</h4>
            <p>Respetamos tu tiempo. Sesiones programadas con duración exacta</p>
          </div>
          <div className="info-card">
            <h4>💎 Experiencia Premium</h4>
            <p>Ambiente cómodo, atención personalizada y resultados excepcionales</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Servicios;