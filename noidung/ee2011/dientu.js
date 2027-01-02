/* Nét vẽ dùng chung cho phần điện tử của EE2011. Điện áp dùng v (xanh), dòng điện dùng m (vàng nâu) */
(() => {
const f = HK.f, ee = HK.ee;
/* diode từ (x1, y) tới (x2, y), mũi tên chỉ sang phải. o.dan: độ dẫn từ 0 tới 1, khi dẫn thì tô vàng nâu nhạt */
ee.D = (b, x1, x2, y, o = {}) => { const m = (x1 + x2) / 2, h = 17, q = o.o ?? 1; ee.day(b, `M${f(x1)} ${y}H${f(x2)}`); if (q < .01) return b; b.duong(`M${f(m - h)} ${y - h}V${y + h}L${f(m + h)} ${y}Z`, { f: 'panel', o: q }).duong(`M${f(m - h)} ${y - h}V${y + h}L${f(m + h)} ${y}Z`, { f: 'mt', o: q * (o.dan || 0) }); return b.duong(`M${f(m - h)} ${y - h}V${y + h}L${f(m + h)} ${y}ZM${f(m + h)} ${y - h}V${y + h}`, { c: 'ink', w: 2.5, o: q }); };
/* nguồn xoay chiều: vòng tròn có một nét sóng */
ee.AC = (b, x, y, r = 24) => b.tron(x, y, r, { f: 'panel', w: 2.5 }).duong(`M${x - 13} ${y}c4 -14 9 -14 13 0s9 14 13 0`, { c: 'ink', w: 2.2 });
/* mạch một vòng: nguồn bên trái, diode ở cạnh trên, bóng đèn bên phải (độ sáng o.s). o.nguon: 'ac' hoặc 'pin' (xoay góc o.g độ); o.d: diode có mặt; o.i: dòng, từ -1 tới 1 */
ee.motD = (b, o) => {
  const { x = 90, y = 60, w = 200, h = 150, d = 1, i = 0, nguon = 'ac' } = o, X = x + w, Y = y + h, cy = y + h / 2; ee.day(b, `M${x} ${y}V${Y}H${X}`);
  ee.D(b, x, X, y, { o: d, dan: Math.max(0, i) > .01 ? 1 : 0 });
  ee.day(b, `M${X} ${y}V${Y}`); ee.den(b, X, cy, o.s || 0);
  if (nguon === 'ac') ee.AC(b, x, cy); else { const g = (o.g || 0) * Math.PI / 180, q = (u, v) => [x + u * Math.cos(g) - v * Math.sin(g), cy + u * Math.sin(g) + v * Math.cos(g)], P = (u, v) => q(u, v).map(f).join(' '); b.duong(`M${P(-17, -30)}L${P(17, -30)}L${P(17, 30)}L${P(-17, 30)}Z`, { f: 'vat', c: 'ink' }); const a = q(0, -16), z = q(0, 16); b.chu(a[0], a[1] + 7, '+', { a: 'giua' }).chu(z[0], z[1] + 7, '−', { a: 'giua' }); }
  if (Math.abs(i) > .02) { const m = x + w / 2, l = 62 * i; b.ten(m - l / 2, y - 32, m + l / 2, y - 32, 'm', 4.5, 17).chu(m + 42, y - 25, '*i*', { c: 'm' }); }
  return b;
};
/* mạch pin, diode, đèn kèm số */
ee.pinD = (b, E, R, o = {}) => { const { x = 180, y = 66, w = 240, h = 150 } = o; ee.motD(b, { x, y, w, h, nguon: 'pin', i: 1, s: .7, ...o }); return b.chu(x - 34, y + h / 2 + 7, E, { a: 'phai', c: 'v' }).chu(x + w + 50, y + h / 2 - 6, 'Đèn').chu(x + w + 50, y + h / 2 + 20, R); };
/* mạch nguồn xoay chiều, diode, đèn kèm số */
ee.diodeDe = (b, o) => { ee.motD(b, { x: 180, y: 66, w: 240, h: 150 }); return b.chu(144, 148, o.Vm, { a: 'phai', c: 'v' }).chu(470, 135, 'Đèn').chu(470, 161, o.R).chu(300, 34, 'Diode silic', { a: 'giua' }); };
})();
