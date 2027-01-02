(() => {
const ee = HK.ee, n1 = x => x.toFixed(1), H = 128, K = [0, 0, 600, 302];
const so = { so: '2.1', chuThich: 'Hai bóng đèn khác nhau mắc nối tiếp.', khung: [0, 0, 600, 254], p0: {}, ve(b) { ee.haiDen(b, { R1: '3 Ω', R2: '5 Ω' }); } };
const ve = (b, R2, t1, t2, cs) => { const I = 12 / (3 + R2), u1 = 3 / (3 + R2); ee.vong(b, { cao: H, u1, s1: Math.min(1, I * I * 3 / 16), s2: Math.min(1, I * I * R2 / 16) }); ee.ten(b, H, 1, u1); ee.ap(b, H, u1, t1, t2); b.chu(238, 32, '12 V', { c: 'v', a: 'giua' }).chu(250, 292, '0 V', { c: 'v', a: 'giua' }); };
const chia = { so: '2.2', chuThich: 'Điện thế dọc theo mạch khi đổi điện trở của đèn 2.', khung: K, p0: { R2: 3 }, ve(b, p) { const I = 12 / (3 + p.R2); ve(b, p.R2, `*U*_{1} = ${n1(3 * I)} V`, `*U*_{2} = ${n1(p.R2 * I)} V`); }, canh: [
  { ten: 'Tăng điện trở của đèn 2', chu: 'Lúc đầu đèn 2 cũng có điện trở 3 Ω như đèn 1, rồi tăng dần tới 5 Ω. Hai đèn luôn có cùng dòng điện, nên đèn nào có điện trở lớn hơn thì có điện áp lớn hơn.', buoc: [[1800, { R2: 5 }, 1]], keo: { ten: 'Điện trở của đèn 2', k: 'R2', min: 1, max: 8, buoc: .5, so: p => `<span>*R*_{2} = ${n1(p.R2)} Ω</span>` } }] };
const nham = sai => b => { ee.haiDen(b, { w: 190, Id: sai ? 4 : 1.5, R1: '3 Ω', R2: '5 Ω' }); };
HK.bai['ee2011-c1-b2'] = { mon: 'ee2011', ten: 'Hai điện trở nối tiếp', phut: 6, moi: ['nối tiếp', 'điện trở tương đương', 'công suất'], khoi: [
  'Hai bóng đèn nằm trên cùng một mạch kín không rẽ nhánh nên có cùng dòng điện, nhưng đèn 2 lại sáng hơn đèn 1.', { hinh: so },
  'Hai đèn nối liền nhau, ở giữa không có nhánh rẽ, gọi là mắc **nối tiếp**. Ắc quy có điện áp 12 V, đèn 1 có điện trở {p:*R*_{1}} = 3 Ω, đèn 2 có điện trở {p:*R*_{2}} = 5 Ω. Để biết vì sao đèn 2 sáng hơn, ta cần tính dòng điện và điện áp của từng đèn.',
  { h: 'Dòng điện trong mạch' },
  'Gọi {m:*I*} là dòng điện chung của hai đèn, {v:*U*_{1}} và {v:*U*_{2}} là điện áp giữa hai đầu đèn 1 và đèn 2. Định luật Ôm cho biết điện áp giữa hai đầu một điện trở *R* có dòng điện *I* chạy qua là {v:*U*} = {p:*R*}{m:*I*}, nên {v:*U*_{1}} = {p:*R*_{1}}{m:*I*} và {v:*U*_{2}} = {p:*R*_{2}}{m:*I*}. Từ cực dương tới cực âm, điện thế giảm {v:*U*_{1}} ở đèn 1 rồi giảm {v:*U*_{2}} ở đèn 2, tổng cộng đúng bằng điện áp {v:*U*} của ắc quy.',
  { ct: '{v:*U*} = {v:*U*_{1}} + {v:*U*_{2}} = ({p:*R*_{1}} + {p:*R*_{2}}){m:*I*}', khi: ['{v:*U*}: điện áp của ắc quy, là tổng điện áp của hai đèn (V).', 'Dùng được khi hai đèn mắc nối tiếp.'] },
  'Công thức này giống định luật Ôm của một bóng đèn duy nhất có điện trở {p:*R*_{tđ}} = {p:*R*_{1}} + {p:*R*_{2}}. Thay hai đèn bằng bóng đèn đó thì dòng điện trong mạch không đổi, nên {p:*R*_{tđ}} gọi là {p:điện trở tương đương} của hai đèn.',
  { h: 'Điện áp của từng đèn' }, { hinh: chia },
  { h: 'Vì sao đèn 2 sáng hơn' },
  'Dòng điện {m:*I*} ampe nghĩa là mỗi giây có {m:*I*} culông điện tích đi qua đèn. Điện áp giữa hai đầu đèn là {v:*U*} vôn nghĩa là mỗi culông truyền cho đèn {v:*U*} jun. Vậy mỗi giây đèn nhận được {v:*U*} nhân {m:*I*} jun. Năng lượng đèn nhận được trong mỗi giây gọi là {c:công suất *P*}, đơn vị là oát (W).', 'Hai bóng đèn cùng kiểu dây tóc thì đèn nào có công suất lớn hơn sẽ sáng hơn.',
  { ct: '{c:*P*} = {v:*U*}{m:*I*}', khi: ['{v:*U*}: điện áp giữa hai đầu đèn đang xét, không phải của ắc quy (V). {m:*I*}: dòng điện qua đèn đó (A).'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính dòng điện, điện áp và công suất của từng đèn trong mạch ở Hình 2.1.',
  { mau: [['Dòng điện trong mạch', '*R*_{tđ} = 3 + 5 = 8 Ω, *I* = 12 / 8 = 1.5 A', 'Điện áp 12 V là tổng điện áp của hai đèn nên chia cho tổng điện trở của hai đèn.'], ['Điện áp của từng đèn', '*U*_{1} = 3 × 1.5 = 4.5 V, *U*_{2} = 5 × 1.5 = 7.5 V', 'Dùng định luật Ôm cho từng đèn. Tổng 4.5 + 7.5 đúng bằng 12 V.'], ['Công suất của từng đèn', '*P*_{1} = 4.5 × 1.5 = 6.75 W, *P*_{2} = 7.5 × 1.5 = 11.25 W', 'Đèn 2 nhận công suất lớn hơn nên sáng hơn.']] },
  { h: 'Chỗ dễ nhầm' }, 'Dòng điện qua đèn 1 bằng bao nhiêu?', { doi: [{ khung: [100, 4, 380, 250], hinh: nham(0), t: 'Lấy tổng điện áp chia cho tổng điện trở: 12 / 8 = 1.5 A. Lấy điện áp của đèn 1 chia cho điện trở của đèn 1 cũng ra 4.5 / 3 = 1.5 A.' }, { khung: [100, 4, 380, 250], hinh: nham(1), t: 'Lấy 12 V chia cho 3 Ω ra 4 A. Điện áp 12 V là tổng của hai đèn, còn 3 Ω chỉ là của đèn 1.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c1-b2' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c1', ct: '{v:*U*} = {p:*R*}{m:*I*}', khi: ['*U*: điện áp giữa hai đầu điện trở (V). *R*: điện trở (Ω). *I*: dòng điện qua điện trở (A).'] }, { mon: 'ee2011', chuong: 'c1', ct: '{p:*R*_{tđ}} = {p:*R*_{1}} + {p:*R*_{2}}', khi: ['*R*_{tđ}: điện trở tương đương (Ω).', 'Dùng được khi hai điện trở mắc nối tiếp, tức là nằm trên cùng một mạch không rẽ nhánh.'] }, { mon: 'ee2011', chuong: 'c1', ct: '{c:*P*} = {v:*U*}{m:*I*}', khi: ['*P*: công suất (W). *U*: điện áp giữa hai đầu phần tử đang xét (V). *I*: dòng điện qua phần tử đó (A).'] });
})();
