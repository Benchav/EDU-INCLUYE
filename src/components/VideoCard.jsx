import React from 'react';
import { FaPlay } from 'react-icons/fa6';
import { TOPIC_LABELS } from '../lib/catalog';

export default function VideoCard({ video, onPlay, compact = false }) {
  return (
    <article className={`video-card ${compact ? 'video-card--compact' : ''}`}>
      <button
        type="button"
        className="video-card__thumb"
        onClick={() => onPlay?.(video)}
        aria-label={`Ver video: ${video.title}`}
      >
        <img
          src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />
        <span className="video-card__play" aria-hidden="true">
          <FaPlay />
        </span>
        {video.duration && <span className="video-card__duration mono">{video.duration}</span>}
      </button>
      <div className="video-card__body">
        <div className="video-card__meta">
          <span className={`topic topic--${video.topic}`}>{TOPIC_LABELS[video.topic]}</span>
        </div>
        <h3>{video.title}</h3>
        <p className="video-card__channel">{video.channel}</p>
        {!compact && <p className="video-card__desc">{video.description}</p>}
        <button type="button" className="text-link" onClick={() => onPlay?.(video)}>
          Ver video <FaPlay size={10} />
        </button>
      </div>
    </article>
  );
}
