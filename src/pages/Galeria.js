import React from 'react';

function Galeria() {
  const fotos = [
    { 
      src: '/images/Corte1.jpeg', 
      alt: 'Corte Moderno', 
      precio: '$8.000',
      descripcion: 'Corte moderno con estilo contemporáneo y acabado perfecto'
    },
    { 
      src: '/images/Corte2.jpeg', 
      alt: 'Estilo Clásico', 
      precio: '$8.000',
      descripcion: 'Corte clásico elegante con líneas definidas y profesionalismo'
    },
    { 
      src: '/images/Corte3.jpeg', 
      alt: 'Degradado Perfecto', 
      precio: '$8.000',
      descripcion: 'Degradado impecable con transiciones suaves y diseño personalizado'
    },
    { 
      src: '/images/Corte4.jpeg', 
      alt: 'Corte Premium', 
      precio: '$8.000',
      descripcion: 'Corte premium con técnicas avanzadas y productos de calidad'
    }
  ];

  return (
    <div className="page">
      <section className="galeria">
        <h2>Galería de Trabajos</h2>
        <p className="galeria-descripcion">
          Descubre la excelencia en cada corte. Nuestros barberos expertos 
          combinan técnicas tradicionales con las últimas tendencias para 
          crear el estilo perfecto para ti.
        </p>
        <div className="galeria-grid">
          {fotos.map((foto, index) => (
            <div key={index} className="foto-card">
              <div className="foto-container">
                <img 
                  src={foto.src} 
                  alt={foto.alt}
                  loading="lazy"
                />
              </div>
              <div className="foto-info">
                <h3>{foto.alt}</h3>
                <p className="foto-descripcion">{foto.descripcion}</p>
                <p className="precio">{foto.precio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Galeria;