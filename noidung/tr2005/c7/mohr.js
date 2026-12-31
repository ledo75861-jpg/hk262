/* Khung vẽ dùng chung cho chương 7: thanh bị cắt nghiêng, hệ trục σ–τ và vòng tròn Mohr.
   Góc t (độ) là góc mặt cắt đã xoay so với mặt cắt ngang, ngược chiều kim đồng hồ là dương. Phần được giữ lại nằm phía ngược với pháp tuyến n.
   Dấu của τ: dương khi τ làm phần được giữ lại quay xuôi chiều kim đồng hồ, như dấu của V ở chương 5, và vẽ lên trên trục σ.
   Vẽ như vậy thì ra đúng vòng tròn của Hibbeler: Hibbeler lấy trục τ hướng xuống vì τ_xy dương làm ô vuông quay ngược chiều kim đồng hồ. */
(() => {
const f = HK.f, R0 = Math.PI / 180, cos = t => Math.cos(t * R0), sin = t => Math.sin(t * R0);
/* pháp tuyến hướng ra ngoài phần được giữ lại, và chiều dương của τ trên mặt cắt (toạ độ màn hình) */
const n = t => [cos(t), -sin(t)], d = t => [sin(t), cos(t)];
const noi = P => 'M' + P.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z';
/* cắt đa giác bởi đường thẳng qua c, giữ phía ngược với n (s = 1) hoặc cùng phía với n (s = -1) */
const xen = (P, c, t, s = 1) => { const [u, v] = n(t), h = p => s * ((p[0] - c[0]) * u + (p[1] - c[1]) * v), R = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], a = h(p), b = h(q); if (a <= 0) R.push(p); if ((a < 0 && b > 0) || (a > 0 && b < 0)) { const k = a / (a - b); R.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]); } }); return R; };
const hop = (x1, x2, y, H) => [[x1, y - H], [x2, y - H], [x2, y + H], [x1, y + H]];
/* hai đầu của mặt cắt trong thanh */
const mep = (x1, x2, y, H, c, t) => { const [a, b] = d(t), k = [(x1 - c[0]) / (a || 1e-9), (x2 - c[0]) / (a || 1e-9)].sort((p, q) => p - q), m = [(y - H - c[1]) / (b || 1e-9), (y + H - c[1]) / (b || 1e-9)].sort((p, q) => p - q), u = Math.max(k[0], m[0]), v = Math.min(k[1], m[1]); return [[c[0] + a * u, c[1] + b * u], [c[0] + a * v, c[1] + b * v]]; };
/* thanh bị cắt qua c, xoay t độ: phần giữ lại đậm, phần kia mờ */
const thanh = (b, x1, x2, y, H, c, t, o = {}) => { const P = hop(x1, x2, y, H), G = xen(P, c, t), K = xen(P, c, t, -1), [p, q] = mep(x1, x2, y, H, c, t); if (K.length > 2) b.duong(noi(K), { f: 'vat2', c: 'mut', w: 1.4, o: o.mo ?? .45 }); if (G.length > 2) b.duong(noi(G), { f: 'vat', c: 'ink' }); return b.duong(`M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`, { c: 'ink', w: 3 }); };
/* hệ trục: gốc (x0, y0), k px mỗi MPa */
const truc = (b, x0, y0, o) => { b.ten(o.x1 ?? x0 - 14, y0, o.x2, y0, 'ink', 2, 11).ten(x0, o.y2, x0, o.y1, 'ink', 2, 11).chu(o.x2 + 6, y0 + 7, (o.ten || ['*σ*', '*τ*'])[0], { c: 's' }).chu(x0 - 10, o.y1 + 12, (o.ten || ['*σ*', '*τ*'])[1], { a: 'phai', c: 't' }); return b; };
/* ứng suất trên mặt cắt xoay t độ của thanh chỉ bị kéo, s là ứng suất trên mặt cắt ngang */
const keo = (s, t) => [s * cos(t) ** 2, s * sin(t) * cos(t)];
/* ô vuông ứng suất tâm (x, y), nửa cạnh a, xoay t độ ngược chiều kim đồng hồ, k px mỗi MPa. sx, sy, t0: ứng suất trên hai mặt đứng, hai mặt ngang, và ứng suất cắt.
   t0 > 0 thì mũi tên trên mặt bên phải hướng lên, như τ_xy dương của Hibbeler. Mũi tên pháp vẽ ra ngoài khi kéo, chỉ vào khi nén. q.nh: ba nhãn. q.min: mũi tên ngắn nhất, dùng cho hình của đề khi các số chênh nhau nhiều. q.them: cộng thêm cho mũi tên pháp để số nhỏ vẫn nhìn thấy */
const o = (b, x, y, a, t, sx, sy, t0, k, q = {}) => {
  const P = (u, v) => [x + u * cos(t) - v * sin(t), y - u * sin(t) - v * cos(t)], m = q.o ?? 1, g = 7, h = g + 3 + 7 * Math.min(1, Math.abs(t0) * k / 8), dai = s => s ? Math.max(Math.abs(s) * k + (q.them || 0) * Math.min(1, Math.abs(s) / 5), q.min || 0) : 0, T = Math.sign(t0) * (t0 && q.min ? Math.max(Math.abs(t0) * k, 1.4 * q.min) : Math.abs(t0) * k) / 2, w = q.w ?? 4;
  b.duong(noi([P(-a, -a), P(a, -a), P(a, a), P(-a, a)]), { f: q.f || 'vat', c: 'ink', o: m });
  const ph = (s, H) => { const l = dai(s), [p, r] = s > 0 ? [a + h, a + h + l] : [a + h + l, a + h]; [1, -1].forEach(e => b.ten(...P(...H(e * p)), ...P(...H(e * r)), 's', w, 15, m)); };
  ph(sx, u => [u, 0]); ph(sy, v => [0, v]);
  b.ten(...P(a + g, -T), ...P(a + g, T), 't', w, 13, m).ten(...P(-a - g, T), ...P(-a - g, -T), 't', w, 13, m); if (q.haiMat !== 1) b.ten(...P(-T, a + g), ...P(T, a + g), 't', w, 13, m).ten(...P(T, -a - g), ...P(-T, -a - g), 't', w, 13, m);
  if (q.nh) { const c = (p, t, c) => t && b.chu(p[0], p[1] + 7, t, { a: 'giua', c, o: m }); c(P(a + h + dai(sx) + 19, 0), q.nh[0], 's'); c(P(0, a + h + dai(sy) + 16), q.nh[1], 's'); c(P(a + g + (q.dt ?? 17), Math.max(T, 0) + 15), q.nh[2], 't'); }
  return P; };
/* ứng suất trên mặt cắt xoay t độ của một điểm có σ_x, σ_y, τ_xy. τ trả về dương khi làm ô vuông quay xuôi chiều kim đồng hồ, tức là chiều vẽ lên trên */
const mat = (sx, sy, t0, t) => { const m = (sx + sy) / 2, h = (sx - sy) / 2; return [m + h * cos(2 * t) + t0 * sin(2 * t), h * sin(2 * t) - t0 * cos(2 * t)]; };
/* chiều mà τ làm phần đang xét quay: c > 0 thì xuôi chiều kim đồng hồ, chấm nằm phía trên trục ngang */
const chieu = (b, x, y, r, c, o = 1) => c > 0 ? b.cung(x, y, r, 40, 300, 'ink', 2.8, 13, o) : b.cung(x, y, r, 140, -120, 'ink', 2.8, 13, o);
/* vệt xiên trên thanh thép mềm khi bắt đầu chảy, nghiêng cùng phía với các mặt cắt trong chương. v: 0 tới 1 */
const VET = [0, 13, 44, 55, 92, 106, 117, 156, 168, 205, 219, 249];
const vet = (b, x1, x2, y, H, v) => { VET.forEach((k, i) => { const q = Math.max(0, Math.min(1, v * (VET.length + 3) / 4 - i / 4)), x = x1 + 12 + k * (x2 - x1 - 24 - 2 * H) / 249; if (q > .02) b.duong(`M${f(x)} ${y - H}l${f(2 * H * q)} ${f(2 * H * q)}`, { c: 'mut', w: i % 2 ? 1.5 : 2.4 }); }); return b; };
/* Hai ô vuông kẻ trên cùng một vật: ô bên trái đặt thẳng, ô bên phải đặt xoay 45°. Vẽ nhỏ trên vật rồi vẽ to ở dưới, cùng một biến dạng đã phóng đại.
   D: biến dạng [[xx, xy], [yx, yy]] với y hướng lên. S: σ_x, σ_y, τ_xy của ô đặt thẳng. q: biến dạng đã tới mấy phần. o1, o2: độ rõ của hai ô, m: độ hiện của mũi tên ứng suất, g: độ hiện của dấu góc */
const haiO = (b, h, p) => { const { D, S, x: X, y: Y } = h, C = [[158, 206], [442, 206]], A = 42;
  [0, 45].forEach((t, i) => { const m = i ? p.o2 : p.o1, kt = 1 - .72 * (1 - m), w = (u, v) => [u * cos(t) - v * sin(t), u * sin(t) + v * cos(t)], bd = (c, [u, v], q) => [c[0] + u + q * (D[0][0] * u + D[0][1] * v), c[1] - v - q * (D[1][0] * u + D[1][1] * v)], o4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const nho = o4.map(([u, v]) => bd([X[i], Y], w(12 * u, 12 * v), p.q)), to = o4.map(([u, v]) => bd(C[i], w(A * u, A * v), p.q)), cu = o4.map(([u, v]) => bd(C[i], w(A * u, A * v), 0)), noiDay = i ? [[3, 3], [1, 1]] : [[0, 3], [1, 2]], an = p.an ?? 1;
    noiDay.forEach(([j, k]) => b.duong(`M${f(nho[j][0])} ${f(nho[j][1])}L${f(to[k][0])} ${f(to[k][1])}`, { c: 'mut', w: 1.2, da: '5 5', o: kt * an }));
    b.duong(noi(nho), { f: 'vat2', c: 'ink', w: 2, o: an }).duong(noi(cu), { c: 'mut', w: 1.4, da: '6 5', o: kt }).duong(noi(to), { f: 'vat', c: 'ink', o: kt });
    to.forEach((P, j) => { const a = to[(j + 3) % 4], c = to[(j + 1) % 4], e = [a, c].map(z => { const l = Math.hypot(z[0] - P[0], z[1] - P[1]); return [(z[0] - P[0]) / l, (z[1] - P[1]) / l]; }), k = e[0][0] * e[1][0] + e[0][1] * e[1][1], r = Math.abs(k) < .04 ? 11 : 17;
      if (Math.abs(k) < .04) b.duong(`M${f(P[0] + e[0][0] * r)} ${f(P[1] + e[0][1] * r)}l${f(e[1][0] * r)} ${f(e[1][1] * r)}L${f(P[0] + e[1][0] * r)} ${f(P[1] + e[1][1] * r)}`, { c: 'ink', w: 1.6, o: p.g * kt }); else if (k > 0) b.duong(`M${f(P[0] + e[0][0] * r)} ${f(P[1] + e[0][1] * r)}A${r} ${r} 0 0 1 ${f(P[0] + e[1][0] * r)} ${f(P[1] + e[1][1] * r)}`, { c: 'e', w: 3.4, o: p.g * kt }); });
    if (p.m > .02) for (let j = 0; j < 4; j++) { const g = t + 90 * j, [s, ta] = mat(...S, g), [z1, z2] = [[2, 1], [3, 2], [0, 3], [1, 0]][j].map(c => to[c]), zl = Math.hypot(z2[0] - z1[0], z2[1] - z1[1]), v = [(z2[0] - z1[0]) / zl, (z2[1] - z1[1]) / zl], u = [v[1], -v[0]], M = [(z1[0] + z2[0]) / 2, (z1[1] + z2[1]) / 2], k = .62 * p.m, e = 7, h2 = Math.abs(ta) > 1 ? 15 : 7, l = Math.abs(s) * k, z = (a, c) => [M[0] + u[0] * a + v[0] * c, M[1] + u[1] * a + v[1] * c], T = ta * k / 2;
      if (l > 2) s > 0 ? b.ten(...z(h2, 0), ...z(h2 + l, 0), 's', 4.5, 15, kt) : b.ten(...z(h2 + l, 0), ...z(h2, 0), 's', 4.5, 15, kt); if (Math.abs(T) > 1) b.ten(...z(e, -T), ...z(e, T), 't', 4.5, 13, kt); }
    b.chu(C[i][0], 306, i ? 'Đặt xoay 45°' : 'Đặt thẳng', { a: 'giua', o: kt }); }); return b; };
/* Thanh tròn bị vặn cho tới khi gãy tại xc. q: độ hiện của mô men vặn, v: góc vặn (độ) giữa hai đầu, g: hai nửa đã rời ra mấy phần, xien: gãy theo đường xiên 45° như phấn, nếu không thì gãy ngang như thép mềm */
const van = (b, x1, x2, y, R, xc, h) => { const { tru, mat: dau, vach, mom, K } = HK.c4, g = h.g * 24, w = 40, S = e => Array.from({ length: w + 1 }, (_, i) => { const a = -90 + 180 * i / w; return `${f(xc + e + R * a * R0)} ${f(y + R * sin(a))}`; }), rx = f(K * R), ke = (u, v, e) => { for (let t = 30; t < 360; t += 40) vach(b, u + e, v + e, y, R, t, x => -h.v * (x - e - x1) / (x2 - x1)); };
  if (h.g < .02) { tru(b, x1, x2, y, R); ke(x1, x2, 0); }
  else if (h.xien) { const nua = (e, s) => { for (let t = 30; t < 360; t += 40) { const P = []; for (let i = 0; i <= 80; i++) { const x = x1 + (x2 - x1) * i / 80, a = ((t + h.v * i / 80 + 540) % 360) - 180, q = HK.c4.diem(x, y, R, a); if (cos(a) >= -.02 && s * (q[0] - (xc - R * a * R0)) >= 1) P.push(`${f(q[0] + e)} ${f(q[1])}`); } if (P.length > 1) b.duong('M' + P.join('L'), { c: 'mut', w: 1.6 }); } }; b.duong(`M${f(x1 - g)} ${y - R}L${S(-g).join('L')}L${f(x1 - g)} ${y + R}A${rx} ${R} 0 0 1 ${f(x1 - g)} ${y - R}Z`, { f: 'vat', c: 'ink' }).duong(`M${S(g).join('L')}L${f(x2 + g)} ${y + R}A${rx} ${R} 0 0 0 ${f(x2 + g)} ${y - R}Z`, { f: 'vat', c: 'ink' }); nua(-g, -1); nua(g, 1); dau(b, x2 + g, y, R); }
  else { tru(b, x1 - g, xc - g, y, R); ke(x1, xc, -g); tru(b, xc + g, x2 + g, y, R); ke(xc, x2, g); }
  mom(b, x1 + 28 - g, y, R + 15, 1, { q: .7 * h.q, h: 15, w: 4 }); return mom(b, x2 - 28 + g, y, R + 15, -1, { q: .7 * h.q, h: 15, w: 4 }); };
HK.c7 = { cos, sin, n, d, noi, xen, hop, mep, thanh, truc, keo, o, mat, chieu, vet, haiO, van };
})();
