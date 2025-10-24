import React from 'react';
import { FaWrench, FaMapMarkedAlt, FaCar, FaHistory } from 'react-icons/fa';

const featuresData = [
  {
    icon: <FaWrench />,
    title: 'Diagnóstico Inteligente',
    description: 'Describe los síntomas y obtén una orientación clara sobre posibles fallas con nuestro asistente virtual.',
  },
  {
    icon: <FaMapMarkedAlt />,
    title: 'Búsqueda de Talleres',
    description: 'Encuentra profesionales de confianza cerca de ti, filtrados y valorados por una comunidad de conductores.',
  },
  {
    icon: <FaCar />,
    title: 'Gestión de Garaje',
    description: 'Registra todos tus vehículos y lleva un control preciso del mantenimiento y kilometraje de cada uno.',
  },
  {
    icon: <FaHistory />,
    title: 'Historial Digital Completo',
    description: 'Accede a todo el historial de servicios, reparaciones y facturas de tu auto en cualquier momento.',
  },
];

const Features = () => {
  return (
    <section id="features" className="features">
      <div className="container">
        <h2>Todo lo que necesitas para cuidar tu auto</h2>
        <div className="features-grid">
          {featuresData.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;