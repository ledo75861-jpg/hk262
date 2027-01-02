(() => {
const ee = HK.ee, f = HK.f, K = [0, 0, 600, 262];
const sac = { so: '3.1', chuThich: 'Bộ sạc nối với ắc quy và bóng đèn.', khung: K, p0: { ho: 1, s: 0, n: 0, d: 0 }, ve(b, p) { ee.haiO(b, { loai: ['E', 'den'], tren: [1, 0], ho: p.ho, sang: p.s, nhan: ['Bộ sạc', 'Ắc quy', 'Đèn'], nut: [] }); ee.dong(b, 't', 64 * Math.min(1, p.n * 2), ''); ee.dong(b, 'g', 64 * p.n, ''); b.ten(432, 147 - 32 * p.d, 432, 147 + 32 * p.d, 'm', 4, 16); }, canh: [
  { ten: 'Tắt đèn', chu: 'Dòng điện từ bộ sạc chạy hết vào ắc quy.', buoc: [[1000, { n: 1 }]] },
  { ten: 'Bật đèn', chu: 'Bộ sạc vẫn cấp dòng điện như cũ, nhưng một phần rẽ sang đèn.', buoc: [[500, { ho: 0 }], [1100, { s: .7, n: .7, d: .3 }]] }] };
const N = ['*E*_{1}', '*E*_{2}', '*R*_{2}', '*R*_{1}'];
const mach = { so: '3.2', chuThich: 'Sơ đồ mạch với ba dòng điện cần tìm.', khung: K, p0: {}, ve(b) { ee.haiO(b, { loai: ['E', 'R'], tren: [1, 0], nhan: N, nut: ['a', 'b', '', 'c'] }); ee.dong(b, 't', 60, '*I*_{ab}'); ee.dong(b, 'g', 44, '*I*_{n}'); ee.dong(b, 'r', 44, '*I*_{đ}'); } };
/* đi một vòng c, a, b, c: bên trái là vòng mạch, bên phải là điện thế dọc đường đi. t: từ 0 tới 4, mỗi cạnh dài 1 */
const the = t => t < 1 ? 15 * Math.max(0, Math.min(1, (t - .3) / .4)) : t < 2 ? 15 - 3 * Math.max(0, Math.min(1, (t - 1.3) / .4)) : t < 3 ? 12 - 12 * Math.max(0, Math.min(1, (t - 2.3) / .4)) : 0;
const vong = { so: '3.3', chuThich: 'Điện thế khi đi một vòng qua bộ sạc, dây nối và ắc quy.', khung: [0, 0, 600, 262], p0: { t: 0 }, ve(b, p) {
  const x = 70, X = 210, y = 60, Y = 214, g = 137; ee.day(b, `M${x} ${y}H${X}V${Y}H${x}Z`); ee.nguon(b, x, g); ee.nguon(b, X, g); ee.tro(b, 140, y); b.chu(x - 32, g + 7, '*E*_{1}', { a: 'phai' }).chu(140, y - 22, '*R*_{1}', { a: 'giua' }).chu(X - 32, g + 7, '*E*_{2}', { a: 'phai' }); ee.nut(b, x, y, 'a', -12, -8); ee.nut(b, X, y, 'b', 12, -8); ee.nut(b, 140, Y, 'c', 0, 26);
  const t = p.t, q = t < .3 ? [140 - 70 * t / .3, Y] : t < 1 ? [x, Y - (Y - y) * (t - .3) / .7] : t < 2 ? [x + (X - x) * (t - 1), y] : t < 3 ? [X, y + (Y - y) * (t - 2)] : [X - 70 * Math.min(1, t - 3), Y]; b.tron(q[0], q[1], 9, { f: 'm' });
  const gx = 310, w = 80, h = 9.6, px = u => gx + w * u, py = u => Y - h * the(u); let d = `M${px(0)} ${Y}`; const n = 120; for (let i = 0; i <= n; i++) { const u = Math.min(t, 3) * i / n; d += `L${f(px(u))} ${f(py(u))}`; }
  b.duong(`${d}V${Y}Z`, { f: 'vt', o: .8 }).duong(d, { c: 'v', w: 3 }).duong(`M${gx - 10} ${Y}H${px(3) + 12}`, { c: 'mut', w: 1.4, da: '6 5' }); b.ten(gx, Y, gx, 30, 'ink', 1.6, 10).chu(gx + 10, 34, 'Điện thế', {}).chu(gx - 8, Y + 6, '0', { a: 'phai' });
  for (const [u, s, k] of [[.02, 'c', 0], [1, 'a', 1], [2, 'b', 2], [3, 'c', 3]]) b.chu(px(u), Y + 26, `*${s}*`, { a: 'giua', o: t >= k ? 1 : 0 });
  b.chu(px(.56), 180, '+15 V', { c: 'v', o: t > .75 ? 1 : 0 }).chu(px(1.44), 56, '−*R*_{1}*I*_{ab}', { c: 'v', o: t > 1.75 ? 1 : 0 }).chu(px(2.56), 130, '−12 V', { c: 'v', o: t > 2.75 ? 1 : 0 }); }, canh: [
  { ten: 'Đi theo chiều c, a, b rồi về c', chu: 'Điện thế tăng 15 V ở bộ sạc, giảm *R*_{1}*I*_{ab} ở dây nối, rồi giảm tiếp 12 V ở ắc quy.', buoc: [[4000, { t: 4 }, 1]] }] };
const nham = sai => b => { ee.haiO(b, { loai: ['E', 'R'], tren: [1, 0], nhan: ['15 V', '12 V', '', '0.3 Ω'], nut: ['a', 'b', '', 'c'] }); ee.dong(b, 't', sai ? 110 : 60, sai ? '50 A' : '10 A'); };
HK.bai['ee2011-c1-b3'] = { mon: 'ee2011', ten: 'Định luật Kirchhoff', phut: 7, moi: ['nút', 'vòng', 'định luật Kirchhoff về dòng điện', 'định luật Kirchhoff về áp'], khoi: [
  'Bộ sạc đang nạp điện cho một ắc quy. Nếu bật bóng đèn mắc vào hai cực của ắc quy thì dòng điện nạp vào ắc quy giảm xuống.', { hinh: sac },
  'Bộ sạc có điện áp {v:*E*_{1}} = 15 V, ắc quy có điện áp {v:*E*_{2}} = 12 V. Dây nối từ bộ sạc tới ắc quy có điện trở {p:*R*_{1}} = 0.3 Ω, đèn có điện trở {p:*R*_{2}} = 4.8 Ω. Khi bật đèn, dòng điện nạp vào ắc quy là bao nhiêu?', { hinh: mach },
  'Gọi {m:*I*_{ab}} là dòng điện từ *a* sang *b*, {m:*I*_{n}} là dòng điện nạp vào ắc quy, {m:*I*_{đ}} là dòng điện qua đèn. Mạch này rẽ nhánh và có hai nguồn, nên không thể cộng hai điện trở như ở bài trước.',
  { h: 'Dòng điện ở chỗ rẽ nhánh' },
  'Điểm nối của từ ba nhánh trở lên gọi là **nút**. Điện tích không đọng lại ở nút, nên mỗi giây có bao nhiêu điện tích chạy tới *b* thì có bấy nhiêu rời khỏi *b*. Vì vậy {m:*I*_{ab}} = {m:*I*_{n}} + {m:*I*_{đ}}. Đây là **định luật Kirchhoff về dòng điện**, viết tắt là ĐKD.',
  { ct: 'Tổng dòng điện đến nút = Tổng dòng điện rời nút', khi: ['Dùng được cho mọi nút.'] },
  'Phương trình này có ba dòng điện chưa biết, nên ta cần thêm phương trình khác.',
  { h: 'Điện thế khi đi hết một vòng' },
  'Một đường đi khép kín trong mạch gọi là **vòng**. Ta xét vòng gồm bộ sạc, *R*_{1} và ắc quy, vì vòng này chỉ có {m:*I*_{ab}} là chưa biết.', { hinh: vong },
  'Khi về lại *c*, điện thế trở về giá trị ban đầu, nên tổng các phần tăng bằng tổng các phần giảm: 15 = 0.3{m:*I*_{ab}} + 12. Đây là **định luật Kirchhoff về áp**, viết tắt là ĐKA.',
  { ct: 'Đi hết một vòng: Tổng điện thế tăng = Tổng điện thế giảm', khi: ['Qua nguồn từ cực âm sang cực dương thì điện thế tăng, đi ngược lại thì giảm.', 'Qua điện trở *R* theo chiều dòng điện *I* thì điện thế giảm *RI*, đi ngược lại thì tăng *RI*.'] },
  'Ta tìm nút hoặc vòng chỉ còn một đại lượng chưa biết, giải ở đó trước, rồi sang chỗ bên cạnh.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính dòng điện nạp vào ắc quy và công suất ắc quy nhận được khi bật đèn.',
  { mau: [['Dòng điện từ bộ sạc tới', '15 = 0.3*I*_{ab} + 12, *I*_{ab} = [[15 − 12|0.3]] = 10 A', 'Viết ĐKA cho vòng bên trái.'], ['Dòng điện qua đèn', '*I*_{đ} = [[12|4.8]] = 2.5 A', 'Hai đầu đèn nối thẳng vào hai cực ắc quy nên điện áp của đèn là 12 V.'], ['Dòng điện nạp vào ắc quy', '*I*_{n} = 10 − 2.5 = 7.5 A', 'Bây giờ nút *b* chỉ còn *I*_{n} chưa biết. Khi tắt đèn, cả 10 A chạy vào ắc quy.'], ['Công suất ắc quy nhận', '*P* = 12 × 7.5 = 90 W', 'Dòng điện đi vào cực dương nên ắc quy nhận công suất.']] },
  { h: 'Chỗ dễ nhầm' }, 'Dòng điện qua {p:*R*_{1}} bằng bao nhiêu?', { doi: [{ khung: [40, 20, 490, 236], hinh: nham(0), t: 'Điện thế ở *a* là 15 V, ở *b* là 12 V, nên *R*_{1} có điện áp 3 V: 3 / 0.3 = 10 A.' }, { khung: [40, 20, 490, 236], hinh: nham(1), t: 'Lấy 15 / 0.3 = 50 A. Cách này coi *b* ở 0 V, trong khi ắc quy giữ *b* ở 12 V.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c1-b3' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c1', ct: 'ĐKD: Tổng dòng điện đến nút = Tổng dòng điện rời nút', khi: ['Nút là điểm nối của từ ba nhánh trở lên. Dùng được cho mọi nút.'] }, { mon: 'ee2011', chuong: 'c1', ct: 'ĐKA: Tổng điện thế tăng = Tổng điện thế giảm', khi: ['Dùng khi đi hết một vòng khép kín, về lại điểm xuất phát.', 'Qua nguồn từ cực âm sang cực dương thì tăng *E*. Qua điện trở theo chiều dòng điện thì giảm *RI*.'] });
})();
