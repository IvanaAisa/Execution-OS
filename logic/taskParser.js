export function parseTask(rawInput = '') {
  const text = rawInput.trim();

  if (!text) {
    return {
      identity: 'developer',
      nextAction: 'open project (3 min)',
    };
  }

  // Simulated AI response for now.
  return {
    identity: 'developer',
    nextAction: 'open project (3 min)',
  };
}
