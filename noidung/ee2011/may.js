/* Nét vẽ dùng chung cho phần máy điện của EE2011. Màu: đường sức từ, từ thông dùng n (tím); sức điện động dùng v (xanh) */
(() => {
const f = HK.f, ee = HK.ee, R = Math.PI / 180;
/* Khung dây quay giữa hai cực nam châm: x từ cực N sang cực S, y dọc trục quay (càng lớn càng xa), z hướng lên.
   o: cx, cy, k (tỉ lệ); g: góc quay tính bằng độ, 0 là khung chắn ngang đường sức; m: máy nhìn, 1 là nhìn chéo thấy cả khung, 0 là nhìn dọc theo trục quay, khung chỉ còn là một đoạn thẳng;
   ds: độ đậm đường sức (nhìn chéo thì chỉ dùng khi g = 0); mat: độ đậm của mặt tím; q: độ đậm mũi tên quay, qd: độ dài của mũi tên đó (1 là cỡ thường); vc: độ đậm hai mũi tên chỉ chiều chuyển động của hai cạnh khung (chỉ dùng khi nhìn dọc trục); den: có trục, hai vành và bóng đèn; s: độ sáng đèn */
const em = (x, a, c) => { const u = Math.max(0, Math.min(1, (x - a) / (c - a))); return u * u * (3 - 2 * u); };
ee.khung = (b, o) => {
  const { cx, cy, k = 1, g = 0, m = 0, ds = 0, mat = 0, q = 0, qd = 1, vc = 0, den = 0, s = 0, r = 76 } = o, L = 62, X1 = 132 + 24 * m, X2 = X1 + 58, P = (x, y, z) => [cx + k * (x + y * .6 * m), cy - k * (z + y * .34 * m)], D = (...a) => a.map((t, i) => `${i ? 'L' : 'M'}${f(t[0])} ${f(t[1])}`).join('');
  const sn = -Math.sin(g * R), cs = Math.cos(g * R), A = (y, h) => P(h * sn, y, h * cs);
  const hop = (x1, x2, ten) => { const y = 66, z = 90; if (m > .01) b.duong(D(P(x1, -y, z), P(x2, -y, z), P(x2, y, z), P(x1, y, z)) + 'Z', { f: 'vat2', c: 'ink', w: 1.6 }).duong(D(P(x2, -y, -z), P(x2, y, -z), P(x2, y, z), P(x2, -y, z)) + 'Z', { f: 'vat2', c: 'ink', w: 1.6 }); b.duong(D(P(x1, -y, -z), P(x2, -y, -z), P(x2, -y, z), P(x1, -y, z)) + 'Z', { f: 'vat', c: 'ink', w: 1.6 }); const t = P((x1 + x2) / 2, -y, 0); b.chu(t[0], t[1] + 7, ten, { a: 'giua', dam: 1 }); };
  hop(-X2, -X1, 'N');
  /* dải tím là phần đường sức xuyên qua khung, đường nào ra khỏi dải thì nhạt dần */
  const cao = r * Math.abs(cs), net = (x1, x2, mui) => { for (let i = -4; i <= 4; i++) { const z = i * 17, c = em(cao - Math.abs(z), 0, 8), p = P(x1, 0, z), t = P(x2, 0, z); b.duong(D(p, t), { c: 'n', w: 1.3 + 1.1 * c, o: ds * (.35 + .65 * c) }); if (mui) { const u = P(-100, 0, z); b.duong(D([u[0] + 9 * k, u[1]], [u[0] - 5 * k, u[1] - 5 * k], [u[0] - 5 * k, u[1] + 5 * k]) + 'Z', { f: 'n', w: 0, o: ds * (.35 + .65 * c) }); } } };
  if (ds > .01) { b.duong(D(P(-X1, 0, cao), P(X1, 0, cao), P(X1, 0, -cao), P(-X1, 0, -cao)) + 'Z', { f: 'nt', o: .75 * ds * (1 - m) }); net(-X1, X1, 1); }
  const goc = [A(-L, r), A(L, r), A(L, -r), A(-L, -r)], w = 3.5 + 2.5 * (1 - m);
  if (m > .01) b.duong(D(...goc) + 'Z', { f: 'nt', o: .75 });
  if (mat > .01) { const e = 6 * k + 1, d = (t, h) => [t[0] + e * cs, t[1] - e * -sn * 1]; b.duong(D(d(A(0, r)), d(A(0, -r))), { c: 'n', w: 7 * k + 1, o: mat }); }
  ee.day(b, den ? D(A(-L, 4), ...goc, A(-L, -4)) : D(...goc) + 'Z', { w });
  if (m < 1) for (const h of [r, -r]) { const t = A(-L, h); b.tron(t[0], t[1], 6 * k + 1, { f: 'bg', c: 'ink', w: 2.5, o: Math.min(1, 4 - 4 * m) }); }
  if (ds > .01 && m > .01) net(0, X1);
  if (den) { const t0 = P(0, -L, 0), v1 = P(0, -L - 16, 0), v2 = P(0, -L - 52, 0), v3 = P(0, -L - 60, 0), y = cy + k * 158, xg = (v1[0] + v2[0]) / 2, rv = 10 * k;
    b.duong(D(t0, v3), { c: 'ink', w: 9 * k }); ee.day(b, `M${f(v1[0])} ${f(v1[1] + rv)}V${f(y - 34 * k)}H${f(xg + 52 * k)}V${f(y)}H${f(xg)}`); ee.day(b, `M${f(v2[0])} ${f(v2[1] + rv)}V${f(y - 34 * k)}H${f(xg - 52 * k)}V${f(y)}H${f(xg)}`);
    for (const v of [v1, v2]) b.tron(v[0], v[1], rv, { f: 'vat', w: 2.5 }); ee.den(b, xg, y, s, 20 * k); }
  hop(X1, X2, 'S');
  if (q > .01) { const t = P(0, -L * m, 0); b.cung(t[0], t[1], (102 - 4 * m) * k, -90 + (22 - 11 * m) * qd, -90 - (22 + 11 * m) * qd, 'ink', 3, 15, q); }
  if (vc > .01) for (const h of [1, -1]) { const t = A(0, h * r), d = 9 * k, e = 52 * k; b.ten(t[0] - h * cs * d, t[1] - h * sn * d, t[0] - h * cs * e, t[1] - h * sn * e, 'ink', 3, 12, vc); }
  return P;
};
/* quay êm: tăng tốc trong phần đầu, quay đều, rồi chậm dần. u từ 0 tới 1, a là phần thời gian tăng tốc. Trả về [phần góc đã quay, tốc độ so với lúc quay đều] */
ee.quayEm = (u, a = .18) => { const V = 1 / (1 - a); return u < a ? [V * u * u / (2 * a), u / a] : u > 1 - a ? [1 - V * (1 - u) ** 2 / (2 * a), (1 - u) / a] : [V * (u - a / 2), 1]; };
/* đồ thị theo thời gian. o: x, y (gốc), w, h (nửa bề cao), ham(u) với u từ 0 tới u1, toi (vẽ tới đâu), c, ten, duoi (trục đứng kéo xuống dưới gốc bao nhiêu), cham (0 thì không vẽ chấm cuối đường) */
ee.doThi = (b, o) => {
  const { x, y, w, h, ham, toi = 1, c = 'v', nen = 'vt', ten, duoi = h + 6, cham = 1 } = o; b.ten(x, y + duoi, x, y - h - 22, 'ink', 1.6, 10).ten(x, y, x + w + 18, y, 'ink', 1.6, 10).chu(x + 10, y - h - 10, ten, { c }).chu(x + w + 16, y + 22, '*t*', { a: 'phai' });
  if (toi < .004) return b; const N = Math.max(2, Math.ceil(120 * toi)); let d = ''; for (let i = 0; i <= N; i++) { const u = toi * i / N; d += `${i ? 'L' : 'M'}${f(x + w * u)} ${f(y - h * ham(u))}`; }
  b.duong(`${d}L${f(x + w * toi)} ${y}L${x} ${y}Z`, { f: nen, o: .8 }).duong(d, { c, w: 3 });
  return cham ? b.tron(x + w * toi, y - h * ham(toi), 5, { f: c, c: 'bg', w: 1 }) : b;
};
})();
