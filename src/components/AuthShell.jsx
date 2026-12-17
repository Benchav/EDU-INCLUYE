import React from 'react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';

export default function AuthShell({ children }) {
  return (
    <div className="auth">
      <aside className="auth__pitch">
        <Link to="/" className="brand brand--auth" aria-label="EduIncluye">
          <BrandMark size={44} decorative />
          <span className="brand__text">
            <strong>
              EduIncluye<span className="brand__dot">.</span>
            </strong>
            <span>Lengua de Señas Nicaragüense</span>
          </span>
        </Link>

        <div className="auth__pitch-body">
          <p className="kicker kicker--light">APRENDER SIN BARRERAS</p>
          <h2>
            Aprende con las manos,
            <br />
            <em>conecta con el corazón.</em>
          </h2>
          <p className="auth__lead">
            Un espacio para descubrir la Lengua de Señas Nicaragüense con videos reales,
            vocabulario cotidiano y práctica a tu ritmo.
          </p>
          <ul className="auth__features">
            <li>
              <span className="mono">01</span>
              <div>
                <strong>8 categorías, 65 señas</strong>
                <p>Saludos, familia, números, colores, comidas y más.</p>
              </div>
            </li>
            <li>
              <span className="mono">02</span>
              <div>
                <strong>Videos de la comunidad sorda</strong>
                <p>Canal 15 · Agarra la Seña, BICU, Teletón Nicaragua y UNICEF.</p>
              </div>
            </li>
            <li>
              <span className="mono">03</span>
              <div>
                <strong>Tu ritmo, tu progreso</strong>
                <p>Todo se guarda en este navegador, sin nube ni servidores.</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="auth__pitch-footer">
          <span>65 señas</span>
          <span>22 videos</span>
          <span>100% local</span>
        </div>
        <span className="auth__orb auth__orb--one" aria-hidden="true" />
        <span className="auth__orb auth__orb--two" aria-hidden="true" />
        <BrandMark size={280} decorative className="auth__watermark" />
      </aside>

      <section className="auth__panel">
        <div className="auth__panel-inner">{children}</div>
      </section>
    </div>
  );
}
