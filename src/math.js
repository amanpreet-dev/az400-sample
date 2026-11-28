export function add(a, b) {
  return a + b;
}

export function percentage(part, total) {
  if (total === 0) throw new Error('total must not be zero');
  return Math.round((part / total) * 100);
}
// policy

export function clamp(value, min, max) {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}
