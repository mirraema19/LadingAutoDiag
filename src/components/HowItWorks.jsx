import React from 'react';
import step1 from '../assets/chat.jpg';
import step2 from '../assets/Taller.jpg';
import step3 from '../assets/citas.jpg';

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="container">
      <h2>Simple, rápido y eficiente</h2>
      <div className="how-it-works-step">
        <div className="step-content">
          <span className="step-number">Paso 1</span>
          <h3>Diagnostica</h3>
          <p>Usa nuestro asistente de chat para describir el problema de tu auto. Recibirás un análisis preliminar y los siguientes pasos recomendados.</p>
        </div>
        <div className="step-image">
          <img src={step1} alt="Diagnóstico de vehículo" />
        </div>
      </div>
      <div className="how-it-works-step">
        <div className="step-content">
          <span className="step-number">Paso 2</span>
          <h3>Encuentra</h3>
          <p>Explora una lista de talleres mecánicos cercanos, compara sus calificaciones, especialidades y reseñas de otros usuarios para elegir el mejor para ti.</p>
        </div>
        <div className="step-image">
          <img src={step2} alt="Búsqueda de talleres" />
        </div>
      </div>
      <div className="how-it-works-step">
        <div className="step-content">
          <span className="step-number">Paso 3</span>
          <h3>Gestiona</h3>
          <p>Agenda tu cita y mantén un registro digital de cada servicio. Tu historial de mantenimiento siempre estará organizado y accesible.</p>
        </div>
        <div className="step-image">
          <img src={step3} alt="Gestión de historial" />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;