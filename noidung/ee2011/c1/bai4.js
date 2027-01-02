(() => {
const ee = HK.ee, f = HK.f, K = [0, 0, 600, 262], n1 = x => (Math.round(x * 10) / 10).toFixed(1).replace('-', '−');
const E1 = 24, R1 = 2, R2 = 5, R3 = 10, can = E2 => (E1 / R1 + E2 / R2) / (1 / R1 + 1 / R2 + 1 / R3);
const yeu = { so: '4.1', chuThich: 'Hai nguồn cùng nối vào một tải.', khung: K, p0: { E2: 24 }, ve(b, p) { const V = can(p.E2); ee.haiO(b, { loai: ['R', 'E'], nhan: ['Nguồn 1', 'Tải', 'Nguồn 2'], nut: [] }); ee.dong(b, 't', 22 * (E1 - V) / R1 + 8, ''); ee.dong(b, 'p', -40 * (p.E2 - V) / R2, ''); ee.dong(b, 'g', 24 * V / R3, ''); }, canh: [
  { ten: 'Giảm điện áp của nguồn 2', chu: 'Lúc đầu cả hai nguồn cùng đưa dòng điện tới tải. Khi điện áp của nguồn 2 đã thấp, dòng điện chạy ngược vào nguồn 2.', buoc: [[700, { E2: 24 }], [2800, { E2: 12 }, 1]] }] };
const mach = { so: '4.2', chuThich: 'Sơ đồ mạch với nút *d* làm gốc.', khung: K, p0: {}, ve(b) { ee.haiO(b, { loai: ['R', 'E'], nhan: ['*E*_{1}', '*R*_{3}', '*E*_{2}', '*R*_{1}', '*R*_{2}'] }); ee.dong(b, 't', 60, '*I*_{ab}'); ee.dong(b, 'p', -60, '*I*_{cb}'); ee.dong(b, 'g', 50, '*I*_{bd}'); b.chu(340, 250, '0 V', { c: 'v' }); } };
/* ba cột là điện thế ở a, b, c. Hai thanh ngang là dòng điện đến b và rời b */
const keo = { so: '4.3', chuThich: 'Điện thế ở ba nút, dòng điện đến *b* và dòng điện rời *b*.', khung: [0, 0, 600, 290], p0: { V: 6 }, ve(b, p) {
  const Y = 250, h = 8, cot = (x, V, t, c) => { b.duong(`M${x - 24} ${Y}V${f(Y - h * V)}H${x + 24}V${Y}Z`, { f: 'vt', c: 'v', w: 2 }).chu(x, Y + 26, `*${t}*`, { a: 'giua' }).chu(x, Y - h * V - 10, c, { a: 'giua', c: 'v' }); };
  cot(70, E1, 'a', '24 V'); cot(165, p.V, 'b', `${n1(p.V)} V`); cot(260, 12, 'c', '12 V'); b.duong(`M30 ${Y}H300`, { c: 'ink' });
  const den = (E1 - p.V) / R1 + (12 - p.V) / R2, roi = p.V / R3, x = 360, w = 16, thanh = (y, v, t) => b.chu(x, y - 12, t, {}).hcn(x + Math.min(0, v * w), y, Math.abs(v) * w, 24, { f: 'mt', c: 'm' }).chu(x + Math.max(0, v * w) + 10, y + 19, `${n1(v)} A`, { c: 'm' });
  thanh(90, den, 'Đến *b*: *I*_{ab} + *I*_{cb}'); thanh(180, roi, 'Rời *b*: *I*_{bd}'); for (const y of [90, 180]) b.duong(`M${x} ${y - 4}v32`, { c: 'ink', w: 1.6 }); }, canh: [
  { ten: 'Thử tăng dần điện thế ở b', chu: 'Khi *V*_{b} tăng, điện áp của *R*_{1} và *R*_{2} giảm nên dòng điện đến *b* giảm, còn điện áp của *R*_{3} tăng nên dòng điện rời *b* tăng. Chỉ có một giá trị *V*_{b} làm cho hai bên bằng nhau.', buoc: [[2800, { V: 18 }, 1]], keo: { ten: 'Điện thế ở b', k: 'V', min: 4, max: 20, buoc: .5, so: p => `<span>{v:*V*_{b} = ${n1(p.V)} V}</span>` } }] };
const nham = sai => b => { ee.haiO(b, { loai: ['R', 'E'], nhan: ['24 V', '10 Ω', '12 V', '2 Ω', '5 Ω'] }); ee.dong(b, 'p', sai ? -60 : 60, '1.2 A'); b.chu(290, 40, '18 V', { a: 'phai', c: 'v' }); };
HK.bai['ee2011-c1-b4'] = { mon: 'ee2011', ten: 'Phương pháp điện thế nút', phut: 7, moi: ['tải', 'nút gốc', 'điện thế nút'], khoi: [
  'Hai nguồn cùng nuôi một thiết bị. Nếu giảm dần điện áp của một nguồn thì tới một lúc, dòng điện của nguồn đó đổi chiều.', { hinh: yeu },
  'Thiết bị tiêu thụ điện gọi chung là **tải**. Xét lúc nguồn 2 có điện áp thấp: {v:*E*_{1}} = 24 V, {v:*E*_{2}} = 12 V. Hai dây nối có điện trở {p:*R*_{1}} = 2 Ω và {p:*R*_{2}} = 5 Ω, tải có điện trở {p:*R*_{3}} = 10 Ω. Ta cần tìm dòng điện của từng nguồn.', { hinh: mach },
  'Ở bài trước, ắc quy giữ cho điện thế ở *b* bằng 12 V, nên có một vòng giải được ngay. Ở mạch này, mỗi vòng và mỗi nút đều còn ít nhất hai dòng điện chưa biết, nên không có vòng hay nút nào giải được ngay.',
  { h: 'Viết ba dòng điện theo một ẩn' },
  'Từ bài này, điểm nối giữa hai phần tử như *a* và *c* cũng gọi là nút. Ta chọn *d* làm **nút gốc**, tức là nút có điện thế 0 V. Hai nguồn giữ cho {v:*V*_{a}} = 24 V và {v:*V*_{c}} = 12 V. Chỉ còn {v:*V*_{b}} là **điện thế nút** chưa biết.',
  'Điện trở *R*_{1} nằm giữa *a* và *b*, điện áp của *R*_{1} là 24 − {v:*V*_{b}}, nên theo định luật Ôm {m:*I*_{ab}} = [[24 − {v:*V*_{b}}|2]]. Tương tự, {m:*I*_{cb}} = [[12 − {v:*V*_{b}}|5]] và {m:*I*_{bd}} = [[{v:*V*_{b}} − 0|10]]. Biết {v:*V*_{b}} thì biết cả ba dòng điện.',
  { ct: '{m:*I*_{xy}} = [[{v:*V*_{x}} − {v:*V*_{y}}|{p:*R*}]]', khi: ['{m:*I*_{xy}}: dòng điện từ nút *x* sang nút *y* qua điện trở {p:*R*}. Kết quả âm nghĩa là dòng điện thật chạy từ *y* sang *x*.', 'Dùng khi giữa *x* và *y* chỉ có điện trở {p:*R*}.'] },
  { h: 'Tìm điện thế ở *b* bằng ĐKD' }, { hinh: keo },
  'Giá trị đó tìm được bằng cách viết ĐKD tại *b*: {m:*I*_{ab}} + {m:*I*_{cb}} = {m:*I*_{bd}}. Cách giải này gọi là phương pháp điện thế nút. Mạch có bao nhiêu nút chưa biết điện thế thì viết bấy nhiêu phương trình.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính điện thế ở *b* và dòng điện của từng nguồn.',
  { mau: [['ĐKD tại *b*', '[[24 − *V*_{b}|2]] + [[12 − *V*_{b}|5]] = [[*V*_{b}|10]]', 'Chọn *d* làm nút gốc thì chỉ còn *V*_{b} chưa biết.'], ['Giải phương trình', '5(24 − *V*_{b}) + 2(12 − *V*_{b}) = *V*_{b}, *V*_{b} = [[144|8]] = 18 V', 'Nhân cả hai vế với 10 để hết mẫu số.'], ['Dòng điện của nguồn 1', '*I*_{ab} = [[24 − 18|2]] = 3 A', 'Điện thế ở *a* cao hơn ở *b* nên nguồn 1 đưa dòng điện ra.'], ['Dòng điện của nguồn 2', '*I*_{cb} = [[12 − 18|5]] = −1.2 A', 'Kết quả âm nên dòng điện chạy từ *b* sang *c*. Dòng điện của nguồn 2 đổi chiều vì 12 V thấp hơn điện thế ở *b*.']] },
  { h: 'Chỗ dễ nhầm' }, 'Dòng điện qua {p:*R*_{2}} chạy theo chiều nào?', { doi: [{ khung: [30, 20, 560, 236], hinh: nham(0), t: 'Điện thế ở *b* là 18 V, cao hơn 12 V ở *c*, nên dòng điện chạy từ *b* sang *c*.' }, { khung: [30, 20, 560, 236], hinh: nham(1), t: 'Cho rằng nguồn nào cũng đưa dòng điện ra từ cực dương. Chiều dòng điện qua điện trở do điện thế ở hai đầu điện trở quyết định.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c1-b4' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c1', ct: '{m:*I*_{xy}} = [[{v:*V*_{x}} − {v:*V*_{y}}|{p:*R*}]]', khi: ['*I*_{xy}: dòng điện từ nút *x* sang nút *y* (A). *V*_{x}, *V*_{y}: điện thế hai nút (V). *R*: điện trở nằm giữa hai nút (Ω).', 'Phương pháp điện thế nút: chọn một nút gốc 0 V, viết ĐKD tại từng nút chưa biết điện thế, mỗi dòng điện viết bằng công thức này.'] });
})();
