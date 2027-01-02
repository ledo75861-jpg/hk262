(() => {
const ee = HK.ee, f = HK.f, H = Math.PI / 2;
const mo = { so: '1.1', chuThich: 'Khung dây nối với một bóng đèn.', khung: [0, 0, 600, 366], p0: { u: 0 }, ve(b, p) { const [u, v] = ee.quayEm(p.u), g = 20 + 1080 * u; ee.khung(b, { cx: 300, cy: 152, m: 1, den: 1, g, s: v * Math.abs(Math.sin(g * Math.PI / 180)), q: Math.min(1, v * 3) }); }, canh: [
  { ten: 'Quay khung', chu: 'Trong mỗi vòng quay, đèn sáng lên rồi tối đi hai lần. Khung dừng thì đèn tắt.', buoc: [[6000, { u: 1 }, 1]] }] };
const phi = g => Math.cos(g * Math.PI / 180) * .008;
const thong = { so: '1.2', chuThich: 'Đường sức từ đi từ cực N sang cực S.', khung: [0, 0, 600, 272], p0: { m: 1, ds: 0, g: 0 }, ve(b, p) { ee.khung(b, { cx: 300, cy: 150, m: p.m, g: p.g, ds: p.ds }); }, canh: [
  { ten: 'Nhìn dọc theo trục quay', chu: 'Khung chỉ còn là một đoạn thẳng. Hai vòng tròn nhỏ là hai cạnh song song với trục quay.', buoc: [[900, { ds: 1 }], [2200, { m: 0 }]] },
  { ten: 'Khung nghiêng dần', chu: 'Dải tím là phần đường sức xuyên qua khung. Khung càng nghiêng thì dải này càng hẹp, và mất hẳn khi khung song song với đường sức.', buoc: [[3200, { g: 90 }]], keo: { ten: 'Kéo để quay khung', k: 'g', min: 0, max: 90, buoc: 5, so: p => `<span>{n:*φ* = ${phi(p.g).toFixed(4)} Wb}</span>` } }] };
/* quay đều một phần tư vòng. Cứ 30° thì ghi từ thông đã giảm bao nhiêu */
const G = { x: 326, y: 226, w: 180, h: 160 }, MOC = [['0.0011', 1], ['0.0029', 2], ['0.0040', 3]];
const giam = { so: '1.3', chuThich: 'Từ thông giảm trong ba khoảng thời gian bằng nhau.', khung: [0, 0, 600, 272], p0: { u: 0 }, ve(b, p) {
  ee.khung(b, { cx: 144, cy: 142, k: .68, g: 90 * p.u, ds: 1, vc: 1 }); const X = u => G.x + G.w * u, Yy = u => G.y - G.h * Math.cos(H * u);
  ee.doThi(b, { ...G, w: 234, ham: u => Math.cos(H * u * 1.3), toi: p.u / 1.3, c: 'n', nen: 'nt', ten: '*φ*', duoi: 6 });
  MOC.forEach(([t, i]) => { const o = Math.max(0, Math.min(1, (p.u - i / 3) * 12 + 1)), x = X(i / 3), y0 = Yy((i - 1) / 3), y1 = Yy(i / 3); b.duong(`M${f(X((i - 1) / 3))} ${f(y0)}H${f(x + 6)}`, { c: 'mut', w: 1.3, da: '5 4', o }).ten(x, y0, x, y1, 'ink', 2.4, 11, o).chu(x + 7, i === 1 ? y0 + 2 : (y0 + y1) / 2 + 4, `−${t}`, { o }).chu(x, G.y + 24, `${i * 30}°`, { a: 'giua', c: 'mut' }); }); }, canh: [
  { ten: 'Khung quay đều một phần tư vòng', chu: 'Lúc đầu hai cạnh của khung chạy dọc theo đường sức nên dải tím gần như chưa hẹp lại. Về sau hai cạnh chạy cắt ngang đường sức nên dải tím hẹp lại nhanh hơn.', buoc: [[4800, { u: 1 }, 1]], keo: { ten: 'Kéo để quay khung', k: 'u', min: 0, max: 1, buoc: .05, so: p => `<span>{n:*φ* = ${phi(90 * p.u).toFixed(4)} Wb}</span>` } }] };
const nham = sai => b => { ee.khung(b, { cx: 170, cy: 92, k: .8, g: sai ? 0 : 90, ds: 1, vc: 1 }); };
HK.bai['ee2011-c7-b1'] = { mon: 'ee2011', ten: 'Vì sao khung dây quay mới có điện áp', phut: 6, moi: ['từ cảm', 'từ thông', 'suất điện động'], khoi: [
  'Quay một khung dây giữa hai cực nam châm thì bóng đèn nối với khung sáng lên, dù mạch không có ắc quy.', { hinh: mo },
  'Khung có 100 vòng dây, mỗi vòng rộng 10 cm, dài 20 cm. Từ trường của nam châm không đổi. Vậy đại lượng nào thay đổi và sinh ra điện áp?',
  { h: 'Từ thông qua khung' },
  'Độ mạnh của từ trường tại một điểm gọi là {n:từ cảm *B*}, đơn vị là tesla (T). Ở đây, {n:*B*} = 0.4 T.',
  'Lượng đường sức xuyên qua một vòng dây gọi là {n:từ thông *φ*}, đơn vị là vêbe (Wb).', { hinh: thong },
  { ct: '{n:*Φ*_{m}} = {n:*B*} · *S*', khi: ['{n:*Φ*_{m}}: giá trị lớn nhất của {n:*φ*} (Wb). *S*: diện tích của một vòng dây (m²).', 'Dùng khi vòng dây vuông góc với đường sức và từ trường đều.'] },
  { h: 'Từ thông thay đổi thì sinh ra điện áp' },
  'Khung đứng yên vẫn có đường sức xuyên qua mà đèn không sáng. Vậy chính sự thay đổi của từ thông làm khung có điện áp.',
  'Điện áp sinh ra do từ thông thay đổi gọi là {v:suất điện động *e*}, đơn vị là vôn. Sách của môn gọi là sức điện động, viết tắt s.đ.đ. Từ thông thay đổi 1 Wb trong mỗi giây thì mỗi vòng dây có suất điện động 1 V. Các vòng dây nối tiếp nhau nên các suất điện động cộng lại.',
  { ct: '{v:*e*_{tb}} = −*N* · [[{n:Δ*φ*}|Δ*t*]]', khi: ['{v:*e*_{tb}}: giá trị trung bình của suất điện động trong khoảng thời gian Δ*t* (s). *N*: số vòng dây. {n:Δ*φ*}: từ thông lúc sau trừ từ thông lúc đầu (Wb).', 'Dùng khi từ thông chỉ tăng hoặc chỉ giảm trong lúc đó.'] },
  'Dấu trừ cho biết chiều: từ thông giảm ({n:Δ*φ*} âm) thì {v:*e*} dương, từ thông tăng thì {v:*e*} âm, tức là hai đầu khung đổi cực.',
  { hinh: giam },
  'Từ thông giảm nhanh nhất lúc khung song song với đường sức, nên khi đó suất điện động lớn nhất.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Khung quay từ vị trí vuông góc với đường sức tới vị trí song song trong 5 ms. Tính giá trị trung bình của suất điện động.',
  { mau: [['Từ thông lúc đầu', '*S* = 0.1 · 0.2 = 0.02 m², *Φ*_{m} = 0.4 · 0.02 = 0.008 Wb', 'Đổi cm ra m trước khi nhân.'], ['Từ thông thay đổi bao nhiêu', 'Δ*φ* = 0 − 0.008 = −0.008 Wb', 'Từ thông giảm nên Δ*φ* âm.'], ['Suất điện động trung bình', '*e*_{tb} = −100 · [[−0.008|0.005]] = 160 V', 'Đổi 5 ms = 0.005 s.']] },
  { h: 'Chỗ dễ nhầm' }, 'Khi quay đều, khung có suất điện động lớn nhất ở vị trí nào?', { doi: [{ khung: [6, 8, 328, 168], hinh: nham(0), t: 'Khung song song với đường sức: từ thông bằng 0 nhưng đang thay đổi nhanh nhất.' }, { khung: [6, 8, 328, 168], hinh: nham(1), t: 'Khung vuông góc với đường sức: từ thông lớn nhất, vừa ngừng tăng và sắp giảm, nên suất điện động bằng 0.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c7-b1' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c7', ct: '{n:*Φ*_{m}} = {n:*B*} · *S*', khi: ['*Φ*_{m}: từ thông lớn nhất qua một vòng dây (Wb). *B*: từ cảm (T). *S*: diện tích của một vòng dây (m²).', 'Dùng khi vòng dây vuông góc với đường sức và từ trường đều.'] },
  { mon: 'ee2011', chuong: 'c7', ct: '{v:*e*_{tb}} = −*N* · [[{n:Δ*φ*}|Δ*t*]]', khi: ['*e*_{tb}: giá trị trung bình của suất điện động (V). *N*: số vòng dây. Δ*φ*: từ thông qua một vòng dây lúc sau trừ lúc đầu (Wb). Δ*t*: khoảng thời gian (s).', 'Dùng khi từ thông chỉ tăng hoặc chỉ giảm trong khoảng thời gian đó.'] });
})();
