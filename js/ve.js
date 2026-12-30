/* Khung vẽ dùng chung: nét vẽ theo lối sách Munson, và sân khấu chạy từng bước */
window.HK = window.HK || { mon: [], bai: {}, cau: {}, so: [] };
(() => {
const f = v => Math.round(v * 10) / 10, R = Math.PI / 180, SERIF = "'STIX Two Text',Tinos,'Times New Roman',serif";
const mau = k => k === 'none' || k[0] === 'u' ? k : `var(--${k})`;
// chữ trong hình: *N* in nghiêng, _{AB} chỉ số dưới
const chuSvg = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*([^*]+)\*(?:_\{([^}]+)\})?/g, (_, a, b) => `<tspan font-family="${SERIF}" font-style="italic" font-size="1.12em">${a}</tspan>` + (b ? `<tspan font-family="${SERIF}" font-style="italic" font-size=".8em" dy="5">${b}</tspan><tspan dy="-5">\u200b</tspan>` : ''));
class But {
  constructor() { this.s = ''; }
  duong(d, o = {}) { const q = o.o ?? 1; if (q > .01) this.s += `<path d="${d}" fill="${mau(o.f || 'none')}" stroke="${mau(o.c || 'none')}" stroke-width="${o.w ?? 2}"${o.da ? ` stroke-dasharray="${o.da}"` : ''} stroke-linejoin="round" opacity="${f(q * 10) / 10}"/>`; return this; }
  hcn(x, y, w, h, o = {}) { return this.duong(`M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`, { f: 'vat', c: 'ink', ...o }); }
  tron(x, y, r, o = {}) { return this.duong(`M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`, { f: 'vat', c: 'ink', ...o }); }
  ten(x1, y1, x2, y2, c = 'ink', w = 4, h = 18, o = 1) {
    const l = Math.hypot(x2 - x1, y2 - y1); if (l < 3 || o <= .01) return this; h = Math.min(h, l * .8);
    const ux = (x2 - x1) / l, uy = (y2 - y1) / l, k = h * .36, bx = x2 - ux * h, by = y2 - uy * h, mx = x2 - ux * h * .74, my = y2 - uy * h * .74;
    this.duong(`M${f(x1)} ${f(y1)}L${f(mx)} ${f(my)}`, { c, w, o });
    return this.duong(`M${f(x2)} ${f(y2)}L${f(bx - uy * k)} ${f(by + ux * k)}L${f(mx)} ${f(my)}L${f(bx + uy * k)} ${f(by - ux * k)}Z`, { f: c, w: 0, o });
  }
  cung(cx, cy, r, a0, a1, c = 'ink', w = 3, h = 15, o = 1) {
    if (r < 5 || o <= .01 || Math.abs(a1 - a0) < 1) return this; h = Math.min(h, Math.abs(a1 - a0) * R * r * .7);
    const d = a1 > a0 ? 1 : -1, q = g => [cx + r * Math.cos(g), cy + r * Math.sin(g)], t = q(a1 * R), b = q(a1 * R - d * h / r), n = q(a1 * R - d * h * .74 / r), s = q(a0 * R);
    const l = Math.hypot(t[0] - b[0], t[1] - b[1]) || 1, ux = (t[0] - b[0]) / l, uy = (t[1] - b[1]) / l, k = h * .36;
    this.duong(`M${f(s[0])} ${f(s[1])}A${f(r)} ${f(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${d > 0 ? 1 : 0} ${f(n[0])} ${f(n[1])}`, { c, w, o });
    return h < 4 ? this : this.duong(`M${f(t[0])} ${f(t[1])}L${f(b[0] - uy * k)} ${f(b[1] + ux * k)}L${f(n[0])} ${f(n[1])}L${f(b[0] + uy * k)} ${f(b[1] - ux * k)}Z`, { f: c, w: 0, o });
  }
  chu(x, y, t, o = {}) { const q = o.o ?? 1; if (q > .01) this.s += `<text x="${f(x)}" y="${f(y)}" text-anchor="${{ giua: 'middle', phai: 'end' }[o.a] || 'start'}" fill="${mau(o.c || 'ink')}" opacity="${f(q * 10) / 10}"${o.dam ? ' font-weight="700"' : ''}${o.co ? ` font-size="${o.co}em"` : ''}>${chuSvg(t)}</text>`; return this; }
  kt(x1, x2, y, t, o = {}) { const m = (x1 + x2) / 2, g = o.g ?? 34, q = o.o ?? 1; if (o.doc !== 0) this.duong(`M${f(x1)} ${y - (o.doc ?? 14)}V${y + 8}M${f(x2)} ${y - (o.doc ?? 14)}V${y + 8}`, { c: 'mut', w: 1.2, o: q }); this.ten(m - g, y, x1, y, 'mut', 1.4, 9, q); this.ten(m + g, y, x2, y, 'mut', 1.4, 9, q); return this.chu(m, y + 7, t, { a: 'giua', o: q }); }
  ktd(y1, y2, x, t, o = {}) { if (y1 > y2) [y1, y2] = [y2, y1]; const m = (y1 + y2) / 2, q = o.o ?? 1; this.duong(`M${x - 8} ${f(y1)}H${x + 8}M${x - 8} ${f(y2)}H${x + 8}`, { c: 'mut', w: 1.2, o: q }); this.ten(x, m - 13, x, y1, 'mut', 1.4, 9, q); this.ten(x, m + 13, x, y2, 'mut', 1.4, 9, q); return this.chu(x, m + 7, t, { a: 'giua', o: q }); }
  chi(x1, y1, x2, y2, t, o = {}) { this.ten(x1, y1, x2, y2, 'mut', 1.4, 9, o.o ?? 1); return this.chu(x1 + (o.dx ?? 6), y1 + (o.dy ?? 7), t, { a: o.a, o: o.o }); }
  tuong(x, y1, y2) { this.hcn(x - 16, y1, 16, y2 - y1, { c: 'none' }); return this.duong(`M${x} ${y1}V${y2}`, { c: 'ink' }); }
  so(x, y, n) { this.tron(x, y, 13, { f: 'ink', c: 'none' }); this.s += `<text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="var(--bg)">${n}</text>`; return this; }
}
HK.But = But; HK.f = f;
// chữ trong bài: *x* nghiêng, x_{..} chỉ số dưới, {n:..} tô màu đại lượng, [[tử|mẫu]] phân số, #{..} căn, **đậm**
HK.md = s => String(s)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*(?:_\{([^}]+)\})?/g, (_, a, b) => `<i>${a}${b ? `<sub>${b}</sub>` : ''}</i>`)
  .replace(/\[\[(.+?)\|(.+?)\]\]/g, '<span class="ps"><span>$1</span><span>$2</span></span>')
  .replace(/#\{([^}]*)\}/g, '<span class="can"><span>$1</span></span>')
  .replace(/\{([pvmnste]):([^}]*)\}/g, '<span class="k-$1">$2</span>');
const md = HK.md, tinh = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const em = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
const veSvg = (h, p, so) => { const b = new But(); h.ve(b, p); if (so) b.so(h.khung[0] + 18, h.khung[1] + 20, so); return b.s; };
const svg = (h, p, so) => `<svg class="hinh" role="img" aria-label="${(h.moTa || h.chuThich).replace(/[*{}"]/g, '')}" viewBox="${h.khung.join(' ')}">${veSvg(h, p, so)}</svg>`;
const TG = '<svg aria-hidden="true" width="14" height="16" viewBox="0 0 14 16"><path d="M1 1L13 8L1 15Z" fill="currentColor"/></svg>';
/* Một hình: { so, chuThich, khung:[x,y,w,h], p0, ve(but,p), canh:[{ten, chu, buoc:[[ms,{..},deu?]], keo:{ten,k,min,max,buoc,so(p)}}], gom, nut } */
HK.hinh = h => {
  const el = document.createElement('figure'), canh = h.canh || []; let c = { ...h.p0 }, i = -1, p, raf = 0;
  const cuoi = canh.map(s => (s.buoc.forEach(b => { c = { ...c, ...b[1] }; }), { ...c })); if (!canh.length) cuoi.push(c);
  const chuThich = `<figcaption><b>Hình ${h.so}</b>${md(h.chuThich)}</figcaption>`, nhieu = canh.length > 1, ds = nhieu && h.gom !== 0;
  const moi = () => { el.querySelector('svg.hinh').innerHTML = veSvg(h, p); const k = canh[i].keo; if (k) { const r = el.querySelector('input'); if (document.activeElement !== r) r.value = p[k.k]; el.querySelector('output').innerHTML = md(k.so(p)); } };
  const cuon = () => requestAnimationFrame(() => { const r = el.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) scrollBy(0, r.top - 20); });
  const tinhVe = () => {
    cancelAnimationFrame(raf); i = -1;
    el.innerHTML = (ds ? cuoi.map((q, n) => svg(h, q, n + 1)).join('') : svg(h, cuoi[cuoi.length - 1])) + chuThich + (canh.length ? `<button type="button" class="nut" data-chay>${TG}<span>${md(h.nut || 'Chạy từng bước')}</span></button>` : '')
      + (nhieu ? `<ol class="y" style="margin-top:20px">${canh.map(s => `<li>${md(s.chu)}</li>`).join('')}</ol>` : canh.length ? `<p style="margin-top:20px">${md(canh[0].chu)}</p>` : '');
  };
  const dung = n => {
    i = n; const s = canh[n], k = s.keo, het = n === canh.length - 1;
    el.innerHTML = svg(h, p) + chuThich + `<div class="loi" aria-live="polite"><h3>${md(s.ten)}</h3><p>${md(s.chu)}</p></div>`
      + (k ? `<div class="keo"><label>${md(k.ten)}<input type="range" min="${k.min}" max="${k.max}" step="${k.buoc}"></label><output></output></div>` : '')
      + `<div class="hang">${nhieu ? canh.map((q, j) => `<button type="button" class="nut so" data-b="${j}" aria-pressed="${j === n}" aria-label="Bước ${j + 1}: ${q.ten.replace(/[*{}]/g, '')}">${j + 1}</button>`).join('') : ''}<button type="button" class="nut chinh gian" data-tiep>${het ? (nhieu ? (ds ? `Xem cả ${['', '', 'hai', 'ba', 'bốn'][canh.length]} bước cùng lúc` : 'Xong, về hình tĩnh') : 'Chạy lại') : `Tiếp bước ${n + 2}`}</button>${het && nhieu ? '' : '<button type="button" class="nut" data-tinh>Hình tĩnh</button>'}</div>`;
  };
  const chay = n => {
    cancelAnimationFrame(raf); p = { ...(n ? cuoi[n - 1] : h.p0) }; dung(n);
    if (tinh()) { p = { ...cuoi[n] }; return moi(); }
    let tu = { ...p }, j = 0, t0 = performance.now(); const bs = canh[n].buoc; moi();
    const nhip = now => { if (!el.isConnected) return; const [d, dich, deu] = bs[j], u = Math.min(1, Math.max(0, now - t0) / d), e = deu ? u : em(u); p = { ...tu }; for (const k in dich) p[k] = tu[k] + (dich[k] - tu[k]) * e; moi(); if (u >= 1) { tu = p; j++; t0 = now; if (j >= bs.length) return; } raf = requestAnimationFrame(nhip); };
    raf = requestAnimationFrame(nhip);
  };
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if ('chay' in d) { chay(0); cuon(); } else if ('b' in d) chay(+d.b); else if ('tinh' in d) { tinhVe(); cuon(); } else if ('tiep' in d) { if (i < canh.length - 1) chay(i + 1); else if (nhieu) { tinhVe(); cuon(); } else chay(0); } });
  el.addEventListener('input', e => { if (e.target.type !== 'range') return; cancelAnimationFrame(raf); p = { ...cuoi[i], [canh[i].keo.k]: +e.target.value }; moi(); });
  tinhVe(); el.hk = { den: n => { cancelAnimationFrame(raf); p = { ...cuoi[n] }; dung(n); moi(); }, soCanh: canh.length };
  return el;
};
})();
