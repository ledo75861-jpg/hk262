(() => {
const { mat, th, ung, CT, cn } = HK.c6, f = HK.f;
/* miếng bìa chữ T, trục nằm ngang, ghim tại điểm cách đầu hẹp e mm; r là góc đã quay (độ) */
const bia = { so: '4.1', chuThich: 'Miếng bìa chữ T ghim bằng một cây đinh.', khung: [0, 0, 600, 272], p0: { e: 90, r: 0, n: 0 }, ve(b, p) {
  const k = 1.12, x0 = 290, y0 = 132; b.s += `<g transform="translate(${x0} ${y0}) rotate(${f(p.r)}) translate(${f(-p.e * k)} 0)">`;
  b.duong(`M0 ${-15 * k}H${150 * k}V${-75 * k}H${180 * k}V${75 * k}H${150 * k}V${15 * k}H0Z`, { f: 'vat', c: 'ink' }); b.s += '</g>';
  b.tron(x0, y0, 6, { f: 'ink' }); b.chi(x0 - 34, 72, x0 - 5, y0 - 9, 'Đinh', { a: 'phai', dx: -4, dy: 0, o: 1 - p.n }).chi(x0 - 34, 72, x0 - 5, y0 - 9, 'Trọng tâm', { a: 'phai', dx: -4, dy: 0, o: p.n });
}, canh: [
  { ten: 'Ghim ở chính giữa chiều dài', chu: 'Thả tay ra thì miếng bìa quay, đầu rộng rơi xuống. Phần bìa ở phía đầu rộng có nhiều diện tích hơn nên nặng hơn.', buoc: [[1900, { r: 90 }]] },
  { ten: 'Dời đinh về phía đầu rộng', chu: 'Có đúng một chỗ mà ghim vào đó thì miếng bìa nằm yên. Chỗ này lệch về phía đầu rộng.', buoc: [[1100, { r: 0 }], [1000, { e: 120 }], [500, { n: 1 }]] }] };
const K = 1.08, YD = 226;
const kich = { so: '4.2', chuThich: 'Mặt cắt chữ T gồm cánh ở trên và bụng ở dưới.', khung: [0, 0, 600, 278], p0: {}, ve(b) {
  const cx = 190, Y = y => YD - y * K; mat(b, CT, cx, YD, K); b.duong(`M${cx - 16} ${Y(150)}h32`, { c: 'mut', w: 1.6, da: '5 4' }); b.kt(cx - 81, cx + 81, 20, '150', { g: 24, doc: -10 }).kt(cx - 16, cx + 16, 256, '', { g: 0, doc: 26 }).chu(cx + 28, 264, '30');
  b.ktd(Y(150), YD, 60, '150').ktd(Y(180), Y(150), 60, '').chu(48, Y(165) + 7, '30', { a: 'phai' }).duong(`M70 ${f(Y(150))}H${cx - 84}M70 ${YD}H${cx - 20}`, { c: 'mut', w: 1.2 });
  b.tron(cx, Y(165), 4.5, { f: 'ink' }).tron(cx, Y(75), 4.5, { f: 'ink' }).duong(`M${cx + 7} ${f(Y(165))}H530M${cx + 7} ${f(Y(75))}H342M${cx + 20} ${YD}H530`, { c: 'mut', w: 1.2 }).ktd(Y(75), YD, 332, '75').ktd(Y(165), YD, 520, '165'); b.chu(cx - 72, Y(165) + 8, 'Cánh').chu(cx + 26, Y(110), 'Bụng'); b.chu(294, Y(165) + 27, 'Trọng tâm của cánh').chu(294, Y(75) - 38, 'Trọng tâm').chu(294, Y(75) - 12, 'của bụng');
} };
const doi = { so: '4.3', chuThich: 'Hai mảnh nằm lệch khỏi trục trung hòa của cả mặt cắt.', khung: [0, 0, 600, 262], p0: {}, ve(b) {
  const cx = 170, Y = y => 222 - y * K; mat(b, CT, cx, 222, K); b.duong(`M${cx - 16} ${f(Y(150))}h32`, { c: 'mut', w: 1.6, da: '5 4' }); th(b, 40, 590, Y(120)); b.chu(436, Y(120) - 10, 'Trục trung hòa');
  b.tron(cx, Y(165), 4.5, { f: 'ink' }).tron(cx, Y(75), 4.5, { f: 'ink' }).duong(`M${cx + 7} ${f(Y(165))}H330M${cx + 7} ${f(Y(75))}H330`, { c: 'mut', w: 1.2 }).ktd(Y(165), Y(120), 320, '').ktd(Y(120), Y(75), 320, ''); b.chu(334, Y(142) + 7, '*d* cánh').chu(334, Y(97) + 7, '*d* bụng'); b.ktd(Y(120), 222, 60, '').chu(52, Y(60) + 7, '*ȳ*', { a: 'phai' });
} };
const kq = { so: '4.4', chuThich: 'Ứng suất trên mặt cắt chữ T tại *C*.', khung: [0, 0, 600, 250], p0: {}, ve(b) {
  const k = 1.1, yd = 222, yn = yd - 120 * k; mat(b, CT, 120, yd, k); th(b, 26, 540, yn); b.hcn(262, yn - 60 * k, 70, 180 * k).duong(`M262 ${f(yd - 150 * k)}h70`, { c: 'mut', w: 1.6 }); ung(b, 332, yn, 60 * k, 120 * k, 124); b.chu(410, yn - 60 * k + 17, '35.6 MPa, bị nén', { c: 's' }).chu(466, yd - 24, '71.1 MPa,', { c: 's' }).chu(466, yd + 2, 'bị kéo', { c: 's' });
} };
const nham = sai => b => { const k = .82, yd = 164, y = yd - (sai ? 90 : 120) * k; mat(b, CT, 100, yd, k); th(b, 24, 186, y); b.ktd(y, yd, 206, ''); b.chu(220, (y + yd) / 2 + 7, sai ? '90 mm' : '120 mm', { c: sai ? 'p' : 'ink' }); };
HK.bai['tr2005-c6-b4'] = { mon: 'tr2005', ten: 'Mặt cắt chữ T', phut: 8, khoi: [
  'Ghim một miếng bìa hình chữ T lên tường bằng một cây đinh ở chính giữa chiều dài, miếng bìa vẫn quay.', { hinh: bia },
  { h: 'Trục trung hòa đi qua trọng tâm' },
  'Chỗ ghim vào mà miếng bìa nằm yên là **trọng tâm** của hình. Trọng tâm lệch về phía có nhiều diện tích hơn. Khi dầm chỉ bị uốn, trục trung hòa đi qua trọng tâm của mặt cắt ngang. Lý do nằm ở phần bấm mở gần cuối bài.',
  'Hình chữ nhật có trọng tâm ở chính giữa, nên trục trung hòa nằm giữa chiều cao. Chữ T thì tách thành hai hình chữ nhật rồi tính. Tấm nằm ngang gọi là **cánh**, tấm thẳng đứng gọi là **bụng**.', { hinh: kich },
  { ct: '*ȳ* = [[*A*_{1} · *y*_{1} + *A*_{2} · *y*_{2}|*A*_{1} + *A*_{2}]]', khi: ['*ȳ*: chiều cao của trọng tâm cả mặt cắt, đo từ mép dưới (mm).', '*A*_{1}, *A*_{2}: diện tích từng mảnh (mm²).', '*y*_{1}, *y*_{2}: chiều cao trọng tâm từng mảnh, cũng đo từ mép dưới (mm). Trong công thức uốn thì *y* vẫn đo từ trục trung hòa.', 'Có nhiều mảnh hơn thì cộng thêm. Mảnh nào lớn hơn thì kéo trọng tâm về phía mảnh đó.'] }, { moc: 1 },
  { h: 'Mô men quán tính của cả mặt cắt' },
  'Công thức *bh*³/12 chỉ đúng khi trục trung hòa đi qua giữa mảnh. Ở chữ T, mỗi mảnh nằm lệch khỏi trục trung hòa một đoạn *d*. Diện tích nằm xa hơn thì *I* lớn hơn, nên cần cộng thêm cho mỗi mảnh.', { hinh: doi },
  { ct: '*I* = tổng ( [[*b* · *h*³|12]] + *A* · *d*² )', khi: ['*b*, *h*, *A*: bề ngang, chiều cao và diện tích của từng mảnh.', '*d*: khoảng cách từ trọng tâm của mảnh tới trục trung hòa của cả mặt cắt (mm).', 'Dùng cho mặt cắt ghép từ các hình chữ nhật. Chỗ rỗng thì tính như một mảnh rồi trừ đi.'] },
  { h: 'Bài mẫu' }, 'Thay mặt cắt của dầm *AB* bằng chữ T: cánh 150 × 30 mm, bụng 30 × 150 mm. Tại *C*, {m:*M* = 16 kN·m} và dầm cong võng. Tính ứng suất ở mép trên và mép dưới.',
  { mau: [['Trọng tâm của mặt cắt', '*ȳ* = [[4500 · 165 + 4500 · 75|4500 + 4500]] = 120 mm', 'Mỗi mảnh có diện tích 150 · 30 = 4500 mm². Trọng tâm cánh cao 150 + 15 = 165 mm, trọng tâm bụng cao 75 mm.'], ['*I* của cánh', '[[150 · 30³|12]] + 4500 · 45² = 9.45 · 10⁶ mm⁴', '*d* = 165 − 120 = 45 mm.'], ['*I* của bụng', '[[30 · 150³|12]] + 4500 · 45² = 17.55 · 10⁶ mm⁴', '*d* = 120 − 75 = 45 mm.'], ['Cộng lại', '*I* = 9.45 · 10⁶ + 17.55 · 10⁶ = 27 · 10⁶ mm⁴', 'Cả hai mảnh dùng chung một trục trung hòa nên cộng được.'], ['Mép dưới, bị kéo', '*σ* = [[16 · 10⁶ · 120|27 · 10⁶]] = 71.1 MPa', 'Mép dưới cách trục trung hòa 120 mm.'], ['Mép trên, bị nén', '*σ* = [[16 · 10⁶ · 60|27 · 10⁶]] = 35.6 MPa', 'Mặt cắt cao 180 mm nên mép trên cách trục trung hòa 180 − 120 = 60 mm.']] }, { hinh: kq },
  'Hai mép chịu ứng suất khác nhau, nên mặt cắt không đối xứng trên dưới thì tính cả hai mép.',
  { h: 'Chỗ dễ nhầm' }, 'Mép dưới cách trục trung hòa bao nhiêu?', { doi: [{ khung: [10, 0, 330, 176], hinh: nham(0), t: 'Trục trung hòa đi qua trọng tâm, cao 120 mm. Mép dưới chịu 71.1 MPa.' }, { khung: [10, 0, 330, 176], hinh: nham(1), t: 'Lấy nửa chiều cao, 180/2 = 90 mm, ra 53.3 MPa. Số này nhỏ hơn thật nên dễ tưởng dầm còn an toàn.' }] },
  { them: 'Vì sao trục trung hòa đi qua trọng tâm, và vì sao cộng *A* · *d*²', nd: [{ ds: ['Dầm chỉ bị uốn thì không có lực dọc, nên tổng lực kéo bằng tổng lực nén trên mặt cắt. Lực của mỗi dải tỉ lệ với diện tích d*A* nhân khoảng cách tới trục trung hòa. Vậy tổng của khoảng cách · d*A* ở phía trên bằng ở phía dưới, giống như miếng bìa nằm yên trên cây đinh. Trục đó đi qua trọng tâm.', 'Xét một mảnh có trọng tâm cách trục trung hòa một đoạn *d*. Một dải cách trọng tâm của mảnh một đoạn *u* thì cách trục trung hòa *d* + *u*.', '(*d* + *u*)² = *d*² + 2 · *d* · *u* + *u*². Nhân với d*A* rồi cộng cả mảnh: phần *d*² cho *A* · *d*², phần *u*² cho *bh*³/12.', 'Phần 2 · *d* · *u* cộng lại bằng 0, vì *u* đo từ trọng tâm của mảnh nên hai phía bù nhau.'] }] },
  { h: 'Luyện tập' }, { cau: 'c6-b4' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c6', ct: '*ȳ* = [[tổng (*A* · *y*)|tổng *A*]]', khi: ['*ȳ*: chiều cao trọng tâm của mặt cắt, đo từ mép dưới (mm). *A*, *y*: diện tích và chiều cao trọng tâm của từng mảnh.', 'Trục trung hòa đi qua trọng tâm. Dùng khi mặt cắt không đối xứng trên dưới, như chữ T.'] },
  { mon: 'tr2005', chuong: 'c6', ct: '*I* = tổng ( [[*b* · *h*³|12]] + *A* · *d*² )', khi: ['*b*, *h*, *A*: bề ngang, chiều cao, diện tích của từng mảnh. *d*: khoảng cách từ trọng tâm của mảnh tới trục trung hòa của cả mặt cắt (mm).', 'Dùng cho mặt cắt ghép từ các hình chữ nhật. Chỗ rỗng thì trừ đi.'] });
})();
