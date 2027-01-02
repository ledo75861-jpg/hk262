/* Đồ thị dùng chung cho MT1009. X(x), Y(y) đổi từ giá trị sang vị trí trên hình.
   Màu: f(x) xanh (v), nghiệm và đoạn chứa nghiệm lục (s), điểm đang thử x_n vàng nâu (m), sai số hồng (e) */
(() => {
const f = HK.f;
HK.dt = {
  /* x0, x1: hai đầu đoạn theo giá trị; px0, px1: vị trí của hai đầu đó; oy: vị trí của trục x; ky: số px của một đơn vị theo phương đứng */
  he: (x0, x1, px0, px1, oy, ky) => ({ X: x => px0 + (x - x0) / (x1 - x0) * (px1 - px0), Y: y => oy - y * ky, oy }),
  duong: (g, h, u, v, n = 80) => 'M' + Array.from({ length: n + 1 }, (_, i) => { const x = u + (v - u) * i / n; return `${f(g.X(x))} ${f(g.Y(h(x)))}`; }).join('L'),
  truc: (b, g, p0, p1, ten = '*x*') => b.ten(p0, g.oy, p1, g.oy, 'ink', 2, 12).chu(p1 + 6, g.oy + 7, ten),
  /* vạch nhỏ trên trục và con số; tren: số nằm trên trục */
  moc: (b, g, x, t, tren, o = {}) => b.duong(`M${f(g.X(x))} ${g.oy - 6}v12`, { c: 'ink', w: 2, o: o.o }).chu(g.X(x) + (o.dx || 0), g.oy + (tren ? -13 : 28), t, { a: 'giua', ...o }),
  cham: (b, x, y, c, r = 6, o = 1) => b.tron(x, y, r, { f: c, c: 'bg', w: 1.5, o }),
  /* khung nhìn có trục x nằm ở giá trị y0 thay vì 0, dùng cho hình y = g(x) */
  cua: (x0, x1, px0, px1, oy, y0, ky) => ({ X: x => px0 + (x - x0) / (x1 - x0) * (px1 - px0), Y: y => oy - (y - y0) * ky, oy }),
  /* đường đi của phép lặp đơn: lên đồ thị y = g(x), ngang tới đường y = x, lặp lại. xs: các giá trị x_0, x_1, …; t: số đoạn đã đi */
  nhen: (b, g, xs, t, c = 'm') => { const P = [[xs[0], null]]; xs.slice(1).forEach((v, k) => P.push([xs[k], v], [v, v]));
    for (let k = 1; k < P.length && t > k - 1; k++) { const [u, v] = [P[k - 1], P[k]].map(([x, y]) => [g.X(x), y === null ? g.oy : g.Y(y)]), q = Math.min(1, t - k + 1); b.ten(u[0], u[1], u[0] + (v[0] - u[0]) * q, u[1] + (v[1] - u[1]) * q, c, 2.6, 12); } }
};
})();
