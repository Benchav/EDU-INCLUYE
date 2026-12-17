import React, { useEffect } from 'react';
import { FaLink, FaXmark } from 'react-icons/fa6';
import VideoPlayer from './VideoPlayer';
import { TOPIC_LABELS } from '../lib/catalog';

export default function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="video-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="video-modal__panel">
        <button
          type="button"
          className="icon-btn video-modal__close"
          onClick={onClose}
          aria-label="Cerrar video"
        >
          <FaXmark />
        </button>
        <div className="video-modal__player">
          <VideoPlayer youtubeId={video.youtubeId} title={video.title} autoPlay />
        </div>
        <div className="video-modal__body">
          <div className="video-modal__meta">
            <span className={`topic topic--${video.topic}`}>{TOPIC_LABELS[video.topic]}</span>
            {video.duration && <span className="mono">{video.duration}</span>}
          </div>
          <h2 id="video-modal-title">{video.title}</h2>
          <p className="video-modal__channel">{video.channel}</p>
          <p className="video-modal__desc">{video.description}</p>
          <a
            className="btn btn--ghost btn--sm"
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            target="_blank"
            rel="noreferrer"
          >
            Abrir en YouTube <FaLink size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
