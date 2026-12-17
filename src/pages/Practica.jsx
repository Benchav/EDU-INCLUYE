import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaLightbulb,
  FaFire,
  FaChartSimple,
  FaCircleCheck,
  FaCircleXmark,
} from 'react-icons/fa6';
import PageIntro from '../components/PageIntro';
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
  const sameCat = contents
    .filter((item) => item.categoryId === question.categoryId && item.name !== question.answer)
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
    document.title = 'Practicar · EduIncluye';
  }, []);

  const current = deck[index] || deck[0];
  const category = useMemo(() => getCategory(current.categoryId), [current.categoryId]);
  const accuracy = stats.attempts ? Math.round((stats.correct / stats.attempts) * 100) : 0;
  const progressValue = Math.round(((index + (result !== null ? 1 : 0)) / deck.length) * 100);
  const hint = `${current.answer[0].toUpperCase()}${'·'.repeat(Math.max(0, current.answer.length - 1))}`;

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
      <PageIntro
        kicker="PRÁCTICA DIARIA"
        title={
          <>
            Entrena tu mirada.<br />
            <em>Una seña a la vez.</em>
          </>
        }
        subtitle="Lee la pista y elige la palabra correcta. Sin cronómetro y sin prisa: puedes pedir una pista cuando quieras."
        actions={
          <div className="mini-stat card card--tight">
            <p className="mono">PRECISIÓN</p>
            <strong>{accuracy}%</strong>
            <p>
              {stats.correct} de {stats.attempts} aciertos
            </p>
          </div>
        }
      />

      <div className="practice-layout">
        <section className="quiz-card card" aria-labelledby="quiz-question">
          <header className="quiz-card__top">
            <span className={`quiz-card__cat accent-${category?.accent || 'teal'}`}>
              <CategoryIcon name={category?.icon || 'hand'} size={15} />
              {category?.name}
            </span>
            <span className="mono quiz-card__counter">
              {String(index + 1).padStart(2, '0')} / {String(deck.length).padStart(2, '0')}
            </span>
          </header>
          <ProgressBar value={progressValue} tone="accent" label="Ronda de práctica" />

          <h2 id="quiz-question">¿Qué palabra corresponde a esta pista?</h2>
          <blockquote className="quiz-clue">
            <p>{current.prompt}</p>
          </blockquote>

          {!showHint ? (
            <button
              type="button"
              className="btn btn--soft btn--sm"
              onClick={() => setShowHint(true)}
            >
              <FaLightbulb size={12} /> Ver pista de letras
            </button>
          ) : (
            <p className="quiz-hint">
              <FaLightbulb size={12} /> Pista de letras: empieza con{' '}
              <strong>{current.answer[0]}</strong> y tiene {current.answer.length} letras.{' '}
              <span className="mono">{hint}</span>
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
                <strong>{result ? '¡Muy bien!' : `Casi: era «${current.answer}»`}</strong>
                <p>
                  {result
                    ? 'Reconociste la seña. Sigue con la siguiente pregunta.'
                    : 'Vuelve al video de la categoría si quieres repasar la explicación.'}
                </p>
              </div>
              <button type="button" className="btn btn--ink" onClick={handleNext}>
                {index + 1 >= deck.length ? 'Nueva ronda' : 'Siguiente pregunta'}{' '}
                <FaArrowRight size={12} />
              </button>
            </div>
          )}
        </section>

        <aside className="practice-side">
          <section className="panel panel--side">
            <p className="kicker">TU RACHA</p>
            <div className="practice-stats">
              <div>
                <span className="stat-card__icon stat-card__icon--coral">
                  <FaFire />
                </span>
                <strong>{stats.streak}</strong>
                <p>racha actual</p>
              </div>
              <div>
                <span className="stat-card__icon stat-card__icon--sun">
                  <FaChartSimple />
                </span>
                <strong>{stats.bestStreak}</strong>
                <p>mejor racha</p>
              </div>
              <div>
                <span className="stat-card__icon stat-card__icon--teal">
                  <FaCircleCheck />
                </span>
                <strong>{stats.attempts}</strong>
                <p>respuestas totales</p>
              </div>
            </div>
            {!confirmReset ? (
              <button
                type="button"
                className="text-link"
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
          </section>

          <section className="panel panel--side">
            <p className="kicker">ANTES DE PRACTICAR</p>
            <h2>Repasa una categoría</h2>
            <p className="muted-small">
              Las pistas salen de días, saludos, comidas, colores y familia. Mira el video de la
              categoría si necesitas repasar.
            </p>
            <Link to="/glosario" className="btn btn--soft btn--sm btn--block">
              Ir a categorías <FaArrowRight size={11} />
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
