/* Nét vẽ dùng chung của EE2011. Màu: điện thế, điện áp dùng v (xanh); dòng điện dùng m (vàng nâu); độ sáng của đèn dùng c.
   Phần mạch điện chỉ có hai kiểu hình: sơ đồ mạch, và mạch có độ cao (điện thế vẽ thành độ cao) */
(() => {
const f = HK.f, ee = HK.ee = {};
/* bóng đèn: s là độ sáng từ 0 tới 1 */
ee.den = (b, x, y, s = 0, r = 22) => {
  if (s > .01) { b.tron(x, y, r + 26 * s, { f: 'ct', c: 'none', o: .55 * Math.min(1, s * 2) }); b.tron(x, y, r + 12 * s, { f: 'ct', c: 'none', o: Math.min(1, s * 2) }); }
  const k = r * .7; b.tron(x, y, r, { f: 'panel' }).tron(x, y, r, { f: 'ct', o: Math.min(1, s * 2) }); return b.duong(`M${f(x - k)} ${f(y - k)}L${f(x + k)} ${f(y + k)}M${f(x - k)} ${f(y + k)}L${f(x + k)} ${f(y - k)}`, { c: 'ink', w: 2 });
};
ee.day = (b, d, o = {}) => b.duong(d, { c: 'ink', w: 2.5, ...o });
/* nguồn: vòng tròn có dấu +, −. Cực dương ở trên */
ee.E = (b, x, y, r = 24) => b.tron(x, y, r, { f: 'panel', w: 2.5 }).chu(x, y - 3, '+', { a: 'giua' }).chu(x, y + 17, '−', { a: 'giua' });
ee.nut = (b, x, y, t, dx = 0, dy = -14) => b.tron(x, y, 5, { f: 'ink', c: 'none' }).chu(x + dx, y + dy, `*${t}*`, { a: 'giua' });
/* sơ đồ mạch hai đèn: nguồn bên trái, đèn 1 ở trên, đèn 2 bên phải. s: độ sáng, i: mũi tên dòng điện dài bao nhiêu phần, Id: ghi dòng điện bằng số ở cạnh dưới, mũi tên dài theo số đó, ho: khe hở ở cạnh dưới từ 0 tới 1, E: chữ cạnh nguồn, I: chữ cạnh mũi tên dòng điện */
ee.haiDen = (b, o = {}) => {
  const { s = 1, ho = 0, E = '12 V', I = '*I*', R1 = '', R2 = '', s1 = s * .4, s2 = s * .8, x = 170, y = 66, w = 270, h = 150 } = o, X = x + w, Y = y + h, m = x + w / 2, k = 30 * ho;
  ee.day(b, `M${f(m - k)} ${Y}H${x}V${y}H${X}V${Y}H${f(m + k)}`); if (ho > .02) for (const u of [m - k, m + k]) b.tron(u, Y, 4, { f: 'bg' });
  ee.den(b, m, y, s1, 20); ee.den(b, X, y + h / 2, s2, 20); ee.E(b, x, y + h / 2);
  ee.nut(b, x, y, 'a', -14, -8); ee.nut(b, X, y, 'b', 14, -8); ee.nut(b, X, Y, 'c', 14, 20);
  const q = o.Id ? 0 : s * (o.i ?? 1); if (o.Id) b.ten(X - 30, Y + 22, X - 30 - 20 * o.Id, Y + 22, 'm', 4, 16).chu(X - 42 - 20 * o.Id, Y + 29, `*I* = ${o.Id} A`, { a: 'phai', c: 'm' }); b.ten(x + 20, y - 20, x + 20 + 54 * q, y - 20, 'm', 4, 16, q).chu(x + 82, y - 13, I, { c: 'm', o: q });
  return b.chu(x - 34, y + h / 2 + 7, E, { a: 'phai', c: 'v' }).chu(m, y - 38, 'Đèn 1', { a: 'giua' }).chu(X + 50, y + h / 2 + (R2 ? -6 : 7), 'Đèn 2').chu(m, y + 46, R1, { a: 'giua' }).chu(X + 50, y + h / 2 + 20, R2);
};

/* Mạch có độ cao: cùng mạch hai đèn, đặt nằm trên mặt sàn rộng W, sâu D, nhìn nghiêng. Chiều đứng là điện thế. Đi theo chiều dòng điện từ cực âm: nguồn ở cạnh trái, đèn 1 ở cạnh sau, đèn 2 ở cạnh phải.
   t: vị trí trên mạch tính theo px. cao: độ cao của cực dương, tính bằng px. u1: phần điện thế giảm ở đèn 1 */
const W = 420, D = 170, CV = 2 * (W + D), M = [D / 2, D + W / 2, D + W + D / 2], N = [40, 34, 34];
ee.CV = CV; ee.giua = M; ee.goc = { a: D, b: D + W, c: 2 * D + W };
const san = t => { t = (t % CV + CV) % CV; return t < D ? [0, t] : t < D + W ? [t - D, D] : t < 2 * D + W ? [W, 2 * D + W - t] : [CV - t, 0]; };
const doc = (t, m, n) => Math.max(0, Math.min(1, (t - m + n) / (2 * n)));
/* điện thế tại vị trí t, cực dương là 1 */
ee.the = (t, u1 = 1 / 3) => { t = (t % CV + CV) % CV; return doc(t, M[0], N[0]) - u1 * doc(t, M[1], N[1]) - (1 - u1) * doc(t, M[2], N[2]); };
/* [x, y ở độ cao của mạch, y ở mặt sàn]. ng: 0 là sơ đồ phẳng đúng như haiDen, 1 là mạch nằm ngang nhìn nghiêng */
ee.cho = (t, cao = 0, u1, ng = 1) => { const [x, y] = san(t), k = 1 - ng, X = ng * (80 + x * .84 + y * .5) + k * (170 + x * 270 / W), Y = ng * (266 - y * .52) + k * (230 - y * 150 / D); return [X, Y - cao * ee.the(t, u1), Y]; };
ee.vong = (b, o = {}) => {
  const { cao = 0, s = 0, u1 = 1 / 3, ng = 1, s1 = s * .4, s2 = s * .8 } = o, P = t => ee.cho(t, cao, u1, ng), noi = (a, z, n) => { let d = ''; for (let i = 0; i <= n; i++) { const q = P(a + (z - a) * i / n); d += `${i ? 'L' : 'M'}${f(q[0])} ${f(q[1])}`; } return d; };
  if (cao > 2) { /* vùng tô từ sàn lên tới mạch, mũi tên dài đúng bằng điện thế */
    const mui = (a, z) => { for (let t = a + 20; t < z; t += z - a > D ? 30 : 24) { const q = P(t); if (q[2] - q[1] > 6) b.ten(q[0], q[2], q[0], q[1], 'v', 1.4, 8); } };
    for (const [a, z] of [[0, D], [D, D + W], [D + W, 2 * D + W]]) { let u = '', v = ''; for (let i = 0; i <= 40; i++) { const q = P(a + (z - a) * i / 40); u += `${i ? 'L' : 'M'}${f(q[0])} ${f(q[1])}`; v = `L${f(q[0])} ${f(q[2])}` + v; } if (a === D + W) b.duong(u + v + 'Z', { f: 'bg' }); b.duong(u + v + 'Z', { f: 'vt', o: .8 }); if (a === D) mui(D, D + W); }
    mui(0, D); mui(D + W, 2 * D + W);
    b.duong([0, D, D + W, 2 * D + W].map((t, i) => { const q = P(t); return `${i ? 'L' : 'M'}${f(q[0])} ${f(q[2])}`; }).join(''), { c: 'mut', w: 1.4, da: '6 5' });
  }
  for (const [a, z] of [[0, D], [D, D + W], [D + W, 2 * D + W], [2 * D + W, CV]]) ee.day(b, noi(a, z, a < 2 * D + W ? 40 : 1));
  const q = P(M[0]), d1 = P(M[1]), d2 = P(M[2]); ee.E(b, q[0], q[1]); ee.den(b, d1[0], d1[1], s1, 20); ee.den(b, d2[0], d2[1], s2, 20); return b;
};
/* ba điểm a, b, c và tên hai đèn trên mạch có độ cao */
ee.ten = (b, cao, ng = 1, u1 = 1 / 3) => { const P = t => ee.cho(t, cao, u1, ng), a = P(ee.goc.a), z = P(ee.goc.b), c = P(ee.goc.c), d = P(ee.giua[1]), e = P(ee.giua[2]); b.tron(a[0], a[1], 5, { f: 'ink', c: 'none' }).chu(a[0] - 10, a[1] - 10, '*a*', { a: 'giua' }).tron(z[0], z[1], 5, { f: 'ink', c: 'none' }).chu(z[0] + 14, z[1] - 6, '*b*', { a: 'giua' }).tron(c[0], c[1], 5, { f: 'ink', c: 'none' }).chu(c[0] + 12, c[1] + 22, '*c*', { a: 'giua' }); b.chu(d[0] + 12 * ng, d[1] - 38 + 2 * ng, 'Đèn 1', { a: 'giua' }).chu(490 + 32 * ng, e[1] + 7 + 11 * ng, 'Đèn 2'); };
/* hai mũi tên đo điện áp của đèn 1 và đèn 2 */
ee.ap = (b, cao, u1, t1, t2) => { const P = t => ee.cho(t, cao, u1), cot = (x, y1, y2, t, a, tx) => b.duong(`M${f(x - 8)} ${f(y1)}h16M${f(x - 8)} ${f(y2)}h16`, { c: 'v', w: 1.6 }).ten(x, y1, x, y2, 'v', 3.5, 14).chu(tx, (y1 + y2) / 2 + 7, t, { a, c: 'v' });
  const a = P(ee.goc.a), z = P(ee.goc.b), c = P(ee.goc.c), m = P(M[1] + 34), y = c[1] - cao * (1 - u1), muc = (x1, y1, x2, y2) => b.duong(`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`, { c: 'v', w: 1.4, da: '5 4' });
  muc(P(M[1] - 34)[0], a[1], m[0] + 30, a[1]); cot(m[0] + 22, a[1], z[1], t1, '', m[0] + 36); muc(z[0], z[1], c[0], y); cot(c[0], y, c[1] - 3, t2, 'phai', c[0] - 14); };
/* sơ đồ mạch một đèn. I: dòng điện (A), mũi tên dài theo I. Đèn sáng theo công suất */
ee.motDen = (b, o = {}) => { const { U = '12 V', I = 2, P = 24, tI = '', R = '', x = 170, y = 66, w = 270, h = 150 } = o, X = x + w, Y = y + h;
  ee.day(b, `M${x} ${y}H${X}V${Y}H${x}Z`); ee.den(b, X, y + h / 2, .9 * Math.sqrt(Math.min(1, P / 48)), 20); ee.E(b, x, y + h / 2);
  b.ten(x + 20, y - 20, x + 20 + 40 * I, y - 20, 'm', 4, 16).chu(x + 28 + 40 * I, y - 13, tI, { c: 'm' });
  return b.chu(x - 34, y + h / 2 + 7, U, { a: 'phai', c: 'v' }).chu(X + 50, y + h / 2 - (R ? 6 : -7), 'Đèn').chu(X + 50, y + h / 2 + 20, R); };
/* đồ thị theo thời gian. o: x, y (gốc), w, h (nửa bề cao), ham(u) với u từ 0 tới u1, toi (vẽ tới đâu), c, ten, duoi (trục đứng kéo xuống dưới gốc bao nhiêu), cham (0 thì không vẽ chấm cuối đường) */
ee.doThi = (b, o) => {
  const { x, y, w, h, ham, toi = 1, c = 'v', nen = 'vt', ten, duoi = h + 6, cham = 1 } = o; b.ten(x, y + duoi, x, y - h - 22, 'ink', 1.6, 10).ten(x, y, x + w + 18, y, 'ink', 1.6, 10).chu(x + 10, y - h - 10, ten, { c }).chu(x + w + 16, y + 22, '*t*', { a: 'phai' });
  if (toi < .004) return b; const N = Math.max(2, Math.ceil(120 * toi)); let d = ''; for (let i = 0; i <= N; i++) { const u = toi * i / N; d += `${i ? 'L' : 'M'}${f(x + w * u)} ${f(y - h * ham(u))}`; }
  b.duong(`${d}L${f(x + w * toi)} ${y}L${x} ${y}Z`, { f: nen, o: .8 }).duong(d, { c, w: 3 });
  return cham ? b.tron(x + w * toi, y - h * ham(toi), 5, { f: c, c: 'bg', w: 1 }) : b;
};
})();
