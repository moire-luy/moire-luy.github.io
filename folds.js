// Three studies. Each line is a new sample of a changing curve.
function foldStudy(index) {
  const { sin, cos, PI } = Math;
  function point(t, u) {
    const a = u * 2 - 1;
    if (index === 0) {
      const r = 1 + 0.27 * cos(3 * t + 0.6 + u * 1.9) + 0.42 * a;
      const h = 0.43 * sin(3 * t + u * 2.55) + 0.23 * a;
      return [r * cos(t + 0.3) + h * 0.35, r * sin(t + 0.3) * 0.64 + h * 0.93];
    }
    if (index === 1) {
      return [
        (t / (PI * 2) - 0.5) * 2.7 + 0.54 * cos(2.5 * t + 0.7 + u * 1.32) - 0.18 * a,
        -0.55 * sin(2.5 * t + 0.7 + u * 1.32) - 0.6 * a - 0.16 * cos(t + 2),
      ];
    }
    const r = 1 + 0.32 * cos(4 * t + 1 + u * 2.2) + 0.26 * a;
    return [r * cos(t) + 0.34 * a, r * sin(t) * 0.8 + 0.42 * cos(2 * t + 0.2) - 0.29 * a];
  }
  const lines = [],
    xs = [],
    ys = [];
  for (let i = 0; i < 111; i++) {
    const line = [];
    for (let j = 0; j <= 256; j++) {
      const [x, y] = point((2 * PI * j) / 256, i / 110);
      xs.push(x);
      ys.push(y);
      line.push([x, y]);
    }
    lines.push(line);
  }
  const left = Math.min(...xs),
    top = Math.min(...ys);
  const w = Math.max(...xs) - left,
    h = Math.max(...ys) - top;
  const paths = lines
    .map(
      (line) =>
        '<path d="M' +
        line
          .map(
            ([x, y]) =>
              (16 + ((x - left) / w) * 868).toFixed(1) +
              ' ' +
              (16 + ((y - top) / h) * 668).toFixed(1),
          )
          .join(' ') +
        '"/>',
    )
    .join('\n');
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 700" width="900" height="700" fill="none" stroke="#015aa0" stroke-width="1.55" stroke-linejoin="round">\n' +
    paths +
    '\n</svg>'
  );
}
