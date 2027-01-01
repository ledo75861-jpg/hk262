/* Mặt cắt ngang của dầm: tính và vẽ, dùng chung cho chương 6.
   Một mặt cắt là danh sách hình chữ nhật [x, y, rộng, cao] tính bằng mm, x đo từ trục đối xứng, y đo từ mép dưới lên. Phần rỗng thêm số -1 ở cuối. */
(() => {
const f = HK.f, day = (a, g) => a.reduce((t, x) => t + g(x) * (x[4] || 1), 0);
const cn = (b, h) => [[-b / 2, 0, b, h]], T = (b, t, w, h) => [[-b / 2, h, b, t], [-w / 2, 0, w, h]];
const tinh = m => {
  const A = day(m, r => r[2] * r[3]), g = day(m, r => r[2] * r[3] * (r[1] + r[3] / 2)) / A, H = Math.max(...m.map(r => r[1] + r[3])), I = day(m, r => r[2] * r[3] ** 3 / 12 + r[2] * r[3] * (r[1] + r[3] / 2 - g) ** 2);
  /* Q của phần nằm phía trên mức y, và bề rộng mặt cắt tại mức y */
  const Q = y => day(m, r => { const a = Math.max(y, r[1]), c = r[1] + r[3]; return c > a ? r[2] * (c - a) * ((c + a) / 2 - g) : 0; }), be = y => day(m, r => y >= r[1] && y <= r[1] + r[3] ? r[2] : 0);
  return { A, g, H, I, Q, be, c: Math.max(g, H - g) };
};
/* vẽ mặt cắt: cx là trục đối xứng, yd là mép dưới (px), k là số px trên mỗi mm */
const mat = (b, m, cx, yd, k, o = {}) => { m.forEach(r => b.hcn(cx + r[0] * k, yd - (r[1] + r[3]) * k, r[2] * k, r[3] * k, { c: 'none', f: r[4] < 0 ? 'bg' : 'vat', ...o }));
  if (m.length === 2 && !m[1][4]) { const [[, y, w, t], [, , v, h]] = m, X = x => f(cx + x * k), Y = q => f(yd - q * k); return b.duong(`M${X(-w / 2)} ${Y(y + t)}H${X(w / 2)}V${Y(y)}H${X(v / 2)}V${Y(0)}H${X(-v / 2)}V${Y(h)}H${X(-w / 2)}Z`, { c: 'ink', o: o.o }); }
  m.forEach(r => b.hcn(cx + r[0] * k, yd - (r[1] + r[3]) * k, r[2] * k, r[3] * k, { f: 'none', o: o.o })); return b; };
/* chữ I: cánh rộng b, cao cả mặt cắt h, cánh dày t, bụng dày w */
const chuI = (b, h, t, w) => [[-b / 2, h - t, b, t], [-w / 2, t, w, h - 2 * t], [-b / 2, 0, b, t]];
/* vẽ mặt cắt liền khối gồm các hình chữ nhật chồng lên nhau và cùng trục đối xứng: chỉ có viền ngoài */
const lien = (b, m, cx, yd, k, o = {}) => { const r = [...m].sort((p, q) => p[1] - q[1]), P = []; r.forEach(q => P.push([q[2] / 2, q[1]], [q[2] / 2, q[1] + q[3]])); return b.duong('M' + [...P, ...P.map(([x, y]) => [-x, y]).reverse()].map(([x, y]) => `${f(cx + x * k)} ${f(yd - y * k)}`).join('L') + 'Z', { f: 'vat', c: 'ink', ...o }); };
/* đường trục trung hòa */
const th = (b, x1, x2, y, o = 1) => b.duong(`M${f(x1)} ${f(y)}H${f(x2)}`, { c: 'ink', w: 1.8, da: '14 5 3 5', o });
/* ứng suất pháp trên mặt cắt nhìn từ bên cạnh. X: mặt cắt, yn: trục trung hòa, tr, du: khoảng cách (px) tới mép trên, mép dưới, s: độ dài (px) tại mép xa nhất, dương là mép dưới bị kéo */
const ung = (b, X, yn, tr, du, s, o = {}) => {
  const q = o.o ?? 1, c = o.c || 's', m = Math.max(tr, du), L = z => s * z / m; if (Math.abs(s) < 1 || q < .02) return b;
  b.duong(`M${f(X)} ${f(yn)}V${f(yn - tr)}H${f(X + Math.abs(L(tr)))}L${f(X)} ${f(yn)}L${f(X + Math.abs(L(du)))} ${f(yn + du)}H${f(X)}Z`, { f: c + 't', o: q });
  const mot = (z, d) => { const l = Math.abs(L(z)), y = yn + d * z, keo = d * s > 0; keo ? b.ten(X, y, X + l, y, c, 1.8, 10, q) : b.ten(X + l, y, X, y, c, 1.8, 10, q); };
  [[tr, -1], [du, 1]].forEach(([a, d]) => { const n = Math.max(2, Math.round(a / 17)); for (let i = 1; i <= n; i++) mot(a * i / n, d); });
  return b.duong(`M${f(X + Math.abs(L(tr)))} ${f(yn - tr)}L${f(X)} ${f(yn)}L${f(X + Math.abs(L(du)))} ${f(yn + du)}`, { c, w: 2.6, o: q });
};
/* độ lớn ứng suất cắt theo chiều cao: mỗi vạch ngang dài đúng bằng giá trị ở mức đó. kt: px cho mỗi MPa, V tính bằng N */
const cat = (b, m, V, X, yd, k, kt, o = 1) => {
  const s = tinh(m), moc = [...new Set(m.flatMap(r => [r[1], r[1] + r[3]]))].sort((a, c) => a - c), t = y => V * s.Q(y) / s.I / s.be(y), e = 1e-6; let d = `M${f(X)} ${f(yd)}`;
  for (let i = 0; i + 1 < moc.length; i++) for (let j = 0; j <= 24; j++) { const y = moc[i] + (moc[i + 1] - moc[i]) * j / 24; d += `L${f(X + kt * t(j === 0 ? y + e : j === 24 ? y - e : y))} ${f(yd - y * k)}`; }
  b.duong(d + `L${f(X)} ${f(yd - s.H * k)}Z`, { f: 'tt', o });
  for (let z = 12 / k; z < s.H; z += 12 / k) b.duong(`M${f(X)} ${f(yd - z * k)}h${f(kt * t(z))}`, { c: 't', w: 1.4, o });
  return b.duong(d, { c: 't', w: 2.8, o }).duong(`M${f(X)} ${f(yd + 8)}V${f(yd - s.H * k - 8)}`, { c: 'ink', w: 2, o });
};
/* dải nằm ngang của một dầm đang cong. v: độ võng (px) tại x, vd: độ dốc, z1, z2: mặt trên, mặt dưới của dải so với giữa dầm, zr: lớp giữ nguyên chiều dài */
const dai = (x1, x2, z1, z2, zr, v, vd, n = 36, t = (x, y) => [x, y]) => { const a = [], c = []; for (let i = 0; i <= n; i++) { const x = x1 + (x2 - x1) * i / n, q = vd(x); const m = t(x - (z1 - zr) * q, v(x) + z1), w = t(x - (z2 - zr) * q, v(x) + z2); a.push(`${f(m[0])} ${f(m[1])}`); c.unshift(`${f(w[0])} ${f(w[1])}`); } return `M${a.join('L')}L${c.join('L')}Z`; };
/* dầm AB ghép từ nhiều tấm. lop: [[mặt trên, mặt dưới]] tính bằng px từ trục trung hòa của dầm liền khối, vr, vk: độ võng khi rời và khi dính, noi: số thứ tự tấm nằm ngay dưới chỗ nối được nhìn gần, dinh: khoảng cách đinh (px).
   p: q lực ấn, s rời (1) hay dính (0), k phóng to, g khe hở, t mũi tên giữ, d đinh */
const D0 = HK.c5.chinh, w0 = HK.c5.vong(D0), wm = Math.max(...Array.from({ length: 121 }, (_, i) => w0(i / 20))), GAN = 138;
const ghep = (o) => (b, p) => {
  const A = 60, B = 540, Y = o.y, a = p.q * (o.vk + (o.vr - o.vk) * p.s) / wm, v = x => Y + a * w0((x - A) / 80), vd = x => { const m = Math.max(A, x - 2), n = Math.min(B, x + 2); return (v(n) - v(m)) / (n - m); }, z = Math.min(1, Math.max(0, (p.k - 1) / 1.6)), yi = o.lop[o.noi][0];
  const Tr = (x, y) => [300 + (x - 300 + (300 - GAN) * z) * p.k, Y + (o.sy - Y) * z + (y - Y - (v(GAN) - Y + yi) * z) * p.k];
  o.lop.forEach(([m, n], i) => { const h = (i < o.noi ? -1 : 1) * p.g / 2; b.duong(dai(A, B, m + h, n + h, p.s * (m + n) / 2 + (1 - p.s) * h + p.s * h, v, vd, 60, Tr), { f: i % 2 ? 'vat2' : 'vat', c: 'ink' }); });
  if (o.dinh) for (let x = A + 20; x < B - 10; x += o.dinh) { const q = vd(x), h1 = Tr(x - (o.lop[0][0] - p.g / 2 - 3) * q, v(x) + o.lop[0][0] - p.g / 2 - 3), h2 = Tr(x - (o.lop[0][1] + 20) * q, v(x) + o.lop[0][1] + 20); b.duong(`M${f(h1[0])} ${f(h1[1])}L${f(h2[0])} ${f(h2[1])}`, { c: 'ink', w: 3 * p.k, o: p.d }); }
  const mo = Math.max(0, 1 - z * 1.6), yd = o.lop.at(-1)[1], gA = Tr(A, Y + yd), gB = Tr(B, Y + yd); HK.c5.goi(b, gA[0], gA[1], 'co', { o: mo }); HK.c5.goi(b, gB[0], gB[1], 'lan', { o: mo });
  if (p.q > .02) { const t = Tr(220, v(220) + o.lop[0][0]), y = t[1] - 2; b.ten(t[0], y - 20 - 34 * p.q, t[0], y, 'p', 4.5, 18, mo).chu(t[0] + 14, y - 30 * p.q, 'Lực ấn', { c: 'p', o: mo }); }
  if (p.t > .01) { const g = p.g * p.k / 2, y = x => o.sy + (v(GAN + (x - 300) / p.k) - v(GAN)) * p.k, m = 31, l = 62 * p.t; for (const x of [201, 305, 409, 513]) b.ten(x - m, y(x - m) - g + 9, x - m + l, y(x - m + l) - g + 9, 't', 4, 16, p.t).ten(x + m, y(x + m) + g - 9, x + m - l, y(x + m - l) + g - 9, 't', 4, 16, p.t); }
};
HK.c6 = { ghep, cn, T, chuI, lien, tinh, mat, th, ung, cat, dai, CN: cn(60, 200), CT: T(150, 30, 30, 150) };
})();
