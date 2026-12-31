/* Dầm bị võng: hình dạng thật và cách vẽ, dùng chung cho chương 8.
   Quy ước theo Hibbeler: độ võng v dương khi đi lên, góc xoay θ dương khi quay ngược chiều kim đồng hồ.
   v và θ ở đây chưa chia cho EI: v tính bằng kN·m³, θ bằng kN·m². Chia cho EI (kN·m²) thì ra m và rad. */
(() => {
const f = HK.f, { vong, goi } = HK.c5, EI = 8000;
const hinhDang = d => { const g = vong(d), v = x => -g(Math.min(d.L, Math.max(0, x))), e = d.L / 200; return { v, th: x => { const a = Math.max(0, x - e), c = Math.min(d.L, x + e); return (v(c) - v(a)) / (c - a); } }; };
/* thân dầm võng theo v(x), k: số px cho mỗi đơn vị của v. Trả về hàm cho tung độ trục dầm */
const than = (b, v, L, o) => {
  const { X, y, k } = o, h = o.h ?? 8, tu = o.tu ?? 0, den = o.den ?? L, Y = x => y - v(x) * k, up = [], dn = [], n = 60;
  if (o.cu !== 0) b.duong(`M${f(X(0))} ${y}H${f(X(L))}`, { c: 'mut', w: 1.6, da: '7 5' });
  for (let i = 0; i <= n; i++) { const x = tu + (den - tu) * i / n; up.push(`${f(X(x))} ${f(Y(x) - h)}`); dn.unshift(`${f(X(x))} ${f(Y(x) + h)}`); }
  b.duong('M' + up.join('L') + 'L' + dn.join('L') + 'Z', { f: o.f || 'vat', c: 'ink', o: o.o }); return Y;
};
/* đường nằm ngang và đường nghiêng theo dầm tại một điểm, kèm cung góc xoay */
const nghieng = (b, x, y, doc, o = {}) => { const l = o.l ?? 92, a = Math.atan(doc), c = l * Math.cos(a), d = l * Math.sin(a), u = o.lui ?? .5, q = o.o ?? 1; b.duong(`M${f(x)} ${f(y)}h${l}`, { c: 'mut', w: 1.6, da: '7 5', o: q }).duong(`M${f(x - u * c)} ${f(y - u * d)}L${f(x + c)} ${f(y + d)}`, { c: 'e', w: 3, o: q }).cung(x, y, l * .8, 0, a * 180 / Math.PI, 'e', 3, 12, q); };
/* đồ thị g(x) theo chiều dài dầm, tô nhạt, có mũi tên mảnh như chương 5 */
const doThi = (b, g, L, o) => {
  const { X, y0, k, c } = o, n = 48, p = []; for (let i = 0; i <= n; i++) p.push(`${f(X(L * i / n))} ${f(y0 - g(L * i / n) * k)}`);
  b.duong(`M${f(X(0))} ${y0}L${p.join('L')}L${f(X(L))} ${y0}Z`, { f: c + 't' }); const m = 18; for (let i = 0; i <= m; i++) { const x = L * i / m, h = g(x) * k; if (Math.abs(h) > 7) b.ten(X(x), y0, X(x), y0 - h, c, 1.4, 8); }
  b.duong(`M${p.join('L')}`, { c, w: 3 }).ten(X(0) - 18, y0, X(L) + 40, y0, 'ink', 2, 11).chu(X(L) + 52, y0 + 7, '*x*', { a: 'giua' });
};
HK.c8 = { EI, hinhDang, than, nghieng, doThi, goi2: (b, X, L, y) => { goi(b, X(0), y, 'co'); goi(b, X(L), y, 'lan'); } };
})();
