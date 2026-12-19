import React, { useEffect, useState } from 'react';
import { FaEnvelope, FaCircleInfo, FaMapLocationDot, FaPaperPlane } from 'react-icons/fa6';
import PageIntro from '../components/PageIntro';
import { useAuth } from '../hooks/useAuth';
import { getMessages, saveMessage } from '../lib/storage';
import { toast } from '../lib/toast';

const initialForm = { name: '', email: '', message: '' };

export default function Contacto() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    ...initialForm,
    name: user?.name || '',
    email: user?.email || '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);
  const [messages, setMessages] = useState(getMessages);

  useEffect(() => {
    document.title = 'Contacto · EduIncluye';
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    try {
      const entry = saveMessage({
        name: form.name,
        email: form.email,
        message: form.message,
      });
      setMessages(getMessages());
      setSuccess(entry);
      setForm((prev) => ({ ...prev, message: '' }));
      toast('Mensaje guardado', {
        tone: 'success',
        description: 'Quedó registrado en este navegador.',
      });
    } catch (err) {
      setError(err.message || 'No se pudo guardar el mensaje.');
    }
  };

  return (
    <div className="page contacto-page">
      <PageIntro
        kicker="Hablemos"
        title={
          <>
            ¿Dudas o ideas? <em>Escríbenos.</em>
          </>
        }
        subtitle="Este espacio es una demo local: tu mensaje se guarda en este navegador para que puedas probar el flujo completo sin depender de un servidor."
      />

      <div className="contact-layout">
        <section className="panel contact-form-panel">
          <div className="section-head">
            <div>
              <p className="kicker">Formulario</p>
              <h2>Cuéntanos en qué te podemos ayudar</h2>
            </div>
          </div>

          {success && (
            <div className="form-success" role="status">
              <strong>¡Listo! Tu mensaje quedó guardado.</strong>
              <p>
                Referencia <span className="mono">{success.id}</span> · puedes verlo en la lista
                de mensajes locales.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {error && (
              <p className="form-alert" role="alert">
                {error}
              </p>
            )}
            <div className="field-grid">
              <div className="field">
                <label htmlFor="contact-name">Nombre</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Tu nombre"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Correo</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="tu@correo.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="contact-message">Mensaje</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Escribe tu mensaje o sugerencia…"
                value={form.message}
                onChange={handleChange}
              />
            </div>
            <div className="contact-form__foot">
              <button type="submit" className="btn btn--primary">
                Guardar mensaje <FaPaperPlane size={12} />
              </button>
              <p className="muted-small">
                Se guarda localmente; no se envía a ningún servidor.
              </p>
            </div>
          </form>
        </section>

        <aside className="contact-side">
          <section className="panel panel--side accent-coral">
            <p className="kicker">Contacto</p>
            <h2>EduIncluye</h2>
            <ul className="contact-info">
              <li>
                <span className="contact-info__icon">
                  <FaEnvelope size={14} />
                </span>
                <div>
                  <strong>Correo</strong>
                  <p>edu-incluye@gmail.com</p>
                </div>
              </li>
              <li>
                <span className="contact-info__icon">
                  <FaMapLocationDot size={14} />
                </span>
                <div>
                  <strong>Ubicación</strong>
                  <p>Managua, Nicaragua</p>
                </div>
              </li>
            </ul>
            <p className="muted-small">
              Proyecto educativo para acercar la Lengua de Señas Nicaragüense a más personas.
            </p>
          </section>

          <section className="panel panel--side">
            <p className="kicker">Cómo funciona esta demo</p>
            <h2>
              <FaCircleInfo size={14} /> Todo local
            </h2>
            <p className="muted-small">
              No hay backend ni envío de correos. Los mensajes que guardes aquí quedan en{' '}
              <span className="mono">localStorage</span> y puedes verlos abajo; si borras los
              datos del navegador, desaparecen.
            </p>
          </section>
        </aside>
      </div>

      <section className="panel local-messages" aria-labelledby="local-messages-title">
        <div className="section-head">
          <div>
            <p className="kicker">Guardados en este navegador</p>
            <h2 id="local-messages-title">Tus mensajes locales</h2>
          </div>
          <span className="results-pill mono">{messages.length}</span>
        </div>
        {messages.length ? (
          <ul className="message-list">
            {messages.map((entry) => (
              <li key={entry.id} className="message-item">
                <div className="message-item__head">
                  <strong>{entry.name}</strong>
                  <span className="mono">
                    {new Date(entry.createdAt).toLocaleString('es-NI', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </span>
                </div>
                <p className="message-item__email">{entry.email}</p>
                <p>{entry.message}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted-small">
            Aún no hay mensajes guardados. Envía el formulario para ver cómo se persiste.
          </p>
        )}
      </section>
    </div>
  );
}
