(() => {
const { tru, ke, kim, mom } = HK.c4, f = HK.f, RD = Math.PI / 180;
const hop = (b, x, y, w, h, t) => { b.hcn(x, y, w, h, { f: 'vat2' }); t.forEach((s, i) => b.chu(x + w / 2, y + h / 2 + 7 + (i - (t.length - 1) / 2) * 26, s, { a: 'giua' })); };
/* hai động cơ giống nhau, hai hộp số khác nhau, cùng kéo thùng hàng trong một giây. t: thời gian (0 tới 1), m: mũi tên lực và mô men */
const RT = 32, SAN = 318, MET = 44, TH = 34;
const keo = { so: '5.1', chuThich: 'Hai động cơ giống nhau kéo thùng hàng qua hai hộp số khác nhau.', khung: [0, 0, 600, 366], p0: { t: 0, m: 0 }, ve(b, p) {
  [[0, 3, 1, '(a) Quay nhanh', '*T*'], [300, 1, 3, '(b) Quay chậm', '3*T*']].forEach(([o, cao, so, ten, mm]) => {
    const y = 62, x = o + 272, len = cao * MET * p.t, goc = -len / RT * 180 / Math.PI, xd = x - HK.c4.K * RT, day = SAN - len, dinh = day - so * TH;
    hop(b, o + 2, y - 27, 98, 54, ['Động cơ']); tru(b, o + 188, x - 10, y, 11); ke(b, o + 188, x - 10, y, 11, () => goc, { buoc: 400 }); hop(b, o + 100, y - 27, 86, 54, ['Hộp số']);
    HK.c4.banh(b, x, y, RT, 20); kim(b, x + 10, y, RT, goc); HK.c4.vach(b, x - 10, x + 10, y, RT, 60, () => goc, { c: 'ink', w: 4 }); HK.c4.vach(b, x - 10, x + 10, y, RT, -60, () => goc, {});
    b.duong(`M${f(xd)} ${y}V${f(dinh)}`, { c: 'ink', w: 3 }).duong(`M${o + 150} ${SAN}H${o + 296}`, { c: 'ink' }); if (p.t > .02) b.duong(`M${f(xd - 32)} ${SAN - so * TH}h64V${SAN}h-64Z`, { c: 'mut', w: 1.4, da: '6 5' }); for (let i = 0; i < so; i++) b.hcn(xd - 32, dinh + i * TH, 64, TH).chu(xd, dinh + i * TH + TH / 2 + 7, '100 N', { a: 'giua', co: .88 });
    b.ktd(day, SAN, xd - 56, '', { o: len > 30 ? 1 : 0 }).chu(xd - 68, (day + SAN) / 2 + 7, `${HK.soViet(+(cao * p.t).toFixed(1))} m`, { a: 'phai', o: Math.max(0, Math.min(1, (len - 22) / 10)) }); mom(b, o + 230, y, 25, -1, { q: so / 3 * p.m, giua: 1, c: 'm', w: 4, h: 15 }); b.chu(o + 224, 24, mm, { a: 'giua', c: 'm', o: p.m });
    b.ten(xd, day, xd, day + 17 * so * p.m, 'p', 4.5, 16); b.chu(o + 150, 352, ten, { a: 'giua' }); }); },
  canh: [{ ten: 'Cho hai động cơ chạy trong 1 giây', chu: 'Bên trái, trục quay nhanh nên một thùng lên được 3 m. Bên phải, trục quay chậm hơn 3 lần nên ba thùng chỉ lên được 1 m.', buoc: [[3600, { t: 1 }, 1]] },
    { ten: 'Quay chậm thì mô men lớn', chu: 'Mũi tên dưới thùng là lực kéo dây xuống. Ba thùng kéo dây mạnh gấp 3 lần một thùng, nên trục quay chậm chịu mô men xoắn {m:*T*} gấp 3 lần.', buoc: [[1800, { m: 1 }]] }] };
/* nhìn thẳng vào trống cuốn dây bán kính r: trong một giây trống quay góc ω, cuốn vào đoạn dây rω */
const CX = 330, CY = 92, R = 72, D0 = 246;
const trong = { so: '5.2', chuThich: 'Trống cuốn dây kéo thùng hàng lên, nhìn từ đầu trục.', khung: [0, 0, 600, 340], p0: { a: 0, c: 0 }, ve(b, p) {
  const g = p.a * RD, len = R * g, xd = CX - R, y = D0 - len, L = R * 70 * RD, q = Math.min(1, p.a / 25); b.tron(CX, CY, R, { f: 'vat2' });
  b.duong(`M${xd} ${CY}V${f(y)}`, { c: 'ink', w: 3 }); if (len > 1) b.duong(`M${xd} ${CY}A${R} ${R} 0 0 1 ${f(CX - R * Math.cos(g))} ${f(CY - R * Math.sin(g))}`, { c: 'e', w: 7 }); if (L - len > 1) b.duong(`M${xd} ${CY}V${f(CY + L - len)}`, { c: 'e', w: 7 });
  b.duong(`M${CX} ${CY}H${xd}`, { c: 'mut', w: 1.8, da: '7 5' }).duong(`M${CX} ${CY}L${f(CX - R * Math.cos(g))} ${f(CY - R * Math.sin(g))}`, { c: 'ink', w: 2.6 }).tron(CX, CY, 5, { f: 'ink', c: 'none' });
  if (p.a > 3) b.cung(CX, CY, 32, 180, 180 + p.a, 'ink', 2.4, 10, q).chu(CX - 48, CY - 14, '*ω*', { a: 'giua', o: q }); b.chu(CX - R / 2, CY + 24, '*r*', { a: 'giua' });
  b.hcn(xd - 26, y, 52, 40); b.hcn(xd - 26, D0, 52, 40, { f: 'none', c: 'mut', w: 1.4, da: '6 5', o: q }); b.ten(xd, y + 40, xd, y + 84, 'p', 4.5, 18).chu(xd + 14, y + 76, '*F*', { c: 'p' });
  b.ktd(y + 40, D0 + 40, xd - 62, '*r* · *ω*', { o: p.c }); b.chi(180, 34, CX - R * Math.cos(38 * RD) - 6, CY - R * Math.sin(38 * RD) - 3, 'Dây đã cuốn', { c: 'e', o: p.c, a: 'phai', dx: -6, dy: 2 }); },
  canh: [{ ten: 'Trong một giây, trống quay được góc *ω*', chu: 'Trống cuốn vào một đoạn dây dài *r* · *ω*, nên thùng hàng lên cao đúng một đoạn *r* · *ω*. Công để kéo thùng lên là lực nhân quãng đường: *F* · *r* · *ω*.', buoc: [[3000, { a: 70 }], [600, { c: 1 }]] }] };
const de = { so: '5.4', chuThich: 'Động cơ kéo trục qua hộp giảm tốc.', khung: [0, 0, 600, 196], p0: {}, ve(b) { tru(b, 156, 262, 84, 11); tru(b, 390, 560, 84, 20); hop(b, 30, 40, 126, 88, ['Động cơ', '15 kW']); hop(b, 250, 24, 140, 120, ['Hộp', 'giảm tốc']); b.chu(203, 56, 'Trục 1', { a: 'giua' }).chu(478, 48, 'Trục 2', { a: 'giua' }).chu(176, 172, '1450 vòng/phút', { a: 'giua', co: .9 }).chu(478, 150, '290 vòng/phút', { a: 'giua', co: .9 }).duong('M203 152V102', { c: 'mut', w: 1.4 }).duong('M478 130V110', { c: 'mut', w: 1.4 }); } };
/* một động cơ kéo bánh B, ba bánh A, C, D chạy ba máy. cat: mặt cắt trong đoạn BC */
const nhieu = { so: '5.3', chuThich: 'Trục mang bánh động cơ *B* và ba puli *A*, *C*, *D*.', khung: [0, 0, 600, 212], p0: {}, ve(b) {
  const X = [70, 212, 370, 512], y = 124; X.forEach((x, i) => { if (i) tru(b, X[i - 1] + 8, x - 8, y, 13); HK.c4.banh(b, x, y, 42, 16); b.chu(x - 2, y + 72, `*${'ABCD'[i]}*`, { a: 'giua' }); if (i === 1) b.ten(x, 32, x, y - 46, 'ink', 4, 16).chu(x, 22, '12 kW', { a: 'giua' }); else b.ten(x, y - 46, x, 32, 'ink', 4, 16).chu(x, 22, ['2 kW', '', '6 kW', '4 kW'][i], { a: 'giua' }); });
  b.duong(`M286 ${y - 58}V${y + 50}`, { c: 'ink', w: 1.8, da: '7 5' }).chu(286, y + 74, 'Mặt cắt', { a: 'giua' }); } };
const nh = ok => b => { const x = 110, y = 78; b.tron(x, y, 50, { f: 'vat2' }).tron(x, y, 4, { f: 'ink', c: 'none' }); if (ok) b.cung(x, y, 64, 60, -250, 's', 4, 16).chu(196, 62, '1 vòng = 2π rad', { c: 's', co: .95 }).chu(196, 96, '1 phút = 60 giây', { c: 's', co: .95 }); else b.cung(x, y, 64, -10, -68, 'p', 4, 16).duong(`M${x} ${y}L${x + 50} ${y}M${x} ${y}L${f(x + 50 * Math.cos(1))} ${f(y - 50 * Math.sin(1))}`, { c: 'p', w: 2 }).chu(196, 62, '1 vòng = 1 rad?', { c: 'p', co: .95 }).chu(196, 96, '1 phút = 1 giây?', { c: 'p', co: .95 }); };
HK.bai['tr2005-c4-b5'] = { mon: 'tr2005', ten: 'Công suất và tốc độ quay', phut: 6, khoi: [
  'Hai động cơ giống hệt nhau cùng kéo các thùng hàng 100 N lên. Động cơ bên trái kéo ít thùng nhưng lên nhanh, động cơ bên phải kéo nhiều thùng nhưng lên chậm. Hai bên chỉ khác nhau ở hộp số, tức là bộ bánh răng nằm giữa động cơ và trục.', { hinh: keo },
  'Công bằng lực nhân quãng đường. Bên trái là 100 · 3 = 300 J, bên phải là 300 · 1 = 300 J, bằng nhau vì hai động cơ giống nhau. Hộp số không làm động cơ mạnh lên, chỉ cho chọn: trục quay nhanh với mô men nhỏ, hoặc quay chậm với mô men lớn.',
  { h: 'Tốc độ góc' },
  'Góc mà trục quay được trong mỗi giây gọi là **tốc độ góc** *ω*, tính bằng rad/s. Đề bài thường cho số vòng quay trong mỗi phút, viết là *n*. Trục quay càng nhanh thì *n* và *ω* càng lớn. Mỗi vòng là 2π radian và mỗi phút có 60 giây, nên:',
  { ct: '*ω* = [[2π*n*|60]]', khi: ['*n*: số vòng mỗi phút (vòng/phút, tiếng Anh viết là rpm).', '*ω*: tốc độ góc (rad/s).'] },
  { h: 'Công suất' },
  'Muốn tính công trong mỗi giây, ta nhìn thẳng vào trống cuốn dây ở đầu trục. Trống có bán kính *r*, thùng hàng kéo dây xuống bằng lực {p:*F*}. Sau một giây thùng hàng lên được bao nhiêu?', { hinh: trong },
  'Công mà trục truyền đi trong mỗi giây gọi là **công suất** *P*, tính bằng oát (W). Dây kéo vành trống bằng lực *F*, cách tâm trục *r*, nên mô men xoắn trong trục là {m:*T*} = *F* · *r*. Vậy công suất bằng *T* nhân tốc độ góc. Mô men càng lớn hoặc trục quay càng nhanh thì công suất càng lớn.',
  { ct: '*P* = {m:*T*}*ω*, {m:*T*} = [[*P*|*ω*]]', khi: ['*P*: công suất (W). 1 kW = 1000 W. Trong bài này *P* không phải là lực.', '{m:*T*}: mô men xoắn trong trục, ở đây tính bằng N·m.', '*ω*: tốc độ góc (rad/s).', 'Dùng khi trục quay đều.'] }, { moc: 1 },
  { h: 'Một động cơ kéo nhiều bánh' },
  'Động cơ quay bánh *B* bằng công suất 12 kW. Ba puli *A*, *C*, *D*, tức ba bánh kéo dây đai, lấy công suất đó ra để chạy ba máy. Mũi tên đi vào là công suất nhận, mũi tên đi ra là công suất lấy. Đoạn trục *BC* truyền bao nhiêu?', { hinh: nhieu },
  'Bên phải mặt cắt có puli *C* lấy 6 kW và puli *D* lấy 4 kW. Cả 10 kW này chỉ tới được hai puli qua đoạn *BC*, nên đoạn *BC* truyền 10 kW. Mỗi đoạn trục truyền tổng công suất của các puli nằm ở phía không có động cơ. Mọi đoạn quay cùng một *ω*, nên đoạn nào truyền công suất lớn nhất thì mô men xoắn lớn nhất.',
  { h: 'Bài mẫu' }, 'Động cơ 15 kW quay trục 1 ở 1450 vòng/phút. Hộp giảm tốc làm trục 2 quay chậm lại còn 290 vòng/phút, và coi như không hao công suất. Hai trục đều đặc, trục 1 có đường kính 25 mm. Tính ứng suất cắt lớn nhất trong trục 1 và mô men xoắn trong trục 2.', { hinh: de },
  { mau: [['Tốc độ góc của trục 1', '*ω* = [[2π · 1450|60]] = 151.8 rad/s', 'Đổi vòng/phút ra rad/s.'], ['Mô men xoắn trong trục 1', '*T*_{1} = [[15 000|151.8]] = 98.8 N·m', 'Đổi 15 kW = 15 000 W. Oát chia cho rad/s thì ra N·m.'], ['Ứng suất cắt lớn nhất trong trục 1', '*J* = [[π · 25⁴|32]] = 38 350 mm⁴, *τ*_{max} = [[98 800 · 12.5|38 350]] = 32.2 MPa', 'Dùng *τ*_{max} = *Tc*/*J*. Tới đây mới đổi *T*_{1} ra 98 800 N·mm.'], ['Mô men xoắn trong trục 2', '*T*_{2} = 98.8 · [[1450|290]] = 494 N·m', 'Công suất như cũ mà quay chậm hơn 5 lần, nên mô men lớn gấp 5. Vì vậy trục sau hộp giảm tốc thường to hơn.']] },
  { h: 'Chỗ dễ nhầm' }, 'Tính *T* = *P*/*ω* thì lấy *ω* bằng bao nhiêu?', { doi: [{ khung: [30, 4, 320, 150], hinh: nh(1), t: 'Đổi 1450 vòng/phút ra 151.8 rad/s rồi mới chia: *T* = 98.8 N·m.' }, { khung: [30, 4, 320, 150], hinh: nh(0), t: 'Chia thẳng cho 1450, ra 10.3 N·m. Số này nhỏ hơn thật gần 10 lần, nên trục chọn ra sẽ quá mảnh.' }] },
  { h: 'Luyện tập' }, { cau: 'c4-b5' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c4', ct: '{m:*T*} = [[*P*|*ω*]], *ω* = [[2π*n*|60]]', khi: ['*P*: công suất (W). *ω*: tốc độ góc (rad/s). *n*: số vòng mỗi phút. *T* ra N·m.', 'Dùng khi trục quay đều. Cùng công suất, trục quay càng chậm thì *T* càng lớn.', 'Trục mang nhiều puli: *P* của một đoạn là tổng công suất của các puli ở phía không có động cơ.'] });
})();
