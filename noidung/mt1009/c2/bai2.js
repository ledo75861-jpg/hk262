(() => {
const { he, truc, moc, cham } = HK.dt, f = HK.f, so = v => String(+v.toFixed(4));
const DOAN = [[1, 2], [1, 1.5], [1.25, 1.5], [1.25, 1.375]], giua = ([u, v]) => (u + v) / 2;
/* hình 2.1: nghiệm nằm đâu đó trong đoạn, x_3 ở chính giữa */
const L = he(1.25, 1.375, 90, 510, 96, 1);
const lech = { so: '2.1', chuThich: 'Khoảng cách từ *x*_{3} tới nghiệm.', khung: [0, 0, 600, 186], p0: { r: 1.3125, h: 0 },
  ve(b, p) { const xm = L.X(1.3125), xr = L.X(p.r); b.hcn(90, 88, 420, 16, { f: 'st', c: 'none' }); truc(b, L, 50, 560); moc(b, L, 1.25, '1.25'); moc(b, L, 1.375, '1.375');
    b.ten(xm, 58, xr, 58, 'e', 4, 15).duong(`M${xm} 48V96M${f(xr)} 48V96`, { c: 'mut', w: 1.2 }); cham(b, xm, 96, 'm', 7); cham(b, xr, 96, 's', 7); b.chu(xm, 124, '*x*_{3}', { a: 'giua', c: 'm' }).chu(xr + (p.r < 1.3125 ? -8 : 8) * Math.min(1, Math.abs(xr - xm) / 30), 34, 'Nghiệm', { a: 'giua', c: 's' });
    b.kt(xm, 510, 160, 'nửa đoạn', { g: 50, doc: 26, o: p.h }); },
  canh: [{ ten: 'Trường hợp lệch nhiều nhất', chu: 'Nghiệm có thể nằm ở bất kỳ vị trí nào trong đoạn. Nghiệm cách *x*_{3} xa nhất khi nằm ở đầu đoạn, và khoảng cách lúc đó bằng nửa đoạn.', buoc: [[2200, { r: 1.375 }], [500, { h: 1 }]], keo: { ten: 'Kéo để dời nghiệm', k: 'r', min: 1.25, max: 1.375, buoc: .0125, so: p => `<span>{e:Cách ${Math.abs(p.r - 1.3125).toFixed(4)}}</span>` } }] };
/* hình 2.2: nửa đoạn sau mỗi lần chia */
const nua = { so: '2.2', chuThich: 'Độ dài đoạn và sai số sau *n* lần chia.', khung: [0, 0, 600, 222], p0: {}, ve(b) {
  const X = x => 66 + (x - 1) * 290; b.chu(470, 26, 'Đoạn dài', { a: 'giua' }).chu(566, 26, 'Sai số', { a: 'giua', c: 'e' });
  DOAN.forEach((d, n) => { const y = 64 + n * 44, m = X(giua(d)), u = X(d[0]), v = X(d[1]); b.hcn(u, y - 7, v - u, 14, { f: 'st', c: 'none' }); b.duong(`M${u} ${y - 10}v20M${v} ${y - 10}v20`, { c: 's', w: 2 }).ten(m, y, v, y, 'e', 3.5, 14); cham(b, m, y, 'm', 6); b.chu(0, y + 7, `*n* = ${n}`).chu(470, y + 7, so(1 / 2 ** n), { a: 'giua' }).chu(566, y + 7, so(1 / 2 ** (n + 1)), { a: 'giua', c: 'e' }); }); } };
/* chỗ dễ nhầm: lấy cả đoạn làm sai số */
const nham = sai => b => { const u = 24, v = 196, m = 110; b.hcn(u, 62, v - u, 16, { f: 'st', c: 'none' }).duong(`M6 70H334M${u} 60v20M${v} 60v20`, { c: 'ink', w: 2 }).chu(u, 102, '1.25', { a: 'giua' }).chu(v, 102, '1.375', { a: 'giua' });
  const c = sai ? 'sai' : 'e', x = sai ? m + v - u : v; if (sai) b.hcn(v, 62, x - v, 16, { f: 'sait', c: 'none' }); b.ten(m, 34, x, 34, c, 4, 15).duong(`M${m} 24V70M${x} 24V70`, { c: 'mut', w: 1.2 }); cham(b, m, 70, 'm', 7); b.chu(m, 102, '*x*_{3}', { a: 'giua', c: 'm' }).chu((m + x) / 2, 20, sai ? '0.125' : '0.0625', { a: 'giua', c }); };
HK.bai['mt1009-c2-b2'] = { mon: 'mt1009', ten: 'Cần chia đôi bao nhiêu lần', phut: 6, moi: ['sai số'], khoi: [
  'Phương pháp chia đôi cho ta biết nghiệm của phương trình *x*³ + *x*² − 4 = 0 nằm trong đoạn [1.25, 1.375], nhưng không cho biết nghiệm nằm ở vị trí nào trong đoạn đó.', { hinh: lech },
  'Ta không tính được khoảng cách thật từ nghiệm gần đúng {m:*x*_{n}} tới nghiệm, vì chưa biết nghiệm. Nhưng ta biết khoảng cách đó lớn nhất là bao nhiêu. Giá trị lớn nhất này gọi là {e:sai số *Δ*_{n}}. Đoạn [1.25, 1.375] dài 0.125, nên {e:*Δ*_{3}} = 0.0625.',
  { h: 'Mỗi lần chia, sai số còn một nửa' },
  'Sai số luôn bằng nửa độ dài đoạn. Chia đôi thêm một lần thì đoạn ngắn đi một nửa, nên sai số cũng giảm một nửa.', { hinh: nua },
  'Đoạn ban đầu dài *b* − *a*, nên sau *n* lần chia thì đoạn dài [[*b* − *a*|2ⁿ]]. Lấy một nửa độ dài này thì được sai số.',
  { ct: '{e:*Δ*_{n}} = [[*b* − *a*|2ⁿ⁺¹]]', khi: ['*b* − *a*: độ dài của đoạn **ban đầu**.', '*n*: số lần đã chia đôi, cũng là chỉ số dưới của nghiệm gần đúng *x*_{n}.', 'Dùng khi *x*_{0} là điểm giữa của đoạn ban đầu.', 'Sai số luôn làm tròn lên. Nếu làm tròn xuống thì khoảng cách thật tới nghiệm có thể lớn hơn con số đã ghi.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Phương trình *x*³ + *x*² − 4 = 0 có một nghiệm trong đoạn [1, 2]. Cần chia đôi ít nhất bao nhiêu lần để sai số không vượt quá 0.001?',
  { mau: [['Viết điều kiện của đề', '[[2 − 1|2ⁿ⁺¹]] ≤ 0.001', 'Đoạn ban đầu dài 2 − 1, và sai số sau *n* lần chia tính theo công thức ở trên.'],
    ['Chuyển về lũy thừa của 2', '2ⁿ⁺¹ ≥ [[1|0.001]] = 1000', 'Mẫu số càng lớn thì sai số càng nhỏ, nên lũy thừa của 2 cần đủ lớn.'],
    ['Tìm số mũ nhỏ nhất', '2⁹ = 512 < 1000, 2¹⁰ = 1024 ≥ 1000', 'Tính lần lượt các lũy thừa của 2 cho tới khi vượt 1000.'],
    ['Tính *n*', '*n* + 1 = 10, *n* = 9', 'Chia đôi 9 lần, nghiệm gần đúng là *x*_{9} và sai số bằng [[1|1024]] ≈ 0.00098.']] },
  { h: 'Chỗ dễ nhầm' }, 'Sai số của *x*_{3} bằng bao nhiêu?', { doi: [{ khung: [0, -12, 340, 126], hinh: nham(0), t: '*x*_{3} nằm chính giữa đoạn, nên nghiệm cách *x*_{3} không quá nửa đoạn.' }, { khung: [0, -12, 340, 126], hinh: nham(1), t: 'Lấy cả độ dài đoạn làm sai số, tức là chia cho 2ⁿ thay vì 2ⁿ⁺¹. Nghiệm không thể cách *x*_{3} xa như vậy, vì khi đó nghiệm đã nằm ngoài đoạn.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c2-b2' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c2', ct: '*Δ*_{n} = [[*b* − *a*|2ⁿ⁺¹]]', khi: ['Sai số của nghiệm gần đúng *x*_{n} trong phương pháp chia đôi, làm tròn lên. *b* − *a*: độ dài đoạn ban đầu.', 'Dùng khi *x*_{0} là điểm giữa của đoạn ban đầu.'] });
})();
