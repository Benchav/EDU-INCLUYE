import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaLock, FaEnvelope, FaArrowRight } from 'react-icons/fa6';
import AuthShell from '../components/AuthShell';
import { useAuth } from '../hooks/useAuth';
import { DEMO_USER, getPrefs, setPrefs } from '../lib/storage';
import { toast } from '../lib/toast';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const prefs = getPrefs();
  const [email, setEmail] = useState(prefs.lastEmail || '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(Boolean(prefs.lastEmail));
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const finish = (session, message) => {
    if (remember) setPrefs({ lastEmail: session.email });
    else setPrefs({ lastEmail: '' });
    toast(message, {
      tone: 'success',
      description: `Hola, ${session.name.split(' ')[0]}. Tu progreso te espera.`,
    });
    navigate('/home', { replace: true });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    try {
      const session = login(email, password);
      finish(session, 'Sesión iniciada');
    } catch (err) {
      setError(err.message || 'No se pudo iniciar sesión.');
    }
  };

  const handleDemo = () => {
    setError('');
    try {
      const session = login(DEMO_USER.email, DEMO_USER.password);
      finish(session, 'Entraste con la cuenta demo');
    } catch (err) {
      setError(err.message || 'No se pudo iniciar con la demo.');
    }
  };

  return (
    <AuthShell>
      <div className="auth-form">
        <p className="kicker">01 · ACCESO</p>
        <h1>
          Bienvenido de nuevo.<span className="title-dot">.</span>
        </h1>
        <p className="auth-form__sub">
          Entra para continuar con tus señas, tu práctica y tus favoritos.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          {error && (
            <p className="form-alert" role="alert">
              {error}
            </p>
          )}

          <div className="field">
            <label htmlFor="email">Correo</label>
            <div className="input-icon-wrap">
              <FaEnvelope className="input-icon" aria-hidden="true" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <div className="field__label-row">
              <label htmlFor="password">Contraseña</label>
            </div>
            <div className="input-icon-wrap">
              <FaLock className="input-icon" aria-hidden="true" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Escribe tu contraseña"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                type="button"
                className="input-action"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            <span>Recordar mi correo en este dispositivo</span>
          </label>

          <button type="submit" className="btn btn--primary btn--lg btn--block">
            Iniciar sesión <FaArrowRight size={13} />
          </button>
        </form>

        <div className="demo-box">
          <div>
            <p className="kicker">CUENTA DEMO</p>
            <div className="demo-box__creds">
              <span><span className="mono">Correo</span> demo@edu-incluye.app</span>
              <span><span className="mono">Contraseña</span> demo1234</span>
            </div>
          </div>
          <button type="button" className="btn btn--soft btn--sm" onClick={handleDemo}>
            Probar la demo
          </button>
        </div>

        <p className="auth-form__foot">
          ¿Aún no tienes cuenta? <Link to="/register">Crear cuenta local</Link>
        </p>
        <p className="auth-form__note">
          Sin servidores: tus datos y tu avance viven solo en este navegador.
        </p>
      </div>
    </AuthShell>
  );
}
