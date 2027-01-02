(() => {
const ee = HK.ee, n1 = x => x.toFixed(1), K = [0, 0, 600, 254];
const doi = { so: '2.1', chuThich: 'Một bóng đèn nối với hai ắc quy khác nhau.', khung: K, p0: { U: 6, I: 0, P: 0 }, ve(b, p) { ee.motDen(b, { U: p.U > 9 ? '12 V' : '6 V', I: p.I, P: p.P, tI: p.I > .97 && p.I < 1.03 ? '*I* = 1 A' : p.I > 1.97 ? '*I* = 2 A' : '' }); }, canh: [
  { ten: 'Ắc quy 6 V', chu: 'Dòng điện qua đèn là 1 A.', buoc: [[900, { I: 1, P: 6 }]] },
  { ten: 'Ắc quy 12 V', chu: 'Điện áp tăng gấp đôi thì dòng điện cũng tăng gấp đôi, thành 2 A.', buoc: [[300, { U: 12 }], [1100, { I: 2, P: 24 }]] }] };
const keo = { so: '2.2', chuThich: 'Cùng ắc quy 12 V, thay các bóng đèn có điện trở khác nhau.', khung: K, p0: { R: 6 }, ve(b, p) { const I = 12 / p.R; ee.motDen(b, { I, P: 12 * I, tI: `*I* = ${n1(I)} A`, R: `*R* = ${n1(p.R)} Ω` }); }, canh: [
  { ten: 'Điện trở lớn thì dòng điện nhỏ', chu: 'Đèn có điện trở lớn hơn thì cản trở dòng điện nhiều hơn, nên với cùng điện áp 12 V thì dòng điện qua đèn nhỏ hơn.', buoc: [[1800, { R: 12 }, 1]], keo: { ten: 'Điện trở của đèn', k: 'R', min: 3, max: 12, buoc: .5, so: p => `<span>{p:*R* = ${n1(p.R)} Ω}</span>` } }] };
const nham = sai => b => ee.motDen(b, { w: 190, U: '9 V', I: sai ? 2 : 1.5, P: sai ? 18 : 13.5, tI: `*I* = ${sai ? 2 : 1.5} A`, R: `*R* = ${sai ? 4.5 : 6} Ω` });
HK.bai['ee2011-c1-b2'] = { mon: 'ee2011', ten: 'Điện trở và định luật Ôm', phut: 5, moi: ['điện trở', 'định luật Ôm'], khoi: [
  'Một bóng đèn nối với ắc quy 12 V thì sáng hơn khi nối với ắc quy 6 V.', { hinh: doi },
  'Với bóng đèn này, làm sao biết trước dòng điện khi nối đèn với một ắc quy khác, ví dụ ắc quy 9 V?',
  { h: 'Điện trở' },
  'Dây tóc của đèn cản trở dòng điện, nên muốn có dòng điện chạy qua thì cần đặt một điện áp vào hai đầu đèn. Mạch chỉ có một đèn nên điện áp đó bằng điện áp của ắc quy. Theo hai lần đo ở Hình 2.1, dòng điện 1 A cần 6 V, dòng điện 2 A cần 12 V, tức là lần nào mỗi ampe cũng cần 6 V.',
  'Số vôn cần đặt vào hai đầu đèn cho mỗi ampe dòng điện chạy qua gọi là {p:điện trở} của đèn, ký hiệu {p:*R*}, đơn vị là ôm (Ω). Bóng đèn trên có {p:*R*} = 6 Ω.', { hinh: keo },
  { h: 'Định luật Ôm' },
  'Đèn có điện trở *R* thì mỗi ampe dòng điện cần *R* vôn, nên để có dòng điện *I*, điện áp giữa hai đầu đèn bằng *R* nhân *I*. Quan hệ này gọi là **định luật Ôm**.',
  { ct: '{v:*U*} = {p:*R*}{m:*I*}', khi: ['{v:*U*}: điện áp giữa hai đầu đèn (V). {m:*I*}: dòng điện qua chính đèn đó (A). {p:*R*}: điện trở của đèn (Ω).', 'Điện trở tính từ một lần đo chỉ dùng được cho điện áp khác khi *R* không đổi. Trong thực tế, dây tóc càng nóng thì điện trở càng tăng, ở đây ta bỏ qua sự thay đổi này.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính dòng điện qua đèn khi nối với ắc quy 9 V. Muốn dòng điện qua đèn là 0.5 A thì cần điện áp bao nhiêu?',
  { mau: [['Điện trở của đèn', '*R* = *U* / *I* = 12 / 2 = 6 Ω', 'Lấy điện áp và dòng điện của cùng một lần đo.'], ['Dòng điện khi dùng ắc quy 9 V', '*I* = *U* / *R* = 9 / 6 = 1.5 A', 'Vẫn là bóng đèn cũ nên điện trở vẫn là 6 Ω.'], ['Điện áp để có dòng điện 0.5 A', '*U* = *RI* = 6 × 0.5 = 3 V', 'Mỗi ampe cần 6 V nên nửa ampe cần 3 V.']] },
  { h: 'Chỗ dễ nhầm' }, 'Nối bóng đèn trên với ắc quy 9 V thì điện trở của đèn bằng bao nhiêu?', { doi: [{ khung: [100, 16, 410, 216], hinh: nham(0), t: 'Điện trở là tính chất của bóng đèn nên vẫn bằng 6 Ω. Điện áp giảm từ 12 V còn 9 V thì dòng điện giảm theo, từ 2 A còn 1.5 A.' }, { khung: [100, 16, 410, 216], hinh: nham(1), t: 'Lấy 9 V chia cho 2 A ra 4.5 Ω. Dòng điện 2 A là của lần đo với ắc quy 12 V, không dùng chung với 9 V được.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c1-b2' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c1', ct: '{v:*U*} = {p:*R*}{m:*I*}', khi: ['*U*: điện áp giữa hai đầu điện trở (V). *I*: dòng điện qua chính điện trở đó (A). *R*: điện trở (Ω).', 'Dùng được khi *R* không đổi.'] });
})();
