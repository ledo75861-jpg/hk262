/* Khung vẽ dùng chung: nét vẽ theo lối sách Munson, và sân khấu chạy từng bước */
window.HK = window.HK || { mon: [], bai: {}, cau: {}, so: [], dang: {}, veBai: {}, loi: {}, tenLoi: {} };
(() => {
const f = v => Math.round(v * 10) / 10, R = Math.PI / 180, SERIF = "'STIX Two Text',Tinos,'Times New Roman',serif";
const mau = k => k === 'none' || k[0] === 'u' ? k : `var(--${k})`;
// chữ trong hình: *N* in nghiêng, _{AB} chỉ số dưới
// θ của STIX tròn và nét đều, khác hẳn các chữ còn lại, nên lấy θ của Tinos. θ ở chỉ số dưới thu nhỏ hơn, vì cao gấp rưỡi chữ thường
const KY = "Tinos,'Times New Roman',serif", nho = b => /θ/.test(b) ? .68 : .8, thSvg = a => a.replace(/θ/g, `<tspan font-family="${KY}">θ</tspan>`);
const chuSvg = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*([^*]+)\*(?:_\{([^}]+)\})?/g, (_, a, b) => `<tspan font-family="${SERIF}" font-style="italic" font-size="1.12em">${thSvg(a)}</tspan>` + (b ? `<tspan font-family="${SERIF}" font-style="italic" font-size="${nho(b)}em" dy="5">${thSvg(b)}</tspan><tspan dy="-5">\u200b</tspan>` : ''));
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
/* số mũ thành <sup> để mọi chữ số cùng một phông; đứng sau chỉ số dưới thì hai cái xếp thẳng cột */
/* khoảng trắng không xuống dòng: số đi liền đơn vị, phép tính ngắn nằm trọn một dòng, phép tính dài chỉ xuống dòng trước dấu bằng */
const NB = '\u00a0', DAU = '\ue000', CUOI = '\ue001', tran = c => c.replace(/\[\[(.+?)\|(.+?)\]\]/g, (_, a, b) => a.length > b.length ? a : b).replace(/_|\{[pvmnstec]:|[*{}#\ue000\ue001]/g, '').length;
/* sin, cos, tan cách hai bên bằng khoảng trắng hẹp, để F cos θ đều nhau */
const ham = s => s.replace(/([*}\])\d²]) (?=(?:sin|cos|tan)²? [*\d(])/g, '$1\u202f').replace(/((?:sin|cos|tan)²?) (?=[*\d(])/g, `${DAU}$1${CUOI}\u202f`), th = a => a.replace(/θ/g, '<span class="th">θ</span>');
/* phép tính dài hơn 24 chữ thì xuống dòng trước dấu bằng; đoạn nào vẫn còn quá dài thì xuống dòng thêm trước dấu cộng, trừ */
const dai = c => { const d = c.replace(/ (?![=<>≈≥≤] )/g, NB).split(' '); if (d[1] && tran(d[0]) < 7 && tran(d[0] + d[1]) < 27) d.splice(0, 2, d[0] + NB + d[1]); return d.map(x => tran(x) > 28 ? x.replace(/\u00a0(?=[+−]\u00a0)/g, ' ') : x).join(' '); };
const dinh = s => s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + NB).replace(/(\d) (?=(?:mm²|mm|MPa|GPa|kN|N|m|rad|lần|V|mA|A|Ω|kΩ|W|kW|Hz|Wb|T|ms)(?![\p{L}\d]))/gu, '$1' + NB)
  .replace(/(?:\[\[.+?\]\]|[^ ])+(?: [=·+−<>≈≥≤×:/] (?:\[\[.+?\]\]|[^ ])+)+/g, c => tran(c) <= 24 ? c.replace(/ /g, NB) : dai(c));
HK.md = s => dinh(ham(String(s))).replace(/\ue000/g, '<span class="fn">').replace(/\ue001/g, '</span>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*(?:_\{([^}]+)\}(?:(\}?)([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+))?)?/g, (_, a, b, c = '', m) => { const d = b ? `<sub${/θ/.test(b) ? ' class="cao"' : ''}>${th(b)}</sub>` : ''; return `<i>${th(a)}${m ? `<span class="mu"><sup>${m}</sup>${d}</span>` : d}</i>${c}`; })
  .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ]+/g, (m, i, s) => { const t = m.replace(/./g, k => k === 'ⁿ' ? '<i>n</i>' : '0123456789−+'['⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺'.indexOf(k)]); return s.slice(0, i).endsWith('<sup>') ? t : `<sup>${t}</sup>`; })
  .replace(/\[\[(.+?)\|(.+?)\]\]/g, '<span class="ps"><span>$1</span><span>$2</span></span>')
  .replace(/#\{([^}]*)\}/g, '<span class="can"><span>$1</span></span>')
  .replace(/\{([pvmnstec]):([^}]*)\}/g, '<span class="k-$1">$2</span>');
/* nhiều phép tính cách nhau bằng dấu phẩy: tách ra để trên điện thoại mỗi phép một dòng */
HK.tach = s => s.split(/, (?=[^,]*? [=<>≈≥≤] )/);
HK.phep = (s, cuoi = '') => HK.tach(s).map((x, i, a) => `<span class="pt">${HK.md(x)}${i < a.length - 1 ? '<span class="phay">,</span>' : cuoi}</span>`).join('');
const md = HK.md, tinh = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const em = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
const veSvg = (h, p) => { const b = new But(); h.ve(b, p); return b.s; };
const svg = (h, p) => `<svg class="hinh${h.to ? ' to' : ''}" style="--vb:${h.khung[2]}" role="img" aria-label="${(h.moTa || h.chuThich).replace(/[*{}"]/g, '')}" viewBox="${h.khung.join(' ')}">${veSvg(h, p)}</svg>`;
const bt = d => `<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">${d}</svg>`;
const BT = { chay: bt('<path d="M7 4L20 12L7 20Z"/>'), dung: bt('<path d="M6 4h4.5v16H6ZM13.5 4H18v16h-4.5Z"/>'), lui: bt('<path d="M5 5h3v14H5ZM20 5L9.5 12L20 19Z"/>'), toi: bt('<path d="M16 5h3v14h-3ZM4 5L14.5 12L4 19Z"/>'), lai: bt('<path d="M12 5a7.5 7.5 0 1 1-7.1 5.1" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12.8 .8V9.2L6.6 5Z"/>') };
/* Một hình: { so, chuThich, khung:[x,y,w,h], p0, ve(but,p), canh:[{ten, chu, buoc:[[ms,{..},deu?]], keo:{ten,k,min,max,buoc,so(p)}}] }
   Hình có canh thì mở ra ở đầu bước 1 và điều khiển như trình phát video: đặt lại, lùi, chạy hoặc tạm dừng, tới. Mỗi bước chạy xong thì dừng để người đọc đọc lời. */
HK.hinh = h => {
  const el = document.createElement('figure'), canh = h.canh || [], chuThich = `<figcaption><b>Hình ${h.so}</b>${md(h.chuThich)}</figcaption>`;
  if (!canh.length) { el.innerHTML = svg(h, h.p0) + chuThich; return el; }
  let q = { ...h.p0 }; const cuoi = canh.map(s => (s.buoc.forEach(b => { q = { ...q, ...b[1] }; }), { ...q })), dai = canh.map(s => s.buoc.reduce((a, b) => a + b[0], 0)), N = canh.length, nhieu = N > 1;
  let i = 0, t = 0, chay = false, tay = false, raf = 0, p = { ...h.p0 };
  /* trạng thái của hình sau t mili giây ở bước n */
  const tai = (n, t) => { let q = { ...(n ? cuoi[n - 1] : h.p0) }; for (const [d, dich, deu] of canh[n].buoc) { const u = Math.min(1, t / d), e = deu ? u : em(u), r = { ...q }; for (const k in dich) r[k] = q[k] + (dich[k] - q[k]) * e; if (u < 1) return r; q = r; t -= d; } return q; };
  /* giá trị dài nhất của thanh kéo, giữ sẵn chỗ cho nó để thanh kéo không co giãn khi con số đổi độ dài */
  const dai1 = (k, p0) => { let m = ''; const tran = x => md(x).replace(/<[^>]+>/g, '').length; cuoi.forEach(c => { for (let a = 0; a <= 60; a++) { const x = k.so({ ...p0, ...c, [k.k]: k.min + (k.max - k.min) * a / 60 }); if (tran(x) > tran(m)) m = x; } }); return m; };
  const nut = (viec, ten, them = '') => `<button type="button" class="nut icon${them}" data-v="${viec}" aria-label="${ten}">${BT[viec]}</button>`;
  el.innerHTML = svg(h, p) + chuThich
    + `<div class="loi" aria-live="polite">${canh.map(s => `<div><h3>${md(s.ten)}</h3><p>${md(s.chu)}</p>${s.keo ? `<div class="keo"><label><span>${md(s.keo.ten)}</span><input type="range" min="${s.keo.min}" max="${s.keo.max}" step="any"></label><output aria-live="off"><span class="cho" aria-hidden="true">${md(dai1(s.keo, h.p0))}</span><span class="gt"></span></output></div>` : ''}</div>`).join('')}</div>`
    + `<div class="may"><div class="doan">${canh.map((s, j) => `<button type="button" data-b="${j}" aria-label="${nhieu ? `Bước ${j + 1}: ` : 'Chạy lại: '}${s.ten.replace(/[*{}]/g, '')}">${nhieu ? j + 1 : ''}<span><i></i></span></button>`).join('')}</div><div class="phim">${nut('lai', 'Đặt lại từ đầu')}${nhieu ? nut('lui', 'Quay lại bước trước') : ''}${nut('chay', 'Chạy', ' chinh')}${nhieu ? nut('toi', 'Chuyển tới bước sau') : ''}</div></div>`;
  const S = el.querySelector('svg.hinh'), loi = [...el.querySelector('.loi').children], doan = [...el.querySelectorAll('.doan button')], phim = v => el.querySelector(`[data-v=${v}]`), nChay = phim('chay');
  const ve = () => {
    S.innerHTML = veSvg(h, p); const k = canh[i].keo; if (k) { const r = loi[i].querySelector('input'); if (!tay) r.value = p[k.k]; r.style.setProperty('--g', (p[k.k] - k.min) / (k.max - k.min)); loi[i].querySelector('.gt').innerHTML = md(k.so(p)); }
    loi.forEach((x, j) => { x.inert = j !== i; x.className = j === i ? 'hien' : ''; });
    doan.forEach((x, j) => { x.setAttribute('aria-current', j === i ? 'step' : 'false'); x.style.setProperty('--t', j < i ? 1 : j > i ? 0 : t / dai[i]); });
    const ten = chay ? 'Tạm dừng' : t < dai[i] ? 'Chạy' : i < N - 1 ? `Chạy tiếp bước ${i + 2}` : 'Chạy lại từ đầu';
    if (nChay.getAttribute('aria-label') !== ten) { nChay.setAttribute('aria-label', ten); nChay.innerHTML = BT[chay ? 'dung' : 'chay']; }
    if (nhieu) { phim('lui').disabled = i === 0; phim('toi').disabled = i === N - 1; } phim('lai').disabled = i === 0 && t === 0 && !chay;
  };
  const ngung = () => { cancelAnimationFrame(raf); chay = false; };
  const phat = (n, tu) => {
    ngung(); i = n; t = tu; if (tinh()) { t = dai[i]; p = tai(i, t); return ve(); }
    chay = true; let truoc = performance.now(); p = tai(i, t); ve();
    const nhip = now => { if (!el.isConnected) return; t = Math.min(dai[i], t + Math.max(0, now - truoc)); truoc = now; p = tai(i, t); if (t >= dai[i]) chay = false; ve(); if (chay) raf = requestAnimationFrame(nhip); };
    raf = requestAnimationFrame(nhip);
  };
  /* kéo cả hình vào màn hình khi đang bị khuất; hình cao hơn màn hình thì giữ hàng nút trong tầm nhìn */
  const cuon = () => { const r = el.getBoundingClientRect(); if (r.height > innerHeight - 30) { if (r.bottom > innerHeight) scrollBy(0, r.bottom - innerHeight + 10); } else if (r.top < 0) scrollBy(0, r.top - 20); else if (r.bottom > innerHeight) scrollBy(0, r.bottom - innerHeight + 20); };
  const viec = { lai: () => { ngung(); i = 0; t = 0; p = { ...h.p0 }; ve(); }, lui: () => phat(Math.max(0, i - 1), 0), toi: () => (i === 0 && t === 0 ? phat(0, 0) : phat(Math.min(N - 1, i + 1), 0)),
    chay: () => { if (chay) { ngung(); ve(); } else if (t < dai[i]) phat(i, t); else phat(i < N - 1 ? i + 1 : 0, 0); } };
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.b) phat(+b.dataset.b, 0); else viec[b.dataset.v](); cuon(); });
  el.addEventListener('input', e => { if (e.target.type !== 'range') return; ngung(); t = dai[i]; p = { ...cuoi[i], [canh[i].keo.k]: +e.target.value }; tay = true; ve(); tay = false; });
  /* phím mũi tên nhích theo bước chẵn, còn kéo bằng chuột hay ngón tay thì chạy liền */
  el.addEventListener('keydown', e => { const r = e.target, d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (r.type !== 'range' || !d) return; e.preventDefault(); const k = canh[i].keo; r.value = Math.min(k.max, Math.max(k.min, (Math.round(+r.value / k.buoc) + d) * k.buoc)); r.dispatchEvent(new Event('input', { bubbles: true })); });
  ve(); el.hk = { den: n => { ngung(); i = n; t = dai[n]; p = { ...cuoi[n] }; ve(); }, soCanh: N };
  return el;
};
})();
