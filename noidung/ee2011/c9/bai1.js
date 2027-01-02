(() => {
const ee = HK.ee, f = HK.f, so1 = x => (Math.round(x * 10) / 10).toFixed(1);
const hai = { so: '1.1', chuThich: 'Pin, diode và bóng đèn mắc nối tiếp.', khung: [0, 0, 600, 244], p0: { g: 0, s: 1, i: 0 }, ve(b, p) { ee.motD(b, { x: 180, y: 66, w: 240, h: 150, nguon: 'pin', g: p.g, s: p.s * .7, i: p.i }); b.chu(146, 148, 'Pin', { a: 'phai' }).chu(470, 148, 'Đèn').chu(250, 110, 'anode', { a: 'giua' }).chu(352, 110, 'cathode', { a: 'giua' }); }, canh: [
  { ten: 'Cực dương của pin nối với anode', chu: 'Dòng điện *i* đi qua được diode và làm đèn sáng.', buoc: [[900, { i: 1 }]] },
  { ten: 'Đảo chiều pin', chu: 'Diode không cho dòng điện đi qua nên đèn tắt. Không có dòng điện thì điện áp của đèn bằng 0, nên điện áp giữa hai đầu diode bằng điện áp của pin.', buoc: [[300, { s: 0, i: 0 }], [1400, { g: 180 }]] }] };
/* cột điện áp của pin chia thành phần của diode và phần của đèn */
const nguong = { so: '1.2', chuThich: 'Điện áp của pin gồm phần của diode và phần của đèn.', khung: [0, 0, 600, 270], p0: { e: 0 }, ve(b, p) {
  const i = Math.max(0, p.e - .7) / 2.3; ee.motD(b, { x: 92, y: 66, w: 180, h: 150, nguon: 'pin', i, s: .7 * i }); b.chu(58, 148, `${so1(p.e)} V`, { a: 'phai', c: 'v' });
  const x = 410, y0 = 242, k = 66, d = Math.min(p.e, .7) * k, r = p.e * k; b.hcn(x, y0 - d, 60, d, { f: 'vat', c: 'ink', w: 1.5 }).hcn(x, y0 - r, 60, r - d, { f: 'vt', c: 'ink', w: 1.5 }).duong(`M${x - 24} ${y0}H${x + 84}`, { c: 'ink' }).duong(`M${x - 24} ${f(y0 - .7 * k)}H${x + 60}`, { c: 'mut', w: 1.4, da: '6 5' }).chu(x - 30, y0 - .7 * k + 7, '0.7 V', { a: 'phai' });
  b.chu(x + 72, y0 - d / 2 + 7, 'diode', { o: Math.min(1, d / 30) }).chu(x + 72, y0 - (r + d) / 2 + 7, 'đèn', { o: Math.min(1, (r - d) / 30) }); }, canh: [
  { ten: 'Pin dưới 0.7 V', chu: 'Dù pin đã nối đúng chiều, dòng điện vẫn gần bằng 0 nên điện áp của đèn cũng gần bằng 0. Gần như toàn bộ điện áp của pin nằm giữa hai đầu diode.', buoc: [[2000, { e: .55 }]] },
  { ten: 'Pin trên 0.7 V', chu: 'Dòng điện bắt đầu chạy. Từ lúc này, điện áp giữa hai đầu diode giữ nguyên ở khoảng 0.7 V, phần còn lại là điện áp giữa hai đầu đèn.', buoc: [[2600, { e: 3 }]], keo: { ten: 'Điện áp của pin', k: 'e', min: 0, max: 3, buoc: .1, so: p => `<span>{v:${so1(p.e)} V}</span>` } }] };
const nham = sai => b => { ee.pinD(b, '3 V', '10 Ω', { w: 190 }); b.chu(275, 112, sai ? '0 V' : '0.7 V', { a: 'giua', c: 'v' }).chu(316, 148, sai ? '3 V' : '2.3 V', { a: 'phai', c: 'v' }); };
HK.bai['ee2011-c9-b1'] = { mon: 'ee2011', ten: 'Diode cho dòng điện qua một chiều', phut: 5, moi: ['diode', 'anode', 'cathode', 'silic'], khoi: [
  'Nối một bóng đèn với pin qua một linh kiện gọi là diode. Đèn sáng, nhưng chỉ cần đảo chiều pin là đèn tắt.', { hinh: hai },
  '**Diode** là linh kiện chỉ cho dòng điện đi qua theo một chiều, từ đầu **anode** sang đầu **cathode**. Mũi tên trong ký hiệu của diode chỉ đúng chiều đó. Khi có dòng điện đi qua, ta nói diode dẫn. Khi không có dòng điện, ta nói diode tắt.',
  'Mạch này dùng pin 3 V và bóng đèn có điện trở 10 Ω. Khi diode dẫn, bóng đèn có nhận đủ 3 V của pin không?',
  'Từ chương này, điện áp được viết bằng chữ *V* thay cho *U*, theo sách Boylestad. Chẳng hạn *V*_{R} là điện áp giữa hai đầu điện trở *R*.',
  { h: 'Khi diode dẫn, giữa hai đầu diode có khoảng 0.7 V' },
  'Để trả lời, ta nối pin đúng chiều rồi tăng dần điện áp của pin từ 0 V tới 3 V.', { hinh: nguong },
  'Mức 0.7 V chỉ đúng với diode làm bằng **silic**, loại diode thường dùng nhất. Dòng điện qua diode silic tăng nhiều thì điện áp của diode cũng chỉ tăng rất ít, nên khi tính toán ta lấy luôn 0.7 V.',
  { ct: '{v:*V*_{R}} = {v:*E*} − 0.7', khi: ['{v:*V*_{R}}: điện áp giữa hai đầu đèn (V). {v:*E*}: điện áp của pin (V).', 'Dùng khi cực dương của pin nối với anode của một diode silic, và {v:*E*} lớn hơn 0.7 V. Nếu thiếu một trong hai điều kiện đó thì diode tắt và dòng điện bằng 0.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính dòng điện qua đèn khi pin nối đúng chiều. Khi đảo chiều pin thì điện áp giữa hai đầu diode bằng bao nhiêu?',
  { mau: [['Điện áp giữa hai đầu đèn', '*V*_{R} = 3 − 0.7 = 2.3 V', 'Pin nối đúng chiều và 3 V lớn hơn 0.7 V nên diode dẫn.'], ['Dòng điện qua đèn', '*i* = [[2.3|10]] = 0.23 A', 'Dùng định luật Ôm cho đèn, với điện áp giữa hai đầu đèn.'], ['Điện áp giữa hai đầu diode khi đảo pin', '*V*_{D} = 3 − 0 = 3 V', 'Diode tắt nên dòng điện bằng 0, điện áp của đèn cũng bằng 0. Phần còn lại là điện áp *V*_{D} của diode.']] },
  { h: 'Chỗ dễ nhầm' }, 'Pin nối đúng chiều. Dòng điện qua đèn bằng bao nhiêu?', { doi: [{ khung: [100, 16, 400, 216], hinh: nham(0), t: 'Trừ 0.7 V của diode trước, rồi mới chia cho điện trở của đèn: 2.3 / 10 = 0.23 A.' }, { khung: [100, 16, 400, 216], hinh: nham(1), t: 'Lấy luôn 3 / 10 = 0.3 A. Cách tính này coi diode như dây dẫn, bỏ quên 0.7 V giữa hai đầu diode.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c9-b1' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c9', ct: '{v:*V*_{R}} = {v:*E*} − 0.7', khi: ['*V*_{R}: điện áp giữa hai đầu điện trở hoặc đèn mắc nối tiếp với diode (V). *E*: điện áp của nguồn (V).', 'Dùng khi nguồn nối đúng chiều với một diode silic và *E* lớn hơn 0.7 V.'] });
})();
