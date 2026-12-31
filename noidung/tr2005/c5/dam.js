/* Dầm: giải nội lực và vẽ, dùng chung cho chương 5 và các chương sau về dầm.
   Một dầm d = { L: dài (m), ngam: 1 nếu gắn vào tường ở x = 0, goi: [xA, xB], P: [[x, kN]] ấn xuống, w: [[từ, tới, kN/m]] ấn xuống, mo: [[x, kN·m]] dương khi quay xuôi chiều kim đồng hồ }
   Quy ước dấu theo Hibbeler: V dương khi phần bên trái bị kéo xuống ở mặt cắt, M dương khi dầm võng xuống. */
(() => {
const f = HK.f, tong = (a, g) => (a || []).reduce((t, x) => t + g(x), 0);
const giai = d => {
  const F = tong(d.P, p => p[1]) + tong(d.w, w => w[2] * (w[1] - w[0])), Q = x0 => tong(d.P, p => p[1] * (p[0] - x0)) + tong(d.w, w => w[2] * (w[1] - w[0]) * ((w[0] + w[1]) / 2 - x0)) + tong(d.mo, m => m[1]);
  const [a, c] = d.ngam ? [0, 0] : d.goi || [0, d.L], By = d.ngam ? 0 : Q(a) / (c - a), Ay = F - By, m0 = d.ngam ? -Q(0) : 0;
  const luc = d.ngam ? [[0, Ay]] : [[a, Ay], [c, By]];
  const V = x => tong(luc, r => r[0] < x ? r[1] : 0) - tong(d.P, p => p[0] < x ? p[1] : 0) - tong(d.w, w => w[2] * Math.max(0, Math.min(x, w[1]) - w[0]));
  const M = x => m0 + tong(luc, r => r[1] * Math.max(0, x - r[0])) - tong(d.P, p => p[1] * Math.max(0, x - p[0])) - tong(d.w, w => { const l = Math.max(0, Math.min(x, w[1]) - w[0]); return w[2] * l * (x - w[0] - l / 2); }) + tong(d.mo, m => m[0] < x ? m[1] : 0);
  const moc = [...new Set([0, d.L, ...(d.ngam ? [] : [a, c]), ...(d.P || []).map(p => p[0]), ...(d.w || []).flatMap(w => [w[0], w[1]]), ...(d.mo || []).map(m => m[0])])].sort((x, y) => x - y);
  return { Ay, By, MA: -m0, V, M, moc, a, c };
};
/* đường võng thật, tích phân hai lần từ M, chia cho giá trị lớn nhất nếu không cho sẵn tỉ lệ. Dương là đi xuống */
const vong = (d, n = 240) => {
  const { M, a, c } = giai(d), h = d.L / n, y = [0]; let t = 0, z = 0; for (let i = 0; i < n; i++) { const k = M((i + .5) * h); z += t * h + k * h * h / 2; t += k * h; y.push(z); }
  const g = x => { const i = Math.min(n - 1, Math.max(0, Math.floor(x / h))), u = x / h - i; return y[i] * (1 - u) + y[i + 1] * u; }, ya = g(a), s = d.ngam ? 0 : (g(c) - ya) / (c - a);
  return x => -(g(x) - ya - s * (x - a));
};
const X0 = 60, truc = (L, r = 480, x0 = X0) => x => x0 + r * x / L;
/* gối: loại 'co' cố định (tam giác), 'lan' di động (con lăn). y là mặt dưới của dầm */
const goi = (b, x, y, loai, o = {}) => { if (loai === 'co') b.duong(`M${f(x)} ${f(y)}l-15 26h30Z`, { f: 'bg', c: 'ink', ...o }); else b.tron(x, y + 13, 12.5, { f: 'bg', ...o }); b.hcn(x - 25, y + 26, 50, 10, { c: 'none', ...o }).duong(`M${f(x - 25)} ${f(y + 26)}h50`, { c: 'ink', ...o }); };
const kc = v => HK.soViet(+v.toFixed(3));
/* tải phân bố từ x1 tới x2 (px), đáy ở y, cao h */
const rai = (b, x1, x2, y, h = 34, o = 1) => { if (x2 - x1 < 2) return; b.duong(`M${f(x1)} ${y}v${-h}H${f(x2)}v${h}Z`, { f: 'sait', o }).duong(`M${f(x1)} ${y - h}H${f(x2)}`, { c: 'p', w: 2.5, o }); const n = Math.max(1, Math.round((x2 - x1) / 27)); for (let i = 0; i <= n; i++) b.ten(x1 + (x2 - x1) * i / n, y - h, x1 + (x2 - x1) * i / n, y - 1, 'p', 1.8, 9, o); };
/* mô men tập trung: cung tròn quanh điểm x trên dầm, M > 0 quay xuôi chiều kim đồng hồ */
const xoay = (b, x, y, M, o = 1, r = 34) => { b.tron(x, y, 4, { f: 'p', c: 'none', o }); M > 0 ? b.cung(x, y, r, 150, 390, 'p', 4, 17, o) : b.cung(x, y, r, 30, -210, 'p', 4, 17, o); };
/* vẽ dầm thẳng cùng tải, gối, chữ cái và kích thước. ten: { x: chữ }, tai: đổi chữ ghi tải, ktat: 0 thì bỏ kích thước */
const dam = (b, d, o = {}) => {
  const y = o.y ?? 110, X = o.X || truc(d.L), s = giai(d), t = 11, cao = d.w ? 34 : 0;
  if (d.ngam) b.tuong(X(0), y - 46, y + 46);
  b.hcn(X(0), y - t, X(d.L) - X(0), 2 * t);
  if (!d.ngam && o.goi !== 0) { goi(b, X(s.a), y + t, 'co'); goi(b, X(s.c), y + t, 'lan'); }
  (d.w || []).forEach(w => { rai(b, X(w[0]), X(w[1]), y - t - 1); b.chu(o.wx != null ? X(o.wx) : (X(w[0]) + X(w[1])) / 2, y - t - 45, o.tai?.w ?? `${kc(w[2])} kN/m`, { a: 'giua', c: 'p' }); });
  (d.P || []).forEach((p, i) => { const x = X(p[0]), h = 62 + (cao && d.w.some(w => w[0] < p[0] + .01 && w[1] > p[0] - .01) ? 22 : 0); b.ten(x, y - t - h, x, y - t - 1, 'p', 4.5, 18).chu(x, y - t - h - 9, o.tai?.P?.[i] ?? `${kc(p[1])} kN`, { a: x > 545 ? 'phai' : 'giua', c: 'p' }); });
  (d.mo || []).forEach(m => { xoay(b, X(m[0]), y, m[1]); b.chu(X(m[0]), y - 46, o.tai?.mo ?? `${kc(Math.abs(m[1]))} kN·m`, { a: 'giua', c: 'p' }); });
  const ten = o.ten || {}; Object.entries(ten).forEach(([x, c]) => { x = +x; const g = !d.ngam && (x === s.a || x === s.c); d.ngam && x === 0 ? b.chu(X(0) - 34, y + 7, c, { a: 'giua' }) : b.chu(X(x) - (g ? 40 : 0), y + (g ? 38 : 40), c, { a: 'giua' }); });
  if (o.ktat !== 0) { const m = o.moc || s.moc, yk = o.yk ?? y + 86; for (let i = 0; i + 1 < m.length; i++) b.kt(X(m[i]), X(m[i + 1]), yk, `${kc(m[i + 1] - m[i])} m`, { g: 34 }); }
};
/* biểu đồ V hoặc M từ 0 tới den (m). nhan: [x, y tính bằng giá trị, chữ, dx, dy, neo, mờ] */
const bieu = (b, d, loai, o) => {
  const s = giai(d), g = o.g || s[loai], X = o.X || truc(d.L), y0 = o.y0, k = o.k, den = Math.min(o.den ?? d.L, d.L), c = loai === 'V' ? 'v' : 'm', e = 1e-6, q = o.o ?? 1; if (q < .02) return;
  if (den > .01) {
    let p = `M${f(X(0))} ${y0}`; const Y = x => f(y0 - g(x) * k), pt = [];
    for (let i = 0; i + 1 < s.moc.length; i++) { const u = s.moc[i], v = Math.min(s.moc[i + 1], den); if (u >= den) break; const cong = loai === 'M' && (d.w || []).some(w => w[0] <= u + e && w[1] >= s.moc[i + 1] - e), n = cong ? 24 : 1; for (let j = 0; j <= n; j++) { const x = u + (v - u) * j / n; p += `L${f(X(x))} ${Y(j === 0 ? x + e : j === n ? x - e : x)}`; } }
    b.duong(p + `V${y0}Z`, { f: c + 't', o: q });
    const dx = 20 * d.L / (X(d.L) - X(0)); for (let x = dx; x < den - e; x += dx) if (!s.moc.some(m => Math.abs(m - x) < dx * .3) || Math.abs(g(x - e) - g(x + e)) < .01) b.ten(X(x), y0, X(x), y0 - g(x) * k, c, 1.4, 8, Math.abs(g(x) * k) > 7 ? q : 0);
    if (o.dinh != null && den >= o.dinh) b.ten(X(o.dinh), y0, X(o.dinh), y0 - g(o.dinh) * k, c, 1.4, 8, q);
    b.duong(p + (den > d.L - .01 ? `V${y0}` : ''), { c, w: 3, o: q });
  }
  b.ten(X(0) - 18, y0, X(d.L) + 40, y0, 'ink', 2, 11, q).chu(X(d.L) + 52, y0 + 7, '*x*', { a: 'giua', o: q });
  (o.nhan || []).forEach(n => { if (den >= n[0] - .01) b.chu(X(n[0]) + (n[3] || 0), y0 - n[1] * k + (n[4] ?? (n[1] < 0 ? 26 : -9)), n[2], { a: n[5] ?? 'giua', c, o: q }); });
};
HK.c5 = { giai, vong, truc, goi, rai, xoay, dam, bieu, kc };
})();
