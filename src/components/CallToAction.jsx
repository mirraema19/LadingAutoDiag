import React from 'react';
import googleplay from '../assets/play.png'; // tu imagen

const CallToAction = () => {
  return (
    <section id="cta" className="container">
      <div className="cta-section" style={styles.section}>
        <h2 style={styles.title}>Toma el control de tu vehículo hoy mismo</h2>
        <p style={styles.text}>
          Disponible en Android. Descarga <strong>AutoDiag</strong> y únete a miles de conductores
          que gestionan su auto de forma inteligente.
        </p>

        <div style={styles.storeContainer}>
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.link}
          >
            <img
              src={googleplay}
              alt="Google Play Store"
              style={styles.playImage}
            />
          </a>
        </div>
      </div>
    </section>
  );
};

// 🎨 Estilos en objeto para mantener todo ordenado
const styles = {
  section: {
    textAlign: 'center',
    padding: '60px 20px',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '10px',
  },
  text: {
    fontSize: '1.1rem',
    color: '#555',
    maxWidth: '600px',
    margin: '0 auto',
  },
  storeContainer: {
    marginTop: '30px',
    display: 'flex',
    justifyContent: 'center',
  },
  link: {
    display: 'inline-block',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  playImage: {
    height: '60px', // 👈 controla la altura del botón
    width: 'auto',  // mantiene proporción
    cursor: 'pointer',
    borderRadius: '12px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)',
  },
};

// Efecto hover con CSS-in-JS
styles.link[':hover'] = {
  transform: 'scale(1.05)',
  boxShadow: '0 6px 12px rgba(0, 0, 0, 0.2)',
};

export default CallToAction;
