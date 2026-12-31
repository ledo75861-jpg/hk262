(() => {
const n = 11, tong = (j, s) => { let y = 0; for (let i = 0; i < j; i++) y += 9 + s * 1.9 * (n - i); return y; };
const Yv = (t, s) => { const i = Math.floor(t); return 34 + tong(i, s) + (t - i) * (9 + s * 1.9 * (n - Math.min(i, n))); }; // độ cao của vòng thứ t
const loxo = { so: '2.1', chuThich: 'Lò xo mềm treo thẳng đứng.', khung: [0, 0, 600, 326], p0: { s: 0, g: 0, h: 0, j: 0 },
  ve(b, p) {
    const doan = (a, z, c) => { let d = ''; for (let t = a; t <= z + 1e-6; t += .05) d += `${d ? 'L' : 'M'}${HK.f(180 + 50 * Math.sin(t * 2 * Math.PI))} ${HK.f(Yv(Math.min(t, z), p.s))}`; if (d) b.duong(d, { c, w: 3 }); };
    b.hcn(90, 14, 180, 14, { c: 'none' }).duong('M90 28h180', { c: 'ink' }).duong('M180 28v6', { c: 'ink', w: 3 }); const cat = p.h > .01 ? p.j : n; doan(0, cat, 'ink'); if (cat < n) doan(cat, n, 'p');
    b.chi(300, 62, 238, 58, 'Giãn xa nhau', { o: p.g }).chi(300, Yv(n, p.s) + 14, 238, Yv(n, p.s) - 2, 'Gần như không giãn', { o: p.g });
    if (p.h > .01) { const y = Yv(p.j, p.s), l = (n - p.j) * 7; b.duong(`M110 ${HK.f(y)}H400`, { c: 'ink', w: 1.8, da: '8 6', o: p.h }).ten(330, y - 2, 330, y - 2 - Math.min(l, y - 8), 'n', 4.5, 18, p.h).chu(346, y - 12, '*N*', { c: 'n', o: p.h }).ten(330, y + 3, 330, y + 3 + l, 'p', 4.5, 18, p.h).chu(346, y + 30, 'Trọng lượng', { c: 'p', o: p.h }).chu(346, y + 56, 'phần bên dưới', { c: 'p', o: p.h }); }
  },
  canh: [{ ten: 'Thả cho lò xo thòng xuống', chu: 'Không có vật nào treo ở dưới. Lò xo giãn ra chỉ vì trọng lượng của chính lò xo.', buoc: [[2000, { s: 1 }], [500, { g: 1 }]] },
    { ten: 'Mỗi vòng giữ phần lò xo bên dưới', chu: 'Vòng ở trên giữ một đoạn lò xo dài nên bị kéo mạnh. Vòng ở dưới giữ một đoạn ngắn nên bị kéo nhẹ. Vậy lực dọc {n:*N*} thay đổi dần dọc theo lò xo.', buoc: [[400, { g: 0, j: 3 }], [500, { h: 1 }], [2400, { j: 8 }]], keo: { ten: 'Kéo để dời chỗ đang xét', k: 'j', min: 2.6, max: 10.4, buoc: .5, so: p => `<span>Bên dưới còn ${Math.round(n - p.j)} vòng</span>` } }] };
const coc = (b, x, y, z, o = {}) => b.hcn(x - 20, y, 40, z - y, o);
const de = { so: '2.2', chuThich: 'Cọc thép bị kéo lên và bị đất giữ lại.', khung: [0, 0, 600, 312], p0: {}, ve(b) { b.hcn(130, 84, 330, 218, { f: 'vat2', c: 'none' }).duong('M130 84H460', { c: 'ink' }); coc(b, 290, 84, 284); b.ten(290, 82, 290, 22, 'p', 4.5, 18).chu(306, 40, '240 kN', { c: 'p' }); for (let y = 92; y < 280; y += 27) b.ten(262, y, 262, y + 21, 'p', 2.2, 10).ten(318, y, 318, y + 21, 'p', 2.2, 10); b.chu(338, 170, '*q* = 40 kN/m', { c: 'p' }).ktd(84, 284, 200, '6 m').chu(142, 114, 'Đất').chi(372, 276, 314, 283, 'Mũi cọc'); } };
const cat = { so: '2.3', chuThich: 'Phần cọc được giữ lại và biểu đồ lực dọc *N*.', khung: [0, 0, 600, 336], p0: { x: 1.5, k: 0 },
  ve(b, p) {
    const y0 = 300, m = 38, Y = y0 - p.x * m, N = 40 * p.x, k = .72, X0 = 330, t = 1 - p.k; coc(b, 150, y0 - 6 * m, y0, { o: .3 }); coc(b, 150, Y, y0);
    for (let y = y0 - 30; y > Y; y -= 28) b.ten(122, y, 122, y + 22, 'p', 2.2, 10).ten(178, y, 178, y + 22, 'p', 2.2, 10);
    b.ten(150, Y, 150, Y - N * .22, 'n', 4.5, 18, t).chu(164, Y - 16, '*N*', { c: 'n', o: N > 60 ? t : 0 }).ktd(Y, y0, 70, p.x > .9 ? '*x*' : '', { o: t }).duong(`M96 ${HK.f(Y)}H${HK.f(X0 + N * k)}`, { c: 'ink', w: 1.8, da: '8 6', o: t });
    b.duong(`M${X0} ${y0}L${HK.f(X0 + N * k)} ${HK.f(Y)}H${X0}Z`, { f: 'nt' }); if (p.k < .5) for (let i = 1; i < 12; i++) { const v = i * .5; if (v < p.x) b.ten(X0, y0 - v * m, X0 + 40 * v * k, y0 - v * m, 'n', 1.4, 8); }
    if (p.k > .01) { for (let i = 0; i < 15; i++) { const a = i * .4; b.hcn(130, y0 - (a + .4) * m, 40, .4 * m, { o: p.k, w: 1.2, f: i === 10 ? 'n' : 'vat' }).hcn(X0, y0 - (a + .4) * m, 40 * (a + .2) * k, .4 * m, { o: p.k, w: 1.2, f: i === 10 ? 'n' : 'nt', c: 'n' }); } b.chi(206, y0 - 4.2 * m, 172, y0 - 4.2 * m, 'd*x*', { o: p.k }).chi(X0 + 170, y0 - 3.1 * m, X0 + 122, y0 - 4.15 * m, '*N*', { o: p.k, dy: 16 }); }
    b.duong(`M${X0} ${y0}L${HK.f(X0 + N * k)} ${HK.f(Y)}`, { c: 'n', w: 3 }).ten(X0, y0 + 14, X0, 40, 'ink', 2, 11).chu(X0 - 14, 52, '*x*', { a: 'phai' }).ten(X0 - 12, y0, 560, y0, 'ink', 2, 11).chu(568, y0 + 8, '*N*', { c: 'n' }).chu(X0 + N * k + 10, Y - 8, `${Math.round(N)} kN`, { c: 'n' }).chu(150, y0 + 28, 'Mũi cọc', { a: 'giua' });
  },
  canh: [{ ten: 'Đưa mặt cắt từ mũi cọc lên đầu cọc', chu: 'Phần cọc bên dưới mặt cắt dài *x*, bị đất kéo xuống bằng lực {p:*q*} · *x*. Lực dọc {n:*N*} kéo phần cọc đó lên đúng bằng lực này, nên mặt cắt càng cao thì {n:*N*} càng lớn.', buoc: [[3600, { x: 6 }, 1]], keo: { ten: 'Kéo để dời mặt cắt', k: 'x', min: .1, max: 6, buoc: .5, so: p => `<span>*x* = ${p.x.toFixed(1)} m</span><span>{n:*N* = ${Math.round(40 * p.x)} kN}</span>` } },
    { ten: 'Chia cọc thành nhiều đoạn ngắn', chu: 'Mỗi đoạn dài d*x*. Đoạn ngắn như vậy thì lực dọc {n:*N*} trong đoạn đó gần như không đổi.', buoc: [[1200, { k: 1 }]] }] };
const bd = ok => b => { const x0 = 50, y0 = 104; b.duong(ok ? `M${x0} ${y0}L250 30V${y0}Z` : `M${x0} ${y0}V30H250V${y0}Z`, { f: ok ? 'nt' : 'vat2', c: ok ? 'n' : 'p', w: 3 }).ten(x0 - 12, y0, 300, y0, 'ink', 2, 10).chu(306, y0 + 7, '*x*').chu(258, 38, '240 kN', { c: ok ? 'n' : 'p' }); };
HK.bai['tr2005-c3-b2'] = { mon: 'tr2005', ten: 'Lực dọc thay đổi dần', phut: 7, khoi: [
  'Treo một lò xo mềm lên cho thòng xuống. Các vòng ở trên giãn xa nhau, các vòng ở dưới gần như không giãn.', { hinh: loxo },
  'Lúc đó không có một con số *N* chung cho cả vật để thế vào *δ* = *NL*/(*AE*).',
  { h: 'Nhổ một cây cọc' },
  'Một cây cọc thép nằm trọn trong đất, dài 6 m, diện tích mặt cắt 3000 mm², *E* = 200 GPa. Đầu cọc bị kéo lên bằng lực {p:240 kN}. Đất bám vào mặt bên và giữ lại, nên cọc chưa bị nhổ lên. Mũi cọc là đầu dưới, không bị lực nào kéo. Trọng lượng của cọc rất nhỏ so với 240 kN nên bỏ qua.', { hinh: de },
  'Lực của đất không nằm ở một điểm mà rải dọc theo cọc. Lực rải lên mỗi mét chiều dài gọi là {p:lực phân bố *q*}. Đất bám càng chặt thì *q* càng lớn. Ở đây đất bám đều từ trên xuống dưới, nên {p:*q*} = 240/6 = 40 kN/m.',
  { h: 'Lực dọc tại từng chỗ' },
  'Cắt ngang cọc tại chỗ cách mũi cọc một đoạn *x*, rồi giữ phần cọc bên dưới. Biểu đồ nằm bên phải cọc, bề ngang của biểu đồ là {n:*N*} tại chỗ đó.', { hinh: cat },
  'Mỗi đoạn ngắn d*x* dài thêm [[*N* d*x*|*AE*]], theo đúng công thức của bài trước. Cộng mọi đoạn ngắn lại thì ra độ giãn của cả thanh, và phép cộng này chính là tích phân.',
  { ct: '{e:*δ*} = [[1|*AE*]] ∫ {n:*N*} d*x*', khi: ['Tích phân lấy từ đầu này tới đầu kia của thanh.', '∫ *N* d*x* bằng diện tích của biểu đồ lực dọc. Biểu đồ là hình tam giác hay hình thang thì tính diện tích cho nhanh.', 'Dùng khi *A*, *E* không đổi và *σ* chưa tới *σ*_{Y}.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Cọc thép trong Hình 2.2 dài thêm bao nhiêu?',
  { mau: [['Lực dọc tại chỗ cách mũi cọc *x* mét', '*N* = *q* · *x* = 40*x*', '*N* tính bằng kN. Tại mũi cọc *N* = 0, tại đầu cọc *N* = 40 · 6 = 240 kN.'], ['Diện tích biểu đồ lực dọc', '∫ *N* d*x* = [[240 · 6|2]] = 720 kN·m', 'Biểu đồ là hình tam giác. Lấy tích phân của 40*x* từ 0 tới 6 cũng ra 20 · 6² = 720.'], ['Đổi sang N và mm', '720 kN·m = 720 000 000 N·mm', '1 kN = 1000 N và 1 m = 1000 mm, nên nhân với 1 000 000.'], ['Độ giãn của cọc', '*δ* = [[720 000 000|3000 · 200 000]] = 1.2 mm', 'Ứng suất lớn nhất nằm ở đầu cọc, 240 000/3000 = 80 MPa, nên thép chưa chảy.']] },
  'Cọc này có *N* = 0 ở mũi cọc. Nếu đầu dưới của thanh còn treo thêm một vật nặng *P* thì *N* = *P* + *qx*, biểu đồ thành hình thang. Diện tích hình thang bằng trung bình cộng của *N* ở hai đầu nhân với chiều dài thanh.',
  { h: 'Chỗ dễ nhầm' }, 'Lực kéo ở đầu cọc là 240 kN. Lấy *N* bằng bao nhiêu để tính độ giãn?', { doi: [{ khung: [20, 10, 340, 112], hinh: bd(1), t: '*N* tăng dần từ 0 tới 240 kN, nên lấy diện tích hình tam giác. Độ giãn là 1.2 mm.' }, { khung: [20, 10, 340, 112], hinh: bd(0), t: 'Lấy *N* = 240 kN cho cả cọc, tức là lấy diện tích hình chữ nhật. Độ giãn ra 2.4 mm, gấp đôi số đúng.' }] },
  { h: 'Luyện tập' }, { cau: 'c3-b2' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c3', ct: '{e:*δ*} = [[1|*AE*]] ∫ {n:*N*} d*x*', khi: ['*N*: lực dọc tại chỗ cách một đầu thanh đoạn *x*. ∫ *N* d*x*: diện tích biểu đồ lực dọc (N·mm).', 'Dùng khi lực dọc thay đổi dần: thanh có lực phân bố *q*, hoặc thanh nặng treo thẳng đứng.', '1 kN·m = 1 000 000 N·mm.'] });
})();
