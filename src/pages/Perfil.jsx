import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaArrowRight,
  FaDownload,
  FaEnvelope,
  FaHeart,
  FaShieldHalved,
  FaRightFromBracket,
  FaTrashCan,
  FaCircleCheck,
  FaFire,
  FaChartSimple,
} from 'react-icons/fa6';
import PageIntro from '../components/PageIntro';
import ProgressBar from '../components/ProgressBar';
import { useAuth } from '../hooks/useAuth';
import { categories, getCategory } from '../lib/catalog';
import { categoryStats, favoriteContents, overallStats } from '../lib/learning';
import {
  clearAllLocalData,
  clearProgressData,
  exportLocalData,
  getMessages,
  getPracticeStats,
} from '../lib/storage';
import { toast } from '../lib/toast';

function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export default function Perfil() {
  const { user, saveAccount, logout } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [error, setError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmWipe, setConfirmWipe] = useState(false);
  const [, setTick] = useState(0);
  const refresh = () => setTick((value) => value + 1);

  useEffect(() => {
    document.title = 'Mi progreso · EduIncluye';
  }, []);

  const stats = overallStats();
  const practice = getPracticeStats();
  const accuracy = practice.attempts
    ? Math.round((practice.correct / practice.attempts) * 100)
    : 0;
  const favorites = favoriteContents();
  const messages = getMessages();

  const handleSave = (event) => {
    event.preventDefault();
    setError('');
    try {
      saveAccount({ name, email });
      toast('Perfil actualizado', {
        tone: 'success',
        description: 'Tus datos se guardaron en este navegador.',
      });
    } catch (err) {
      setError(err.message || 'No se pudo guardar el perfil.');
    }
  };

  const handleExport = () => {
    const data = exportLocalData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'edu-incluye-mis-datos.json';
    link.click();
    URL.revokeObjectURL(url);
    toast('Datos exportados', { description: 'Se descargó edu-incluye-mis-datos.json.' });
  };

  const handleResetProgress = () => {
    clearProgressData();
    setConfirmReset(false);
    refresh();
    toast('Progreso reiniciado', {
      description: 'Se borraron señas vistas, favoritos y práctica.',
    });
  };

  const handleWipeAll = () => {
    clearAllLocalData();
    logout();
    toast('Datos locales borrados', {
      description: 'Se eliminaron cuenta, progreso y mensajes de este navegador.',
    });
    navigate('/', { replace: true });
  };

  return (
    <div className="page perfil-page">
      <PageIntro
        kicker="MI ESPACIO"
        title={
          <>
            Tu progreso,
            <br />
            <em>{user?.name?.split(' ')[0] || 'estudiante'}.</em>
          </>
        }
        subtitle="Revisa lo que ya aprendiste, guarda tus señas favoritas y administra los datos que viven en este navegador."
        actions={
          <Link to="/glosario" className="btn btn--primary">
            Seguir aprendiendo <FaArrowRight size={13} />
          </Link>
        }
      />

      <div className="profile-layout">
        <div className="profile-main">
          <section className="profile-card card">
            <div className="profile-card__head">
              <span className="avatar avatar--xl">{initials(user?.name)}</span>
              <div>
                <p className="kicker">CUENTA LOCAL</p>
                <h2>{user?.name}</h2>
                <p className="profile-card__email">{user?.email}</p>
              </div>
              <span className="badge badge--ink">
                <FaShieldHalved size={11} /> Sin servidores
              </span>
            </div>

            <form className="profile-form" onSubmit={handleSave} noValidate>
              {error && (
                <p className="form-alert" role="alert">
                  {error}
                </p>
              )}
              <div className="field-grid">
                <div className="field">
                  <label htmlFor="profile-name">Nombre</label>
                  <input
                    id="profile-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="profile-email">Correo</label>
                  <input
                    id="profile-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn--ink btn--sm">
                Guardar cambios
              </button>
            </form>
          </section>

          <section className="panel" aria-labelledby="profile-categories-title">
            <div className="section-head">
              <div>
                <p className="kicker">AVANCE POR CATEGORÍA</p>
                <h2 id="profile-categories-title">Tu recorrido</h2>
              </div>
              <span className="results-pill mono">{stats.percent}% total</span>
            </div>
            <div className="profile-category-list">
              {categories.map((category) => {
                const catStats = categoryStats(category.id);
                return (
                  <Link
                    key={category.id}
                    to={`/curso?cat=${category.id}`}
                    className={`profile-category accent-${category.accent}`}
                  >
                    <div className="profile-category__top">
                      <strong>{category.name}</strong>
                      <span className="mono">
                        {catStats.seen}/{catStats.total}
                      </span>
                    </div>
                    <ProgressBar value={catStats.percent} tone="accent" />
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="panel" aria-labelledby="profile-favs-title">
            <div className="section-head">
              <div>
                <p className="kicker">GUARDADAS CON CORAZÓN</p>
                <h2 id="profile-favs-title">Tus señas favoritas</h2>
              </div>
              <span className="results-pill mono">{favorites.length}</span>
            </div>
            {favorites.length ? (
              <div className="favorite-list">
                {favorites.map((item) => (
                  <Link
                    key={item.id}
                    to={`/curso/${item.id}`}
                    className="favorite-item"
                  >
                    <span className="favorite-item__icon">
                      <FaHeart size={12} />
                    </span>
                    <span>
                      <strong>{item.name}</strong>
                      <small>{getCategory(item.categoryId)?.name}</small>
                    </span>
                    <FaArrowRight size={11} />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="empty-inline">
                <p>
                  Todavía no has guardado señas. En cada lección puedes tocar el corazón para
                  tenerlas a mano.
                </p>
                <Link to="/glosario" className="text-link">
                  Explorar categorías <FaArrowRight size={11} />
                </Link>
              </div>
            )}
          </section>
        </div>

        <aside className="profile-side">
          <section className="panel panel--side">
            <p className="kicker">RESUMEN</p>
            <div className="profile-stat-grid">
              <div>
                <span className="stat-card__icon stat-card__icon--coral">
                  <FaChartSimple />
                </span>
                <strong>{stats.percent}%</strong>
                <p>progreso total</p>
              </div>
              <div>
                <span className="stat-card__icon stat-card__icon--teal">
                  <FaCircleCheck />
                </span>
                <strong>
                  {stats.seen}
                  <small>/{stats.totalContents}</small>
                </strong>
                <p>señas vistas</p>
              </div>
              <div>
                <span className="stat-card__icon stat-card__icon--sun">
                  <FaFire />
                </span>
                <strong>{practice.bestStreak}</strong>
                <p>mejor racha</p>
              </div>
              <div>
                <span className="stat-card__icon stat-card__icon--lilac">
                  <FaHeart />
                </span>
                <strong>{stats.favorites}</strong>
                <p>favoritas</p>
              </div>
            </div>
            <p className="muted-small">
              Precisión en práctica: <strong>{accuracy}%</strong> en {practice.attempts}{' '}
              respuestas.
            </p>
          </section>

          <section className="panel panel--side">
            <p className="kicker">DATOS Y PRIVACIDAD</p>
            <h2>Todo queda en tu navegador</h2>
            <p className="muted-small">
              Tu cuenta, progreso, favoritos, práctica y mensajes se guardan en localStorage.
              No hay servidor ni envío de datos. Puedes exportarlos o borrarlos cuando quieras.
            </p>
            <div className="side-actions">
              <button type="button" className="btn btn--soft btn--sm btn--block" onClick={handleExport}>
                <FaDownload size={12} /> Exportar mis datos (JSON)
              </button>
              {!confirmReset ? (
                <button
                  type="button"
                  className="btn btn--ghost btn--sm btn--block"
                  onClick={() => setConfirmReset(true)}
                >
                  Reiniciar solo el progreso
                </button>
              ) : (
                <div className="inline-confirm">
                  <p>Se borran señas vistas, favoritos y práctica. Tu cuenta se conserva.</p>
                  <div className="btn-row">
                    <button
                      type="button"
                      className="btn btn--danger btn--sm"
                      onClick={handleResetProgress}
                    >
                      Sí, reiniciar
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() => setConfirmReset(false)}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="panel panel--side">
            <p className="kicker">SESIÓN</p>
            <div className="side-actions">
              <Link to="/contacto" className="btn btn--ghost btn--sm btn--block">
                <FaEnvelope size={12} /> Escribir un mensaje
              </Link>
              <button
                type="button"
                className="btn btn--ghost btn--sm btn--block"
                onClick={() => {
                  logout();
                  navigate('/', { replace: true });
                }}
              >
                <FaRightFromBracket size={12} /> Cerrar sesión
              </button>
              {!confirmWipe ? (
                <button
                  type="button"
                  className="btn btn--danger-ghost btn--sm btn--block"
                  onClick={() => setConfirmWipe(true)}
                >
                  <FaTrashCan size={12} /> Borrar todos mis datos locales
                </button>
              ) : (
                <div className="inline-confirm inline-confirm--danger">
                  <p>
                    Se borrarán tu cuenta local, progreso, favoritos, práctica y mensajes
                    ({messages.length} mensajes). Esta acción no se puede deshacer.
                  </p>
                  <div className="btn-row">
                    <button
                      type="button"
                      className="btn btn--danger btn--sm"
                      onClick={handleWipeAll}
                    >
                      Borrar todo
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() => setConfirmWipe(false)}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
