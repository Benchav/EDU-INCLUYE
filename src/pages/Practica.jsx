import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaLightbulb,
  FaCircleCheck,
  FaCircleXmark,
} from 'react-icons/fa6';
import CategoryIcon from '../components/CategoryIcon';
import ProgressBar from '../components/ProgressBar';
import { contents, getCategory, practica } from '../lib/catalog';
import { getPracticeStats, recordPracticeAnswer, resetPracticeStats } from '../lib/storage';
import { toast } from '../lib/toast';

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(question) {
  const excluded = question.excludeOptions || [];
  const sameCat = contents
    .filter(
      (item) =>
        item.categoryId === question.categoryId &&
        item.name !== question.answer &&
        !excluded.includes(item.name),
    )
    .map((item) => item.name);
  const others = contents
    .filter(
      (item) =>
        item.categoryId !== question.categoryId &&
        item.name !== question.answer &&
        !sameCat.includes(item.name),
    )
    .map((item) => item.name);
  const pool = sameCat.length >= 3 ? shuffle(sameCat) : shuffle([...new Set([...sameCat, ...others])]);
  const distractors = pool.slice(0, 3);
  return shuffle([question.answer, ...distractors]);
}

function buildDeck() {
  return shuffle(practica).map((question) => ({
    ...question,
    options: buildOptions(question),
  }));
}

export default function Practica() {
  const [deck, setDeck] = useState(buildDeck);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState(null);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [stats, setStats] = useState(getPracticeStats);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    document.title = 'Práctica visual · EduIncluye';
  }, []);

  const current = deck[index] || deck[0];
  const category = useMemo(() => getCategory(current.categoryId), [current.categoryId]);
  const accuracy = stats.attempts ? Math.round((stats.correct / stats.attempts) * 100) : 0;
  const progressValue = Math.round(((index + (result !== null ? 1 : 0)) / deck.length) * 100);
  const hint = `${current.answer[0].toUpperCase()}${'·'.repeat(Math.max(0, current.answer.length - 1))}`;

  useEffect(() => {
    const next = deck[(index + 1) % deck.length];
    if (next?.image) {
      const preload = new Image();
      preload.src = next.image;
    }
  }, [deck, index]);

  const handleAnswer = (option) => {
    if (result !== null) return;
    setSelected(option);
    const isCorrect = option === current.answer;
    setResult(isCorrect);
    const nextStats = recordPracticeAnswer(isCorrect);
    setStats(nextStats);
  };

  const handleNext = () => {
    setResult(null);
    setSelected(null);
    setShowHint(false);
    if (index + 1 >= deck.length) {
      setDeck(buildDeck());
      setIndex(0);
    } else {
      setIndex(index + 1);
    }
  };

  const handleReset = () => {
    resetPracticeStats();
    setStats(getPracticeStats());
    setConfirmReset(false);
    toast('Estadísticas reiniciadas', { description: 'Tu racha y precisión empiezan de cero.' });
  };

  return (
    <div className={`page practica-page accent-${category?.accent || 'teal'}`}>
      <header className="practice-head">
        <div>
          <p className="kicker">Práctica visual</p>
          <h1>
            Mira la seña. <em>Adivina la palabra.</em>
          </h1>
          <p className="practice-head__lede">
            Ilustraciones del diccionario LSN. Sin cronómetro: puedes pedir una pista de letras
            cuando quieras.
          </p>
        </div>
        <div className="practice-head__stats" aria-label="Estadísticas de práctica">
          <div>
            <span>Precisión</span>
            <strong>{accuracy}%</strong>
          </div>
          <div>
            <span>Aciertos seguidos</span>
            <strong>{stats.streak}</strong>
          </div>
          <div>
            <span>Respuestas</span>
            <strong>{stats.attempts}</strong>
          </div>
        </div>
      </header>

      <div className="practice-layout">
        <section className="quiz-card panel" aria-labelledby="quiz-question">
          <header className="quiz-card__top">
            <span className="quiz-cat">
              <CategoryIcon name={category?.icon || 'hand'} size={14} />
              {category?.name}
            </span>
            <span className="quiz-count">
              {String(index + 1).padStart(2, '0')} / {String(deck.length).padStart(2, '0')}
            </span>
          </header>
          <ProgressBar value={progressValue} tone="accent" label="Ronda de práctica" />

          <figure className="quiz-sign">
            <img
              src={current.image}
              alt="Ilustración de una seña en Lengua de Señas Nicaragüense"
              width="640"
              height="440"
            />
            <figcaption>Seña {String(index + 1).padStart(2, '0')} · Diccionario LSN</figcaption>
          </figure>

          <div className="quiz-main">
            <h2 id="quiz-question">¿Qué palabra representa esta seña?</h2>

            {!showHint ? (
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setShowHint(true)}
              >
                <FaLightbulb size={12} /> Ver pista de letras
              </button>
            ) : (
              <p className="quiz-hint">
                <FaLightbulb size={12} /> Empieza con <strong>{current.answer[0]}</strong> y tiene{' '}
                {current.answer.length} letras. <span className="mono">{hint}</span>
              </p>
            )}

            <div className="quiz-options" id="quiz-options">
              {current.options.map((option) => {
                let className = 'quiz-option';
                if (result !== null) {
                  if (option === current.answer) className += ' is-correct';
                  else if (option === selected) className += ' is-wrong';
                }
                return (
                  <button
                    key={option}
                    type="button"
                    className={className}
                    onClick={() => handleAnswer(option)}
                    disabled={result !== null}
                  >
                    <span>{option}</span>
                    {result !== null && option === current.answer && (
                      <FaCircleCheck size={16} aria-hidden="true" />
                    )}
                    {result === false && option === selected && (
                      <FaCircleXmark size={16} aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {result !== null && (
              <div
                className={`quiz-feedback ${result ? 'is-correct' : 'is-wrong'}`}
                role="status"
                aria-live="polite"
              >
                <div>
                  <strong>{result ? 'Correcto' : `Era «${current.answer}»`}</strong>
                  <p>{current.prompt}</p>
                  <span className="quiz-feedback__source">Fuente: {current.source}</span>
                </div>
                <button type="button" className="btn btn--ink" onClick={handleNext}>
                  {index + 1 >= deck.length ? 'Nueva ronda' : 'Siguiente seña'}{' '}
                  <FaArrowRight size={12} />
                </button>
              </div>
            )}
          </div>
        </section>

        <aside className="practice-side">
          <section className="panel panel--side">
            <p className="kicker">Cómo funciona</p>
            <ol className="practice-steps">
              <li>
                <span className="practice-steps__num">01</span>
                <span>
                  <strong>Mira la ilustración</strong>
                  <span>Observa la posición de las manos en la seña.</span>
                </span>
              </li>
              <li>
                <span className="practice-steps__num">02</span>
                <span>
                  <strong>Elige la palabra</strong>
                  <span>Una de las cuatro opciones es la correcta.</span>
                </span>
              </li>
              <li>
                <span className="practice-steps__num">03</span>
                <span>
                  <strong>Revisa la explicación</strong>
                  <span>Verás cómo se hace la seña y su página del diccionario.</span>
                </span>
              </li>
            </ol>
          </section>

          <section className="panel panel--side">
            <p className="kicker">Tu ronda</p>
            <dl className="practice-facts">
              <div>
                <dt>Respuestas</dt>
                <dd>{stats.attempts}</dd>
              </div>
              <div>
                <dt>Aciertos</dt>
                <dd>{stats.correct}</dd>
              </div>
              <div>
                <dt>Mejor racha</dt>
                <dd>{stats.bestStreak}</dd>
              </div>
            </dl>
            {!confirmReset ? (
              <button
                type="button"
                className="practice-reset"
                onClick={() => setConfirmReset(true)}
              >
                Reiniciar estadísticas
              </button>
            ) : (
              <div className="inline-confirm">
                <p>¿Seguro que quieres borrar tu racha y precisión?</p>
                <div className="btn-row">
                  <button type="button" className="btn btn--danger btn--sm" onClick={handleReset}>
                    Sí, reiniciar
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}
            <Link to="/glosario" className="text-link">
              Repasar categorías <FaArrowRight size={11} />
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
