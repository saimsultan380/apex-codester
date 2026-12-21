function sample(t: number, a: number, b: number) {
  const c = 3 * a;
  const d = 3 * (b - a) - c;
  const e = 1 - c - d;
  return ((e * t + d) * t + c) * t;
}

/** cubic-bezier(.22, 1, .36, 1) */
export function easeOut(amount: number) {
  const x1 = 0.22;
  const y1 = 1;
  const x2 = 0.36;
  const y2 = 1;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 10; i += 1) {
    const mid = (lo + hi) / 2;
    if (sample(mid, x1, x2) < amount) lo = mid;
    else hi = mid;
  }
  return sample((lo + hi) / 2, y1, y2);
}

export const EASE_CSS = "cubic-bezier(.22,1,.36,1)";
