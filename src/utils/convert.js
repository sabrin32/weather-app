// Celsius is what the API returns; convert for display only.
export function cToF(celsius) {
  return (celsius * 9) / 5 + 32;
}

export function toDisplayTemp(celsius, unit) {
  if (celsius === null || celsius === undefined) return '—';
  const val = unit === 'F' ? cToF(celsius) : celsius;
  return Math.round(val);
}
