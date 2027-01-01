/* Giàn: giải lực trong thanh, độ dời của nút và vẽ, dùng chung cho chương 9.
   Một giàn g = { nut: { A: [x, y] (m, y hướng lên) }, thanh: ['AC', ...], goi: { A: 'co', B: 'lan' }, tuong: 1 nếu các gối cố định gắn vào tường bên trái }
   Tải P = { D: [ngang, dọc] } kN, dương là sang phải và đi lên. */
(() => {
const f = HK.f;
const khu = (A, b) => { const n = b.length, M = A.map((r, i) => [...r, b[i]]); for (let i = 0; i < n; i++) { let k = i; for (let j = i; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[k][i])) k = j; [M[i], M[k]] = [M[k], M[i]]; for (let j = 0; j < n; j++) if (j !== i) { const t = M[j][i] / M[i][i]; if (t) for (let c = i; c <= n; c++) M[j][c] -= t * M[i][c]; } } return M.map((r, i) => r[n] / r[i]); };
const dai = (g, t) => Math.hypot(g.nut[t[1]][0] - g.nut[t[0]][0], g.nut[t[1]][1] - g.nut[t[0]][1]);
/* mỗi hàng của B: độ giãn của một thanh, hoặc độ dời bị gối chặn, theo độ dời của các nút */
const bang = g => { const N = Object.keys(g.nut), h = [], c = k => 2 * N.indexOf(k); g.thanh.forEach(t => { const r = Array(2 * N.length).fill(0), L = dai(g, t), a = g.nut[t[0]], b = g.nut[t[1]], ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; r[c(t[0])] = -ux; r[c(t[0]) + 1] = -uy; r[c(t[1])] = ux; r[c(t[1]) + 1] = uy; h.push(r); });
  Object.entries(g.goi).forEach(([k, v]) => { const r = Array(2 * N.length).fill(0); r[c(k) + 1] = 1; h.push(r); if (v === 'co') { const q = Array(2 * N.length).fill(0); q[c(k)] = 1; h.push(q); } }); return { N, h }; };
const luc = (g, P) => { const { N, h } = bang(g), b = N.flatMap(k => P[k] || [0, 0]), n = khu(b.map((_, j) => h.map(r => r[j])), b), o = {}; g.thanh.forEach((t, i) => { o[t] = Math.abs(n[i]) < 1e-9 ? 0 : n[i]; }); return o; };
/* độ dời của nút khi biết độ giãn từng thanh */
const doi = (g, e) => { const { N, h } = bang(g), u = khu(h, h.map((_, i) => i < g.thanh.length ? e[g.thanh[i]] || 0 : 0)), o = {}; N.forEach((k, i) => { o[k] = [u[2 * i], u[2 * i + 1]]; }); return o; };
/* độ giãn từng thanh, mm: N kN, L m, A mm², E = 200 GPa */
const gian = (g, P, A = 1000) => { const n = luc(g, P), e = {}; g.thanh.forEach(t => { e[t] = n[t] * dai(g, t) * 1000 / ((A[t] || A) * 200); }); return e; };
/* o: X, Y đổi m sang px; u độ dời (mm) với tỉ lệ k px/mm; to: { AC: màu tô }; mo: { AC: độ mờ }; day: { AC: bề dày px }; cu: vẽ nét đứt chỗ cũ */
const TO = 9, vach = (b, x1, y1, x2, y2, o = {}) => { const l = Math.hypot(x2 - x1, y2 - y1) || 1, d = o.day || TO, nx = -(y2 - y1) / l * d / 2, ny = (x2 - x1) / l * d / 2; return b.duong(`M${f(x1 + nx)} ${f(y1 + ny)}L${f(x2 + nx)} ${f(y2 + ny)}L${f(x2 - nx)} ${f(y2 - ny)}L${f(x1 - nx)} ${f(y1 - ny)}Z`, { f: 'vat', c: 'ink', w: 1.8, ...o }); };
const ve = (b, g, o) => { const vt = {}; Object.entries(g.nut).forEach(([k, [x, y]]) => { const u = o.u?.[k] || [0, 0], s = o.k || 0; vt[k] = [o.X(x) + u[0] * s, o.Y(y) - u[1] * s]; });
  if (o.cu) g.thanh.forEach(t => b.duong(`M${f(o.X(g.nut[t[0]][0]))} ${f(o.Y(g.nut[t[0]][1]))}L${f(o.X(g.nut[t[1]][0]))} ${f(o.Y(g.nut[t[1]][1]))}`, { c: 'mut', w: 1.4, da: '7 5', o: o.cu }));
  if (g.tuong) { const y = Object.keys(g.goi).map(k => vt[k][1]); b.tuong(vt[Object.keys(g.goi)[0]][0] - 14, Math.min(...y) - 30, Math.max(...y) + 30); Object.keys(g.goi).forEach(k => b.duong(`M${f(vt[k][0] - 14)} ${f(vt[k][1] - 13)}L${f(vt[k][0])} ${f(vt[k][1])}L${f(vt[k][0] - 14)} ${f(vt[k][1] + 13)}Z`, { f: 'bg', c: 'ink' })); }
  else Object.entries(g.goi).forEach(([k, v]) => { b.hcn(o.X(g.nut[k][0]) - 25, vt[k][1] + 26, 50 + (v === 'lan' ? (o.rong || 0) : 0), 10, { c: 'none' }).duong(`M${f(o.X(g.nut[k][0]) - 25)} ${f(vt[k][1] + 26)}h${50 + (v === 'lan' ? (o.rong || 0) : 0)}`, { c: 'ink' }); v === 'co' ? b.duong(`M${f(vt[k][0])} ${f(vt[k][1])}l-15 26h30Z`, { f: 'bg', c: 'ink' }) : b.tron(vt[k][0], vt[k][1] + 13, 12.5, { f: 'bg' }); });
  g.thanh.forEach(t => vach(b, ...vt[t[0]], ...vt[t[1]], { f: o.to?.[t] || 'vat', o: o.mo?.[t] ?? 1, day: o.day?.[t] })); Object.values(vt).forEach(v => b.tron(v[0], v[1], 6, { f: 'bg', w: 2 })); return vt; };
/* giàn dùng cho cả chương: AD = DB = 4 m, CD = 3 m, AC = CB = 5 m, tải 60 kN ở D */
const chinh = { nut: { A: [0, 0], B: [8, 0], C: [4, 3], D: [4, 0] }, thanh: ['AD', 'DB', 'AC', 'CB', 'CD'], goi: { A: 'co', B: 'lan' } };
/* giàn tam giác bất kỳ: nửa nhịp s, cao h; giàn gắn tường: ô ngang s, cao h */
const tamGiac = (s, h) => ({ nut: { A: [0, 0], B: [2 * s, 0], C: [s, h], D: [s, 0] }, thanh: chinh.thanh, goi: chinh.goi });
const ganTuong = (s, h) => ({ nut: { A: [0, h], B: [0, 0], C: [s, h], D: [s, 0] }, thanh: ['AC', 'BC', 'BD', 'CD'], goi: { A: 'co', B: 'co' }, tuong: 1 });
/* hình đề bài của giàn tam giác; tai: { D: '60 kN', C: '30 kN' } */
const X = x => 100 + x * 50, Y = (y0 = 190) => y => y0 - y * 50;
const deTam = (b, o = {}) => { const y0 = o.y0 ?? (o.C ? 226 : 190), v = ve(b, chinh, { X, Y: Y(y0), ...o }); b.ten(300, y0 + 8, 300, y0 + 66, 'p', 4.5, 18).chu(314, y0 + 58, o.D || '60 kN', { c: 'p' }); if (o.C) b.ten(300, y0 - 218, 300, y0 - 158, 'p', 4.5, 18).chu(314, y0 - 192, o.C, { c: 'p' });
  b.chu(74, y0 - 8, '*A*', { a: 'giua' }).chu(526, y0 - 8, '*B*', { a: 'giua' }).chu(270, y0 - 150, '*C*', { a: 'giua' }).chu(274, y0 + 32, '*D*', { a: 'giua' });
  if (o.kt !== 0) b.kt(100, 300, y0 + 96, `${o.s ?? 4} m`, { g: 34, doc: 24 }).kt(300, 500, y0 + 96, `${o.s ?? 4} m`, { g: 34, doc: 24 }).ktd(y0 - 150, y0, 572, `${o.h ?? 3} m`); return v; };
HK.c9 = { luc, doi, gian, dai, ve, vach, chinh, tamGiac, ganTuong, X, Y, deTam };
})();
