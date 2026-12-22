const ttl = 60000;
let cached, pending, retryAt = 0;

async function readGoals() {
  const response = await fetch('https://www.messivsronaldo.app/', {
    signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) throw Error('Source unavailable');
  const page = (await response.text()).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
  const goals = {};
  for (const [id, name] of [['messi', 'Messi'], ['cristiano-ronaldo', 'Ronaldo']]) {
    const match = page.match(new RegExp(name + ' Stats All Time Career All Time ([0-9,]+) Goals'));
    const count = Number(match?.[1].replace(/,/g, ''));
    if (!Number.isInteger(count) || count < (cached?.goals[id] ?? (id === 'messi' ? 937 : 989)) || count > 1500)
      throw Error('Unexpected career total');
    goals[id] = count;
  }
  cached = { goals, checked: Date.now() };
  return cached;
}

module.exports = async function careerGoals() {
  if (cached && Date.now() - cached.checked < ttl) return cached;
  if (Date.now() < retryAt) return { ...cached, stale: true };
  return pending ??= readGoals().catch(() => {
    retryAt = Date.now() + ttl;
    return { ...cached, stale: true };
  }).finally(() => { pending = null; });
};
