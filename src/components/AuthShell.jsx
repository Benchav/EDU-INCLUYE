import React from 'react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';

export default function AuthShell({ children }) {
  return (
    <div className="auth">
      <aside className="auth__pitch">
        <Link to="/" className="brand brand--auth" aria-label="EduIncluye">
          <BrandMark size={40} decorative />
          <span className="brand__text">
            <strong>
              EduIncluye<span className="brand__dot">.</span>
            </strong>
            <span>Lengua de Señas Nicaragüense</span>
          </span>
        </Link>

        <figure className="auth__plate">
          <div className="sign-plate">
            <img
              src="/senas/hola.webp"
              alt="Ilustración de la seña Hola en Lengua de Señas Nicaragüense"
            />
          </div>
          <figcaption>
            <span>Hola · seña de saludo</span>
            <span className="mono">Diccionario LSN, p. 13</span>
          </figcaption>
        </figure>

        <div className="auth__pitch-foot">
          <p>
            Diccionario ilustrado, videos de la comunidad sorda y práctica visual para aprender
            Lengua de Señas Nicaragüense a tu ritmo.
          </p>
          <dl className="auth__facts">
            <div>
              <dt>8</dt>
              <dd>categorías</dd>
            </div>
            <div>
              <dt>65</dt>
              <dd>señas</dd>
            </div>
            <div>
              <dt>22</dt>
              <dd>videos</dd>
            </div>
          </dl>
        </div>
      </aside>

      <section className="auth__panel">
        <div className="auth__panel-inner">{children}</div>
      </section>
    </div>
  );
}
