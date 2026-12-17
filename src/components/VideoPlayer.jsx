import React, { useState } from 'react';
import { FaPlay } from 'react-icons/fa6';

export default function VideoPlayer({ youtubeId, title, autoPlay = false, className = '' }) {
  const [playing, setPlaying] = useState(autoPlay);

  if (!youtubeId) return null;

  return (
    <div className={`video-player ${className}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
          title={title || 'Video educativo en YouTube'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="video-player__facade"
          onClick={() => setPlaying(true)}
          aria-label={`Reproducir video: ${title || 'YouTube'}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
          <span className="video-player__scrim" aria-hidden="true" />
          <span className="video-player__play" aria-hidden="true">
            <FaPlay />
          </span>
          <span className="video-player__caption">
            <span className="video-player__kicker">Video de YouTube</span>
            <strong>{title}</strong>
          </span>
        </button>
      )}
    </div>
  );
}
