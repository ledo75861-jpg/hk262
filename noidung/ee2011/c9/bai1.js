(() => {
const ee = HK.ee, f = HK.f, T = 2 * Math.PI, sn = u => Math.sin(T * u);
/* quạt: chưa có diode thì cánh lắc qua lắc lại, có diode thì chỉ quay một chiều. t tính bằng chu kỳ, diode mắc vào lúc t = 2.75 */
const A = 75, goc = t => t <= 2.75 ? A * (1 - Math.cos(T * t)) : t < 3 ? A : A * (1 + 2 * Math.floor(t - 3)) + A * ((t - 3) % 1 < .5 ? 1 - Math.cos(T * (t - 3)) : 2);
const quat = { so: '9.1', chuThich: 'Một quạt nhỏ nối với nguồn đổi chiều chậm.', khung: [0, 0, 600, 262], p0: { t: 0, d: 0 }, ve(b, p) { const s = sn(p.t); ee.motD(b, { x: 180, y: 66, w: 240, h: 160, tai: 'quat', a: goc(p.t), d: p.d, i: p.t > 2.75 ? Math.max(0, s) : s }); b.chu(142, 153, 'Nguồn', { a: 'phai' }).chu(474, 153, 'Quạt').chu(300, 112, 'Diode', { a: 'giua', o: p.d }); }, canh: [
  { ten: 'Nối thẳng', chu: 'Dòng điện *i* đổi chiều liên tục. Cánh quạt lắc tới rồi lắc lui, không quay được vòng nào.', buoc: [[5200, { t: 2.75 }, 1]] },
  { ten: 'Mắc thêm một diode', chu: 'Dòng điện chỉ còn chạy một chiều, từng đợt một. Cánh quạt quay theo một chiều.', buoc: [[700, { d: 1 }], [6400, { t: 6.25 }, 1]] }] };
/* hai chiều của diode */
const hai = { so: '9.2', chuThich: 'Cùng một diode, hai cách nối pin.', khung: [0, 0, 600, 262], p0: { g: 0, s: 0, n: 0 }, ve(b, p) { const q = Math.max(0, 1 - p.g / 40); ee.motD(b, { x: 180, y: 66, w: 240, h: 160, nguon: 'pin', tai: 'den', g: p.g, s: p.s * .7, i: p.s }); b.chu(146, 153, 'Pin', { a: 'phai' }).chu(474, 153, 'Đèn').chu(250, 110, 'anode', { a: 'giua' }).chu(352, 110, 'cathode', { a: 'giua' }); }, canh: [
  { ten: 'Cực dương của pin nối vào anode', chu: 'Dòng điện đi qua diode theo chiều mũi tên của ký hiệu. Đèn sáng.', buoc: [[900, { s: 1 }]] },
  { ten: 'Đảo pin lại', chu: 'Dòng điện muốn đi ngược mũi tên thì bị chặn. Đèn tắt, cả điện áp của pin nằm trên diode.', buoc: [[300, { s: 0 }], [1400, { g: 180 }]] }] };
/* ngưỡng 0.7 V: cột điện áp của nguồn chia thành phần trên diode và phần trên điện trở */
const vD = e => Math.min(e, .7), so1 = x => (Math.round(x * 10) / 10).toFixed(1);
const nguong = { so: '9.3', chuThich: 'Điện áp của nguồn chia cho diode và điện trở.', khung: [0, 0, 600, 270], p0: { e: 0 }, ve(b, p) {
  const i = Math.max(0, p.e - .7) / 2.3; ee.motD(b, { x: 92, y: 66, w: 180, h: 150, nguon: 'pin', i }); b.chu(292, 148, '*R*');
  const x = 400, y0 = 242, k = 66, d = vD(p.e) * k, r = p.e * k; b.hcn(x, y0 - d, 60, d, { f: 'vat', c: 'ink', w: 1.5 }).hcn(x, y0 - r, 60, r - d, { f: 'vt', c: 'ink', w: 1.5 }).duong(`M${x - 24} ${y0}H${x + 84}`, { c: 'ink' }).duong(`M${x - 24} ${f(y0 - .7 * k)}H${x + 60}`, { c: 'mut', w: 1.4, da: '6 5' }).chu(x - 30, y0 - .7 * k + 7, '0.7 V', { a: 'phai' });
  b.chu(x + 72, y0 - d / 2 + 7, 'trên diode', { o: Math.min(1, d / 30) }).chu(x + 72, y0 - (r + d) / 2 + 7, 'trên *R*', { o: Math.min(1, (r - d) / 30) }); }, canh: [
  { ten: 'Dưới 0.7 V', chu: 'Dòng điện vẫn bằng 0, dù pin đã nối đúng chiều. Cả điện áp của nguồn nằm trên diode.', buoc: [[2000, { e: .55 }]] },
  { ten: 'Trên 0.7 V', chu: 'Dòng điện bắt đầu chạy. Điện áp trên diode dừng ở khoảng 0.7 V, phần còn lại nằm trên điện trở.', buoc: [[2600, { e: 3 }]], keo: { ten: 'Kéo để đổi nguồn', k: 'e', min: 0, max: 3, buoc: .1, so: p => `<span>{v:${so1(p.e)} V}</span>` } }] };
/* tín hiệu vào và ra, cùng trục thời gian */
const K = .07, ra = u => Math.max(0, sn(2 * u) - K), G = { x: 336, w: 230 };
const song = { so: '9.4', chuThich: 'Điện áp vào và điện áp ra, cùng trục thời gian.', khung: [0, 0, 600, 310], p0: { u: 0 }, ve(b, p) {
  const s = sn(2 * p.u); ee.motD(b, { x: 74, y: 82, w: 156, h: 150, i: Math.max(0, s - K) }); b.chu(40, 164, '*v*_{i}', { a: 'phai', c: 'v' }).chu(250, 164, '*v*_{o}', { c: 'v' });
  const dau = (x, d) => b.chu(x, 120, d > 0 ? '+' : '−', { a: 'giua', c: 'v' }).chu(x, 212, d > 0 ? '−' : '+', { a: 'giua', c: 'v' }); if (Math.abs(s) > .03) dau(50, s); if (ra(p.u) > 0) dau(254, 1);
  ee.doThi(b, { ...G, y: 84, h: 50, ham: u => sn(2 * u), toi: p.u, ten: '*v*_{i}' }); ee.doThi(b, { ...G, y: 232, h: 50, ham: ra, toi: p.u, ten: '*v*_{o}' });
  /* nét đứt ở đồ thị ra: nửa dương của điện áp vào, để thấy phần 0.7 V bị mất */
  for (const a of [0, .5]) { const z = Math.min(p.u, a + .25); if (z > a + .01) { let d = ''; for (let i = 0; i <= 30; i++) { const u = a + (z - a) * i / 30; d += `${i ? 'L' : 'M'}${f(G.x + G.w * u)} ${f(232 - 50 * sn(2 * u))}`; } b.duong(d, { c: 'mut', w: 1.4, da: '4 4' }); } }
  if (p.u > .01) b.duong(`M${f(G.x + G.w * p.u)} 30V286`, { c: 'mut', w: 1.2, da: '5 4' }); }, canh: [
  { ten: 'Nửa chu kỳ đầu', chu: 'Đầu trên của nguồn dương. Qua khỏi 0.7 V thì diode dẫn, và điện áp ra bằng điện áp vào trừ đi 0.7 V. Nét đứt là điện áp vào.', buoc: [[2600, { u: .2 }, 1]] },
  { ten: 'Nửa chu kỳ sau', chu: 'Đầu trên của nguồn âm, diode tắt. Không có dòng qua *R* nên điện áp ra bằng 0.', buoc: [[2600, { u: .45 }, 1]] },
  { ten: 'Các chu kỳ tiếp theo', chu: 'Nửa dương nào cũng đi qua, nửa âm nào cũng bị cắt.', buoc: [[3600, { u: 1 }, 1]], keo: { ten: 'Kéo để dời thời điểm', k: 'u', min: 0, max: 1, buoc: .05, so: p => `<span>{v:${ra(p.u) > 0 ? 'Diode dẫn' : 'Diode tắt'}}</span>` } }] };
/* trung bình: dàn đều phần diện tích dưới đường ra một chu kỳ. d: từ 0 (bướu) tới 1 (mức phẳng) */
const tb = { so: '9.5', chuThich: 'Dàn đều điện áp ra trong một chu kỳ.', khung: [0, 0, 600, 250], p0: { d: 0 }, ve(b, p) {
  const x = 90, w = 420, y = 214, h = 160, m = 1 / Math.PI, n = 120; let d = `M${x} ${y}`, g = d; for (let i = 0; i <= n; i++) { const u = i / n, s = Math.max(0, sn(u)); d += `L${f(x + w * u)} ${f(y - h * (s + (m - s) * p.d))}`; g += `L${f(x + w * u)} ${f(y - h * s)}`; }
  b.duong(`${d}L${x + w} ${y}Z`, { f: 'vt', c: 'v', w: 3 }).duong(g, { c: 'mut', w: 1.5, da: '6 5', o: p.d }); b.ten(x, y + 8, x, 24, 'ink', 1.6, 10).ten(x, y, x + w + 30, y, 'ink', 1.6, 10).chu(x + 10, 36, '*v*_{o}', { c: 'v' }).chu(x + w + 30, y + 24, '*t*', { a: 'phai' }).chu(x - 10, y - h + 7, '*V*_{p}', { a: 'phai', c: 'v' }).chu(x + w + 12, y - h * m + 7, '*V*_{dc}', { c: 'v', o: p.d }); }, canh: [
  { ten: 'San phần cao sang phần trống', chu: 'Diện tích tô giữ nguyên, chỉ dàn đều ra cả chu kỳ. Mức phẳng thu được cao chưa tới một phần ba đỉnh.', buoc: [[600, { d: 0 }], [2600, { d: 1 }]] }] };
ee.diodeDe = (b, o) => { ee.motD(b, { x: 180, y: 66, w: 240, h: 150 }); b.chu(144, 148, o.Vm, { a: 'phai', c: 'v' }).chu(444, 148, o.R).chu(300, 34, 'Diode silic', { a: 'giua' }); };
const de = { so: '9.6', chuThich: 'Nguồn xoay chiều, diode và tải.', khung: [0, 0, 600, 244], p0: {}, ve(b) { ee.diodeDe(b, { Vm: '*V*_{m} = 10 V', R: '*R* = 100 Ω' }); } };
const veRa = (b, x, y, w, h, muc, ten, c) => { ee.doThi(b, { x, y, w, h, ham: u => Math.max(0, sn(2 * u) - K) / (1 - K), ten: '*v*_{o}' }); return b.duong(`M${x} ${f(y - h * muc)}H${x + w + 10}`, { c, w: 2.5, da: '8 5' }); };
const ket = { so: '9.7', chuThich: 'Điện áp trên tải và giá trị trung bình.', khung: [0, 0, 600, 220], p0: {}, ve(b) { const x = 90, y = 186, w = 400, h = 130; b.duong(`M${x} ${y - h}H${x + w * .625}`, { c: 'mut', w: 1.3, da: '5 4' }); veRa(b, x, y, w, h, .318, '', 'ink'); b.chu(x - 10, y - h + 7, '9.3 V', { a: 'phai', c: 'v' }).chu(x + w + 16, y - h * .318 + 7, '2.96 V', {}); } };
const nham = sai => b => { const x = 24, y = 140, w = 220, h = 86; veRa(b, x, y, w, h, sai ? 1 : .318, '', 'ink'); b.chu(x + w + 16, y - h * (sai ? 1 : .318) + 7, sai ? '9.3 V' : '2.96 V', {}); };
HK.bai['ee2011-c9-b1'] = { mon: 'ee2011', ten: 'Diode biến dòng hai chiều thành một chiều', phut: 9, khoi: [
  'Nối một quạt nhỏ chạy pin với nguồn đổi chiều chậm thì cánh quạt chỉ lắc qua lắc lại. Mắc thêm một linh kiện nhỏ gọi là diode thì cánh quạt quay được một chiều.', { hinh: quat },
  'Diode đã làm gì với dòng điện?',
  { h: 'Diode chỉ cho dòng điện qua một chiều' },
  'Thay nguồn đổi chiều bằng một cục pin để xét từng chiều một.', { hinh: hai },
  '**Diode** là linh kiện cho dòng điện đi từ đầu **anode** sang đầu **cathode**, và chặn chiều ngược lại. Lúc cho dòng qua thì nói diode **dẫn**, lúc chặn thì nói diode **tắt**.',
  { h: 'Diode cần 0.7 V mới dẫn' },
  'Nối đúng chiều rồi thì điện áp nhỏ tới đâu diode cũng dẫn? Ta tăng dần điện áp của nguồn từ 0.', { hinh: nguong },
  'Mức 0.7 V là của diode làm bằng silic, loại hay dùng nhất. Khi diode đã dẫn, dòng điện tăng nhiều thì điện áp trên diode chỉ đổi rất ít, nên vẫn coi như 0.7 V.',
  { h: 'Điện áp trước và sau diode' },
  'Lắp lại nguồn đổi chiều, còn gọi là nguồn **xoay chiều**. Mỗi lượt điện áp đi hết nửa dương rồi nửa âm gọi là một **chu kỳ**.', 'Vật nhận điện gọi là **tải**. Ta thay quạt bằng tải *R* cho dễ tính. {v:*v*_{i}} là điện áp vào, lấy từ nguồn. {v:*v*_{o}} là điện áp ra, đặt trên tải. Điện áp dương khi đầu trên cao hơn đầu dưới.', { hinh: song },
  'Biến dòng điện đổi chiều thành dòng điện một chiều gọi là **chỉnh lưu**. Mạch này chỉ giữ lại một nửa của mỗi chu kỳ, nên gọi là **chỉnh lưu nửa chu kỳ**.',
  { ct: '{v:*V*_{p}} = {v:*V*_{m}} − 0.7', khi: ['{v:*V*_{m}}: mức cao nhất của điện áp vào, gọi là **biên độ** (V). {v:*V*_{p}}: mức cao nhất của điện áp ra, gọi là **đỉnh** (V).', 'Dùng khi dòng điện đi qua một diode silic và {v:*V*_{m}} lớn hơn 0.7 V.'] },
  { h: 'Điện áp ra bằng bao nhiêu vôn một chiều' },
  'Điện áp ra lúc cao lúc bằng 0, nên cần một con số chung cho cả chu kỳ.', { hinh: tb },
  'Mức phẳng đó gọi là {v:giá trị trung bình *V*_{dc}} của điện áp ra. Đỉnh càng cao thì giá trị trung bình càng lớn.',
  { ct: '{v:*V*_{dc}} = 0.318 · {v:*V*_{p}}', khi: ['0.318 là 1/π, lấy từ diện tích của nửa hình sin.', 'Dùng cho chỉnh lưu nửa chu kỳ, khi {v:*V*_{m}} lớn hơn 0.7 V nhiều lần.'] },
  { them: 'Vì sao là 1/π', nd: ['Trong nửa chu kỳ đầu, *v*_{o} = *V*_{p} · sin *θ*, với *θ* chạy từ 0 tới π. Trong nửa chu kỳ sau, *v*_{o} = 0.', 'Diện tích dưới đường cong là tích phân, tức là cộng hết các dải hẹp cao *V*_{p} · sin *θ*, rộng d*θ*. Nguyên hàm của sin *θ* là −cos *θ*, nên diện tích bằng *V*_{p} · (−cos π + cos 0) = 2 · *V*_{p}.', 'Cả chu kỳ dài 2π. Dàn đều thì *V*_{dc} = [[2 · *V*_{p}|2π]] = [[*V*_{p}|π]] = 0.318 · *V*_{p}.', 'Cách tính này coi diode dẫn trọn nửa chu kỳ. Thật ra diode dẫn trễ hơn một chút, nên *V*_{m} càng lớn so với 0.7 V thì càng đúng.'] }, { moc: 1 },
  { h: 'Đề bài' },
  'Nguồn xoay chiều có biên độ {v:*V*_{m} = 10 V} nối với tải *R* = 100 Ω qua một diode silic.', { hinh: de },
  { h: 'Bài mẫu' }, 'Tính điện áp trung bình *V*_{dc} và dòng điện trung bình *I*_{dc} trên tải.',
  { mau: [['Đỉnh của điện áp ra', '*V*_{p} = 10 − 0.7 = 9.3 V', 'Dòng điện đi qua một diode silic.'], ['Điện áp trung bình', '*V*_{dc} = 0.318 · 9.3 = 2.96 V', 'Chỉnh lưu nửa chu kỳ.'], ['Dòng điện trung bình', '*I*_{dc} = [[2.96|100]] = 0.0296 A = 29.6 mA', 'Lúc nào dòng qua tải cũng bằng *v*_{o} chia *R*, nên giá trị trung bình cũng chia *R*. 1 A = 1000 mA.']] }, { hinh: ket },
  { h: 'Chỗ dễ nhầm' }, 'Điện áp trung bình trên tải bằng bao nhiêu?', { doi: [{ khung: [0, 0, 340, 172], hinh: nham(0), t: 'Dàn đều cả chu kỳ: 0.318 · 9.3 = 2.96 V.' }, { khung: [0, 0, 340, 172], hinh: nham(1), t: 'Lấy luôn đỉnh 9.3 V. Điện áp ra chỉ chạm 9.3 V trong chốc lát, và bằng 0 suốt nửa chu kỳ.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c9-b1' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c9', ct: '{v:*V*_{p}} = {v:*V*_{m}} − 0.7, {v:*V*_{dc}} = 0.318 · {v:*V*_{p}}, {m:*I*_{dc}} = [[{v:*V*_{dc}}|*R*]]', khi: ['*V*_{m}: biên độ của nguồn (V). *V*_{p}: đỉnh của điện áp ra (V). *V*_{dc}, *I*_{dc}: điện áp và dòng điện trung bình trên tải.', 'Dùng cho chỉnh lưu nửa chu kỳ với một diode silic, khi *V*_{m} lớn hơn 0.7 V nhiều lần.'] });
})();
