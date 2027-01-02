(() => {
const { he, duong, truc, moc, cham } = HK.dt, f = HK.f, so = v => v.toFixed(4);
/* bức tường rộng 4 m dưới mái vòm y = 4e^(−x²/8), x đo từ giữa tường, đơn vị mét. Hai phương cùng tỉ lệ nên tường giữ đúng hình */
const mai = x => 4 * Math.exp(-x * x / 8), DUNG = 13.68999027;
const mu = s => `<sup>${s}</sup>`, tp = (a, b) => `<span style="font-size:1.45em;line-height:0;vertical-align:-.12em">∫</span><span class="mu"><sup>${b}</sup><sub>${a}</sub></span> `, HAM = `4*e*${mu('−*x*²/8')}`;
const W = he(-2, 2, 40, 360, 336, 80);
const mien = (g, h, u, v) => `${duong(g, h, u, v)}L${f(g.X(v))} ${g.oy}L${f(g.X(u))} ${g.oy}Z`;
const tuong = (b, g = W, mo = 'vat2') => b.duong(mien(g, mai, -2, 2), { f: mo }).duong(`M${g.X(-2)} ${g.oy}V${g.Y(mai(-2))}M${g.X(2)} ${g.oy}V${g.Y(mai(2))}`, { c: 'ink', w: 2 });
const vom = (b, g = W) => b.duong(duong(g, mai, -2, 2), { c: 'v', w: 3 });
const cot = (b, g, x, y, c = 'm', o = 1, w = 3) => b.duong(`M${f(g.X(x))} ${g.oy}V${f(g.Y(y))}`, { c, w, o });
/* hình 1.1: hiện tượng, không ghi số */
const quet = { so: '1.1', chuThich: 'Chiều cao của tường đổi theo từng chỗ.', khung: [0, 0, 600, 346], p0: { x: -2 }, ve(b, p) {
  const g = he(-2, 2, 140, 460, 334, 80); tuong(b, g); b.duong(duong(g, mai, -2, 2), { c: 'ink', w: 2 }).duong(`M90 334H510`, { c: 'ink', w: 2 }); const x = g.X(p.x), y = g.Y(mai(p.x));
  b.ten(x, (y + 334) / 2, x, y, 'm', 4, 15).ten(x, (y + 334) / 2, x, 334, 'm', 4, 15); },
  canh: [{ ten: 'Dời thước từ trái sang phải', chu: 'Thước dài ra tới giữa tường rồi lại ngắn đi. Không có một chiều cao chung nào để nhân với bề rộng.', buoc: [[3600, { x: 2 }]], keo: { ten: 'Kéo để dời thước', k: 'x', min: -2, max: 2, buoc: .05, so: p => Math.abs(p.x) < .15 ? 'Giữa tường' : p.x < 0 ? 'Bên trái' : 'Bên phải' } }] };
/* hình 1.2: đề bài */
const de = { so: '1.2', chuThich: 'Bức tường đặt lên trục *x*, số 0 ở giữa.', khung: [0, 0, 600, 424], p0: {}, ve(b) {
  const g = he(-2, 2, 140, 460, 336, 80); tuong(b, g); vom(b, g); truc(b, g, 96, 520); [[-2, '−2'], [0, '0'], [2, '2']].forEach(([x, t]) => moc(b, g, x, t));
  cot(b, g, 1, mai(1)); b.chu(g.X(1) - 10, 210, '*y*', { a: 'phai', c: 'm' }).duong(`M${g.X(1)} 330v12`, { c: 'ink', w: 2 }).chu(g.X(1), 364, '*x*', { a: 'giua' }).chu(g.X(1.2) + 8, 52, '*y* = *f*(*x*)', { c: 'v' }).kt(140, 460, 402, '4 m', { g: 30, doc: 20 }); } };
/* chiều cao đường gấp khúc tại 9 mốc: c2, c4, c8 chạy từ 0 (chưa chia) tới 1 (đầu đoạn thẳng đã chạm mái) */
const gap = p => { const y = Array(9), m = k => -2 + k / 2; [0, 4, 8].forEach(k => { y[k] = mai(m(k)); }); [2, 6].forEach(k => { const d = (y[k - 2] + y[k + 2]) / 2; y[k] = d + (mai(m(k)) - d) * p.c4; }); [1, 3, 5, 7].forEach(k => { const d = (y[k - 1] + y[k + 1]) / 2; y[k] = d + (mai(m(k)) - d) * p.c8; }); return y.map((v, k) => [m(k), v]); };
const gapKhuc = (g, d) => 'M' + d.map(([x, y]) => `${f(g.X(x))} ${f(g.Y(y))}`).join('L');
const ho = (b, g, d, o = 1) => b.duong(`${duong(g, mai, -2, 2)}${gapKhuc(g, d.slice().reverse()).replace('M', 'L')}Z`, { f: 'e', o });
const than = (b, g, d) => b.duong(`${gapKhuc(g, d)}L${g.X(2)} ${g.oy}L${g.X(-2)} ${g.oy}Z`, { f: 'vt' });
/* hình 1.3: thay mái cong bằng hai đoạn thẳng */
const thay = { so: '1.3', chuThich: 'Hai hình thang thay cho bức tường.', khung: [0, 0, 600, 400], p0: { d: 0, to: 0, h: 0 }, ve(b, p) {
  const g = he(-2, 2, 140, 460, 336, 80), d = gap({ c4: 0, c8: 0 }), A = [g.X(-2), g.Y(mai(-2))], B = [g.X(0), g.Y(4)], C = [g.X(2), A[1]], u = Math.min(1, p.d * 2), v = Math.max(0, p.d * 2 - 1);
  tuong(b, g); if (p.h > .01) ho(b, g, d, p.h); if (p.to > .01) b.duong(`${gapKhuc(g, d)}L${g.X(2)} ${g.oy}L${g.X(-2)} ${g.oy}Z`, { f: 'vt', o: p.to });
  vom(b, g); truc(b, g, 96, 520); [[-2, '−2'], [0, '0'], [2, '2']].forEach(([x, t]) => moc(b, g, x, t));
  [[-2, '*y*_{0}', -12, 'phai'], [0, '*y*_{1}', 10], [2, '*y*_{2}', 12]].forEach(([x, t, dx, a]) => { cot(b, g, x, mai(x)); b.chu(g.X(x) + dx, 236, t, { c: 'm', a }); });
  if (p.d > 0) b.duong(`M${A}L${f(A[0] + (B[0] - A[0]) * u)} ${f(A[1] + (B[1] - A[1]) * u)}${v ? `L${f(B[0] + (C[0] - B[0]) * v)} ${f(B[1] + (C[1] - B[1]) * v)}` : ''}`, { c: 'ink', w: 2.5 });
  b.kt(140, 300, 388, '*h*', { g: 16, doc: 14, o: p.to }); if (p.h > .01) b.chi(520, 84, g.X(1.05), g.Y(3.36), 'Khe hở', { dx: -6, dy: -10, o: p.h }); },
  canh: [{ ten: 'Nối các đầu thước bằng đoạn thẳng', chu: 'Đo chiều cao ở hai mép và ở giữa, rồi nối ba đầu thước. Hai đoạn thẳng thay cho mái cong.', buoc: [[1800, { d: 1 }]] },
    { ten: 'Tính phần nằm dưới đoạn thẳng', chu: 'Mỗi phần tô xanh là một hình thang: hai cạnh đứng song song với nhau, cách nhau một khoảng *h*.', buoc: [[900, { to: 1 }]] },
    { ten: 'Phần còn thiếu', chu: 'Giữa mái và hai đoạn thẳng còn khe hở. Diện tích hai hình thang ít hơn diện tích tường đúng bằng phần này.', buoc: [[900, { h: 1 }]] }] };
/* hình 1.4: chia nhỏ dần */
const nho = { so: '1.4', chuThich: 'Khe hở nhỏ dần khi chia nhiều đoạn hơn.', khung: [0, 0, 600, 372], p0: { c4: 0, c8: 0 }, ve(b, p) {
  const d = gap(p), n = p.c8 > .5 ? 8 : p.c4 > .5 ? 4 : 2; let S = 0; for (let k = 0; k < 8; k++) S += .25 * (d[k][1] + d[k + 1][1]);
  tuong(b); ho(b, W, d); than(b, W, d); d.forEach(([x, y], k) => cot(b, W, x, y, 'm', k % 4 ? (k % 2 ? p.c8 : p.c4) : 1, 2.5)); b.duong(gapKhuc(W, d), { c: 'ink', w: 2 }); vom(b); truc(b, W, 16, 384); [[-2, '−2'], [0, '0'], [2, '2']].forEach(([x, t]) => moc(b, W, x, t));
  b.chu(430, 90, `Chia ${n} đoạn`).hcn(430, 117, 20, 20, { f: 'vt', c: 'none' }).chu(460, 134, 'Hình thang').chu(460, 162, `${S.toFixed(2)} m²`).hcn(430, 189, 20, 20, { f: 'e', c: 'none' }).chu(460, 206, 'Khe hở').chu(460, 234, `${(DUNG - S).toFixed(2)} m²`, { c: 'e' }); },
  canh: [{ ten: 'Từ 2 đoạn thành 4 đoạn', chu: 'Dựng thêm một thước ở giữa mỗi đoạn. Các nét nối nằm gần mái hơn, khe hở mỏng đi.', buoc: [[1900, { c4: 1 }]] }, { ten: 'Từ 4 đoạn thành 8 đoạn', chu: 'Làm thêm lần nữa thì khe hở khó nhìn thấy, nhưng vẫn còn vì mái vẫn cong.', buoc: [[1900, { c8: 1 }]] }] };
/* hình 1.5: tách rời bốn hình thang */
const tach = { so: '1.5', chuThich: 'Cạnh ở giữa thuộc hai hình thang.', khung: [0, 0, 600, 372], p0: { t: 0 }, ve(b, p) {
  const g = he(-2, 2, 152, 448, 330, 74); b.duong('M30 330H570', { c: 'ink', w: 2 });
  for (let k = 0; k < 4; k++) { const dx = (k - 1.5) * 42 * p.t, u = g.X(k - 2) + dx, v = g.X(k - 1) + dx, yu = g.Y(mai(k - 2)), yv = g.Y(mai(k - 1)); b.duong(`M${u} 330V${yu}L${v} ${yv}V330Z`, { f: 'vt', c: 'ink', w: 2 }); b.duong(`M${u} 330V${yu}M${v} 330V${yv}`, { c: 'm', w: 5 }); }
  for (let k = 0; k < 5; k++) b.chu(g.X(k - 2) + (k - 2) * 42 * p.t + [-14, -8, 0, 8, 14][k], g.Y(mai(k - 2)) - 12, `*y*_{${k}}`, { a: 'giua', c: 'm' });
  for (let k = 0; k < 4; k++) b.chu(g.X(k - 1.5) + (k - 1.5) * 42 * p.t, 358, '*h*', { a: 'giua' }); },
  canh: [{ ten: 'Tách bốn hình thang ra', chu: '*y*_{1}, *y*_{2}, *y*_{3} tách thành hai cạnh, mỗi bên một cạnh. *y*_{0} và *y*_{4} ở hai mép tường thì chỉ có một.', buoc: [[1900, { t: 1 }]] }] };
/* hình 1.6: một đoạn, độ cong đổi rồi chia đôi đoạn. c là độ cong, mái là một cung parabol */
const cong = { so: '1.6', chuThich: 'Khe hở trên một đoạn.', khung: [0, 0, 600, 262], p0: { c: .15, d: 0 }, ve(b, p) {
  const u = 130, v = 470, m = 300, g = 104 * p.c, y = x => 130 - 4 * g * (x - u) * (v - x) / (v - u) ** 2, ym = 130 - g * p.d, P = Array.from({ length: 61 }, (_, i) => u + (v - u) * i / 60), cg = P.map(x => `${f(x)} ${f(y(x))}`).join('L');
  b.duong(`M${u} 232V130L${m} ${ym}L${v} 130V232Z`, { f: 'vt' }).duong(`M${cg}L${m} ${ym}Z`, { f: 'e' }).duong(`M${cg}`, { c: 'v', w: 3 }).duong(`M${u} 130L${m} ${ym}L${v} 130`, { c: 'ink', w: 2 }).duong('M80 232H520', { c: 'ink', w: 2 }).duong(`M${u} 232V130M${v} 232V130`, { c: 'm', w: 3 }).duong(`M${m} 232V${ym}`, { c: 'm', w: 3, o: p.d });
  b.kt(u, v, 250, '', { g: 0, doc: 0, o: 0 }); },
  canh: [{ ten: 'Mái cong hơn', chu: 'Hai đầu thước đứng yên, mái cong lên nhiều hơn. Khe hở dày lên theo.', buoc: [[1800, { c: 1 }]], keo: { ten: 'Kéo để đổi độ cong', k: 'c', min: 0, max: 1, buoc: .05, so: p => p.c < .05 ? 'Thẳng' : p.c < .5 ? 'Cong ít' : 'Cong nhiều' } },
    { ten: 'Chia đôi đoạn', chu: 'Dựng thêm một thước ở giữa. Mỗi khe mới dày bằng một phần tư, rộng bằng một nửa khe cũ. Hai khe mới cộng lại chỉ bằng một phần tư diện tích khe cũ.', buoc: [[400, { c: 1 }], [1800, { d: 1 }]] }] };
/* hình 1.7: vòm thì thiếu, võng thì thừa */
const haiKieu = { so: '1.7', chuThich: '(a) Đồ thị cong như mái vòm, (b) đồ thị võng như dây treo.', khung: [0, 0, 600, 224], p0: {}, ve(b) {
  [[30, -1, '(a) Thiếu'], [330, 1, '(b) Thừa']].forEach(([u, s, t]) => { const v = u + 240, y0 = s < 0 ? 104 : 56, q = `M${u} ${y0}Q${u + 120} ${y0 + s * 120} ${v} ${y0}`; b.duong(`M${u} 180V${y0}H${v}V180Z`, { f: 'vt' }).duong(`${q}Z`, { f: 'e' }).duong(`M${u} ${y0}H${v}`, { c: 'ink', w: 2 }).duong(q, { c: 'v', w: 3 }).duong(`M${u} 180V${y0}M${v} 180V${y0}`, { c: 'm', w: 3 }).duong(`M${u - 20} 180H${v + 20}`, { c: 'ink', w: 2 }).chu(u + 120, 212, t, { a: 'giua' }); }); } };
/* chỗ dễ nhầm: mỗi y_k · h là một dải rộng h có thước ở chính giữa */
const Q = he(-2, 2, 50, 290, 232, 54), dai = sai => b => { for (let k = 0; k < 5; k++) { const x = k - 2, u = !sai && k === 0 ? x : x - .5, v = !sai && k === 4 ? x : x + .5, y = Q.Y(mai(x)); b.duong(`M${Q.X(u)} 232V${y}H${Q.X(v)}V232Z`, { f: 'vt', c: 'ink', w: 1.6 }); }
  if (sai) [[-2.5, -2], [2, 2.5]].forEach(([u, v]) => b.duong(`M${Q.X(u)} 232V${Q.Y(mai(2))}H${Q.X(v)}V232Z`, { f: 'sait', c: 'sai', w: 2 })); b.duong(duong(Q, mai, -2, 2), { c: 'v', w: 3 }).duong('M10 232H330', { c: 'ink', w: 2 }); for (let k = 0; k < 5; k++) { cot(b, Q, k - 2, mai(k - 2), 'm', 1, 2.5); b.chu(Q.X(k - 2), 258, `*y*_{${k}}`, { a: 'giua', c: 'm' }); } };
HK.bai['mt1009-c5-b2'] = { mon: 'mt1009', ten: 'Tính tích phân bằng hình thang', phut: 9, khoi: [
  'Bức tường dưới một mái vòm thì ở giữa cao, hai bên thấp. Muốn biết cần bao nhiêu sơn thì phải biết diện tích, mà bức tường này không thể lấy rộng nhân cao.', { hinh: quet },
  { h: 'Diện tích bức tường' }, `Tường rộng 4 m. Đặt số 0 ở giữa tường, bên trái là số âm, bên phải là số dương. Tại vị trí *x*, tường cao {v:*y* = *f*(*x*)} = ${HAM} mét. Tính diện tích cần sơn.`, { hinh: de },
  'Diện tích phần nằm giữa đồ thị của *f* và trục *x*, tính từ *x* = *a* tới *x* = *b*, chính là **tích phân** của *f* từ *a* tới *b*, khi *f* không âm. Với bức tường này:',
  { ct: `*I* = ${tp('−2', '2')}${HAM} d*x*`, khi: ['*I*: diện tích đúng của bức tường, tính bằng m².'] },
  `Cách quen thuộc là tìm nguyên hàm rồi thế hai đầu *a*, *b* vào. Nhưng nguyên hàm của ${HAM} không viết được bằng các hàm ta đã học. Có khi còn không có cả công thức của *f*, chỉ có vài chiều cao đo được. Vì vậy ta tìm một con số đủ gần.`,
  { h: 'Thay mái cong bằng đoạn thẳng' }, 'Hình có cạnh trên thẳng thì tính được diện tích. Chia bề rộng tường làm hai đoạn bằng nhau. Gọi {m:*y*_{0}}, {m:*y*_{1}}, {m:*y*_{2}} là chiều cao ở mép trái, ở giữa và ở mép phải.', { hinh: thay },
  'Hình thang thứ nhất có hai cạnh song song {m:*y*_{0}}, {m:*y*_{1}} và bề rộng *h*, nên diện tích bằng *h* · [[*y*_{0} + *y*_{1}|2]]. Chia nhiều đoạn hơn thì khe hở ra sao?', { hinh: nho },
  'Gọi *n* là số đoạn và *I*_{n} là tổng diện tích *n* hình thang. Để so sánh, chia 1000 đoạn bằng máy tính thì được *I* ≈ 13.6900 m².',
  { bang: { cot: ['*n*', '*I*_{n}', '{e:Khe hở}'], hang: [['2', '12.8522', '0.8378'], ['4', '13.4861', '0.2039'], ['8', '13.6393', '0.0507']] } },
  { h: 'Cộng các hình thang' }, 'Lấy bốn hình thang của *n* = 4, đánh số lại chiều cao từ trái sang phải là {m:*y*_{0}} tới {m:*y*_{4}}. Xem mỗi cạnh đứng được dùng mấy lần.', { hinh: tach },
  'Trong diện tích *h* · (*y*_{0} + *y*_{1})/2, mỗi cạnh đứng được chia 2. Cạnh ở giữa dùng hai lần nên thành trọn một cạnh, cạnh ở hai mép chỉ được một nửa.',
  { ct: '*I*_{n} = *h* · ([[{m:*y*_{0}}|2]] + {m:*y*_{1}} + {m:*y*_{2}} + … + {m:*y*_{n−1}} + [[{m:*y*_{n}}|2]])', khi: ['*h* = [[*b* − *a*|*n*]]: bề rộng mỗi đoạn, gọi là **bước chia**.', 'Chỗ chia gọi là **mốc**: *x*_{0} = *a*, rồi cứ cộng thêm *h* cho tới *x*_{n} = *b*. Chia *n* đoạn thì có *n* + 1 mốc.', '*y*_{k} = *f*(*x*_{k}): giá trị của *f* tại mốc *x*_{k}. Đề cho bảng số đo thì lấy thẳng trong bảng.', 'Dùng khi *f* liên tục trên [*a*, *b*] và các mốc **cách đều**. Mốc không cách đều thì tính riêng từng hình thang rồi cộng.'] },
  'Cách tính này gọi là **công thức hình thang mở rộng**.', { moc: 1 },
  { h: 'Kết quả lệch bao nhiêu' }, 'Lúc làm bài ta không biết *I*, nên không tính thẳng khe hở được. Điều gì làm khe hở lớn lên? Xét một đoạn có mái là cung parabol.', { hinh: cong },
  'Đồ thị cong nhiều hay ít tại một chỗ thể hiện ở độ lớn của đạo hàm cấp hai: |*f*″\u2060(*x*)| lớn thì đồ thị cong gắt, bằng 0 ở mọi chỗ thì đồ thị thẳng.',
  'Mức lệch lớn nhất có thể có giữa *I*_{n} và *I* gọi là {e:sai số *Δ*_{n}}.',
  { ct: '{e:*Δ*_{n}} = [[(*b* − *a*) · *h*² · *M*_{2}|12]]', khi: ['*M*_{2}: giá trị lớn nhất của |*f*″\u2060(*x*)| trên [*a*, *b*], lấy ở chỗ đồ thị cong nhất.', 'Dùng khi *f*″ liên tục trên [*a*, *b*]. Sai số làm tròn lên.', 'Tăng số đoạn gấp đôi thì *h* còn một nửa, *h*² còn một phần tư, nên sai số giảm 4 lần. Khe hở thật cũng giảm khoảng 4 lần, như trong bảng ở trên.'] },
  'Nếu cả đồ thị chỉ cong về một phía thì biết được *I*_{n} thiếu hay thừa.', { hinh: haiKieu },
  'Ở (a), *f*″ < 0 trên cả [*a*, *b*], đoạn thẳng nằm dưới đồ thị nên *I*_{n} nhỏ hơn *I*. Ở (b), *f*″ > 0 trên cả [*a*, *b*], đoạn thẳng nằm trên đồ thị nên *I*_{n} lớn hơn *I*.',
  { h: 'Bài mẫu' }, 'Dùng công thức hình thang mở rộng với *n* = 4, tính diện tích bức tường và sai số.',
  { mau: [['Bước chia', '*h* = [[2 − (−2)|4]] = 1', 'Năm mốc là −2, −1, 0, 1, 2.'],
    ['Chiều cao tại các mốc', `*y*_{0} = *y*_{4} = 4*e*${mu('−2²/8')} ≈ 2.4261, *y*_{1} = *y*_{3} = 4*e*${mu('−1²/8')} ≈ 3.5300, *y*_{2} = 4*e*⁰ = 4`, 'Lưu đủ số lẻ vào máy tính, chỉ làm tròn ở đáp số.'],
    ['Cộng lại', '*I*_{4} = 1 · ([[2.4261|2]] + 3.5300 + 4 + 3.5300 + [[2.4261|2]]) ≈ 13.4861', 'Hai đầu chia 2, ba mốc giữa giữ nguyên.'],
    ['Chỗ cong nhất', `*f*″\u2060(*x*) = ([[*x*²|4]] − 1) · *e*${mu('−*x*²/8')}, *M*_{2} = |*f*″\u2060(0)| = 1`, `Lấy đạo hàm của *f* hai lần. Từ giữa ra hai mép, 1 − *x*²/4 giảm từ 1 về 0 và *e*${mu('−*x*²/8')} cũng giảm, nên |*f*″\u2060(*x*)| lớn nhất ở *x* = 0.`],
    ['Sai số', '*Δ*_{4} = [[4 · 1² · 1|12]] ≈ 0.3334', 'Diện tích khoảng 13.4861 m², lệch không quá 0.3334 m². Khe hở thật là 0.2039 m².']] },
  { h: 'Chỗ dễ nhầm' }, '*y*_{k} · *h* là diện tích một dải rộng *h*, cao *y*_{k}. Đặt các dải lên tường, mỗi dải có thước ở chính giữa.', { doi: [{ khung: [0, 0, 340, 268], hinh: dai(0), t: 'Hai đầu chia 2, tức là lấy nửa dải. Các dải rộng vừa bằng bức tường.' }, { khung: [0, 0, 340, 268], hinh: dai(1), t: 'Quên chia 2 ở hai đầu. Mỗi bên thừa nửa dải nằm ngoài tường, kết quả là 15.9122.' }] },
  { them: 'Vì sao trong công thức sai số có số 12?', nd: ['Xét một đoạn rộng *h* mà |*f*″| bằng *M*_{2} ở mọi chỗ. Khi đó đồ thị là một cung parabol.', 'Ở chỗ cách đầu trái của đoạn một khoảng *t*, khe hở cao [[*M*_{2}|2]] · *t* · (*h* − *t*). Biểu thức này bằng 0 ở hai đầu đoạn, và đạo hàm cấp hai của nó có độ lớn đúng bằng *M*_{2}.', `Diện tích khe hở trên một đoạn là [[*M*_{2}|2]] · ${tp('0', '*h*')}*t*(*h* − *t*) d*t* = [[*M*_{2}|2]] · [[*h*³|6]] = [[*M*_{2} · *h*³|12]].`, 'Có *n* đoạn, mà *n* · *h* = *b* − *a*, nên tổng là (*b* − *a*) · *h*² · *M*_{2}/12. Chỗ nào cong ít hơn *M*_{2} thì khe hở nhỏ hơn, nên đây là mức lệch lớn nhất.'] },
  { h: 'Luyện tập' }, { cau: 'mt-c5-b2' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c5', ct: '*I*_{n} = *h* · ([[*y*_{0}|2]] + *y*_{1} + … + *y*_{n−1} + [[*y*_{n}|2]]), *Δ*_{n} = [[(*b* − *a*) · *h*² · *M*_{2}|12]]', khi: ['Công thức hình thang mở rộng. *h* = (*b* − *a*)/*n*: bước chia, *n*: số đoạn. *y*_{k}: giá trị của *f* tại mốc thứ *k*.', '*I*_{n}: giá trị gần đúng của tích phân từ *a* tới *b*. *Δ*_{n}: sai số, làm tròn lên. *M*_{2}: giá trị lớn nhất của |*f*″\u2060(*x*)| trên [*a*, *b*].', 'Dùng khi *f* liên tục và các mốc cách đều. Công thức sai số cần thêm *f*″ liên tục.'] });
})();
