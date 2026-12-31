/* Trục tròn nhìn chéo từ phía trước bên phải, dùng chung cho chương 4 và các chương sau có xoắn.
   Quy ước dấu theo Hibbeler: mô men ngoài M > 0 khi mặt trước của trục quay đi xuống, tức là ngón cái bàn tay phải chỉ sang phải.
   T dương khi ngón cái chỉ ra khỏi mặt cắt. Góc g đo bằng độ, từ phía người xem (0) lên đỉnh trục (90). */
(() => {
const f = HK.f, R0 = Math.PI / 180, K = .34, cos = g => Math.cos(g * R0), sin = g => Math.sin(g * R0);
const diem = (x, y, R, g) => [x - K * R * cos(g), y - R * sin(g)], noi = P => 'M' + P.map(p => `${f(p[0])} ${f(p[1])}`).join('L');
/* khúc trụ từ x1 tới x2, thấy trọn mặt đầu bên phải. Vẽ các khúc theo thứ tự từ trái sang phải */
const tru = (b, x1, x2, y, R, o = {}) => { const a = f(K * R), r = f(R), d = `M${f(x1)} ${f(y - R)}H${f(x2)}A${a} ${r} 0 0 1 ${f(x2)} ${f(y + R)}H${f(x1)}A${a} ${r} 0 0 1 ${f(x1)} ${f(y - R)}Z`; b.duong(d, { f: o.f || 'vat', c: 'ink', w: o.w ?? 2, o: o.o }); return mat(b, x2, y, R, { f: o.fm || 'vat2', w: o.w ?? 2, o: o.o }); };
const mat = (b, x, y, R, o = {}) => b.duong(`M${f(x)} ${f(y - R)}A${f(K * R)} ${f(R)} 0 0 1 ${f(x)} ${f(y + R)}A${f(K * R)} ${f(R)} 0 0 1 ${f(x)} ${f(y - R)}Z`, { f: 'vat2', c: 'ink', ...o });
/* vành quanh trục tại x, chỉ phần nhìn thấy */
const vanh = (b, x, y, R, o = {}) => b.duong(`M${f(x)} ${f(y + R)}A${f(K * R)} ${f(R)} 0 0 1 ${f(x)} ${f(y - R)}`, { c: 'mut', w: 1.4, ...o });
/* vạch kẻ dọc, lúc đầu ở góc g; phi(x) là góc mặt cắt tại x đã quay (độ, dương thì mặt trước đi xuống) */
const vach = (b, x1, x2, y, R, g, phi, o = {}) => { let P = []; const n = 48, xong = () => { if (P.length > 1) b.duong(noi(P), { c: 'mut', w: 1.6, ...o }); P = []; }; for (let i = 0; i <= n; i++) { const x = x1 + (x2 - x1) * i / n, a = g - phi(x); cos(a) >= -.02 ? P.push(diem(x, y, R, a)) : xong(); } xong(); };
/* mười hai vạch dọc, một vạch đậm ở góc dam, và các vành cách nhau buoc px. dx: khúc này bị dời đi dx so với chỗ tính phi */
const ke = (b, x1, x2, y, R, phi, o = {}) => { for (let x = x1 + (o.buoc || 67); x < x2 - 14; x += o.buoc || 67) vanh(b, x, y, R); for (let g = 0; g < 360; g += 30) vach(b, x1, x2, y, R, g, phi, g === ((o.dam ?? 60) + 360) % 360 ? { c: o.cd || 'ink', w: 4 } : {}); return b; };
/* các bán kính trên mặt đầu bên phải, đã quay h độ */
const kim = (b, x, y, R, h, o = {}) => { for (let g = 0; g < 360; g += 30) { const d = g === ((o.dam ?? 60) + 360) % 360; if (o.it && !d) continue; b.duong(noi([diem(x, y, o.r1 || 0, g - h), diem(x, y, R, g - h)]), { c: d ? o.cd || 'ink' : 'mut', w: d ? 4 : 1.4, o: o.o }); } return b; };
/* góc mà mặt đầu bên phải đã quay (v độ), tính từ vị trí cũ g0, tô thành hình quạt; r1 là bán kính trong của ống */
const quay = (b, x, y, R, v, o = {}) => { const g0 = o.g0 ?? 90, r1 = o.r1 || 0, n = 40, cung = r => Array.from({ length: n + 1 }, (_, i) => diem(x, y, r, g0 - v * i / n)), N = cung(R), I = cung(r1); if (Math.abs(v) > .3) b.duong(noi([...N, ...I.reverse()]) + 'Z', { f: 'et', c: 'e', w: 1.6 }); return b.duong(noi([diem(x, y, r1, g0), N[0]]), { c: 'mut', w: 1.6, da: '4 3' }).duong(noi([diem(x, y, r1, g0 - v), N[n]]), { c: 'ink', w: 3.6 }); };
/* bánh răng hay puli gắn trên trục, dày w, có tâm ở x */
const banh = (b, x, y, R, w = 20, o = {}) => tru(b, x - w / 2, x + w / 2, y, R, { f: 'vat2', fm: 'vat2', ...o });
/* mô men quay quanh trục tại x: cung ở phía trước trục, dau > 0 thì mặt trước đi xuống. q: độ lớn so với mô men lớn nhất trong hình, chiều dài nhìn thấy của cung tỉ lệ với q nên cho q chạy cùng góc xoắn. giua: cung dài ngắn đều về hai phía */
const mom = (b, x, y, R, dau, o = {}) => {
  const q = o.q ?? 1, c = o.c || 'p', w = o.w ?? 4.5, h = o.h ?? 18, m = o.o ?? 1; if (q < .02 || m < .02) return b;
  const a = o.giua ? 22 + 78 * q : 100, z = o.giua ? 22 - 78 * q : Math.asin(Math.max(-.99, .985 - 1.804 * q)) / R0, s = dau > 0 ? 1 : -1, pt = u => { const g = a + (z - a) * u, p = diem(x, 0, R, g); return [p[0], y + s * p[1]]; };
  const N = 80, L = [0]; let cu = pt(0); for (let i = 1; i <= N; i++) { const p = pt(i / N); L.push(L[i - 1] + Math.hypot(p[0] - cu[0], p[1] - cu[1])); cu = p; }
  const H = Math.min(h, L[N] * .7), tai = l => { let i = 1; while (i < N && L[i] < l) i++; return pt((i - 1 + (l - L[i - 1]) / (L[i] - L[i - 1])) / N); }, T = pt(1), B = tai(L[N] - H), M = tai(L[N] - H * .74), P = []; for (let i = 0; i <= 40; i++) P.push(tai((L[N] - H * .74) * i / 40));
  const l = Math.hypot(T[0] - B[0], T[1] - B[1]) || 1, ux = (T[0] - B[0]) / l, uy = (T[1] - B[1]) / l, k = H * .38;
  b.duong(noi(P), { c, w, o: m }); return b.duong(noi([T, [B[0] - uy * k, B[1] + ux * k], M, [B[0] + uy * k, B[1] - ux * k]]) + 'Z', { f: c, w: 0, o: m });
};
/* hướng ngón cái: mũi tên hai đầu nhọn dọc trục, bắt đầu ở x, dài l (âm thì chỉ sang trái) */
const cai = (b, x, y, l, o = {}) => { const c = o.c || 'p', m = o.o ?? 1, s = Math.sign(l); if (Math.abs(l) < 8) return b; return b.ten(x, y, x + l, y, c, 3, 15, m).ten(x, y, x + l - s * 12, y, c, 3, 15, m); };
/* tường: mặt tường quay về phía bên phải, trục mọc ra từ giữa */
const tuong = (b, x, y, H, W = H) => b.hcn(x - K * W - 16, y - H, 16, 2 * H, { f: 'vat', w: 1.6 }).hcn(x - K * W, y - H, 2 * K * W, 2 * H, { f: 'vat2', w: 1.6 });
/* tường ở đầu phải, che đầu trục: chỉ thấy lưng tường */
const tuong2 = (b, x, y, H, W = H) => b.hcn(x - K * W, y - H, 2 * K * W, 2 * H, { f: 'vat2', w: 1.6 }).hcn(x + K * W, y - H, 0, 2 * H, { w: 1.6 });
/* mặt cắt nhìn thẳng: mũi tên ứng suất vuông góc với bán kính ở góc g, dài s tại mép ngoài; r1 là bán kính trong của trục rỗng.
   dau > 0: ngược chiều kim đồng hồ, tức là ngón cái chỉ về phía người xem */
const ung = (b, x, y, R, g, s, o = {}) => { const n = o.n ?? 5, r1 = o.r1 || 0, d = o.dau ?? 1, c = o.c || 't', q = o.o ?? 1, tl = o.tl || (r => r / R), u = [cos(g), -sin(g)], v = [-sin(g) * d, -cos(g) * d], P = r => [x + r * u[0], y + r * u[1]]; b.duong(noi([P(r1), P(R)]), { c: 'ink', w: 1.4, o: q }); if (o.duong !== 0) b.duong(noi([P(r1), [P(r1)[0] + v[0] * s * tl(r1), P(r1)[1] + v[1] * s * tl(r1)], [P(R)[0] + v[0] * s * tl(R), P(R)[1] + v[1] * s * tl(R)]]), { c, w: 1.4, da: '5 4', o: q });
  for (let i = r1 ? 0 : 1; i <= n; i++) { const r = r1 + (R - r1) * i / n, p = P(r), l = s * tl(r); b.ten(p[0], p[1], p[0] + v[0] * l, p[1] + v[1] * l, c, i === n ? 3.4 : 2.4, i === n ? 14 : 11, q); } return b; };
/* biểu đồ mô men xoắn: d = [[x1, x2, T], ...] tính bằng px theo trục ngang và N·m theo chiều cao, k px mỗi N·m */
const bieu = (b, d, o) => {
  const { y0, k } = o, den = o.den ?? 1e9, q = o.o ?? 1, x0 = d[0][0], xc = d.at(-1)[1]; let p = `M${f(x0)} ${y0}`, het = x0;
  for (const [u, v, T] of d) { if (u >= den) break; het = Math.min(v, den); p += `V${f(y0 - T * k)}H${f(het)}`; }
  if (het > x0 + 1) { b.duong(p + `V${y0}Z`, { f: 'mt', o: q }); for (const [u, v, T] of d) { const n = Math.max(1, Math.round((v - u) / 22)); for (let i = 1; i < n; i++) { const x = u + (v - u) * i / n; if (x < den) b.ten(x, y0, x, y0 - T * k, 'm', 1.4, 8, q); } } b.duong(p + (den >= xc ? `V${y0}` : ''), { c: 'm', w: 3, o: q }); }
  b.ten(x0 - 24, y0, xc + 44, y0, 'ink', 2, 11, q).chu(xc + 56, y0 + 7, '*x*', { a: 'giua', o: q });
  if (o.so !== 0) for (const [u, v, T, t] of d) if (den >= (u + v) / 2) b.chu((u + v) / 2, y0 - T * k + (T < 0 ? 26 : -9), t ?? `${HK.soViet(T)}`, { a: 'giua', c: 'm', o: q }); return b;
};
/* puli dây đai gắn ở đầu trục, hai nhánh dây kéo xuống ở phía trước và phía sau */
const puli = k => { const x = 420, y = 86, R = 72, u = x - 14 - K * R + 6, v = x + 14 + K * R - 2; tuong(k, 100, y, 62); tru(k, 100, x, y, 15); k.duong(`M${f(v)} ${y}V${y + 82}`, { c: 'ink', w: 3 }); banh(k, x, y, R, 28); k.duong(`M${f(u)} ${y}V${y + 82}`, { c: 'ink', w: 3 }).ten(u, y + 82, u, y + 146, 'p', 4.5, 18).ten(v, y + 82, v, y + 122, 'p', 4.5, 18).chu(u - 12, y + 140, '*F*_{1}', { a: 'phai', c: 'p' }).chu(v + 12, y + 118, '*F*_{2}', { c: 'p' }).ten(x + 14, y, x + 14, y - R, 'ink', 1.8, 10).chu(x + 22, y - 26, '*r*').chu(74, 176, 'Máy', { a: 'giua' }); };
/* hai trục ăn khớp bánh răng. Trục 1 quay xuống ở mặt trước thì trục 2 quay lên, nên máy giữ trục 2 bằng mô men quay xuống */
const rang = (k, t1) => { const x = 300, R1 = 34, R2 = 74, y1 = 52, y2 = y1 + R1 + R2; tru(k, 110, x - 10, y1, 11); banh(k, x, y1, R1, 20); banh(k, x, y2, R2, 20); tru(k, x + 10, 500, y2, 15); mom(k, 150, y1, 28, 1, { h: 15, w: 4 }); mom(k, 470, y2, 32, 1, { h: 15, w: 4 }); k.chu(92, y1 + 7, 'Trục 1', { a: 'phai' }).chu(516, y2 + 7, 'Trục 2').chu(150, 116, t1, { a: 'giua', c: 'p' }).chu(470, y2 - 44, '*T*_{2}', { a: 'giua', c: 'p' }); };
/* mô men quán tính độc cực của mặt cắt tròn đặc và rỗng, mm⁴ */
const J = (d, t = 0) => Math.PI * (d ** 4 - t ** 4) / 32;
HK.c4 = { K, diem, tru, mat, vanh, vach, ke, kim, quay, banh, mom, cai, tuong, tuong2, ung, bieu, puli, rang, J };
})();
