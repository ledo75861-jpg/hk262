(() => {
const ee = HK.ee, f = HK.f, H = Math.PI / 2;
const mo = { so: '1.1', chuThich: 'Khung dây nối với một bóng đèn.', khung: [0, 0, 600, 348], p0: { g: 30, s: 0, q: 0 }, ve(b, p) { ee.khung(b, { cx: 300, cy: 150, g: p.g, s: p.s, q: p.q, ds: 0 }); b.chu(300, 287, 'Bóng đèn').chu(150, 28, 'Nam châm', { a: 'giua' }); }, canh: [
  { ten: 'Quay khung', chu: 'Đèn chỉ sáng trong lúc khung đang quay.', buoc: [[400, { q: 1 }], [500, { g: 60, s: 1 }, 1], [3200, { g: 1110 }, 1], [500, { g: 1140, s: 0 }, 1], [300, { q: 0 }]] }] };
const thong = { so: '1.2', chuThich: 'Đường sức từ đi từ cực N sang cực S.', khung: [0, 0, 600, 262], p0: { g: 0, ds: .5 }, ve(b, p) { ee.khung(b, { cx: 300, cy: 134, g: p.g, ds: p.ds, den: 0 }); }, canh: [
  { ten: 'Khung vuông góc với đường sức', chu: 'Số đường sức xuyên qua khung là nhiều nhất.', buoc: [[1000, { ds: 1 }]] },
  { ten: 'Khung quay tới vị trí song song', chu: 'Nhìn dọc theo đường sức thì khung nghiêng trông hẹp hơn, nên ít đường sức xuyên qua khung hơn. Khi khung song song với đường sức thì không còn đường nào xuyên qua.', buoc: [[2600, { g: 90 }]], keo: { ten: 'Kéo để quay khung', k: 'g', min: 0, max: 90, buoc: 5, so: p => `<span>{n:*φ* = ${(Math.cos(p.g * Math.PI / 180) * .01).toFixed(4)} Wb}</span>` } }] };
/* đứng yên trong phần đầu, rồi quay một phần tư vòng */
const Y = .35, v = u => Math.max(0, (u - Y) / (1 - Y)), G = { x: 352, w: 214 };
const sdd = { so: '1.3', chuThich: 'Từ thông và sức điện động của khung theo thời gian.', khung: [0, 0, 600, 262], p0: { u: 0 }, ve(b, p) {
  ee.khung(b, { cx: 164, cy: 138, k: .62, g: 90 * v(p.u), den: 0, q: p.u > Y ? 1 : 0 });
  ee.doThi(b, { ...G, y: 112, h: 66, ham: u => Math.cos(H * v(u)), toi: p.u, c: 'n', nen: 'nt', ten: '*φ*', duoi: 6 }); ee.doThi(b, { ...G, y: 232, h: 66, ham: u => Math.sin(H * v(u)), toi: p.u, ten: '*e*', duoi: 6 });
  const x = G.x + G.w * p.u; if (p.u > .01) b.duong(`M${f(x)} 30V232`, { c: 'mut', w: 1.2, da: '5 4' }); }, canh: [
  { ten: 'Khung đứng yên', chu: 'Từ thông đang lớn nhất nhưng không thay đổi, nên khung không có điện áp và đèn không sáng.', buoc: [[1600, { u: Y }, 1]] },
  { ten: 'Khung quay một phần tư vòng', chu: 'Từ thông giảm dần về 0, và trong lúc đó khung có điện áp. Gần tới vị trí song song với đường sức, từ thông giảm nhanh nhất nên điện áp lớn nhất.', buoc: [[3600, { u: 1 }, 1]], keo: { ten: 'Kéo để đổi thời điểm', k: 'u', min: 0, max: 1, buoc: .05, so: p => `<span>{v:${p.u > Y ? 'Khung đang quay' : 'Khung đứng yên'}}</span>` } }] };
const nham = sai => b => { ee.khung(b, { cx: 170, cy: 92, k: .62, g: sai ? 0 : 90, den: 0, n: 5 }); };
HK.bai['ee2011-c7-b1'] = { mon: 'ee2011', ten: 'Vì sao khung dây quay mới có điện áp', phut: 6, moi: ['từ cảm', 'từ thông', 'sức điện động'], khoi: [
  'Quay một khung dây giữa hai cực nam châm thì bóng đèn nối với khung sáng lên, dù trong mạch không có ắc quy.', { hinh: mo },
  'Khung có 100 vòng dây, mỗi vòng rộng 10 cm, dài 20 cm. Từ trường giữa hai cực nam châm không thay đổi. Vậy khi khung quay, đại lượng nào thay đổi và làm khung có điện áp?',
  { h: 'Từ thông qua khung' },
  'Độ mạnh của từ trường tại một điểm gọi là {n:từ cảm *B*}, đơn vị là tesla (T). Ở đây, {n:*B*} = 0.5 T.',
  'Lượng đường sức xuyên qua một vòng dây gọi là {n:từ thông *φ*}, đơn vị là vêbe (Wb). Từ trường càng mạnh và vòng dây càng rộng thì từ thông càng lớn.', { hinh: thong },
    { ct: '{n:*Φ*_{m}} = {n:*B*} · *S*', khi: ['{n:*Φ*_{m}}: giá trị lớn nhất của {n:*φ*} (Wb). *S*: diện tích của một vòng dây (m²).', 'Dùng khi vòng dây vuông góc với đường sức và từ trường đều.'] },
  { h: 'Từ thông thay đổi thì sinh ra điện áp' },
  'Giữ khung đứng yên ở vị trí có từ thông lớn nhất thì đèn có sáng không?', { hinh: sdd },
  'Điện áp sinh ra do từ thông thay đổi gọi là {v:sức điện động *e*}, đơn vị là vôn. Từ thông thay đổi 1 Wb trong mỗi giây thì mỗi vòng dây có sức điện động 1 V. Các vòng dây nối tiếp nhau nên sức điện động của các vòng cộng lại.',
  { ct: '{v:*e*_{tb}} = *N* · [[{n:Δ*φ*}|Δ*t*]]', khi: ['{v:*e*_{tb}}: độ lớn trung bình của sức điện động trong khoảng thời gian Δ*t* (s). *N*: số vòng dây. {n:Δ*φ*}: độ thay đổi của từ thông qua một vòng dây (Wb).', 'Dùng khi từ thông chỉ tăng hoặc chỉ giảm trong khoảng thời gian đó.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Khung quay từ vị trí vuông góc với đường sức tới vị trí song song với đường sức trong 5 ms. Tính độ lớn trung bình của sức điện động.',
  { mau: [['Từ thông lúc đầu', '*S* = 0.1 · 0.2 = 0.02 m², *Φ*_{m} = 0.5 · 0.02 = 0.01 Wb', 'Khung vuông góc với đường sức nên từ thông lớn nhất. Cần đổi cm ra m trước khi nhân.'], ['Từ thông thay đổi bao nhiêu', 'Δ*φ* = 0.01 − 0 = 0.01 Wb', 'Khung song song với đường sức thì từ thông bằng 0.'], ['Sức điện động trung bình', '*e*_{tb} = 100 · [[0.01|0.005]] = 200 V', 'Khung có 100 vòng dây, và 5 ms = 0.005 s.']] },
  { h: 'Chỗ dễ nhầm' }, 'Khung đang quay đều. Ở vị trí nào thì sức điện động của khung lớn nhất?', { doi: [{ khung: [0, 0, 340, 176], hinh: nham(0), t: 'Khung song song với đường sức. Từ thông bằng 0 nhưng đang thay đổi nhanh nhất.' }, { khung: [0, 0, 340, 176], hinh: nham(1), t: 'Khung vuông góc với đường sức. Từ thông lớn nhất, nhưng đúng lúc đó từ thông không tăng cũng không giảm nên sức điện động bằng 0.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c7-b1' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c7', ct: '{n:*Φ*_{m}} = {n:*B*} · *S*', khi: ['*Φ*_{m}: từ thông lớn nhất qua một vòng dây (Wb). *B*: từ cảm (T). *S*: diện tích của một vòng dây (m²).', 'Dùng khi vòng dây vuông góc với đường sức và từ trường đều.'] },
  { mon: 'ee2011', chuong: 'c7', ct: '{v:*e*_{tb}} = *N* · [[{n:Δ*φ*}|Δ*t*]]', khi: ['*e*_{tb}: độ lớn trung bình của sức điện động (V). *N*: số vòng dây. Δ*φ*: từ thông qua một vòng dây thay đổi bao nhiêu (Wb) trong thời gian Δ*t* (s).', 'Dùng khi từ thông chỉ tăng hoặc chỉ giảm trong khoảng thời gian đó.'] });
})();
