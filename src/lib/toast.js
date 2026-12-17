let counter = 0;

export function toast(message, options = {}) {
  const detail = {
    id: `t-${Date.now()}-${counter++}`,
    message,
    description: options.description || '',
    tone: options.tone || 'default',
  };
  try {
    window.dispatchEvent(new CustomEvent('edu:toast', { detail }));
  } catch {
    /* noop */
  }
}
