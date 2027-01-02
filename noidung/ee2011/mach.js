/* Nét vẽ dùng chung của EE2011. Màu: điện thế, điện áp dùng v (xanh); dòng điện dùng m (vàng nâu); công suất, độ sáng của đèn dùng c */
(() => {
const f = HK.f, ee = HK.ee = {};
/* bóng đèn: s là độ sáng từ 0 tới 1 */
ee.den = (b, x, y, s = 0, r = 22) => {
  if (s > .01) { b.tron(x, y, r + 26 * s, { f: 'ct', c: 'none', o: .55 * Math.min(1, s * 2) }); b.tron(x, y, r + 12 * s, { f: 'ct', c: 'none', o: Math.min(1, s * 2) }); }
  const k = r * .7; b.tron(x, y, r, { f: 'panel' }).tron(x, y, r, { f: 'ct', o: Math.min(1, s * 2) }); return b.duong(`M${f(x - k)} ${f(y - k)}L${f(x + k)} ${f(y + k)}M${f(x - k)} ${f(y + k)}L${f(x + k)} ${f(y - k)}`, { c: 'ink', w: 2 });
};
ee.day = (b, d, o = {}) => b.duong(d, { c: 'ink', w: 2.5, ...o });
/* điện trở vẽ gấp khúc, từ (x1, y1) tới (x2, y2), nằm ngang hoặc đứng */
ee.R = (b, x1, y1, x2, y2, o = {}) => { const l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, n = 6, L = o.l ?? 62, q = (l - L) / 2, P = (t, h) => `${f(x1 + ux * t - uy * h)} ${f(y1 + uy * t + ux * h)}`; let d = `M${P(0, 0)}L${P(q, 0)}`; for (let i = 0; i < n; i++) d += `L${P(q + L * (i + .5) / n, i % 2 ? 10 : -10)}`; return ee.day(b, d + `L${P(q + L, 0)}L${P(l, 0)}`, o); };
/* nguồn áp: vòng tròn có dấu +, −. Đứng thì cực dương ở trên */
ee.E = (b, x, y, r = 24) => b.tron(x, y, r, { f: 'panel', w: 2.5 }).chu(x, y - 3, '+', { a: 'giua' }).chu(x, y + 17, '−', { a: 'giua' });
ee.nut = (b, x, y) => b.tron(x, y, 5, { f: 'ink', c: 'none' });

/* Vòng ắc quy, đèn 1, đèn 2 dùng cho cả bài 1. Vòng nằm trên mặt sàn rộng W, sâu D. Đi theo chiều dòng điện từ góc trước bên trái, qua ắc quy ở cạnh trái, đèn 1 ở cạnh sau, đèn 2 ở cạnh phải.
   ng = 0: nhìn thẳng từ trên xuống; ng = 1: nhìn nghiêng, chiều đứng là điện thế. cao: độ cao của cực dương, tính bằng px */
const W = 420, D = 170, CV = 2 * (W + D), M = [D / 2, D + W / 2, D + W + D / 2], N = [40, 34, 34];
ee.CV = CV; ee.giua = M;
const san = t => { t = (t % CV + CV) % CV; return t < D ? [0, t] : t < D + W ? [t - D, D] : t < 2 * D + W ? [W, 2 * D + W - t] : [CV - t, 0]; };
const doc = (t, m, n) => Math.max(0, Math.min(1, (t - m + n) / (2 * n)));
/* điện thế tại chỗ t, cực dương là 1. u1: phần tụt ở đèn 1 */
ee.the = (t, u1 = 1 / 3) => { t = (t % CV + CV) % CV; return doc(t, M[0], N[0]) - u1 * doc(t, M[1], N[1]) - (1 - u1) * doc(t, M[2], N[2]); };
ee.cho = (t, ng = 0, cao = 0) => { const [x, y] = san(t), k = 1 - ng, X = 90 + x * (k + .84 * ng) + y * .5 * ng - 10 * ng, Y = 236 * k + 266 * ng - y * (k + .52 * ng); return [X, Y - cao * ng * ee.the(t), Y]; };
/* o: ng, cao, s (độ sáng chung), ho (khe hở ở cạnh trước, từ 0 tới 1), dd (điện tích đã đi được bao xa, tính theo px), hat (hiện điện tích), ao (ắc quy còn trong mạch) */
ee.vong = (b, o = {}) => {
  const { ng = 0, cao = 0, s = 0, ho = 0, dd = 0, hat = 0, ao = 1 } = o, P = t => ee.cho(t, ng, cao), noi = (a, z, n = 1) => { let d = ''; for (let i = 0; i <= n; i++) { const q = P(a + (z - a) * i / n); d += `${i ? 'L' : 'M'}${f(q[0])} ${f(q[1])}`; } return d; };
  if (cao * ng > 2) { /* vùng tô từ sàn lên tới mạch, mũi tên dài đúng bằng điện thế */
    const mui = (a, z) => { for (let t = a + 20; t < z; t += z - a > D ? 30 : 24) { const q = P(t); if (q[2] - q[1] > 6) b.ten(q[0], q[2], q[0], q[1], 'v', 1.4, 8); } };
    for (const [a, z] of [[0, D], [D, D + W], [D + W, 2 * D + W]]) { let u = '', v = ''; for (let i = 0; i <= 40; i++) { const q = P(a + (z - a) * i / 40); u += `${i ? 'L' : 'M'}${f(q[0])} ${f(q[1])}`; v = `L${f(q[0])} ${f(q[2])}` + v; } if (a === D + W) b.duong(u + v + 'Z', { f: 'bg' }); b.duong(u + v + 'Z', { f: 'vt', o: .8 }); if (a === D) mui(D, D + W); }
    mui(0, D); mui(D + W, 2 * D + W);
    b.duong([0, D, D + W, 2 * D + W].map((t, i) => { const q = P(t); return `${i ? 'L' : 'M'}${f(q[0])} ${f(q[2])}`; }).join(''), { c: 'mut', w: 1.4, da: '6 5' });
  }
  const g = 2 * D + W + W / 2, h = 34 * ho; for (const [a, z] of [[0, D], [D, D + W], [D + W, 2 * D + W], [2 * D + W, g - h], [g + h, CV]]) ee.day(b, noi(a, z, a < 2 * D + W ? 40 : 1));
  if (ho > .02) for (const t of [g - h, g + h]) { const q = P(t); b.tron(q[0], q[1], 4, { f: 'bg' }); }
  if (hat > .01) { const n = 40, k = CV / n; for (let i = 0; i < n; i++) { const t = ((i + .5) * k + dd) % CV; if (Math.abs(t - g) < h + 4) continue; const q = P(t); b.tron(q[0], q[1], 5, { f: 'm', c: 'bg', w: 1, o: hat }); } }
  { const q = P(M[0]), z = P(M[0] - 30), t = P(M[0] + 30), ax = t[0] - z[0], ay = t[1] - z[1], l = Math.hypot(ax, ay), ux = ax / l, uy = ay / l, hh = Math.min(l / 2, 62) , w = 19, c = (u, v) => `${f(q[0] + ux * u - uy * v)} ${f(q[1] + uy * u + ux * v)}`;
    if (ao > .01) { const L = Math.max(30, Math.min(40, hh)); b.duong(`M${c(-L, -w)}L${c(L, -w)}L${c(L, w)}L${c(-L, w)}Z`, { f: 'vat', c: 'ink', o: ao }).chu(q[0] + ux * (L - 13), q[1] + uy * (L - 13) + 7, '+', { a: 'giua', o: ao }).chu(q[0] - ux * (L - 13), q[1] - uy * (L - 13) + 7, '−', { a: 'giua', o: ao }); } }
  const d1 = P(M[1]), d2 = P(M[2]); ee.den(b, d1[0], d1[1], s * .42, 20); ee.den(b, d2[0], d2[1], s, 20);
  return b;
};
})();
