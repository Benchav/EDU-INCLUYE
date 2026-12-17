import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCircleCheck } from 'react-icons/fa6';
import CategoryIcon from './CategoryIcon';
import ProgressBar from './ProgressBar';

export default function CategoryCard({ category, count = 0, stats, compact = false }) {
  const pct = stats?.percent ?? 0;
  const seen = stats?.seen ?? 0;
  return (
    <Link
      to={`/curso?cat=${category.id}`}
      className={`category-card accent-${category.accent} ${compact ? 'category-card--compact' : ''}`}
    >
      <div className="category-card__top">
        <span className="category-card__icon">
          <CategoryIcon name={category.icon} size={compact ? 20 : 26} />
        </span>
        <span className="category-card__top-right">
          {pct === 100 && (
            <span className="category-card__done" title="Categoría completada">
              <FaCircleCheck size={13} aria-hidden="true" /> Completada
            </span>
          )}
          <span className="category-card__index mono">
            {String(category.order).padStart(2, '0')}
          </span>
        </span>
      </div>
      <p className="category-card__eyebrow">{category.eyebrow}</p>
      <h3>{category.name}</h3>
      {!compact && <p className="category-card__desc">{category.description}</p>}
      <div className="category-card__meta">
        <span>{count} señas</span>
        <span>{category.level}</span>
      </div>
      {stats && (
        <ProgressBar
          value={pct}
          tone="accent"
          label={seen ? `${seen} de ${count} vistas` : ' Sin empezar'}
          showLabel={seen > 0}
        />
      )}
      <span className="category-card__cta">
        Explorar <FaArrowRight size={12} />
      </span>
    </Link>
  );
}
