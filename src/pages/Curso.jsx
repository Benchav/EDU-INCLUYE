import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaHeart,
  FaRegHeart,
  FaPlay,
} from 'react-icons/fa6';
import PageIntro from '../components/PageIntro';
import CategoryCard from '../components/CategoryCard';
import CategoryIcon from '../components/CategoryIcon';
import ProgressBar from '../components/ProgressBar';
import VideoPlayer from '../components/VideoPlayer';
import {
  categoriesWithCounts,
  categoryContents,
  getCategory,
  getVideoById,
  videoForCategory,
} from '../lib/catalog';
import { categoryStats } from '../lib/learning';
import {
  getProgress,
  isFavorite,
  markCategorySeen,
  setPrefs,
  setSeen,
  toggleFavorite,
} from '../lib/storage';
import { toast } from '../lib/toast';

export default function Curso() {
  const [searchParams] = useSearchParams();
  const catId = searchParams.get('cat');
  const category = getCategory(catId);
  const [, setTick] = useState(0);
  const refresh = () => setTick((value) => value + 1);

  useEffect(() => {
    if (category) {
      setPrefs({ lastCategory: category.id });
      document.title = `${category.name} · EduIncluye`;
    } else {
      document.title = 'Categorías · EduIncluye';
    }
  }, [category]);

  if (!catId || !category) {
    const cats = categoriesWithCounts();
    return (
      <div className="page curso-page">
        <PageIntro
          kicker="Elige un tema"
          title={
            <>
              ¿Por dónde quieres <em>empezar?</em>
            </>
          }
          subtitle="Cada categoría reúne su propio video, vocabulario y seguimiento de progreso."
        />
        <div className="category-grid">
          {cats.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              count={cat.count}
              stats={categoryStats(cat.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  const items = categoryContents(category.id);
  const stats = categoryStats(category.id);
  const progress = getProgress();
  const mainVideo = videoForCategory(category);
  const shortVideo = getVideoById(category.shortVideoId);

  const handleToggleSeen = (item) => {
    const nextSeen = !progress[item.id]?.seen;
    setSeen(item.id, nextSeen);
    refresh();
    toast(nextSeen ? 'Seña marcada como vista' : 'Visto desmarcado', {
      tone: nextSeen ? 'success' : 'default',
      description: `«${item.name}» · ${category.name}`,
    });
  };

  const handleToggleFavorite = (item) => {
    const next = toggleFavorite(item.id);
    refresh();
    const active = next.includes(item.id);
    toast(active ? 'Guardada en favoritos' : 'Quitada de favoritos', {
      description: `«${item.name}»`,
    });
  };

  const handleMarkAll = () => {
    if (stats.percent === 100) {
      markCategorySeen(
        items.map((item) => item.id),
        false,
      );
      toast('Categoría reiniciada', { description: 'Puedes volver a marcar las señas.' });
    } else {
      markCategorySeen(
        items.map((item) => item.id),
        true,
      );
      toast('Categoría completada', {
        tone: 'success',
        description: `Marcaste las ${items.length} señas de ${category.name}.`,
      });
    }
    refresh();
  };

  return (
    <div className={`page curso-page accent-${category.accent}`}>
      <Link to="/glosario" className="back-link">
        <FaArrowLeft size={11} /> Volver a categorías
      </Link>

      <section className="category-hero">
        <div className="category-hero__main">
          <div className="category-hero__headline">
            <span className="category-hero__icon">
              <CategoryIcon name={category.icon} size={34} />
            </span>
            <div>
              <p className="kicker">
                CATEGORÍA {String(category.order).padStart(2, '0')} · NIVEL{' '}
                {category.level.toUpperCase()}
              </p>
              <h1>{category.name}</h1>
            </div>
          </div>
          <p className="category-hero__desc">{category.description}</p>
          <div className="chip-row">
            <span className="chip">{items.length} señas</span>
            <span className="chip">
              {stats.seen} de {items.length} vistas
            </span>
            <span className="chip">{category.eyebrow}</span>
            {stats.percent === 100 && <span className="chip chip--done">Completada</span>}
          </div>
          <ProgressBar
            value={stats.percent}
            tone="accent"
            label={`Progreso de la categoría`}
            showLabel
          />
          <div className="btn-row">
            <button
              type="button"
              className={`btn ${stats.percent === 100 ? 'btn--ghost' : 'btn--ink'}`}
              onClick={handleMarkAll}
            >
              {stats.percent === 100 ? 'Reiniciar categoría' : 'Marcar todas como vistas'}
            </button>
          </div>
        </div>
        <div className="category-hero__art" aria-hidden="true">
          <span className="category-hero__index mono">
            {String(category.order).padStart(2, '0')}
          </span>
          <CategoryIcon name={category.icon} size={86} className="category-hero__glyph" />
          <span className="category-hero__art-caption">Video incluido</span>
        </div>
      </section>

      <div className="course-layout">
        <div className="course-main">
          {mainVideo && (
            <section className="panel" aria-labelledby="course-video-title">
              <div className="section-head">
                <div>
                  <p className="kicker">Lección en video</p>
                  <h2 id="course-video-title">Mira y repite con calma</h2>
                </div>
                <span className="topic topic--lsn">Lengua de señas</span>
              </div>
              <VideoPlayer
                youtubeId={mainVideo.youtubeId}
                title={mainVideo.title}
                className="video-player--hero"
              />
              <div className="panel__foot">
                <div>
                  <h3>{mainVideo.title}</h3>
                  <p>{mainVideo.channel} · {mainVideo.duration || 'Video completo'}</p>
                </div>
                <Link to="/recursos" className="text-link">
                  Más videos <FaArrowRight size={11} />
                </Link>
              </div>
            </section>
          )}

          <section className="panel" aria-labelledby="course-vocab-title">
            <div className="section-head">
              <div>
                <p className="kicker">Vocabulario de la categoría</p>
                <h2 id="course-vocab-title">Señas para practicar</h2>
              </div>
              <span className="results-pill mono">
                {stats.seen}/{items.length} vistas
              </span>
            </div>

            <div className="lesson-grid">
              {items.map((item, index) => {
                const seen = Boolean(progress[item.id]?.seen);
                const favorite = isFavorite(item.id);
                return (
                  <article
                    key={item.id}
                    className={`lesson-card ${seen ? 'is-seen' : ''}`}
                  >
                    <div className="lesson-card__top">
                      <span className="lesson-card__code mono">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="lesson-card__actions">
                        <button
                          type="button"
                          className={`icon-toggle ${favorite ? 'is-active' : ''}`}
                          onClick={() => handleToggleFavorite(item)}
                          aria-label={
                            favorite
                              ? `Quitar ${item.name} de favoritos`
                              : `Guardar ${item.name} en favoritos`
                          }
                          aria-pressed={favorite}
                        >
                          {favorite ? <FaHeart size={13} /> : <FaRegHeart size={13} />}
                        </button>
                        <button
                          type="button"
                          className={`icon-toggle icon-toggle--seen ${seen ? 'is-active' : ''}`}
                          onClick={() => handleToggleSeen(item)}
                          aria-label={
                            seen
                              ? `Desmarcar ${item.name} como vista`
                              : `Marcar ${item.name} como vista`
                          }
                          aria-pressed={seen}
                        >
                          <FaCheck size={13} />
                        </button>
                      </div>
                    </div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <Link to={`/curso/${item.id}`} className="text-link">
                      Abrir lección <FaArrowRight size={11} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="course-side">
          {shortVideo && (
            <section className="panel panel--side" aria-labelledby="short-title">
              <p className="kicker">Repaso rápido</p>
              <h2 id="short-title">Un vistazo corto</h2>
              <VideoPlayer
                youtubeId={shortVideo.youtubeId}
                title={`${category.name} · repaso corto`}
                className="video-player--side"
              />
              <p className="muted-small">
                Video corto de apoyo. Vuelve al video principal para ver la explicación
                completa.
              </p>
            </section>
          )}

          <section className="panel panel--side">
            <p className="kicker">Consejo de estudio</p>
            <h2>Señar frente al espejo</h2>
            <p className="muted-small">
              Mira cada seña por completo una vez, repítela despacio y luego intenta hacerla sin
              mirar. Marca la seña como vista solo cuando te sientas cómodo.
            </p>
            <Link to="/practica" className="btn btn--soft btn--sm btn--block">
              Practicar lo aprendido <FaPlay size={10} />
            </Link>
          </section>

          <section className="panel panel--side">
            <p className="kicker">Siguiente paso</p>
            <h2>Más categorías</h2>
            <div className="side-links">
              {categoriesWithCounts()
                .filter((cat) => cat.id !== category.id)
                .slice(0, 4)
                .map((cat) => (
                  <Link key={cat.id} to={`/curso?cat=${cat.id}`} className={`side-link accent-${cat.accent}`}>
                    <span className="side-link__icon">
                      <CategoryIcon name={cat.icon} size={16} />
                    </span>
                    <span>{cat.name}</span>
                    <FaArrowRight size={10} />
                  </Link>
                ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
