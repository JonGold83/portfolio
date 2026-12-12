// Anotace nad posledním snímkem Klecan: sady měření a SVG vrstva (sdílí index.html a varianty.html)
(() => {
  // souřadnice v pixelech výřezu 1100×688; 1 px = 6,75 cm. Původní komentář: anotace nad posledním snímkem Klecan (souřadnice v pixelech výřezu 1100×688; 1 px = 6,75 cm). Varianta a: plot (délka), střecha (plocha), hromada (objem) podle měření v mapě;
  // varianta b: dvě délky a plocha střechy střední budovy (hodnoty se počítají z bodů). Přepínač ?v=0|a|b (0 = bez anotací)
  const KM = 0.06745;
  const KSETS = {
    a: [
      { t: 'line', cls: 'long', c: '#ffaf50', pts: [[507.5, 39.0], [265.0, 211.5], [426.6, 434.7], [476.3, 427.4], [814.9, 173.7]], lab: [406.4, 405.2], v: [69.9, 'm'] },
      { t: 'area', c: '#4da3ff', f: 'rgba(77,163,255,.12)', pts: [[902.4, 358.2], [815.7, 373.3], [819.9, 409.5], [696.1, 431.4], [732.3, 648.6], [948.7, 611.6]], lab: [822.4, 513.1], v: [234.1, 'm²'] },
      { t: 'area', c: '#7bd88f', f: 'rgba(123,216,143,.24)', pts: [[547.0, 435.6], [608.5, 461.7], [666.6, 444.9], [690.2, 541.7], [521.8, 631.8], [457.8, 504.6]], lab: [574.0, 523.1], v: [89.6, 'm³'], pre: '▲ ' }
    ],
    b: [
      { t: 'line', c: '#ffaf50', pts: [[386, 225], [554, 101.5]], lab: [440, 142] },
      { t: 'line', c: '#7bd88f', pts: [[554, 101.5], [637, 206]], lab: [650, 130] },
      { t: 'area', c: '#4da3ff', f: 'rgba(77,163,255,.14)', pts: [[386, 225], [554, 101.5], [637, 206], [458, 318]], lab: [516, 214] }
    ]
  };
  const annSvg = (name, lang) => {
    const set = KSETS[name]; if (!set) return '';
    const num = v => v.toFixed(1).replace('.', lang === 'en' ? '.' : ',');
    const pl = pts => 'M' + pts.map(p => p.join(',')).join(' L');
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const val = it => it.v || (it.t === 'line' ? [it.pts.reduce((s, p, i, a) => i ? s + dist(p, a[i - 1]) : 0, 0) * KM, 'm'] : [Math.abs(it.pts.reduce((s, p, i, a) => { const q = a[(i + 1) % a.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2 * KM * KM, 'm²']);
    const chip = (k, [x, y], v, pre = '') => { const txt = `${pre}${v[1] === 'm²' && v[0] >= 20 ? Math.round(v[0]) : num(v[0])} ${v[1]}`, w = txt.length * 11.5 + 26; return `<g class="lb k${k}"><rect x="${(x - w / 2).toFixed(1)}" y="${(y - 17).toFixed(1)}" width="${w.toFixed(1)}" height="34" rx="9"/><text x="${x}" y="${y + 1}">${txt}</text></g>`; };
    return `<svg class="ann" viewBox="0 0 1100 688" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      ${set.map((it, i) => it.t === 'area' ? `<path class="fl k${i + 1}" style="fill:${it.f}" d="${pl(it.pts)} Z"/>` : '').join('')}
      ${set.map((it, i) => `<path class="dr k${i + 1} ${it.cls || ''}" style="stroke:${it.c}" pathLength="1" d="${pl(it.pts)}${it.t === 'area' ? ' Z' : ''}"/>`).join('')}
      ${set.map((it, i) => chip(i + 1, it.lab, val(it), it.pre)).join('')}
    </svg>`;
  };
  window.KANN = { sets: KSETS, svg: annSvg };
})();
