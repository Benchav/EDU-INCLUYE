import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChartSimple,
  FaFire,
  FaHeart,
  FaPlay,
  FaLightbulb,
} from 'react-icons/fa6';
import PageIntro from '../components/PageIntro';
import ProgressBar from '../components/ProgressBar';
import CategoryCard from '../components/CategoryCard';
import VideoPlayer from '../components/VideoPlayer';
import { useAuth } from '../hooks/useAuth';
import { categoriesWithCounts, getVideoById } from '../lib/catalog';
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

  return (
    <div className="page home-page" data-tick={tick}>
      <PageIntro
        kicker="TU RUTA DE APRENDIZAJE"
        title={
          <>
            Hola, {firstName}.<br />
            <em>¿Qué seña aprendemos hoy?</em>
          </>
        }
        subtitle="Avanza a tu ritmo: mira un video, marca lo que ya reconoces y pon a prueba tu memoria con la práctica diaria."
        actions={
          <Link to="/glosario" className="btn btn--primary">
            Explorar categorías <FaArrowRight size={13} />
          </Link>
        }
      />

      <section className="stat-strip" aria-label="Resumen de tu aprendizaje">
        <article className="stat-card">
          <span className="stat-card__icon stat-card__icon--coral">
            <FaChartSimple />
          </span>
          <p className="mono stat-card__label">PROGRESO TOTAL</p>
          <strong className="stat-card__value">{stats.percent}%</strong>
          <ProgressBar value={stats.percent} tone="ink" />
          <p className="stat-card__hint">
            {stats.seen} de {stats.totalContents} señas vistas
          </p>
        </article>

        <article className="stat-card">
          <span className="stat-card__icon stat-card__icon--teal">
            <FaFire />
          </span>
          <p className="mono stat-card__label">RACHA ACTUAL</p>
          <strong className="stat-card__value">{practice.streak}</strong>
          <p className="stat-card__hint">
            Respuestas correctas seguidas · Mejor: {practice.bestStreak}
          </p>
        </article>

        <article className="stat-card">
          <span className="stat-card__icon stat-card__icon--sun">
            <FaLightbulb />
          </span>
          <p className="mono stat-card__label">PRECISIÓN EN PRÁCTICA</p>
          <strong className="stat-card__value">{accuracy}%</strong>
          <ProgressBar value={accuracy} tone="accent" />
          <p className="stat-card__hint">
            {practice.correct} de {practice.attempts} aciertos
          </p>
        </article>

        <article className="stat-card">
          <span className="stat-card__icon stat-card__icon--lilac">
            <FaHeart />
          </span>
          <p className="mono stat-card__label">SEÑAS GUARDADAS</p>
          <strong className="stat-card__value">{stats.favorites}</strong>
          <p className="stat-card__hint">
            En {stats.categoriesStarted} de {stats.totalCategories} categorías
          </p>
        </article>
      </section>

      <section className={`continue-card accent-${cont.category.accent}`}>
        <div className="continue-card__content">
          <p className="kicker">CONTINUAR DONDE QUEDASTE</p>
          <h2>{cont.category.name}</h2>
          <p className="continue-card__desc">{cont.category.description}</p>
          <div className="chip-row">
            <span className="chip">{cont.total} señas</span>
            <span className="chip">Nivel {cont.category.level}</span>
            <span className="chip">Video incluido</span>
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
                {cont.percent === 100 ? 'Repasar' : 'Continuar con'} «{cont.nextContent.name}»{' '}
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
          <span className="continue-card__caption">
            Video · {cont.category.shortName}
          </span>
        </Link>
      </section>

      <div className="home-columns">
        <section className="home-block" aria-labelledby="home-cats-title">
          <div className="section-head">
            <div>
              <p className="kicker">EXPLORA EL VOCABULARIO</p>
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
              <p className="kicker">PARA EMPEZAR</p>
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
                <span className={`topic topic--${introVideo.topic}`}>
                  Lengua de señas
                </span>
                <h3>{introVideo.title}</h3>
                <p className="feature-video__channel">{introVideo.channel}</p>
                <p className="feature-video__desc">{introVideo.description}</p>
                <Link to="/recursos" className="text-link">
                  Ver los 22 videos <FaArrowRight size={11} />
                </Link>
              </div>
            </article>
          )}
        </aside>
      </div>

      <section className="practice-banner accent-sun">
        <div className="practice-banner__text">
          <p className="kicker">PRÁCTICA DIARIA</p>
          <h2>Dos minutos al día hacen la diferencia.</h2>
          <p>
            Responde preguntas cortas sobre las señas que ya viste. Tus aciertos y tu racha se
            guardan automáticamente en este navegador.
          </p>
          <div className="chip-row">
            <span className="chip">{practice.attempts} respuestas</span>
            <span className="chip">{accuracy}% de precisión</span>
            <span className="chip">Mejor racha: {practice.bestStreak}</span>
          </div>
        </div>
        <div className="practice-banner__actions">
          <Link to="/practica" className="btn btn--ink btn--lg">
            Empezar práctica <FaPlay size={11} />
          </Link>
        </div>
      </section>
    </div>
  );
}
