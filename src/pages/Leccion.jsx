import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaHeart,
  FaRegHeart,
  FaPlay,
} from 'react-icons/fa6';
import CategoryIcon from '../components/CategoryIcon';
import VideoPlayer from '../components/VideoPlayer';
import {
  categoryContents,
  getCategory,
  getContent,
  videoForCategory,
} from '../lib/catalog';
import { getProgress, isFavorite, setSeen, toggleFavorite } from '../lib/storage';
import { toast } from '../lib/toast';

export default function Leccion() {
  const { leccionId } = useParams();
  const content = getContent(leccionId);
  const [, setTick] = useState(0);
  const refresh = () => setTick((value) => value + 1);

  useEffect(() => {
    if (content) document.title = `${content.name} · ${getCategory(content.categoryId)?.name || 'Lección'} · EduIncluye`;
    else document.title = 'Lección no encontrada · EduIncluye';
  }, [content]);

  if (!content) {
    return (
      <div className="page">
        <div className="empty-state">
          <span className="empty-state__icon">
            <FaArrowLeft />
          </span>
          <h1>No encontramos esa lección</h1>
          <p>Puede que el enlace esté incompleto o que la seña haya cambiado de sitio.</p>
          <Link to="/glosario" className="btn btn--primary">
            Volver a categorías
          </Link>
        </div>
      </div>
    );
  }

  const category = getCategory(content.categoryId);
  const list = categoryContents(content.categoryId);
  const index = list.findIndex((item) => item.id === content.id);
  const prev = index > 0 ? list[index - 1] : null;
  const next = index < list.length - 1 ? list[index + 1] : null;
  const progress = getProgress();
  const isSeenNow = Boolean(progress[content.id]?.seen);
  const favorite = isFavorite(content.id);
  const video = videoForCategory(category);

  const handleToggleSeen = () => {
    setSeen(content.id, !isSeenNow);
    refresh();
    toast(!isSeenNow ? 'Seña marcada como vista' : 'Visto desmarcado', {
      tone: !isSeenNow ? 'success' : 'default',
    });
  };

  const handleToggleFavorite = () => {
    const nextFavs = toggleFavorite(content.id);
    refresh();
    toast(nextFavs.includes(content.id) ? 'Guardada en favoritos' : 'Quitada de favoritos');
  };

  return (
    <div className={`page lesson-page accent-${category?.accent || 'coral'}`}>
      <Link to={`/curso?cat=${category?.id}`} className="back-link">
        <FaArrowLeft size={11} /> Volver a {category?.name}
      </Link>

      <div className="lesson-layout">
        <article className="lesson-main">
          <header className="lesson-header">
            <p className="kicker">
              {category?.name} · Seña {String(index + 1).padStart(2, '0')} de{' '}
              {String(list.length).padStart(2, '0')}
            </p>
            <div className="lesson-header__title">
              <span className="lesson-header__icon">
                <CategoryIcon name={category?.icon} size={26} />
              </span>
              <h1>{content.name}</h1>
            </div>
            <p className="lesson-lead">{content.description}</p>
          </header>

          {video && (
            <section className="panel lesson-video">
              <div className="section-head">
                <div>
                  <p className="kicker">Video de la categoría</p>
                  <h2>Mira la seña en contexto</h2>
                </div>
              </div>
              <VideoPlayer
                youtubeId={video.youtubeId}
                title={video.title}
                className="video-player--hero"
              />
              <div className="panel__foot">
                <div>
                  <h3>{video.title}</h3>
                  <p>{video.channel}</p>
                </div>
                <Link to="/recursos" className="text-link">
                  Más videos <FaArrowRight size={11} />
                </Link>
              </div>
            </section>
          )}

          <section className="lesson-actions">
            <button
              type="button"
              className={`btn ${isSeenNow ? 'btn--soft' : 'btn--primary'}`}
              onClick={handleToggleSeen}
            >
              <FaCheck size={12} /> {isSeenNow ? 'Vista · tocar para desmarcar' : 'Marcar como vista'}
            </button>
            <button
              type="button"
              className={`btn btn--ghost ${favorite ? 'is-favorited' : ''}`}
              onClick={handleToggleFavorite}
              aria-pressed={favorite}
            >
              {favorite ? <FaHeart size={12} /> : <FaRegHeart size={12} />}
              {favorite ? 'Guardada en favoritos' : 'Guardar en favoritos'}
            </button>
          </section>

          <section className="lesson-tip">
            <span className="lesson-tip__icon">
              <FaPlay size={12} />
            </span>
            <div>
              <h2>Cómo practicarla</h2>
              <p>
                Mira el video una vez completo, observa la posición de las manos y la expresión
                del rostro, y repite la seña despacio frente al espejo. Si tienes dudas, vuelve
                al inicio del video y revisa el vocabulario de la categoría.
              </p>
            </div>
          </section>

          <nav className="lesson-nav" aria-label="Señas anterior y siguiente">
            {prev ? (
              <Link to={`/curso/${prev.id}`} className="lesson-nav__link lesson-nav__link--prev">
                <span className="mono">Anterior</span>
                <strong>
                  <FaArrowLeft size={11} /> {prev.name}
                </strong>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={`/curso/${next.id}`} className="lesson-nav__link lesson-nav__link--next">
                <span className="mono">Siguiente</span>
                <strong>
                  {next.name} <FaArrowRight size={11} />
                </strong>
              </Link>
            ) : (
              <Link to={`/curso?cat=${category?.id}`} className="lesson-nav__link lesson-nav__link--next">
                <span className="mono">Fin de la categoría</span>
                <strong>
                  Volver a {category?.shortName} <FaArrowRight size={11} />
                </strong>
              </Link>
            )}
          </nav>
        </article>

        <aside className="lesson-side">
          <section className="panel panel--side">
            <div className="section-head">
              <div>
                <p className="kicker">En esta categoría</p>
                <h2>{category?.name}</h2>
              </div>
            </div>
            <ol className="lesson-playlist">
              {list.map((item, itemIndex) => (
                <li key={item.id}>
                  <Link
                    to={`/curso/${item.id}`}
                    className={`lesson-playlist__item ${item.id === content.id ? 'is-active' : ''}`}
                    aria-current={item.id === content.id ? 'page' : undefined}
                  >
                    <span className="mono">{String(itemIndex + 1).padStart(2, '0')}</span>
                    <span className="lesson-playlist__name">{item.name}</span>
                    <span className="lesson-playlist__state" aria-hidden="true">
                      <FaCheck size={10} />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        </aside>
      </div>
    </div>
  );
}
