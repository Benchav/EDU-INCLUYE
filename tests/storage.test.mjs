import test from 'node:test';
import assert from 'node:assert/strict';

// Simulador mínimo de localStorage para Node.
function createStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
    clear: () => map.clear(),
    get length() {
      return map.size;
    },
  };
}
globalThis.localStorage = createStorage();

const storage = await import('../src/lib/storage.js');

test('siembra la cuenta demo y permite iniciar sesión local', () => {
  storage.clearAllLocalData();
  const users = storage.ensureSeedUser();
  assert.equal(users.length, 1);
  assert.equal(users[0].email, storage.DEMO_USER.email);

  const session = storage.signIn('demo@edu-incluye.app', 'demo1234');
  assert.ok(session.token.startsWith('local-'));
  assert.equal(storage.getSession().email, 'demo@edu-incluye.app');

  assert.throws(() => storage.signIn('demo@edu-incluye.app', 'mala'), /incorrectos/i);
  storage.signOut();
  assert.equal(storage.getSession(), null);
});

test('registro local valida duplicados y guarda la cuenta en localStorage', () => {
  storage.clearAllLocalData();
  const session = storage.registerAccount({
    name: 'María García',
    email: 'Maria@Example.com',
    password: 'secreto1',
  });
  assert.equal(session.email, 'maria@example.com');
  assert.equal(storage.getUsers().length, 1);
  assert.throws(
    () =>
      storage.registerAccount({
        name: 'Otra María',
        email: 'maria@example.com',
        password: 'secreto1',
      }),
    /Ya existe/i,
  );
  assert.throws(
    () => storage.registerAccount({ name: 'X', email: 'no-es-correo', password: '123' }),
    /nombre completo/i,
  );
});

test('la cuenta demo arranca con progreso de ejemplo y el registro nuevo parte de cero', () => {
  storage.clearAllLocalData();
  storage.ensureSeedUser();
  const stats = storage.getOverallStats([
    { id: 'saludos-gracias', categoryId: 'saludos' },
    { id: 'dias-lunes', categoryId: 'dias' },
    { id: 'familia-mama', categoryId: 'familia' },
  ]);
  assert.equal(stats.seen, 3);
  assert.equal(stats.favorites, 3);
  assert.equal(storage.getPracticeStats().attempts, 28);

  const session = storage.registerAccount({
    name: 'Nueva Persona',
    email: 'nueva@example.com',
    password: 'secreto1',
  });
  assert.equal(session.email, 'nueva@example.com');
  assert.deepEqual(storage.getProgress(), {});
  assert.deepEqual(storage.getFavorites(), []);
  assert.equal(storage.getPracticeStats().attempts, 0);
});

test('progreso, categorías y estadísticas se calculan desde localStorage', () => {
  storage.clearAllLocalData();
  storage.markCategorySeen(['saludos-hola', 'saludos-gracias'], true);
  assert.equal(storage.isSeen('saludos-hola'), true);
  storage.setSeen('saludos-gracias', false);
  assert.equal(storage.isSeen('saludos-gracias'), false);
  storage.toggleSeen('dias-lunes');
  const contents = [
    { id: 'saludos-hola', categoryId: 'saludos' },
    { id: 'saludos-gracias', categoryId: 'saludos' },
    { id: 'dias-lunes', categoryId: 'dias' },
  ];
  const stats = storage.getOverallStats(contents);
  assert.equal(stats.seen, 2);
  assert.equal(stats.total, 3);
  assert.equal(stats.percent, 67);
  assert.equal(stats.categoriesStarted, 2);
});

test('favoritos y práctica se persisten y reinician', () => {
  storage.clearAllLocalData();
  storage.toggleFavorite('saludos-hola');
  assert.deepEqual(storage.getFavorites(), ['saludos-hola']);
  storage.toggleFavorite('saludos-hola');
  assert.deepEqual(storage.getFavorites(), []);

  storage.recordPracticeAnswer(true);
  storage.recordPracticeAnswer(true);
  storage.recordPracticeAnswer(false);
  const stats = storage.getPracticeStats();
  assert.equal(stats.attempts, 3);
  assert.equal(stats.correct, 2);
  assert.equal(stats.streak, 0);
  assert.equal(stats.bestStreak, 2);

  storage.resetPracticeStats();
  assert.equal(storage.getPracticeStats().attempts, 0);
});

test('contacto guarda mensajes localmente y exporta sin contraseñas', () => {
  storage.clearAllLocalData();
  storage.ensureSeedUser();
  const entry = storage.saveMessage({
    name: 'José',
    email: 'jose@example.com',
    message: 'Quiero practicar el alfabeto con mi hija.',
  });
  assert.ok(entry.id.startsWith('msg-'));
  assert.equal(storage.getMessages()[0].name, 'José');
  assert.throws(
    () => storage.saveMessage({ name: 'José', email: 'x', message: 'hola' }),
    /correo válido/i,
  );
  const exported = storage.exportLocalData();
  assert.ok(Array.isArray(exported.users));
  assert.equal('password' in exported.users[0], false);
});
