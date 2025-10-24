import React, { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi'; // Iconos para el menú

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Efecto para la sombra del header al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Función para abrir/cerrar el menú
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="header-nav">
          <a href="#" className="logo" onClick={() => setIsMenuOpen(false)}>
            AutoDiag
          </a>
          
          {/* Navegación para escritorio */}
          <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <a href="#features" onClick={() => setIsMenuOpen(false)}>Características</a>
            <a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>Cómo Funciona</a>
            <a href="#testimonials" onClick={() => setIsMenuOpen(false)}>Testimonios</a>
            <a href="#cta" className="btn btn-primary nav-cta-button" onClick={() => setIsMenuOpen(false)}>Descargar</a>
          </div>

          {/* Botón de Hamburguesa para móvil */}
          <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;