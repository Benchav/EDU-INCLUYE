import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaBookOpen,
  FaDownload,
  FaFileArrowDown,
  FaLightbulb,
  FaPlay,
  FaVideo,
} from 'react-icons/fa6';
import PageIntro from '../components/PageIntro';
import VideoCard from '../components/VideoCard';
import VideoModal from '../components/VideoModal';
import VideoPlayer from '../components/VideoPlayer';
import { videos, videosByTopic, getVideoById, TOPIC_LABELS } from '../lib/catalog';

const TOPICS = ['all', 'lsn', 'cultura', 'docencia', 'historias'];

export default function Recursos() {
  const [topic, setTopic] = useState('all');
  const [activeVideo, setActiveVideo] = useState(null);
  const featured = getVideoById('rukz6uuLbzg');

  useEffect(() => {
    document.title = 'Recursos · EduIncluye';
  }, []);

  const filtered = videosByTopic(topic);
  const gridVideos =
    topic === 'all' ? filtered.filter((video) => video.id !== featured.id) : filtered;

  return (
    <div className="page recursos-page">
      <PageIntro
        kicker="BIBLIOTECA ABIERTA"
        title={
          <>
            Aprende también <em>con videos.</em>
          </>
        }
        subtitle="Una selección curada de YouTube: series de Lengua de Señas Nicaragüense, historia de la comunidad sorda y recursos para docentes."
        actions={
          <div className="mini-stat card card--tight">
            <p className="mono">BIBLIOTECA</p>
            <strong>{videos.length}</strong>
            <p>videos verificados</p>
          </div>
        }
      />

      {featured && (
        <section className="featured-video card" aria-labelledby="featured-video-title">
          <div className="featured-video__player">
            <VideoPlayer
              youtubeId={featured.youtubeId}
              title={featured.title}
              className="video-player--hero"
            />
          </div>
          <div className="featured-video__body">
            <p className="kicker">VIDEO DESTACADO · PARA EMPEZAR</p>
            <h2 id="featured-video-title">{featured.title}</h2>
            <p className="featured-video__channel">
              {featured.channel} {featured.duration ? `· ${featured.duration}` : ''}
            </p>
            <p>{featured.description}</p>
            <div className="btn-row">
              <button
                type="button"
                className="btn btn--ink btn--sm"
                onClick={() => setActiveVideo(featured)}
              >
                <FaPlay size={10} /> Abrir reproductor
              </button>
              <a
                className="btn btn--ghost btn--sm"
                href={`https://www.youtube.com/watch?v=${featured.youtubeId}`}
                target="_blank"
                rel="noreferrer"
              >
                Ver en YouTube
              </a>
            </div>
          </div>
        </section>
      )}

      <section className="recursos-library" aria-labelledby="videos-title">
        <div className="section-head">
          <div>
            <p className="kicker">EXPLORA POR TEMA</p>
            <h2 id="videos-title">Videos para aprender y compartir</h2>
          </div>
          <span className="results-pill mono">{filtered.length} videos</span>
        </div>

        <div className="filter-chips" role="group" aria-label="Filtrar videos por tema">
          {TOPICS.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip-btn ${topic === item ? 'is-active' : ''}`}
              aria-pressed={topic === item}
              onClick={() => setTopic(item)}
            >
              {item === 'all' ? 'Todos' : TOPIC_LABELS[item]}
              <span className="chip-btn__count">
                {item === 'all' ? videos.length : videosByTopic(item).length}
              </span>
            </button>
          ))}
        </div>

        <div className="video-grid">
          {gridVideos.map((video) => (
            <VideoCard key={video.id} video={video} onPlay={setActiveVideo} />
          ))}
        </div>
      </section>

      <section className="recursos-materials" aria-labelledby="materials-title">
        <div className="section-head">
          <div>
            <p className="kicker">PARA LLEVAR CONTIGO</p>
            <h2 id="materials-title">Materiales y guías</h2>
          </div>
        </div>
        <div className="materials-grid">
          <article className="material-card card accent-coral">
            <span className="material-card__icon">
              <FaFileArrowDown />
            </span>
            <p className="kicker">PDF · 22 MB</p>
            <h3>Diccionario LSN</h3>
            <p>
              Diccionario de Lengua de Señas Nicaragüense para estudiar sin conexión y consultar
              vocabulario cuando lo necesites.
            </p>
            <a className="btn btn--ink btn--sm" href="/Diccionario-LSN.pdf" download>
              <FaDownload size={12} /> Descargar PDF
            </a>
          </article>

          <article className="material-card card accent-teal">
            <span className="material-card__icon">
              <FaBookOpen />
            </span>
            <p className="kicker">PRÁCTICA</p>
            <h3>Pon a prueba lo aprendido</h3>
            <p>
              Preguntas cortas con pistas, racha y precisión. Ideal para dos minutos al día antes
              de dormir o después de clase.
            </p>
            <Link className="btn btn--soft btn--sm" to="/practica">
              Ir a práctica <FaPlay size={10} />
            </Link>
          </article>

          <article className="material-card card accent-sun">
            <span className="material-card__icon">
              <FaLightbulb />
            </span>
            <p className="kicker">CONSEJO</p>
            <h3>Mira, repite y convive</h3>
            <p>
              Los videos son de canales de la comunidad sorda nicaragüense. Mira con calma,
              practica frente al espejo y comparte lo aprendido con tu familia.
            </p>
            <Link className="btn btn--ghost btn--sm" to="/glosario">
              Empezar por categorías
            </Link>
          </article>
        </div>
      </section>

      <p className="source-note">
        <FaVideo size={12} /> Videos alojados en YouTube; los derechos pertenecen a sus canales
        (Canal 15 · Agarra la Seña, Plataforma Virtual BICU, Teletón Nicaragua, Revista Seña
        Nica, VOSTV+, UNICEF Nicaragua, Canal 4 Nicaragua y otros). Enlaces verificados el 17 de
        diciembre de 2026.
      </p>

      {activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}
    </div>
  );
}
