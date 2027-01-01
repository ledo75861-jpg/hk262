(() => {
const { mat, th, cn, chuI, lien } = HK.c6, { goi, vong } = HK.c5, f = HK.f, v0 = vong({ L: 6, P: [[3, 1]] }), vm = v0(3), D2R = Math.PI / 180;
/* thước mảnh 9 x 44 px đặt nằm rồi xoay dựng lên; độ võng tỉ lệ nghịch với mô men quán tính thật */
const A = 50, B = 390, TB = 44, TH = 9;
const thuoc = { so: '2.1', chuThich: 'Cùng một cây thước, đặt nằm và dựng đứng.', khung: [0, 0, 600, 240], p0: { q: 0, g: 0 }, ve(b, p) {
  const c = Math.abs(Math.cos(p.g * D2R)), s = Math.abs(Math.sin(p.g * D2R)), day = TH * c + TB * s, I = (TB * TH ** 3 * c * c + TH * TB ** 3 * s * s), k = 56 * p.q * TB * TH ** 3 / I, yd = 128, v = x => k * v0((x - A) / (B - A) * 6) / vm;
  const up = [], dn = []; for (let i = 0; i <= 40; i++) { const x = A - 14 + (B - A + 28) * i / 40, y = v(x); up.push(`${f(x)} ${f(yd - day + y)}`); dn.unshift(`${f(x)} ${f(yd + y)}`); }
  b.duong('M' + up.join('L') + 'L' + dn.join('L') + 'Z', { f: 'vat', c: 'ink' }); goi(b, A, yd, 'co'); goi(b, B, yd, 'lan');
  if (p.q > .02) { const y = yd - day + v(220) - 2; b.ten(220, y - 22 - 40 * p.q, 220, y, 'p', 4.5, 18).chu(236, y - 34 * p.q, 'Lực ấn', { c: 'p' }); }
  b.s += `<g transform="translate(508 106) rotate(${f(p.g)})">`; b.hcn(-TB * .9, -TH * .9, TB * 1.8, TH * 1.8); b.s += '</g>'; b.chu(508, 192, 'Mặt cắt', { a: 'giua' }).chu(508, 218, 'ngang', { a: 'giua' });
}, canh: [
  { ten: 'Thước đặt nằm', chu: 'Ấn nhẹ là thước đã cong nhiều.', buoc: [[2000, { q: 1 }]] },
  { ten: 'Dựng thước lên rồi ấn mạnh như cũ', chu: 'Vẫn cây thước đó và lực ấn đó, nhưng thước gần như không cong. Chỉ có cách đặt mặt cắt ngang là khác.', buoc: [[700, { q: 0 }], [1100, { g: 90 }], [1500, { q: 1 }]] }] };
/* chia mặt cắt 60 x 200 thành dải, dải ở mức y */
const daiH = { so: '2.2', chuThich: 'Mặt cắt chia dải, nhìn từ đầu dầm và từ bên cạnh.', khung: [0, 0, 600, 262], p0: { s: 0, y: 100, r: 0 }, ve(b, p) {
  const yn = 124, k = .95, h = 95, cx = 100, X = 280, n = 10, yy = p.y * k, dy = 2 * h / n; mat(b, cn(60, 200), cx, yn + h, k); for (let i = 1; i < n; i++) b.duong(`M${cx - 28.5} ${f(yn - h + dy * i)}h57`, { c: 'mut', w: 1, o: p.s });
  const yt = Math.min(yn + h - dy / 2, yn + yy); b.hcn(cx - 28.5, yt - dy / 2, 57, dy, { f: 's', o: p.s }); th(b, 46, X + 190, yn); b.chu(X + 194, yn + 7, 'Trục', { o: 1 }).chu(X + 194, yn + 32, 'trung hòa', { o: 1 });
  b.duong(`M${X} ${yn - h}V${yn + h}`, { c: 'ink' }); const l = 130 * (yt - yn) / h; if (p.s > .01) { for (let i = 0; i < n; i++) { const z = -h + dy * (i + .5), a = 130 * Math.abs(z) / h; z > 0 ? b.ten(X, yn + z, X + a, yn + z, 's', 1.6, 9, p.s * .45) : b.ten(X + a, yn + z, X, yn + z, 's', 1.6, 9, p.s * .45); } b.ten(X, yt, X + l, yt, 's', 5, 17, p.s); }
  if (yy > 22) b.ktd(yn, yt, 212, '*y*', { o: p.r }).duong(`M${cx + 30} ${f(yt)}H${X}`, { c: 'mut', w: 1.2, o: p.r });
}, canh: [
  { ten: 'Chia mặt cắt thành nhiều dải mỏng', chu: 'Dải nào càng xa trục trung hòa thì càng bị kéo hoặc nén mạnh. Dải tô đậm nằm ở mép nên có mũi tên dài nhất.', buoc: [[1100, { s: 1 }]] },
  { ten: 'Dải ở xa được lợi hai lần', chu: 'Lực của dải tỉ lệ với *y*. Lực này lại cách trục trung hòa một đoạn *y*, nên tác dụng quay của dải tỉ lệ với *y* · *y* = *y*². Các số phần trăm so với dải nằm ở mép.', buoc: [[700, { r: 1 }], [1600, { y: 50 }]], keo: { ten: 'Kéo để dời dải', k: 'y', min: 0, max: 100, buoc: 5, so: p => `<span>*y* = ${Math.round(p.y)} mm</span><span>Lực: ${Math.round(p.y)}%</span><span>Tác dụng quay: ${Math.round(p.y * p.y / 100)}%</span>` } }] };
const kichI = { so: '2.3', chuThich: 'Mặt cắt 60 × 200 mm (a) dựng đứng và (b) đặt nằm.', khung: [0, 0, 600, 264], p0: {}, ve(b) {
  mat(b, cn(60, 200), 130, 176, .75); th(b, 82, 178, 101); b.ktd(26, 176, 214, '*h*').kt(107.5, 152.5, 204, '*b*', { g: 9, doc: 16 });
  mat(b, cn(200, 60), 430, 123.5, .75); th(b, 336, 524, 101); b.ktd(78.5, 123.5, 548, '*h*').kt(355, 505, 154, '*b*', { g: 14, doc: 18 });
  b.chu(130, 250, '(a) Dựng đứng', { a: 'giua' }).chu(430, 250, '(b) Đặt nằm', { a: 'giua' });
} };
const chuIh = { so: '2.4', chuThich: 'Mặt cắt chữ I (a) bằng hình chữ nhật bao ngoài (b) trừ hai chỗ trống (c), đơn vị mm.', khung: [0, 0, 600, 262], p0: {}, ve(b) {
  const yd = 200, k = .85, Y = yd - 100 * k, c = [96, 300, 480]; lien(b, chuI(100, 200, 20, 10), c[0], yd, k); mat(b, cn(100, 200), c[1], yd, k);
  b.hcn(c[2] - 42.5, yd - 170, 85, 170, { f: 'none', c: 'none' }).duong(`M${c[2] - 42.5} ${yd - 170}h85v170h-85Z`, { c: 'mut', w: 1.2, da: '5 5' }); for (const x of [-50, 5]) b.hcn(c[2] + x * k, yd - 180 * k, 45 * k, 160 * k, { f: 'vat2' });
  th(b, 30, 534, Y); b.chu(198, Y - 12, '=', { a: 'giua', co: 1.5 }).chu(392, Y - 12, '−', { a: 'giua', co: 1.5 });
  b.chu(c[0], 20, '100', { a: 'giua' }).chu(c[1], 20, '100', { a: 'giua' }).ktd(yd - 170, yd, c[1] - 62, '').chu(c[1] - 72, yd - 20, '200', { a: 'phai' }).chu(c[0] + 50, 45, '20').chu(c[0] + 10, yd - 32, '10').ktd(yd - 180 * k, yd - 20 * k, c[2] + 54, '').chu(c[2] + 62, yd - 30, '160').chu(c[2] - 23, 20, '45', { a: 'giua' }).chu(c[2] + 23, 20, '45', { a: 'giua' });
  ['(a)', '(b)', '(c)'].forEach((t, i) => b.chu(c[i], 248, t, { a: 'giua' }));
} };
const nham = sai => b => { mat(b, cn(200, 60), 150, 96, .9); th(b, 46, 254, 69); b.kt(60, 240, 132, sai ? '*h* = 200' : '*b* = 200', { g: 50, doc: 28 }); b.ktd(42, 96, 278, '').hcn(262, 58, 40, 24, { f: 'bg', c: 'none' }).chu(264, 76, sai ? '*b* = 60' : '*h* = 60'); };
HK.bai['tr2005-c6-b2'] = { mon: 'tr2005', ten: 'Mô men quán tính của mặt cắt', phut: 7, khoi: [
  'Một cây thước đặt nằm thì ấn nhẹ đã cong. Dựng thước lên thì rất khó ấn cong.', { hinh: thuoc },
  { h: 'Vì sao dựng lên thì khó cong' },
  'Dầm chống lại việc bị uốn nhờ các lực kéo và nén trên mặt cắt ngang. Lấy mặt cắt 60 × 200 mm của dầm *AB* và chia thành nhiều dải nằm ngang. Dải nào góp nhiều tác dụng quay nhất?', { hinh: daiH },
  'Lấy diện tích từng dải nhân với *y*² rồi cộng lại trên cả mặt cắt thì được **mô men quán tính** *I* của mặt cắt. Diện tích nằm càng xa trục trung hòa thì *I* càng lớn, và dầm càng khó cong. Khi dựng thước lên, phần lớn diện tích nằm xa trục trung hòa, nên *I* lớn.',
  'Tên có chữ mô men, nhưng *I* không phải là một lực hay một tác dụng quay. *I* chỉ phụ thuộc vào hình dạng và kích thước mặt cắt.',
  { h: 'Mặt cắt chữ nhật' },
  { ct: '*I* = [[*b* · *h*³|12]]', khi: ['*b*: cạnh nằm ngang, song song với trục trung hòa (mm).', '*h*: cạnh thẳng đứng (mm).', '*I*: tính bằng mm⁴.', 'Dùng cho mặt cắt chữ nhật đặc, có trục trung hòa nằm giữa chiều cao.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính *I* của mặt cắt 60 × 200 mm khi dựng đứng và khi đặt nằm.', { hinh: kichI },
  { mau: [['Dựng đứng: *b* = 60, *h* = 200', '*I* = [[60 · 200³|12]] = 40 · 10⁶ mm⁴', 'Kết quả là 40 000 000. Số này dài nên viết gọn bằng 10⁶.'], ['Đặt nằm: *b* = 200, *h* = 60', '*I* = [[200 · 60³|12]] = 3.6 · 10⁶ mm⁴', 'Cạnh thẳng đứng bây giờ là 60 mm.'], ['So sánh', '[[40|3.6]] = 11.1 lần', 'Cùng một lượng vật liệu, dựng đứng khó cong hơn 11 lần. Vì vậy dầm *AB* được đặt dựng đứng.']] },
  { h: 'Mặt cắt chữ I' },
  'Dầm thép hay có mặt cắt chữ I. Hai tấm nằm ngang ở trên và dưới là hai cánh, tấm đứng ở giữa là bụng. Hai cánh ở xa trục trung hòa nên tốn ít thép mà *I* vẫn lớn.', { hinh: chuIh },
  'Hình chữ nhật bao ngoài và hai chỗ trống ở hai bên bụng đều có trục trung hòa nằm giữa chiều cao. Vì các hình chung một trục, lấy *I* của hình chữ nhật bao ngoài trừ đi *I* của hai chỗ trống là được *I* của chữ I.',
  { ct: '*I* = [[*b* · *h*³|12]] − [[(*b* − *t*_{w}) · (*h* − 2*t*_{f})³|12]]', khi: ['*b*: bề rộng cánh. *h*: chiều cao cả mặt cắt (mm).', '*t*_{f}: bề dày một cánh. *t*_{w}: bề dày bụng (mm). Hai chỗ trống rộng tổng cộng *b* − *t*_{w}, cao *h* − 2*t*_{f}.', 'Dùng khi hai cánh giống nhau.'] },
  'Với Hình 2.4: *I* = [[100 · 200³|12]] − [[90 · 160³|12]] = 66.7 · 10⁶ − 30.7 · 10⁶ = 36 · 10⁶ mm⁴.',
  { h: 'Chỗ dễ nhầm' }, 'Mặt cắt đặt nằm thì *h* là cạnh nào?', { doi: [{ khung: [30, 24, 310, 128], hinh: nham(0), t: '*h* là cạnh thẳng đứng, bằng 60 mm: *I* = 3.6 · 10⁶ mm⁴.' }, { khung: [30, 24, 310, 128], hinh: nham(1), t: 'Lấy *h* là cạnh dài, ra *I* = 40 · 10⁶ mm⁴. Số này là của mặt cắt dựng đứng, lớn gấp 11 lần.' }] },
  { them: 'Vì sao chia cho 12', nd: ['Dải ở khoảng cách *y* có bề cao rất nhỏ d*y*, nên diện tích là *b* · d*y*. Cộng *y*² · *b* · d*y* từ mép dưới tới mép trên là lấy tích phân:', { ds: ['*I* = ∫ *b* · *y*² d*y*, với *y* đi từ −*h*/2 tới *h*/2.', 'Nguyên hàm của *y*² là *y*³/3, nên *I* = [[*b*|3]] · [ [[*h*³|8]] + [[*h*³|8]] ].', '[[*b*|3]] · [[*h*³|4]] = [[*b* · *h*³|12]].'] }] },
  { h: 'Luyện tập' }, { cau: 'c6-b2' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c6', ct: '*I* = [[*b* · *h*³|12]]', khi: ['*I*: mô men quán tính của mặt cắt (mm⁴), cho biết mặt cắt khó bị uốn tới đâu. *b*: cạnh nằm ngang (mm). *h*: cạnh thẳng đứng (mm).', 'Dùng cho mặt cắt chữ nhật đặc. Đặt nằm hay dựng đứng thì *b* và *h* đổi chỗ cho nhau.'] },
  { mon: 'tr2005', chuong: 'c6', ct: '*I* = [[*b* · *h*³|12]] − [[(*b* − *t*_{w}) · (*h* − 2*t*_{f})³|12]]', khi: ['*b*: bề rộng cánh. *h*: chiều cao cả mặt cắt. *t*_{f}: bề dày một cánh. *t*_{w}: bề dày bụng (mm).', 'Dùng cho mặt cắt chữ I có hai cánh giống nhau: *I* của hình chữ nhật bao ngoài trừ *I* của hai chỗ trống ở hai bên bụng.'] });
})();
