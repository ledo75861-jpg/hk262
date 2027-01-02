(() => {
const ee = HK.ee, f = HK.f, T = 2 * Math.PI, sn = u => Math.sin(T * u);
const K = .07, ra = u => Math.max(0, sn(2 * u) - K), G = { x: 336, w: 230 };
const song = { so: '2.1', chuThich: 'Điện áp của nguồn và điện áp của đèn theo thời gian.', khung: [0, 0, 600, 310], p0: { u: 0 }, ve(b, p) {
  const s = sn(2 * p.u); ee.motD(b, { x: 74, y: 82, w: 156, h: 150, i: Math.max(0, s - K), s: ra(p.u) }); b.chu(36, 164, '*v*_{i}', { a: 'phai', c: 'v' }).chu(284, 164, '*v*_{o}', { c: 'v' });
  const dau = (x, d) => b.chu(x, 120, d > 0 ? '+' : '−', { a: 'giua', c: 'v' }).chu(x, 212, d > 0 ? '−' : '+', { a: 'giua', c: 'v' }); if (Math.abs(s) > .03) dau(50, s); if (ra(p.u) > 0) dau(262, 1);
  ee.doThi(b, { ...G, y: 84, h: 50, ham: u => sn(2 * u), toi: p.u, ten: '*v*_{i}' }); ee.doThi(b, { ...G, y: 232, h: 50, ham: ra, toi: p.u, ten: '*v*_{o}' });
  for (const a of [0, .5]) { const z = Math.min(p.u, a + .25); if (z > a + .01) { let d = ''; for (let i = 0; i <= 30; i++) { const u = a + (z - a) * i / 30; d += `${i ? 'L' : 'M'}${f(G.x + G.w * u)} ${f(232 - 50 * sn(2 * u))}`; } b.duong(d, { c: 'mut', w: 1.4, da: '4 4' }); if (!a) b.chu(G.x + 48, 172, 'kém *v*_{i} 0.7 V', { c: 'mut', o: Math.min(1, z * 8) }); } }
  if (p.u > .01) b.duong(`M${f(G.x + G.w * p.u)} 30V286`, { c: 'mut', w: 1.2, da: '5 4' }); }, canh: [
  { ten: 'Nửa chu kỳ dương', chu: 'Khi điện áp của nguồn vượt qua 0.7 V thì diode dẫn, và điện áp của đèn bằng điện áp của nguồn trừ đi 0.7 V.', buoc: [[2600, { u: .2 }, 1]] },
  { ten: 'Nửa chu kỳ âm', chu: 'Nguồn đổi cực nên diode không dẫn, điện áp của đèn bằng 0. Các chu kỳ sau lặp lại như vậy.', buoc: [[2600, { u: .45 }, 1], [3200, { u: 1 }, 1]], keo: { ten: 'Kéo để đổi thời điểm', k: 'u', min: 0, max: 1, buoc: .05, so: p => `<span>{v:${ra(p.u) > 0 ? 'Diode dẫn' : 'Diode tắt'}}</span>` } }] };
/* d: từ 0 (nửa hình sin) tới 1 (mức phẳng có cùng diện tích) */
const tb = { so: '2.2', chuThich: 'Điện áp của đèn trong một chu kỳ.', khung: [0, 0, 600, 256], p0: { d: 0 }, ve(b, p) {
  const x = 90, w = 420, y = 214, h = 160, m = 1 / Math.PI, n = 120; let d = `M${x} ${y}`, g = d; for (let i = 0; i <= n; i++) { const u = i / n, s = Math.max(0, sn(u)); d += `L${f(x + w * u)} ${f(y - h * (s + (m - s) * p.d))}`; g += `L${f(x + w * u)} ${f(y - h * s)}`; }
  b.duong(`${d}L${x + w} ${y}Z`, { f: 'vt', c: 'v', w: 3 }).duong(g, { c: 'mut', w: 1.5, da: '6 5', o: p.d }); b.ten(x, y + 8, x, 24, 'ink', 1.6, 10).ten(x, y, x + w + 30, y, 'ink', 1.6, 10).chu(x + 10, 36, '*v*_{o}', { c: 'v' }).chu(x + w + 30, y + 24, '*t*', { a: 'phai' }).chu(x - 10, y - h + 7, '*V*_{p}', { a: 'phai', c: 'v' }).chu(x + w + 12, y - h * m + 7, '*V*_{dc}', { c: 'v', o: p.d }).duong(`M${x} ${y - h}H${x + w / 4}`, { c: 'mut', w: 1.3, da: '5 4' }).kt(x, x + w, y + 24, 'một chu kỳ', { doc: 0, g: 88 }); }, canh: [
  { ten: 'Chia đều cho cả chu kỳ', chu: 'San phẳng phần diện tích dưới đường *v*_{o} ra cả chu kỳ, diện tích không đổi. Độ cao thu được chưa tới một phần ba {v:*V*_{p}}.', buoc: [[600, { d: 0 }], [2600, { d: 1 }]] }] };
const veRa = (b, x, y, w, h, muc) => { ee.doThi(b, { x, y, w, h, ham: u => Math.max(0, sn(2 * u) - K) / (1 - K), ten: '*v*_{o}' }); return b.duong(`M${x} ${f(y - h * muc)}H${x + w + 10}`, { c: 'ink', w: 2.5, da: '8 5' }); };
const nham = sai => b => { const x = 24, y = 140, w = 220, h = 86, m = sai ? 1 : .318; veRa(b, x, y, w, h, m); b.chu(x + w + 16, y - h * m + 7, sai ? '9.3 V' : '2.96 V', {}); };
HK.bai['ee2011-c9-b2'] = { mon: 'ee2011', ten: 'Giá trị trung bình sau khi chỉnh lưu', phut: 6, moi: ['biên độ', 'chỉnh lưu nửa chu kỳ', 'giá trị trung bình'], khoi: [
  'Trong mạch gồm pin, diode và bóng đèn ở bài trước, ta thay pin bằng nguồn xoay chiều. Hai cực của nguồn đổi dấu liên tục, nhưng dòng điện qua bóng đèn vẫn chỉ có một chiều.',
  'Gọi {v:*v*_{i}} là điện áp vào, lấy từ nguồn, {v:*v*_{o}} là điện áp ra, đặt giữa hai đầu đèn. Điện áp {v:*v*_{i}} dương khi đầu trên của nguồn là cực dương.', { hinh: song },
  'Mạch này biến dòng điện xoay chiều thành dòng điện một chiều và chỉ dùng một nửa của mỗi chu kỳ, nên gọi là mạch **chỉnh lưu nửa chu kỳ**.',
  'Nguồn có **biên độ**, tức là giá trị lớn nhất của {v:*v*_{i}}, bằng {v:*V*_{m}} = 10 V. Đèn có điện trở 100 Ω, diode làm bằng silic. Điện áp của đèn thay đổi liên tục, vậy giá trị trung bình của {v:*v*_{o}} trong một chu kỳ là bao nhiêu?',
  { h: 'Điện áp lớn nhất của đèn' },
  'Lúc nguồn đạt giá trị lớn nhất, diode đang dẫn nên điện áp giữa hai đầu diode là 0.7 V.',
  { ct: '{v:*V*_{p}} = {v:*V*_{m}} − 0.7', khi: ['{v:*V*_{p}}: giá trị lớn nhất của điện áp giữa hai đầu đèn (V).', 'Dùng khi trên đường đi của dòng điện chỉ có một diode silic và {v:*V*_{m}} lớn hơn 0.7 V.'] },
  { h: 'Giá trị trung bình' }, { hinh: tb },
  'Độ cao đó là {v:giá trị trung bình *V*_{dc}} của {v:*v*_{o}}. Một điện áp không đổi bằng {v:*V*_{dc}} có diện tích dưới đồ thị trong một chu kỳ bằng đúng diện tích của {v:*v*_{o}}.',
  { ct: '{v:*V*_{dc}} = 0.318 · {v:*V*_{p}}', khi: ['Dùng cho mạch chỉnh lưu nửa chu kỳ, khi {v:*V*_{m}} lớn hơn 0.7 V nhiều lần. Số 0.318 là 1/π.'] },
  { them: 'Vì sao là 1/π', nd: ['Để tính gọn, ta coi *v*_{o} trong nửa chu kỳ dương là nửa hình sin có giá trị lớn nhất *V*_{p}. Gọi *θ* là góc pha của nguồn, một chu kỳ ứng với *θ* đi từ 0 tới 2π. Khi *θ* đi từ 0 tới π thì *v*_{o} = *V*_{p} · sin *θ*. Khi *θ* đi từ π tới 2π thì *v*_{o} = 0.', 'Diện tích dưới đồ thị là tích phân, tức là tổng diện tích của các dải hẹp cao *V*_{p} · sin *θ*, rộng d*θ*. Nguyên hàm của sin *θ* là −cos *θ*, nên diện tích bằng *V*_{p} · (−cos π + cos 0) = 2 · *V*_{p}.', 'Cả chu kỳ dài 2π, nên *V*_{dc} = [[2 · *V*_{p}|2π]] = [[*V*_{p}|π]] = 0.318 · *V*_{p}.', 'Trong thực tế, diode bắt đầu dẫn trễ hơn và ngừng dẫn sớm hơn một chút, vì điện áp của nguồn phải vượt qua 0.7 V. *V*_{m} càng lớn so với 0.7 V thì kết quả càng đúng.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính điện áp trung bình *V*_{dc} và dòng điện trung bình *I*_{dc} của đèn.',
  { mau: [['Điện áp lớn nhất của đèn', '*V*_{p} = 10 − 0.7 = 9.3 V', 'Dòng điện đi qua một diode silic.'], ['Điện áp trung bình', '*V*_{dc} = 0.318 · 9.3 = 2.96 V', 'Đây là mạch chỉnh lưu nửa chu kỳ.'], ['Dòng điện trung bình', '*I*_{dc} = [[2.96|100]] = 0.0296 A = 29.6 mA', 'Ở mọi thời điểm, dòng điện qua đèn bằng *v*_{o} chia cho điện trở, nên dòng điện trung bình bằng điện áp trung bình chia cho điện trở.']] },
  { h: 'Chỗ dễ nhầm' }, 'Điện áp trung bình của đèn bằng bao nhiêu?', { doi: [{ khung: [0, 0, 340, 172], hinh: nham(0), t: 'Tính trung bình cho cả chu kỳ: 0.318 · 9.3 = 2.96 V.' }, { khung: [0, 0, 340, 172], hinh: nham(1), t: 'Cách này lấy luôn giá trị lớn nhất 9.3 V. Đèn chỉ có điện áp này trong chốc lát, và suốt nửa chu kỳ âm thì điện áp của đèn bằng 0.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c9-b2' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c9', ct: '{v:*V*_{p}} = {v:*V*_{m}} − 0.7, {v:*V*_{dc}} = 0.318 · {v:*V*_{p}}, {m:*I*_{dc}} = [[{v:*V*_{dc}}|*R*]]', khi: ['*V*_{m}: biên độ của nguồn (V). *V*_{p}: điện áp lớn nhất của tải (V). *V*_{dc}, *I*_{dc}: điện áp và dòng điện trung bình của tải. *R*: điện trở của tải (Ω).', 'Dùng cho mạch chỉnh lưu nửa chu kỳ với một diode silic, khi *V*_{m} lớn hơn 0.7 V nhiều lần.'] });
})();
