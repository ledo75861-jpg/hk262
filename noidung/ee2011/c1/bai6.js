(() => {
const ee = HK.ee, f = HK.f, K = [0, 0, 600, 262];
/* hai mạch cạnh nhau. k: đèn 2 đã vào mạch bao nhiêu phần, lớn dần từ 0 */
const mot = (b, x, pin, k) => { const X = x + 180, y = 78, Y = 214, g = 146, s = pin ? .62 : .62 - .34 * k; ee.day(b, `M${x} ${y}H${X}V${Y}H${x}Z`); pin ? ee.nguonDong(b, x, g) : ee.nguon(b, x, g); ee.den(b, x + 90, y, s, 20); b.chu(x + 90, y - 40, 'Đèn 1', { a: 'giua' }).chu(x + 34, g + 7, pin ? 'Tấm pin' : 'Ắc quy');
  if (k > .01) { ee.den(b, X, g, s * Math.max(0, 2 * k - 1), 20 * Math.min(1, k * 2)); b.chu(X - 30, Y - 16, 'Đèn 2', { a: 'phai', o: k }); } };
const mo = { so: '6.1', chuThich: 'Nối thêm đèn 2 vào mạch của ắc quy và mạch của tấm pin.', khung: K, p0: { k: 0 }, ve(b, p) { mot(b, 50, 0, p.k); mot(b, 346, 1, p.k); }, canh: [
  { ten: 'Nối thêm đèn 2', chu: 'Dòng điện do ắc quy cấp giảm xuống, còn dòng điện do tấm pin cấp vẫn như cũ.', buoc: [[1800, { k: 1 }]] }] };
const tang = { so: '6.2', chuThich: 'Nguồn dòng 5 A nối với một điện trở.', khung: K, p0: { R: 1 }, ve(b, p) {
  const x = 70, X = 230, y = 66, Y = 214, g = 140, U = 5 * p.R; ee.day(b, `M${x} ${y}H${X}V${Y}H${x}Z`); ee.nguonDong(b, x, g); ee.tro(b, X, g, 1); b.chu(X + 24, g + 7, '*R*').ten(120, y - 20, 180, y - 20, 'm', 4, 16).chu(150, y - 32, '5 A', { a: 'giua', c: 'm' });
  const cot = (u, h, c, n, t, v) => { b.hcn(u, Y - h, 60, h, { f: n, c, w: 2 }).chu(u + 30, Y + 28, t, { a: 'giua' }).chu(u + 30, Y - h - 10, v, { a: 'giua', c }); }; b.duong(`M336 ${Y}H580`, { c: 'ink', w: 2 });
  cot(370, 50, 'm', 'mt', 'Dòng điện', '5 A'); cot(486, 9.6 * U, 'v', 'vt', 'Điện áp', `${HK.soViet(Math.round(U * 10) / 10)} V`); }, canh: [
  { ten: 'Tăng điện trở', chu: 'Điện trở càng lớn thì điện áp giữa hai đầu nguồn càng lớn.', buoc: [[2400, { R: 3 }]], keo: { ten: 'Kéo để đổi điện trở', k: 'R', min: 0, max: 3, buoc: .1, so: p => `<span>{p:*R* = ${HK.soViet(Math.round(p.R * 10) / 10)} Ω}</span>` } }] };
const N = ['5 A', '12 V', '4 Ω', 'Dây nối 0.8 Ω'];
const mach = { so: '6.3', chuThich: 'Tấm pin nạp ắc quy, đèn đang sáng.', khung: K, p0: {}, ve(b) { ee.haiO(b, { trai: 'I', loai: ['E', 'den'], sang: .6, tren: [1, 0], nhan: N, nut: ['a', 'b', '', 'c'] }); ee.dong(b, 't', 60, '5 A'); ee.dong(b, 'g', 44, '*I*_{n}'); ee.dong(b, 'r', 44, '*I*_{đ}'); } };
const nham = sai => b => { ee.haiO(b, { trai: 'I', loai: ['E', 'den'], sang: .6, tren: [1, 0], nhan: ['', '12 V', '', '0.8 Ω'], nut: ['a', 'b', '', 'c'] }); b.ten(74, 72, 74, 222, 'v', 3.5, 14).chu(62, 154, sai ? '12 V' : '16 V', { a: 'phai', c: 'v' }); };
HK.bai['ee2011-c1-b6'] = { mon: 'ee2011', ten: 'Nguồn dòng', phut: 6, moi: ['nguồn áp', 'nguồn dòng'], khoi: [
  'Khi nắng không đổi, một tấm pin mặt trời đang thắp sáng đèn 1. Nối thêm đèn 2 nối tiếp với đèn 1 thì đèn 1 vẫn sáng như cũ. Nhưng nếu làm như vậy với mạch dùng ắc quy thì đèn 1 tối đi.', { hinh: mo },
  'Ắc quy giữ cho điện áp giữa hai cực gần như không đổi, nên gọi là **nguồn áp**. Khi nối thêm đèn, điện trở của mạch tăng nên dòng điện giảm.',
  { h: 'Nguồn giữ cho dòng điện không đổi' },
  'Nguồn luôn cấp một dòng điện không đổi, dù nối với mạch nào, gọi là **nguồn dòng**. Ký hiệu là vòng tròn có mũi tên chỉ chiều dòng điện. Nếu nắng không đổi và điện áp giữa hai đầu tấm pin chưa quá cao thì tấm pin mặt trời gần giống một nguồn dòng. Tấm pin trong bài này cấp 5 A.', { hinh: tang },
  'Dòng điện của nguồn dòng đã biết trước, còn điện áp thì tùy vào mạch nối với nguồn. Ở Hình 6.2, mạch chỉ có một điện trở nên {v:*U*} = {p:*R*}{m:*I*}.',
  { h: 'Tìm điện áp của nguồn dòng' },
  'Bây giờ ta dùng tấm pin 5 A để nạp cho ắc quy 12 V. Dây nối có điện trở 0.8 Ω, đèn có điện trở 4 Ω. Gọi {m:*I*_{n}} là dòng điện nạp vào ắc quy, {m:*I*_{đ}} là dòng điện qua đèn.', { hinh: mach },
  'Dây nối chỉ nối tiếp với tấm pin nên cũng có dòng điện 5 A. Đi từ *c* qua tấm pin lên *a*, điện thế tăng {v:*U*}. Từ *a* tới *b*, ta đi theo chiều dòng điện nên điện thế giảm {p:*R*_{1}}{m:*I*}. Từ *b* về *c*, ta đi từ cực dương sang cực âm của ắc quy nên điện thế giảm {v:*E*}.',
  { ct: '{v:*U*} = {p:*R*_{1}}{m:*I*} + {v:*E*}', khi: ['{v:*U*}: điện áp giữa hai đầu nguồn dòng (V). {m:*I*}: dòng điện của nguồn dòng (A). {p:*R*_{1}}: điện trở nối tiếp với nguồn dòng (Ω). {v:*E*}: điện áp của nguồn áp (V).', 'Dùng khi dòng điện của nguồn dòng đi qua {p:*R*_{1}} tới đầu nối với cực dương của nguồn áp, dù nguồn áp đang được nạp hay đang phát. Mạch khác thì viết lại ĐKA cho vòng có nguồn dòng.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính điện áp giữa hai đầu tấm pin và dòng điện nạp vào ắc quy ở Hình 6.3.',
  { mau: [['Điện áp của dây nối', '*R*_{1}*I* = 0.8 × 5 = 4 V', 'Dòng điện qua dây nối đúng bằng dòng điện của tấm pin.'], ['Điện áp của tấm pin', '*U* = 4 + 12 = 16 V', 'Viết ĐKA cho vòng gồm tấm pin, dây nối và ắc quy.'], ['Dòng điện qua đèn', '*I*_{đ} = [[12|4]] = 3 A', 'Đèn mắc vào hai cực ắc quy nên có điện áp 12 V.'], ['Dòng điện nạp vào ắc quy', '*I*_{n} = 5 − 3 = 2 A', 'Tại nút *b*, 5 A đi tới, chia cho đèn và ắc quy.']] },
  { h: 'Chỗ dễ nhầm' }, 'Điện áp giữa hai đầu tấm pin bằng bao nhiêu?', { doi: [{ khung: [0, 20, 530, 236], hinh: nham(0), t: 'Điện thế ở *b* cao hơn *c* 12 V, ở *a* còn cao hơn *b* 4 V, nên tấm pin có điện áp 16 V.' }, { khung: [0, 20, 530, 236], hinh: nham(1), t: 'Lấy luôn 12 V của ắc quy. Cách này bỏ quên điện áp 4 V của dây nối.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c1-b6' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c1', ct: '{v:*U*} = {p:*R*_{1}}{m:*I*} + {v:*E*}', khi: ['*U*: điện áp giữa hai đầu nguồn dòng (V). *I*: dòng điện của nguồn dòng (A), đã biết trước. *R*_{1}: điện trở nối tiếp với nguồn dòng (Ω). *E*: điện áp của nguồn áp (V).', 'Dùng khi dòng điện của nguồn dòng đi qua {p:*R*_{1}} tới đầu nối với cực dương của nguồn áp, dù nguồn áp đang được nạp hay đang phát. Mạch khác thì viết lại ĐKA cho vòng có nguồn dòng.'] });
})();
