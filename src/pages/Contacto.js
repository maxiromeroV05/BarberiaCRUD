import React from 'react';

function Contacto() {
  return (
    <div className="page">
      <section className="contacto">
        <h2>Contáctanos</h2>
        <div className="contacto-info">
          <p><strong>Dirección:</strong> Salitrera Santa Laura 2395</p>
          <p><strong>Teléfono:</strong> +56969080247</p>
          <p><strong>Horario:</strong> Lunes a Sábado 9:00 - 20:00 hrs</p>
        </div>
        
        <div className="social-links">
          <a href="https://www.instagram.com/m.alexander.34" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="https://wa.me/56969080247" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}

export default Contacto;