/**
 * Almacenamiento local de EDU-INCLUYE.
 * Toda la aplicación funciona sin backend: cuentas, sesión, progreso,
 * favoritos, práctica y mensajes viven en localStorage del navegador.
 */

export const KEYS = {
  users: 'edu.users',
  session: 'edu.session',
  progress: 'edu.progress',
  favorites: 'edu.favorites',
  practice: 'edu.practice',
  messages: 'edu.messages',
  prefs: 'edu.prefs',
};

export const DEMO_USER = {
  name: 'Estudiante Demo',
  email: 'demo@edu-incluye.app',
  password: 'demo1234',
};

function getStore() {
  try {
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    /* almacenamiento bloqueado */
  }
  return null;
}

function read(key, fallback) {
  const store = getStore();
  if (!store) return fallback;
  try {
    const raw = store.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  const store = getStore();
  if (store) {
    try {
      store.setItem(key, JSON.stringify(value));
    } catch {
      /* cuota o modo privado: seguimos sin romper la UI */
    }
  }
  notifyChange();
  return value;
}

function remove(key) {
  const store = getStore();
  if (store) {
    try {
      store.removeItem(key);
    } catch {
      /* noop */
    }
  }
  notifyChange();
}

function notifyChange() {
  try {
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(new Event('edu:change'));
    }
  } catch {
    /* noop */
  }
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

const nowIso = () => new Date().toISOString();

const DEMO_SEEN = [
  'saludos-hola',
  'saludos-buenos-dias',
  'saludos-buenas-tardes',
  'saludos-adios',
  'saludos-gracias',
  'dias-lunes',
  'dias-martes',
  'dias-miercoles',
  'dias-jueves',
  'numeros-1',
  'numeros-2',
  'numeros-3',
  'numeros-4',
  'colores-rojo',
  'colores-verde',
  'colores-azul',
  'comidas-leche',
  'comidas-pan',
  'familia-mama',
  'familia-papa',
];

/** Progreso de ejemplo para que la cuenta demo muestre la app "viva". */
function seedDemoData() {
  const seenAt = nowIso();
  write(
    KEYS.progress,
    Object.fromEntries(DEMO_SEEN.map((id) => [id, { seen: true, seenAt }])),
  );
  write(KEYS.favorites, ['saludos-gracias', 'dias-lunes', 'familia-mama']);
  write(KEYS.practice, {
    attempts: 28,
    correct: 22,
    streak: 4,
    bestStreak: 6,
    lastAt: seenAt,
  });
  write(KEYS.prefs, { lastCategory: 'saludos', lastEmail: '' });
}

export const DEMO_SEEN_COUNT = DEMO_SEEN.length;

/* ---------------------------------------------------------------- cuentas */

export function getUsers() {
  const users = read(KEYS.users, []);
  return Array.isArray(users) ? users : [];
}

/** Crea la cuenta demo si todavía no existe ninguna cuenta local. */
export function ensureSeedUser() {
  const users = getUsers();
  if (users.length > 0) return users;
  const demo = {
    id: uid('usr'),
    name: DEMO_USER.name,
    email: DEMO_USER.email,
    password: DEMO_USER.password,
    createdAt: nowIso(),
  };
  write(KEYS.users, [demo]);
  seedDemoData();
  return [demo];
}

function persistUsers(users) {
  write(KEYS.users, users);
  return users;
}

export function registerAccount({ name, email, password }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPassword = String(password || '');

  if (cleanName.length < 2) throw new Error('Escribe tu nombre completo.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error('Escribe un correo válido.');
  if (cleanPassword.length < 6) throw new Error('La contraseña debe tener al menos 6 caracteres.');

  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
    throw new Error('Ya existe una cuenta con ese correo en este navegador.');
  }
  const user = {
    id: uid('usr'),
    name: cleanName,
    email: cleanEmail,
    password: cleanPassword,
    createdAt: nowIso(),
  };
  persistUsers([...users, user]);
  // Cada cuenta nueva empieza con su propio recorrido en cero.
  write(KEYS.progress, {});
  write(KEYS.favorites, []);
  write(KEYS.practice, { attempts: 0, correct: 0, streak: 0, bestStreak: 0, lastAt: null });
  write(KEYS.prefs, { lastCategory: '', lastEmail: '' });
  return createSession(user);
}

export function signIn(email, password) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPassword = String(password || '');
  if (!cleanEmail || !cleanPassword) {
    throw new Error('Escribe tu correo y tu contraseña.');
  }
  const users = getUsers();
  const user = users.find(
    (u) => u.email.toLowerCase() === cleanEmail && String(u.password) === cleanPassword,
  );
  if (!user) {
    throw new Error('Correo o contraseña incorrectos. Prueba con la cuenta demo.');
  }
  return createSession(user);
}

function createSession(user) {
  const session = {
    token: `local-${Date.now()}`,
    userId: user.id,
    name: user.name,
    email: user.email,
    startedAt: nowIso(),
  };
  write(KEYS.session, session);
  return session;
}

export function getSession() {
  const session = read(KEYS.session, null);
  if (!session || !session.userId) return null;
  // Si la cuenta fue eliminada del almacén, la sesión deja de ser válida.
  const exists = getUsers().some((u) => u.id === session.userId);
  return exists ? session : null;
}

export function signOut() {
  remove(KEYS.session);
}

export function updateAccount({ name, email }) {
  const session = getSession();
  if (!session) throw new Error('No hay una sesión activa.');
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (cleanName.length < 2) throw new Error('Escribe un nombre válido.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error('Escribe un correo válido.');
  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === cleanEmail && u.id !== session.userId)) {
    throw new Error('Otra cuenta local ya usa ese correo.');
  }
  const nextUsers = users.map((u) =>
    u.id === session.userId ? { ...u, name: cleanName, email: cleanEmail } : u,
  );
  persistUsers(nextUsers);
  const nextSession = { ...session, name: cleanName, email: cleanEmail };
  write(KEYS.session, nextSession);
  return nextSession;
}

/* --------------------------------------------------------------- progreso */

export function getProgress() {
  const progress = read(KEYS.progress, {});
  return progress && typeof progress === 'object' && !Array.isArray(progress) ? progress : {};
}

export function isSeen(contentId) {
  return Boolean(getProgress()[contentId]?.seen);
}

export function setSeen(contentId, seen = true) {
  const progress = { ...getProgress() };
  if (seen) {
    progress[contentId] = { seen: true, seenAt: nowIso() };
  } else {
    delete progress[contentId];
  }
  write(KEYS.progress, progress);
  return progress;
}

export function toggleSeen(contentId) {
  return setSeen(contentId, !isSeen(contentId));
}

export function markCategorySeen(contentIds, seen = true) {
  const progress = { ...getProgress() };
  contentIds.forEach((id) => {
    if (seen) progress[id] = { seen: true, seenAt: nowIso() };
    else delete progress[id];
  });
  write(KEYS.progress, progress);
  return progress;
}

export function getFavorites() {
  const favorites = read(KEYS.favorites, []);
  return Array.isArray(favorites) ? favorites : [];
}

export function isFavorite(contentId) {
  return getFavorites().includes(contentId);
}

export function toggleFavorite(contentId) {
  const favorites = getFavorites();
  const next = favorites.includes(contentId)
    ? favorites.filter((id) => id !== contentId)
    : [...favorites, contentId];
  write(KEYS.favorites, next);
  return next;
}

export function getOverallStats(contents = []) {
  const progress = getProgress();
  const seenIds = Object.keys(progress).filter((id) => progress[id]?.seen);
  const validSeen = contents.length
    ? seenIds.filter((id) => contents.some((c) => c.id === id))
    : seenIds;
  const total = contents.length;
  const seen = validSeen.length;
  return {
    total,
    seen,
    percent: total ? Math.round((seen / total) * 100) : 0,
    favorites: getFavorites().filter((id) => !contents.length || contents.some((c) => c.id === id)).length,
    categoriesStarted: new Set(
      validSeen
        .map((id) => contents.find((c) => c.id === id)?.categoryId)
        .filter(Boolean),
    ).size,
  };
}

/* --------------------------------------------------------------- práctica */

export function getPracticeStats() {
  const stats = read(KEYS.practice, {});
  return {
    attempts: Number(stats.attempts) || 0,
    correct: Number(stats.correct) || 0,
    streak: Number(stats.streak) || 0,
    bestStreak: Number(stats.bestStreak) || 0,
    lastAt: stats.lastAt || null,
  };
}

export function recordPracticeAnswer(isCorrect) {
  const prev = getPracticeStats();
  const streak = isCorrect ? prev.streak + 1 : 0;
  const next = {
    attempts: prev.attempts + 1,
    correct: prev.correct + (isCorrect ? 1 : 0),
    streak,
    bestStreak: Math.max(prev.bestStreak, streak),
    lastAt: nowIso(),
  };
  write(KEYS.practice, next);
  return next;
}

export function resetPracticeStats() {
  write(KEYS.practice, { attempts: 0, correct: 0, streak: 0, bestStreak: 0, lastAt: null });
}

/* --------------------------------------------------------------- contacto */

export function getMessages() {
  const messages = read(KEYS.messages, []);
  return Array.isArray(messages) ? messages : [];
}

export function saveMessage({ name, email, message }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanMessage = String(message || '').trim();
  if (!cleanName) throw new Error('El nombre es obligatorio.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error('Escribe un correo válido.');
  if (cleanMessage.length < 5) throw new Error('Cuéntanos un poco más en tu mensaje.');
  const entry = {
    id: uid('msg'),
    name: cleanName,
    email: cleanEmail,
    message: cleanMessage,
    createdAt: nowIso(),
  };
  write(KEYS.messages, [entry, ...getMessages()]);
  return entry;
}

/* ------------------------------------------------------- preferencias y datos */

export function getPrefs() {
  const prefs = read(KEYS.prefs, {});
  return prefs && typeof prefs === 'object' ? prefs : {};
}

export function setPrefs(patch) {
  return write(KEYS.prefs, { ...getPrefs(), ...patch });
}

export function exportLocalData() {
  return {
    exportedAt: nowIso(),
    users: getUsers().map((user) => {
      const rest = { ...user };
      delete rest.password;
      return rest;
    }),
    session: getSession(),
    progress: getProgress(),
    favorites: getFavorites(),
    practice: getPracticeStats(),
    messages: getMessages(),
    prefs: getPrefs(),
  };
}

export function clearProgressData() {
  write(KEYS.progress, {});
  write(KEYS.favorites, []);
  write(KEYS.practice, { attempts: 0, correct: 0, streak: 0, bestStreak: 0, lastAt: null });
}

export function clearAllLocalData() {
  Object.values(KEYS).forEach((key) => {
    const store = getStore();
    if (store) {
      try {
        store.removeItem(key);
      } catch {
        /* noop */
      }
    }
  });
  notifyChange();
}
