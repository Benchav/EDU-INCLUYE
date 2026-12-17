import React, { useEffect, useMemo, useState } from 'react';
import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6';
import PageIntro from '../components/PageIntro';
import CategoryCard from '../components/CategoryCard';
import { categoriesWithCounts } from '../lib/catalog';
import { categoryStats } from '../lib/learning';

const FILTERS = [
  { id: 'all', label: 'Todas' },
  { id: 'fresh', label: 'Sin empezar' },
  { id: 'progress', label: 'En curso' },
  { id: 'done', label: 'Completadas' },
];

export default function Glosario() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    document.title = 'Categorías · EduIncluye';
  }, []);

  const cats = useMemo(
    () =>
      categoriesWithCounts().map((category) => ({
        ...category,
        stats: categoryStats(category.id),
      })),
    [],
  );

  const normalized = query.trim().toLowerCase();
  const filtered = cats.filter((category) => {
    const matchesQuery =
      !normalized ||
      `${category.name} ${category.shortName} ${category.description} ${category.eyebrow}`
        .toLowerCase()
        .includes(normalized);
    const pct = category.stats.percent;
    const matchesFilter =
      filter === 'all' ||
      (filter === 'fresh' && pct === 0) ||
      (filter === 'progress' && pct > 0 && pct < 100) ||
      (filter === 'done' && pct === 100);
    return matchesQuery && matchesFilter;
  });

  const totalSeen = cats.reduce((acc, category) => acc + category.stats.seen, 0);
  const totalContents = cats.reduce((acc, category) => acc + category.count, 0);

  return (
    <div className="page glossario-page">
      <PageIntro
        kicker="VOCABULARIO EN SEÑAS"
        title={
          <>
            Elige una categoría.<br />
            <em>Aprende a tu ritmo.</em>
          </>
        }
        subtitle="Ocho mundos de vocabulario cotidiano con video, explicación y seguimiento. Empieza por lo que más uses y avanza desde ahí."
        actions={
          <div className="glossary-progress card card--tight">
            <p className="mono">TU AVANCE</p>
            <strong>
              {totalSeen}
              <span>/{totalContents}</span>
            </strong>
            <p>señas vistas en total</p>
          </div>
        }
      />

      <div className="toolbar">
        <div className="search-box">
          <FaMagnifyingGlass className="search-box__icon" aria-hidden="true" />
          <input
            type="search"
            placeholder="Buscar por nombre, tema o descripción…"
            aria-label="Buscar categorías"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              className="search-box__clear"
              onClick={() => setQuery('')}
              aria-label="Limpiar búsqueda"
            >
              <FaXmark />
            </button>
          )}
        </div>
        <div className="filter-chips" role="group" aria-label="Filtrar por avance">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`chip-btn ${filter === item.id ? 'is-active' : ''}`}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <p className="results-line" aria-live="polite">
        Mostrando <strong>{filtered.length}</strong> de {cats.length} categorías
        {normalized ? ` para “${query.trim()}”` : ''}
      </p>

      {filtered.length ? (
        <div className="category-grid">
          {filtered.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              count={category.count}
              stats={category.stats}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-state__icon">
            <FaMagnifyingGlass />
          </span>
          <h2>No encontramos esa categoría</h2>
          <p>Prueba con otra palabra o vuelve a mostrar todas las categorías.</p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
          >
            Ver todas
          </button>
        </div>
      )}
    </div>
  );
}
