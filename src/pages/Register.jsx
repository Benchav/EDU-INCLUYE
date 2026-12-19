import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaLock, FaEnvelope, FaUser, FaArrowRight } from 'react-icons/fa6';
import AuthShell from '../components/AuthShell';
import { useAuth } from '../hooks/useAuth';
import { toast } from '../lib/toast';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    try {
      const session = register({ name, email, password });
      toast('Cuenta local creada', {
        tone: 'success',
        description: `Bienvenido, ${session.name.split(' ')[0]}. Ya puedes empezar.`,
      });
      navigate('/home', { replace: true });
    } catch (err) {
      setError(err.message || 'No se pudo crear la cuenta.');
    }
  };

  return (
    <AuthShell>
      <div className="auth-form">
        <p className="kicker">Nueva cuenta local</p>
        <h1>
          Empieza a señar.<span className="title-dot">.</span>
        </h1>
        <p className="auth-form__sub">
          Tu cuenta se guarda solo en este navegador. Sin contraseñas en la nube, sin esperas.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          {error && (
            <p className="form-alert" role="alert">
              {error}
            </p>
          )}

          <div className="field">
            <label htmlFor="name">Nombre completo</label>
            <div className="input-icon-wrap">
              <FaUser className="input-icon" aria-hidden="true" />
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Tu nombre"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
          </div>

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

          <div className="field-grid">
            <div className="field">
              <label htmlFor="password">Contraseña</label>
              <div className="input-icon-wrap">
                <FaLock className="input-icon" aria-hidden="true" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Mínimo 6 caracteres"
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
            <div className="field">
              <label htmlFor="confirm">Repite la contraseña</label>
              <div className="input-icon-wrap">
                <FaLock className="input-icon" aria-hidden="true" />
                <input
                  id="confirm"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Otra vez"
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                />
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn--primary btn--lg btn--block">
            Crear mi cuenta <FaArrowRight size={13} />
          </button>
        </form>

        <p className="auth-form__foot">
          ¿Ya tienes una cuenta? <Link to="/">Iniciar sesión</Link>
        </p>
        <p className="auth-form__note">
          Consejo: usa una contraseña que puedas recordar; se guarda en este navegador.
        </p>
      </div>
    </AuthShell>
  );
}
