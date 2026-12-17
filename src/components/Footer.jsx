import React from 'react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/home" className="brand brand--footer">
            <BrandMark size={36} decorative />
            <span className="brand__text">
              <strong>
                EduIncluye<span className="brand__dot">.</span>
              </strong>
              <span>Aprender sin barreras</span>
            </span>
          </Link>
          <p>
            Vocabulario, videos y práctica de Lengua de Señas Nicaragüense para aprender a tu
            ritmo, desde cualquier dispositivo.
          </p>
        </div>
        <nav className="site-footer__links" aria-label="Enlaces del pie">
          <Link to="/glosario">Categorías</Link>
          <Link to="/practica">Práctica</Link>
          <Link to="/recursos">Recursos</Link>
          <Link to="/perfil">Mi progreso</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>
        <p className="site-footer__note">
          Proyecto educativo · Todo tu progreso se guarda solo en este navegador.
        </p>
      </div>
    </footer>
  );
}
