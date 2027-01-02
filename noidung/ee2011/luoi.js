/* Mạch hai ô của EE2011, chương 1 từ bài 3: nguồn trái, nhánh giữa, nhánh phải, hai điện trở ở trên. Điện trở vẽ gấp khúc như sách Nguyễn Kim Đính */
(() => {
const f = HK.f, ee = HK.ee, X = ee.X = [120, 300, 480], Y = ee.Y = [70, 224], G = (Y[0] + Y[1]) / 2;
/* điện trở tại (x, y): doc là nằm theo dây đứng */
ee.tro = (b, x, y, doc = 0) => { const q = (u, v) => doc ? `${f(x + v)} ${f(y + u)}` : `${f(x + u)} ${f(y + v)}`; let d = `M${q(-30, 0)}`; [-25, -15, -5, 5, 15, 25].forEach((u, i) => { d += `L${q(u, i % 2 ? 10 : -10)}`; }); b.duong(`M${q(-30, 0)}L${q(30, 0)}`, { c: 'bg', w: 6 }); return b.duong(d + `L${q(30, 0)}`, { c: 'ink', w: 2.5 }); };
ee.nguon = (b, x, y, dao) => b.tron(x, y, 24, { f: 'panel', w: 2.5 }).chu(x, y + (dao ? 18 : -3), '+', { a: 'giua' }).chu(x, y + (dao ? -4 : 17), '−', { a: 'giua' });
/* nguồn dòng: mũi tên trong vòng tròn chỉ chiều dòng điện, ở đây luôn hướng lên */
ee.nguonDong = (b, x, y) => b.tron(x, y, 24, { f: 'panel', w: 2.5 }).ten(x, y + 15, x, y - 16, 'm', 3.5, 13);
/* trai: loại nguồn bên trái, 'E' hoặc 'I' (nguồn dòng). loai: [giữa, phải], mỗi chỗ là 'R', 'E', 'E-' (cực dương ở dưới) hoặc 'den'. nhan: chữ của [nguồn trái, giữa, phải, trên trái, trên phải], mỗi chữ một hoặc hai dòng. tren: có điện trở ở trên trái, trên phải không. sang: độ sáng của đèn. ho: khe hở phía trên nhánh phải. nut: tên [a, b, c, d] */
ee.haiO = (b, o = {}) => {
  const { trai = 'E', loai = ['R', 'R'], nhan = [], tren = [1, 1], sang = 0, ho = 0, nut = ['a', 'b', 'c', 'd'] } = o, [x0, x1, x2] = X, [t, d] = Y;
  ee.day(b, `M${x0} ${t}H${x2}V${d}H${x0}ZM${x1} ${t}V${d}`);
  if (ho > .02) b.duong(`M${x2} ${t + 8}V${t + 32}`, { c: 'bg', w: 7 }).duong(`M${x2} ${t + 32}L${f(x2 + 20 * ho)} ${f(t + 8 - 2 * ho)}`, { c: 'ink', w: 2.5 }).tron(x2, t + 32, 3.5, { f: 'ink', c: 'none' }).tron(x2, t + 8, 3.5, { f: 'ink', c: 'none' });
  trai === 'I' ? ee.nguonDong(b, x0, G) : ee.nguon(b, x0, G); [x1, x2].forEach((x, i) => { const l = loai[i]; l === 'R' ? ee.tro(b, x, G, 1) : l === 'den' ? ee.den(b, x, G, sang, 20) : ee.nguon(b, x, G, l === 'E-'); });
  [[x0, x1], [x1, x2]].forEach(([p, q], i) => { if (tren[i]) ee.tro(b, (p + q) / 2, t); });
  const hai = (x, y, s, a) => { if (!s) return; const l = [].concat(s); l.forEach((c, i) => b.chu(x, y + 7 + (i - (l.length - 1) / 2) * 26, c, { a, c: o.mau && c === o.mau[0] ? o.mau[1] : 'ink' })); };
  hai(x0 - 34, G, nhan[0], 'phai'); hai(x1 + 32, G, nhan[1]); hai(x2 + (loai[1] === 'den' ? 32 + 20 * sang : 32), G, nhan[2]);
  [[x0, x1], [x1, x2]].forEach(([p, q], i) => { if (nhan[3 + i]) b.chu((p + q) / 2, t - 22, nhan[3 + i], { a: 'giua' }); });
  const nutT = [[x0, t, -10, -10], [x1, t, 0, -14], [x2, t, 10, -10], [x1, d, 0, 26]]; nut.forEach((n, i) => { if (n) ee.nut(b, ...nutT[i].slice(0, 2), n, ...nutT[i].slice(2)); }); return b;
};
/* dòng điện: mũi tên cạnh dây. cho: 't' trên trái, 'p' trên phải (sang phải là dương), 'g' giữa, 'r' phải (đi xuống là dương). l: độ dài, âm thì ngược chiều */
ee.dong = (b, cho, l, t, o = 1) => { const ngang = cho === 't' || cho === 'p', m = ngang ? (cho === 't' ? X[0] + X[1] : X[1] + X[2]) / 2 : 0, x = cho === 'g' ? X[1] - 32 : X[2] - 32, y = Y[0] + 28;
  if (ngang) b.ten(m - l / 2, y, m + l / 2, y, 'm', 4, 16, o).chu(m, y + 26, t, { a: 'giua', c: 'm', o }); else b.ten(x, G - l / 2, x, G + l / 2, 'm', 4, 16, o).chu(x - 10, G + 7, t, { a: 'phai', c: 'm', o }); return b; };
})();
