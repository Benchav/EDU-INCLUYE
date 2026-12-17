import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaCompass } from 'react-icons/fa6';
import BrandMark from '../components/BrandMark';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Página no encontrada · EduIncluye';
  }, []);

  return (
    <div className="page not-found-page">
      <div className="not-found card">
        <div className="not-found__mark">
          <BrandMark size={58} decorative />
        </div>
        <p className="kicker">ERROR 404 · FUERA DEL MAPA</p>
        <h1>
          Esta seña todavía
          <br />
          <em>no existe.</em>
        </h1>
        <p className="not-found__text">
          La página que buscabas no está aquí. Vuelve al inicio para seguir con tu ruta o explora
          las categorías de vocabulario.
        </p>
        <div className="btn-row not-found__actions">
          <Link to="/home" className="btn btn--primary">
            <FaArrowLeft size={12} /> Ir al inicio
          </Link>
          <Link to="/glosario" className="btn btn--ghost">
            <FaCompass size={12} /> Ver categorías
          </Link>
        </div>
      </div>
    </div>
  );
}
