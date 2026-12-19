import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaPlay } from 'react-icons/fa6';
import ProgressBar from '../components/ProgressBar';
import CategoryCard from '../components/CategoryCard';
import VideoPlayer from '../components/VideoPlayer';
import { useAuth } from '../hooks/useAuth';
import { categoriesWithCounts, getVideoById, practica, videos } from '../lib/catalog';
import { overallStats, continueLearning, categoryStats } from '../lib/learning';
import { getPrefs, getPracticeStats } from '../lib/storage';

export default function Home() {
  const { user } = useAuth();
  const [tick] = useState(0);

  useEffect(() => {
    document.title = 'Inicio · EduIncluye';
  }, []);

  const firstName = user?.name?.split(' ')[0] || 'Estudiante';
  const stats = overallStats();
  const cont = continueLearning(getPrefs().lastCategory);
  const practice = getPracticeStats();
  const accuracy = practice.attempts
    ? Math.round((practice.correct / practice.attempts) * 100)
    : 0;
  const cats = categoriesWithCounts();
  const introVideo = getVideoById('rukz6uuLbzg');
  const dayIndex = Math.floor(Date.now() / 86400000) % practica.length;
  const signOfDay = practica[dayIndex];

  return (
    <div className="page home-page" data-tick={tick}>
      <header className="home-head">
        <div>
          <p className="kicker">Tu semana en LSN</p>
          <h1>
            Hola, <em>{firstName}</em>
          </h1>
          <p className="home-head__lede">
            Retoma donde quedaste o entrena la mirada con una seña del diccionario.
          </p>
        </div>
        <Link to="/glosario" className="btn btn--ghost">
          Ver categorías <FaArrowRight size={13} />
        </Link>
      </header>

      <div className="home-top-grid">
        <section
          className={`continue-card accent-${cont.category.accent}`}
          aria-labelledby="continue-title"
        >
          <div className="continue-card__content">
            <p className="kicker">Continuar donde quedaste</p>
            <h2 id="continue-title">{cont.category.name}</h2>
            <p className="continue-card__desc">{cont.category.description}</p>
            <div className="chip-row">
              <span className="chip">{cont.total} señas</span>
              <span className="chip">Nivel {cont.category.level.toLowerCase()}</span>
            </div>
            <ProgressBar
              value={cont.percent}
              tone="accent"
              label={`${cont.seen} de ${cont.total} vistas`}
              showLabel
            />
            <div className="btn-row">
              {cont.nextContent && (
                <Link to={`/curso/${cont.nextContent.id}`} className="btn btn--ink">
                  {cont.percent === 100 ? 'Repasar' : 'Continuar con'} {cont.nextContent.name}{' '}
                  <FaArrowRight size={13} />
                </Link>
              )}
              <Link to={`/curso?cat=${cont.category.id}`} className="btn btn--ghost">
                Ver categoría
              </Link>
            </div>
          </div>
          <Link
            to={`/curso?cat=${cont.category.id}`}
            className="continue-card__art"
            aria-label={`Ver la categoría ${cont.category.name}`}
          >
            <img
              className="continue-card__thumb"
              src={`https://i.ytimg.com/vi/${cont.category.videoId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
            />
            <span className="continue-card__scrim" aria-hidden="true" />
            <span className="continue-card__number mono">
              {String(cont.category.order).padStart(2, '0')}
            </span>
            <span className="continue-card__play" aria-hidden="true">
              <FaPlay size={13} />
            </span>
            <span className="continue-card__caption">Video · {cont.category.shortName}</span>
          </Link>
        </section>

        <aside className="sign-of-day" aria-labelledby="sign-of-day-title">
          <p className="kicker" id="sign-of-day-title">
            Seña del día
          </p>
          <Link to="/practica" className="sign-of-day__plate" aria-label="Ir a la práctica visual">
            <img
              src={signOfDay.image}
              alt="Ilustración de una seña en Lengua de Señas Nicaragüense"
              loading="lazy"
            />
          </Link>
          <p className="sign-of-day__copy">
            Mira la ilustración y adivina qué palabra representa. Luego puedes repasar su
            explicación en la práctica.
          </p>
          <Link to="/practica" className="btn btn--primary btn--sm">
            Adivinar la palabra <FaArrowRight size={12} />
          </Link>
        </aside>
      </div>

      <section className="progress-band" aria-label="Resumen de tu aprendizaje">
        <div className="progress-band__lead">
          <p className="kicker">Progreso total</p>
          <strong>{stats.percent}%</strong>
          <ProgressBar value={stats.percent} tone="accent" />
          <small>
            {stats.seen} de {stats.totalContents} señas vistas
          </small>
        </div>
        <dl className="progress-band__stats">
          <div>
            <dt>Señas vistas</dt>
            <dd>
              {stats.seen}
              <small>/{stats.totalContents}</small>
            </dd>
          </div>
          <div>
            <dt>Aciertos seguidos</dt>
            <dd>
              {practice.streak}
              <small>mejor {practice.bestStreak}</small>
            </dd>
          </div>
          <div>
            <dt>Precisión</dt>
            <dd>{accuracy}%</dd>
          </div>
          <div>
            <dt>Guardadas</dt>
            <dd>{stats.favorites}</dd>
          </div>
        </dl>
      </section>

      <div className="home-columns">
        <section className="home-block" aria-labelledby="home-cats-title">
          <div className="section-head">
            <div>
              <p className="kicker">Vocabulario</p>
              <h2 id="home-cats-title">Categorías para practicar</h2>
            </div>
            <Link to="/glosario" className="text-link">
              Ver todas <FaArrowRight size={11} />
            </Link>
          </div>
          <div className="category-grid category-grid--compact">
            {cats.slice(0, 4).map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                count={category.count}
                stats={categoryStats(category.id)}
                compact
              />
            ))}
          </div>
        </section>

        <aside className="home-block">
          <div className="section-head">
            <div>
              <p className="kicker">Para empezar</p>
              <h2>Video de la semana</h2>
            </div>
          </div>
          {introVideo && (
            <article className="feature-video card">
              <VideoPlayer
                youtubeId={introVideo.youtubeId}
                title={introVideo.title}
                className="video-player--card"
              />
              <div className="feature-video__body">
                <span className="topic topic--lsn">Lengua de señas</span>
                <h3>{introVideo.title}</h3>
                <p className="feature-video__channel">{introVideo.channel}</p>
                <p className="feature-video__desc">{introVideo.description}</p>
                <Link to="/recursos" className="text-link">
                  Ver los {videos.length} videos <FaArrowRight size={11} />
                </Link>
              </div>
            </article>
          )}
        </aside>
      </div>

      <section className="practice-strip" aria-labelledby="practice-strip-title">
        <div>
          <p className="kicker">Práctica visual</p>
          <h2 id="practice-strip-title">Mira la seña. Adivina la palabra.</h2>
          <p>
            {practica.length} ilustraciones del diccionario LSN para reconocer señas reales. Llevas{' '}
            {practice.attempts} respuestas y {accuracy}% de precisión.
          </p>
        </div>
        <Link to="/practica" className="btn btn--lg">
          Empezar práctica <FaPlay size={12} />
        </Link>
      </section>
    </div>
  );
}
