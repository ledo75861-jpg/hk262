/* Nét vẽ dùng chung cho phần máy điện của EE2011. Màu: đường sức từ, từ thông dùng n (tím); sức điện động dùng v (xanh) */
(() => {
const f = HK.f, ee = HK.ee, R = Math.PI / 180;
/* Khung dây quay giữa hai cực nam châm, chiếu xiên: x từ cực N sang cực S, y dọc trục quay (càng lớn càng xa), z hướng lên.
   o: cx, cy, k (tỉ lệ), g (góc quay tính bằng độ, 0 là khung chắn ngang đường sức), r (nửa bề cao khung), n (số đường sức), ds (độ đậm đường sức), s (độ sáng đèn), den (có đèn), q (độ đậm mũi tên quay) */
ee.khung = (b, o) => {
  const { cx, cy, k = 1, g = 0, n = 7, ds = 1, s = 0, den = 1, q = 0, r = 78 } = o, L = 62, P = (x, y, z) => [cx + k * (x + y * .6), cy - k * (z + y * .34)], D = (...a) => a.map((t, i) => `${i ? 'L' : 'M'}${f(t[0])} ${f(t[1])}`).join('');
  const hop = (x1, x2, ten) => { const y = 66, z = 88; b.duong(D(P(x1, -y, -z), P(x2, -y, -z), P(x2, -y, z), P(x1, -y, z)) + 'Z', { f: 'vat', c: 'ink', w: 1.6 }).duong(D(P(x1, -y, z), P(x2, -y, z), P(x2, y, z), P(x1, y, z)) + 'Z', { f: 'vat2', c: 'ink', w: 1.6 }).duong(D(P(x2, -y, -z), P(x2, y, -z), P(x2, y, z), P(x2, -y, z)) + 'Z', { f: 'vat2', c: 'ink', w: 1.6 }); const m = P((x1 + x2) / 2, -y, 0); b.chu(m[0], m[1] + 7, ten, { a: 'giua', dam: 1 }); };
  const sn = -Math.sin(g * R), cs = Math.cos(g * R), A = (y, h) => P(h * sn, y, h * cs), muc = Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * (144 / (n - 1)));
  hop(-212, -158, 'N');
  /* đường sức ở mặt phẳng giữa khung: phần trước khi gặp khung nằm sau khung, phần còn lại nằm trước */
  const qua = z => Math.abs(z) < r * Math.abs(cs) - 2, x0 = z => Math.abs(cs) < .02 ? 0 : z * sn / cs;
  const net = (z, x1, x2, mui) => { const p = P(x1, 0, z), t = P(x2, 0, z), c = qua(z); if (mui) b.ten(p[0], p[1], t[0], t[1], 'n', c ? 2.6 : 1.3, 11, ds * (c ? 1 : .5)); else b.duong(D(p, t), { c: 'n', w: c ? 2.6 : 1.3, o: ds * (c ? 1 : .5) }); };
  if (ds > .01) muc.forEach(z => { if (qua(z)) net(z, -156, x0(z)); else net(z, -156, 156, 1); });
  const goc = [A(-L, r), A(L, r), A(L, -r), A(-L, -r)], a1 = A(-L, 6), a2 = A(-L, -6), v1 = P(0, -L - 26, 0), v2 = P(0, -L - 46, 0);
  /* lúc đầu mặt tím hướng về cực S. Người nhìn ở phía trước, bên phải, hơi cao, nên thấy mặt tím khi tích vô hướng dưới đây dương */
  b.duong(D(...goc) + 'Z', { f: .6 * cs - .34 * sn >= 0 ? 'nt' : 'vat', o: .7 });
  ee.day(b, D(goc[0], goc[1], goc[2], goc[3]), { w: 3.5 }); if (den) { ee.day(b, D(goc[0], a1, v1), { w: 3.5 }); ee.day(b, D(goc[3], a2, v2), { w: 3.5 }); } else ee.day(b, D(goc[3], goc[0]), { w: 3.5 });
  if (ds > .01) muc.forEach(z => { if (qua(z)) net(z, x0(z), 156, 1); });
  if (den) { const y = cy + k * 150, x1 = v1[0] + 40 * k, x2 = v2[0] - 40 * k, xg = (x1 + x2) / 2; ee.day(b, D([v1[0], v1[1] + 11 * k], [v1[0], y - 34 * k], [x1, y - 34 * k], [x1, y], [xg, y])); ee.day(b, D([v2[0], v2[1] + 11 * k], [v2[0], y - 34 * k], [x2, y - 34 * k], [x2, y], [xg, y])); ee.den(b, xg, y, s, 20 * k); }
  if (den) for (const v of [v1, v2]) b.tron(v[0], v[1], 11 * k, { f: 'vat2', w: 2 });
  if (q > .01) { const m = P(0, L + 20, 0); b.cung(m[0], m[1], 24 * k, 340, 110, 'ink', 3, 14, q); }
  hop(158, 212, 'S'); return P;
};
/* đồ thị theo thời gian. o: x, y (gốc), w, h (nửa bề cao), ham(u) với u từ 0 tới u1, toi (vẽ tới đâu), c, ten */
ee.doThi = (b, o) => {
  const { x, y, w, h, ham, toi = 1, c = 'v', nen = 'vt', ten } = o; b.ten(x, y + h + 6, x, y - h - 22, 'ink', 1.6, 10).ten(x, y, x + w + 18, y, 'ink', 1.6, 10).chu(x + 10, y - h - 10, ten, { c }).chu(x + w + 16, y + 22, '*t*', { a: 'phai' });
  if (toi < .004) return b; const N = Math.max(2, Math.ceil(120 * toi)); let d = ''; for (let i = 0; i <= N; i++) { const u = toi * i / N; d += `${i ? 'L' : 'M'}${f(x + w * u)} ${f(y - h * ham(u))}`; }
  return b.duong(`${d}L${f(x + w * toi)} ${y}L${x} ${y}Z`, { f: nen, o: .8 }).duong(d, { c, w: 3 }).tron(x + w * toi, y - h * ham(toi), 5, { f: c, c: 'bg', w: 1 });
};
})();
