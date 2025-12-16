import React from 'react';
import CustomButton from '../components/CustomButton';

function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>BARBERÍA LA 34</h1>
        <p className="descripcion">
          Donde la tradición se encuentra con el estilo moderno. 
          Expertos en cortes clásicos y tendencias actuales.
        </p>
        <CustomButton 
          variant="primary" 
          size="large"
          onClick={() => window.scrollTo(0, document.body.scrollHeight)}
        >
          RESERVA TU CITA
        </CustomButton>
      </section>
    </div>
  );
}

export default Home;