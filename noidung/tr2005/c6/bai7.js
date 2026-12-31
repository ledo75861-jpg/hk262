(() => {
const { mat, th, CT } = HK.c6, f = HK.f;
/* s: khoảng cách đinh so với lúc đầu; mũi tên ở mỗi đinh dài theo đúng tỉ lệ đó */
const thua = { so: '7.1', chuThich: 'Lực mà mỗi cây đinh giữ khi đóng dày và đóng thưa.', khung: [0, 0, 600, 210], p0: { s: 1, t: 0 }, ve(b, p) {
  b.hcn(40, 40, 520, 40).hcn(40, 80, 520, 100, { f: 'vat2' }); const d = 58 * p.s, n = Math.floor(236 / d); for (let i = -n; i <= n; i++) { const x = 316 + d * i; b.duong(`M${f(x - 9)} 38h18M${f(x)} 38V130`, { c: 'ink', w: 4 }); b.ten(x - 4, 100, x - 4 - 36 * p.s * p.t, 100, 't', 4, 15, p.t); }
  b.chu(50, 170, 'Bụng').chu(50, 30, 'Cánh');
}, canh: [
  { ten: 'Đóng đinh dày', chu: 'Nhiều đinh cùng giữ nên mỗi cây đinh chỉ chịu một lực nhỏ.', buoc: [[900, { t: 1 }]] },
  { ten: 'Đóng thưa ra', chu: 'Vẫn lực trượt đó nhưng ít đinh hơn, nên mỗi cây đinh chịu lực lớn hơn. Thưa quá thì đinh bị cắt đứt.', buoc: [[2000, { s: 2.2 }]], keo: { ten: 'Kéo để đóng thưa hay dày', k: 's', min: 1, max: 3, buoc: .1, so: p => `<span>Khoảng cách: ${p.s.toFixed(1)} lần</span><span>{t:Lực mỗi đinh: ${p.s.toFixed(1)} lần}</span>` } }] };
const dinh = { so: '7.2', chuThich: 'Mỗi cây đinh giữ một đoạn chỗ nối dài *s*.', khung: [0, 0, 600, 232], p0: {}, ve(b) {
  b.hcn(40, 50, 520, 40).hcn(40, 90, 520, 96, { f: 'vat2' }); b.duong('M236 90H364', { c: 't', w: 6 }); for (let i = 0; i < 4; i++) { const x = 108 + 128 * i; b.duong(`M${x - 9} 48h18M${x} 48V140`, { c: 'ink', w: 4 }); } b.kt(236, 364, 28, '*s*', { g: 16, doc: -20 }); b.chu(47, 78, 'Cánh').chu(47, 172, 'Bụng');
  for (const x of [250, 316]) b.ten(x + 36, 104, x, 104, 't', 3.2, 13); b.chu(300, 172, '*q* trên mỗi mm chiều dài', { a: 'giua', c: 't' });
} };
const nham = sai => b => { const k = .9, cx = 110, yd = 178, Y = y => yd - y * k; mat(b, CT, cx, yd, k); b.hcn(cx - 67.5, Y(180), 135, 27, { f: 'tt' }); if (sai) b.hcn(cx - 13.5, Y(150), 27, 27, { f: 'tt' }); th(b, 20, 230, Y(120)); b.chu(198, Y(150) + 2, sai ? '*Q* = 216 000' : '*Q* = 202 500', { c: sai ? 'p' : 't' }); };
HK.bai['tr2005-c6-b7'] = { mon: 'tr2005', ten: 'Dầm ghép bằng đinh', phut: 6, khoi: [
  'Hai tấm ván ghép thành dầm mà đóng đinh thưa quá thì đinh bị cắt đứt.', { hinh: thua },
  { h: 'Lực trượt trên mỗi milimét chỗ nối' },
  'Cánh và bụng giữ nhau dọc theo cả chiều dài chỗ nối. Lực mà mỗi milimét chiều dài chỗ nối cần giữ gọi là **dòng cắt** *q*, tính bằng N/mm. Lực cắt {v:*V*} càng lớn thì *q* càng lớn. Mỗi cây đinh giữ thay cho một đoạn chỗ nối dài *s*, bằng khoảng cách giữa hai đinh.', { hinh: dinh },
  'Lực trên mỗi mm chiều dài bằng ứng suất cắt *τ* nhân bề rộng *b* của chỗ nối. Bài 6 có *τ* = *V* · *Q*/(*I* · *b*), nên nhân với *b* thì *b* mất đi.',
  { ct: '*q* = [[{v:*V*} · *Q*|*I*]]', khi: ['{v:*V*}: lực cắt tại mặt cắt (N), chỉ lấy độ lớn.', '*Q*: mô men tĩnh của phần nằm ngoài chỗ nối (mm³).', '*I*: mô men quán tính của cả mặt cắt (mm⁴).', 'Chữ *q* ở chương 3 là lực phân bố, khác với *q* ở đây.'] }, { moc: 1 },
  { h: 'Lực của mỗi cây đinh' },
  { ct: '*F* = *q* · *s*', khi: ['*F*: lực cắt mà mỗi đinh chịu (N).', '*s*: khoảng cách giữa hai đinh dọc theo dầm (mm).', 'Dùng khi chỗ nối có một hàng đinh, đóng cách đều. Có hai hàng thì mỗi đinh chịu một nửa.'] },
  { h: 'Bài mẫu' }, 'Dầm *AB* có mặt cắt chữ T của bài 4, ghép từ hai tấm ván: cánh 150 × 30 mm, bụng 30 × 150 mm, trục trung hòa cao 120 mm, *I* = 27 · 10⁶\u00a0mm⁴. Lực cắt lớn nhất trong dầm là {v:*V* = 8 kN}. Mỗi đinh chịu được 3 kN. Các đinh cách nhau nhiều nhất bao nhiêu?',
  { mau: [['*Q* của cánh', '*Q* = 150 · 30 · 45 = 202 500 mm³', 'Trọng tâm cánh cao 165 mm, cách trục trung hòa 165 − 120 = 45 mm.'], ['Dòng cắt', '*q* = [[8000 · 202 500|27 · 10⁶]] = 60 N/mm', 'Lấy *V* lớn nhất, vì đinh đóng cách đều trên cả dầm.'], ['Khoảng cách đinh', '*s* = [[3000|60]] = 50 mm', 'Từ *F* = *q* · *s*. Đinh gần nhau hơn 50 mm thì mỗi đinh chịu ít hơn 3 kN.']] },
  { h: 'Chỗ dễ nhầm' }, 'Tính *q* ở chỗ nối thì lấy *Q* của phần nào?', { doi: [{ khung: [10, 4, 330, 184], hinh: nham(0), t: 'Lấy từ chỗ nối ra tới mép trên, tức là cánh: *Q* = 202 500 mm³, *q* = 60 N/mm.' }, { khung: [10, 4, 330, 184], hinh: nham(1), t: 'Lấy từ trục trung hòa ra tới mép trên: *Q* = 216 000 mm³, *q* = 64 N/mm. Số này là lực trượt tại trục trung hòa, không phải tại chỗ nối.' }] },
  { h: 'Luyện tập' }, { cau: 'c6-b7' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c6', ct: '*q* = [[{v:*V*} · *Q*|*I*]], *F* = *q* · *s*', khi: ['*q*: dòng cắt, lực mà mỗi mm chiều dài chỗ nối cần giữ (N/mm). *Q*: mô men tĩnh của phần nằm ngoài chỗ nối (mm³). *F*: lực cắt mỗi đinh chịu (N). *s*: khoảng cách giữa hai đinh (mm).', 'Dùng cho dầm ghép có một hàng đinh hoặc vít đóng cách đều.'] });
})();
