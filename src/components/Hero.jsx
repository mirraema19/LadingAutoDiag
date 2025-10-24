import React from 'react';
import phoneMockup from '../assets/phone-mockup.jpg';
import googlePlayBadge from '../assets/googleplay.png';

const Hero = () => {
  return (
    <section className="hero container">
      <div className="hero-content">
        <h1>Toma el control de tu auto. Tu asistente automotriz inteligente.</h1>
        <p>
          Diagnostica problemas, encuentra talleres de confianza y gestiona el
          historial de tu vehículo. Pasa del mantenimiento reactivo al proactivo.
        </p>
        <div className="store-buttons">
          <a href="#"><img src={googlePlayBadge} alt="Descargar en Google Play" /></a>
        </div>
      </div>
      <div className="hero-image">
        <img src={phoneMockup} alt="App de AutoDiag en un teléfono" />
      </div>
    </section>
  );
};

export default Hero;