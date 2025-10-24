import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-about">
            <h3>AutoDiag</h3>
            <p>Tu asistente automotriz inteligente. Hacemos que el cuidado de tu vehículo sea simple, transparente y organizado.</p>
          </div>
          <div className="footer-links">
            <h3>Enlaces Rápidos</h3>
            <ul>
              <li><a href="#features">Características</a></li>
              <li><a href="#how-it-works">Cómo Funciona</a></li>
              <li><a href="#cta">Descargar</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h3>Legal</h3>
            <ul>
              <li><a href="#">Términos de Servicio</a></li>
              <li><a href="#">Política de Privacidad</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AutoDiag. Tú Mejor Opción.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;