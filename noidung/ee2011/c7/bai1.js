(() => {
const ee = HK.ee, f = HK.f, T = 2 * Math.PI;
/* hiện tượng: khung nối với một bóng đèn */
const mo = { so: '7.1', chuThich: 'Khung dây giữa hai cực nam châm, nối với một bóng đèn.', khung: [0, 0, 600, 348], p0: { g: 30, s: 0, q: 0 }, ve(b, p) { ee.khung(b, { cx: 300, cy: 150, g: p.g, s: p.s, q: p.q, ds: 0 }); b.chu(400, 307, 'Bóng đèn').chu(150, 28, 'Nam châm', { a: 'giua' }).chi(150, 300, 226, 190, 'Vành trượt', { a: 'phai', dx: -6 }); }, canh: [
  { ten: 'Khung đứng yên', chu: 'Khung dây không nối với ắc quy nào. Đèn tắt. Hai vành trượt nối khung với đèn mà không làm xoắn dây khi khung quay.', buoc: [[900, { s: 0 }]] },
  { ten: 'Quay khung', chu: 'Đèn sáng, dù không có ắc quy.', buoc: [[400, { q: 1 }], [3400, { g: 390, s: .35 }, 1]] },
  { ten: 'Quay nhanh hơn', chu: 'Đèn sáng hơn.', buoc: [[3400, { g: 1470, s: 1 }, 1]] }] };
/* từ trường yếu và mạnh */
const doi = (b, x, n, t, ten) => { b.hcn(x, 50, 52, 150).hcn(x + 208, 50, 52, 150).chu(x + 26, 132, 'N', { a: 'giua', dam: 1 }).chu(x + 234, 132, 'S', { a: 'giua', dam: 1 }); for (let i = 0; i < n; i++) { const y = 125 + (i - (n - 1) / 2) * 132 / (n - 1 + .6); b.ten(x + 54, y, x + 206, y, 'n', 2.2, 11); } b.chu(x + 130, 30, t, { a: 'giua' }).chu(x + 130, 232, ten, { a: 'giua' }); };
const tu = { so: '7.2', chuThich: 'Đường sức từ giữa hai cực nam châm.', khung: [0, 0, 600, 244], p0: {}, ve(b) { doi(b, 20, 4, 'Từ trường yếu', '(a)'); doi(b, 320, 8, 'Từ trường mạnh', '(b)'); } };
/* từ thông */
const pt = g => Math.round(Math.cos(g * Math.PI / 180) * 100);
const thong = { so: '7.3', chuThich: 'Đường sức xuyên qua khung ở ba vị trí.', khung: [0, 0, 600, 262], p0: { g: 0, ds: 0 }, ve(b, p) { ee.khung(b, { cx: 300, cy: 134, g: p.g, ds: p.ds, den: 0 }); }, canh: [
  { ten: 'Khung chắn ngang', chu: 'Khung vuông góc với đường sức nên có nhiều đường xuyên qua nhất. Các đường đó được vẽ đậm.', buoc: [[1000, { ds: 1 }]] },
  { ten: 'Khung nghiêng', chu: 'Ít đường sức xuyên qua khung hơn.', buoc: [[1600, { g: 60 }]] },
  { ten: 'Khung nằm dọc', chu: 'Khung nằm dọc theo đường sức nên không đường nào xuyên qua.', buoc: [[1300, { g: 90 }]], keo: { ten: 'Kéo để quay khung', k: 'g', min: 0, max: 90, buoc: 5, so: p => `<span>{n:${pt(p.g)}% mức lớn nhất}</span>` } }] };
/* từ thông đổi thì sinh ra sức điện động: 1/5 thời gian đầu đứng yên, rồi quay một vòng */
const Y = .2, goc = u => Math.max(0, (u - Y) / (1 - Y)), G = { x: 352, w: 214 };
const sdd = { so: '7.4', chuThich: 'Từ thông và điện áp khi khung quay một vòng.', khung: [0, 0, 600, 300], p0: { u: 0 }, ve(b, p) {
  ee.khung(b, { cx: 164, cy: 148, k: .62, g: 360 * goc(p.u), den: 0, q: p.u > Y ? 1 : 0 });
  ee.doThi(b, { ...G, y: 80, h: 48, ham: u => Math.cos(T * goc(u)), toi: p.u, c: 'n', nen: 'nt', ten: '*φ*' }); ee.doThi(b, { ...G, y: 222, h: 48, ham: u => u < Y ? 0 : Math.sin(T * goc(u)), toi: p.u, ten: '*e*' });
  const x = G.x + G.w * p.u; if (p.u > .01) b.duong(`M${f(x)} 28V274`, { c: 'mut', w: 1.2, da: '5 4' }); }, canh: [
  { ten: 'Đứng yên', chu: 'Nhiều đường sức xuyên qua khung, nhưng từ thông không đổi. Điện áp bằng 0.', buoc: [[1500, { u: Y }, 1]] },
  { ten: 'Quay tới khi khung nằm dọc', chu: 'Lúc đầu quay một chút thì số đường xuyên qua hầu như giữ nguyên. Càng gần nằm dọc, từ thông giảm càng nhanh và điện áp càng lớn. Khung nằm dọc thì điện áp lớn nhất.', buoc: [[2600, { u: Y + (1 - Y) / 4 }, 1]] },
  { ten: 'Quay hết một vòng', chu: 'Mặt xám của khung quay về cực S thì *φ* âm. Nửa vòng đầu *φ* giảm, *e* dương. Nửa vòng sau *φ* tăng, *e* âm, tức là hai đầu khung đổi cực cho nhau.', buoc: [[3900, { u: 1 }, 1]], keo: { ten: 'Kéo để quay khung', k: 'u', min: Y, max: 1, buoc: .05, so: p => `<span>{v:Góc quay ${Math.round(360 * goc(p.u))}°}</span>` } }] };
/* tốc độ: cùng khoảng thời gian, v là số lần nhanh hơn */
const nhanh = { so: '7.5', chuThich: 'Điện áp trong cùng một khoảng thời gian.', khung: [0, 0, 600, 262], p0: { v: 1 }, ve(b, p) { b.duong('M60 91H548M60 181H548', { c: 'mut', w: 1.2, da: '5 4' }); ee.doThi(b, { x: 60, y: 136, w: 480, h: 90, ham: u => p.v / 2 * Math.sin(T * 2 * p.v * u), ten: '*e*' }); }, canh: [
  { ten: 'Tăng tốc độ gấp đôi', chu: 'Trong cùng một khoảng thời gian, khung quay được gấp đôi số vòng nên có gấp đôi số chu kỳ. Từ thông cũng đổi nhanh gấp đôi, nên điện áp cao gấp đôi mức cũ, vẽ bằng nét đứt.', buoc: [[700, { v: 1 }], [2400, { v: 2 }]], keo: { ten: 'Kéo để đổi tốc độ', k: 'v', min: 1, max: 2, buoc: .1, so: p => `<span>{v:${HK.soViet(Math.round(p.v * 10) / 10)} lần}</span>` } }] };
const de = { so: '7.6', chuThich: 'Khung dây của đề bài.', khung: [0, 0, 600, 290], p0: {}, ve(b) { ee.khung(b, { cx: 300, cy: 162, g: 0, ds: 1, den: 0, q: 1 }); b.chu(80, 30, '*B* = 0.5 T', { c: 'n' }).chu(300, 30, '100 vòng, 10 cm × 20 cm'); } };
ee.sinT = (b, o) => { const x = 90, w = 420, y = 132, h = 84; b.duong(`M${x} ${y - h}H${x + w / 4}M${x} ${y + h}H${x + w * .75}`, { c: 'mut', w: 1.3, da: '5 4' }); ee.doThi(b, { x, y, w, h, ham: u => Math.sin(T * u), ten: '*e*' }); b.chu(x - 10, y - h + 7, o.Em, { a: 'phai', c: 'v' }).chu(x - 10, y + h + 7, `−${o.Em}`, { a: 'phai', c: 'v' }).kt(x, x + w, y + h + 34, o.T, { doc: 0, g: 44 }); };
const ket = { so: '7.7', chuThich: 'Sức điện động trong một vòng quay.', khung: [0, 0, 600, 270], p0: {}, ve(b) { ee.sinT(b, { Em: '314 V', T: '20 ms' }); } };
const nham = sai => b => { ee.khung(b, { cx: 170, cy: 92, k: .62, g: sai ? 0 : 90, den: 0, n: 5 }); };
HK.bai['ee2011-c7-b1'] = { mon: 'ee2011', ten: 'Khung dây quay sinh ra điện áp', phut: 10, khoi: [
  'Quay một khung dây giữa hai cực nam châm thì bóng đèn nối với khung sáng lên. Dừng quay thì đèn tắt.', { hinh: mo },
  'Đèn sáng nghĩa là khung đang làm việc như một ắc quy. Vì sao khung cần quay mới có điện áp?',
  { h: 'Nam châm tạo ra từ trường' },
  'Nam châm hút được đinh sắt dù chưa chạm vào đinh. Vùng quanh nam châm có tác dụng đó gọi là **từ trường**. Ta vẽ từ trường bằng các {n:đường sức từ}, đi từ cực N sang cực S.', { hinh: tu },
  'Từ trường càng mạnh thì đường sức càng dày. Độ mạnh của từ trường tại một chỗ gọi là {n:từ cảm *B*}, đo bằng tesla (T).',
  { h: 'Bao nhiêu đường sức xuyên qua khung' },
  'Từ trường giữa hai cực giữ nguyên. Khung quay thì số đường sức xuyên qua khung thay đổi.', { hinh: thong },
  'Lượng đường sức xuyên qua khung gọi là {n:từ thông *φ*}, đo bằng vêbe (Wb). Từ trường càng mạnh, khung càng rộng và càng gần vuông góc với đường sức thì từ thông càng lớn. Ta quy ước *φ* dương khi mặt tím của khung quay về cực S, âm khi khung đã lật mặt.',
  { ct: '{n:*Φ*_{m}} = {n:*B*} · *S*', khi: ['{n:*Φ*_{m}}: giá trị lớn nhất của *φ*, khi khung vuông góc với đường sức. *S*: diện tích khung (m²).', 'Dùng khi từ trường mạnh như nhau ở mọi chỗ trong khung.'] },
  { h: 'Từ thông thay đổi thì sinh ra điện áp' },
  'Từ thông lớn đã đủ làm đèn sáng chưa? Ta cho khung đứng yên ở chỗ từ thông lớn nhất, rồi mới quay.', { hinh: sdd },
  'Điện áp sinh ra do từ thông thay đổi gọi là {v:sức điện động *e*}, đo bằng vôn. Từ thông đổi càng nhanh thì sức điện động càng lớn.',
  { ct: '{v:*e*} = −*N* · [[d{n:*φ*}|d*t*]]', khi: ['*N*: số vòng dây của khung. *φ*: từ thông qua một vòng dây. Các vòng dây nối tiếp nhau nên điện áp của chúng cộng lại.', '[[d*φ*|d*t*]]: đạo hàm của *φ* theo thời gian, cho biết mỗi giây *φ* tăng bao nhiêu. Trên đồ thị, đó là độ dốc của đường *φ*.', 'Dấu trừ cho biết chiều: *φ* giảm thì *e* dương, *φ* tăng thì *e* âm. Đây là **định luật Faraday**.'] },
  { h: 'Quay nhanh hơn thì điện áp đổi thế nào' },
  'Mỗi vòng quay, điện áp tăng, giảm, đổi dấu rồi trở lại như cũ. Một lượt như vậy là một **chu kỳ**.', { hinh: nhanh },
  'Số chu kỳ trong mỗi giây gọi là **tần số** *f*, đo bằng héc (Hz). Tần số chỉ do tốc độ quay quyết định, nam châm mạnh hay yếu không làm đổi tần số.',
  { ct: '*f* = [[*n*|60]], {v:*E*_{m}} = 2π · *f* · *N* · {n:*Φ*_{m}}', khi: ['*n*: tốc độ quay (vòng/phút), chia 60 để ra số vòng mỗi giây. {v:*E*_{m}}: giá trị lớn nhất của *e*.', 'Dùng khi khung quay đều giữa một cực N và một cực S, từ trường ở mọi chỗ mạnh như nhau.'] },
  { them: 'Vì sao có 2π·*f* trong công thức', nd: ['Tính từ lúc khung vuông góc với đường sức, sau thời gian *t* khung quay được góc *ωt*, với *ω* = 2π · *f* là số radian quay được mỗi giây.', 'Khung nghiêng góc *ωt* thì bề cao của khung theo hướng vuông góc với đường sức chỉ còn cos *ωt* lần, nên *φ* = *Φ*_{m} · cos *ωt*.', 'Đạo hàm của cos *ωt* là −*ω* · sin *ωt*. Vậy *e* = *ω* · *N* · *Φ*_{m} · sin *ωt*.', 'Giá trị lớn nhất của sin *ωt* là 1, nên *E*_{m} = *ω* · *N* · *Φ*_{m}.'] }, { moc: 1 },
  { h: 'Đề bài' },
  'Khung dây có *N* = 100 vòng, mỗi vòng rộng 10 cm, dài 20 cm. Khung quay đều *n* = 3000 vòng/phút giữa hai cực nam châm, từ cảm {n:*B* = 0.5 T}.', { hinh: de },
  { h: 'Bài mẫu' }, 'Tính tần số và giá trị lớn nhất của sức điện động.',
  { mau: [['Từ thông lớn nhất', '*S* = 0.1 · 0.2 = 0.02 m², *Φ*_{m} = 0.5 · 0.02 = 0.01 Wb', 'Đổi cm ra m trước khi nhân.'], ['Tần số', '*f* = [[3000|60]] = 50 Hz', 'Mỗi vòng quay cho một chu kỳ, dài 1/50 giây, tức là 20 ms.'], ['Sức điện động lớn nhất', '*E*_{m} = 2π · 50 · 100 · 0.01 = 314 V', '*f* tính bằng Hz, *Φ*_{m} tính bằng Wb thì *E*_{m} ra vôn.']] }, { hinh: ket },
  { h: 'Chỗ dễ nhầm' }, 'Khung ở vị trí nào thì sức điện động lớn nhất?', { doi: [{ khung: [0, 0, 340, 176], hinh: nham(0), t: 'Khung nằm dọc đường sức. Lúc này *φ* = 0 nhưng *φ* đang đổi nhanh nhất.' }, { khung: [0, 0, 340, 176], hinh: nham(1), t: 'Khung chắn ngang đường sức. *φ* lớn nhất nhưng ngay lúc đó không tăng cũng không giảm, nên *e* = 0. Mỗi vòng quay có hai lần như vậy.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c7-b1' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c7', ct: '{v:*e*} = −*N* · [[d{n:*φ*}|d*t*]]', khi: ['*e*: sức điện động (V). *N*: số vòng dây. *φ*: từ thông qua một vòng (Wb).', 'Dùng khi từ thông qua khung thay đổi.'] },
  { mon: 'ee2011', chuong: 'c7', ct: '{n:*Φ*_{m}} = {n:*B*} · *S*, *f* = [[*n*|60]], {v:*E*_{m}} = 2π · *f* · *N* · {n:*Φ*_{m}}', khi: ['*B*: từ cảm (T). *S*: diện tích khung (m²). *n*: tốc độ quay (vòng/phút). *f*: tần số (Hz). *E*_{m}: sức điện động lớn nhất (V).', 'Dùng khi khung quay đều giữa một cực N và một cực S, từ trường ở mọi chỗ mạnh như nhau.'] });
})();
