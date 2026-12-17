export function dailyBars(days, stack, height) {
  const totals = days.map((d) =>
    stack.reduce((sum, k) => sum + (d[k] || 0), 0),
  );
  const max = niceMax(Math.max(0, ...totals));
  const bars = days.map((d) => {
    let base = height;
    const segments = [];
    for (const key of stack) {
      const value = d[key] || 0;
      if (!value) continue;
      const h = (value / max) * height;
      base -= h;
      segments.push({ key, value, y: base, height: h });
    }
    return { day: d.day, segments };
  });
  return { max, bars };
}

/** The smallest 1/2/5 × 10^n at or above `value` (1 for 0). */
export function niceMax(value) {
  if (!(value > 0)) return 1;
  const exp = 10 ** Math.floor(Math.log10(value));
  for (const step of [1, 2, 5, 10]) if (step * exp >= value) return step * exp;
  return 10 * exp;
}
