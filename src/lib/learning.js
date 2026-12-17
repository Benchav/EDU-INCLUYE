import { getProgress, getFavorites } from './storage';
import { categories, contents, categoryContents } from './catalog';

export function categoryStats(categoryId) {
  const list = categoryContents(categoryId);
  const progress = getProgress();
  const seen = list.filter((item) => progress[item.id]?.seen).length;
  return {
    total: list.length,
    seen,
    percent: list.length ? Math.round((seen / list.length) * 100) : 0,
  };
}

export function overallStats() {
  const progress = getProgress();
  const validIds = new Set(contents.map((item) => item.id));
  const seenIds = Object.keys(progress).filter(
    (id) => progress[id]?.seen && validIds.has(id),
  );
  const favorites = getFavorites().filter((id) => validIds.has(id));
  const startedCategories = new Set(
    seenIds.map((id) => contents.find((item) => item.id === id)?.categoryId).filter(Boolean),
  );
  return {
    totalContents: contents.length,
    totalCategories: categories.length,
    seen: seenIds.length,
    percent: Math.round((seenIds.length / contents.length) * 100),
    favorites: favorites.length,
    categoriesStarted: startedCategories.size,
    seenIds,
    favoriteIds: favorites,
  };
}

/** Devuelve la categoría y la siguiente seña recomendada para continuar. */
export function continueLearning(lastCategory) {
  const progress = getProgress();
  const pickCategory = (cat) => {
    const list = categoryContents(cat.id);
    const next = list.find((item) => !progress[item.id]?.seen) || list[0];
    const seen = list.filter((item) => progress[item.id]?.seen).length;
    return {
      category: cat,
      nextContent: next,
      total: list.length,
      seen,
      percent: list.length ? Math.round((seen / list.length) * 100) : 0,
    };
  };

  const preferred = categories.find((cat) => cat.id === lastCategory);
  if (preferred && categoryStats(preferred.id).percent < 100) return pickCategory(preferred);

  // Primera categoría con algo de avance pero sin completar.
  const inProgress = categories.find((cat) => {
    const stats = categoryStats(cat.id);
    return stats.seen > 0 && stats.seen < stats.total;
  });
  if (inProgress) return pickCategory(inProgress);

  // Primera categoría sin empezar, o la primera si ya se terminó todo.
  const fresh = categories.find((cat) => categoryStats(cat.id).seen === 0);
  return pickCategory(fresh || categories[0]);
}

export function favoriteContents() {
  const favorites = new Set(getFavorites());
  return contents.filter((item) => favorites.has(item.id));
}
