(() => {
const thang = { so: '4.1', chuThich: 'Mức cho phép và đường kính cần có khi lực dọc là 50 kN.', khung: [0, 0, 600, 300], p0: { fs: 1, a: 0, c: 0 },
  ve(b, p) {
    const y0 = 262, k = .9, yh = y0 - 240 * k, al = 240 / p.fs, ya = y0 - al * k, A = 50000 / al, r = Math.sqrt(A / Math.PI) * 4.1;
    b.hcn(96, yh, 60, 240 * k, { f: 'mt', c: 'none', o: p.a }).hcn(96, ya, 60, al * k, { f: 'st', c: 'none', o: p.a }).hcn(96, yh, 60, 240 * k, { f: 'none' });
    for (let i = 0; i <= 240; i += 60) b.duong(`M88 ${y0 - i * k}h8`, { c: 'ink', w: 1.6 }).chu(82, y0 - i * k + 7, i, { a: 'phai' });
    b.chu(126, 34, 'MPa', { a: 'giua' }).duong(`M90 ${yh}h80`, { c: 'p', w: 3.5 }).chu(178, yh + 7, 'Thép hỏng', { c: 'p' }).duong(`M90 ${HK.f(ya)}h80`, { c: 's', w: 3.5, o: p.a }).chu(178, Math.max(ya + 7, yh + 34), 'Cho phép', { c: 's', o: p.a });
    b.tron(450, 140, r, { o: p.c }).kt(450 - r, 450 + r, 140, `${HK.f(2 * Math.sqrt(50000 * Math.round(p.fs * 10) / 2400 / Math.PI))}`, { g: 26, doc: 0, o: p.c }).chu(450, 284, 'Đường kính cần có (mm)', { a: 'giua', o: p.c });
  },
  canh: [{ ten: 'Mức làm thép hỏng', chu: 'Loại thép này hỏng khi ứng suất lên tới 240 MPa. Nếu cho thanh làm việc ngay dưới mức đó thì chỉ cần lực lớn hơn dự tính một chút là thanh hỏng.', buoc: [[600, {}]] },
    { ten: 'Chừa một khoảng an toàn', chu: 'Người thiết kế chọn một mức thấp hơn và không cho ứng suất vượt quá mức đó. Mức cho phép càng thấp thì thanh càng an toàn, nhưng mặt cắt thanh cần to hơn nên tốn thép hơn.', buoc: [[500, { a: 1, c: 1 }], [1800, { fs: 1.6 }]], keo: { ten: 'Kéo để hạ mức cho phép', k: 'fs', min: 1, max: 4, buoc: .1, so: p => { const f = Math.round(p.fs * 10) / 10; return `<span>240 : ${f.toFixed(1)}</span><span>{s:${HK.soViet(+(240 / f).toFixed(1))} MPa}</span>`; } } }] };
const chonD = ok => b => { const d = ok ? 22 : 20, r = d * 2.1, r0 = 20.6 * 2.1; b.tron(76, 66, r, { f: ok ? 'st' : 'vat' }).tron(76, 66, r0, { f: 'none', c: 'p', w: 2.5, da: '7 5' }).chu(140, 56, `Chọn ${d} mm`).chu(140, 86, 'Cần 20.6 mm', { c: 'p' }); };
HK.bai['tr2005-c1-b4'] = { mon: 'tr2005', ten: 'Ứng suất cho phép', phut: 6, khoi: [
  'Một loại thép hỏng khi ứng suất lên tới 240 MPa, tức là thanh dài hẳn ra và không dùng được nữa. Không ai thiết kế cho thanh thép đó làm việc ở 239 MPa, vì lực thật có lúc lớn hơn dự tính và thép thật có lúc yếu hơn số liệu trong bảng.', { hinh: thang },
  'Mức ứng suất cao nhất mà người thiết kế cho phép gọi là {s:ứng suất cho phép *σ*_{allow}}. Nhiều sách tiếng Việt viết là [*σ*].',
  'Mức làm vật liệu hỏng lớn gấp mấy lần mức cho phép thì số lần đó gọi là **hệ số an toàn**, viết tắt là F.S. Hệ số an toàn càng lớn thì mức cho phép càng thấp.',
  { ct: 'F.S. = [[*σ*_{fail}|{s:*σ*_{allow}}]]', khi: ['*σ*_{fail}: ứng suất làm vật liệu hỏng (MPa).', '{s:*σ*_{allow}}: ứng suất cho phép (MPa).', 'F.S. luôn lớn hơn 1 và không có đơn vị.', 'Với ứng suất cắt thì làm y như vậy: F.S. = *τ*_{fail}/*τ*_{allow}.'] }, { moc: 1 },
  { h: 'Chọn kích thước cho thanh' }, 'Thanh an toàn khi ứng suất trong thanh không vượt mức cho phép: *N*/*A* ≤ *σ*_{allow}. Biết lực dọc và mức cho phép thì suy ra diện tích nhỏ nhất.',
  { ct: '*A* ≥ [[{n:*N*}|{s:*σ*_{allow}}]]', khi: ['*A* tính ra là diện tích nhỏ nhất. Mặt cắt thật bằng hoặc lớn hơn số này.', 'Mặt cắt tròn: *d* ≥ #{[[4*A*|π]]}'] },
  { h: 'Bài mẫu' }, 'Một thanh thép tròn chịu lực dọc *N* = 50 kN. Thép hỏng ở 240 MPa, lấy F.S. = 1.6. Thép tròn bán sẵn có đường kính 20, 22, 25 mm. Chọn cỡ nào?',
  { mau: [['Ứng suất cho phép', '*σ*_{allow} = [[240|1.6]] = 150 MPa', 'Lấy mức làm thép hỏng chia cho hệ số an toàn.'], ['Diện tích nhỏ nhất', '*A* = [[50 000|150]] = 333.3 mm²', 'Với diện tích này thì ứng suất trong thanh vừa đúng bằng mức cho phép.'], ['Đường kính nhỏ nhất', '*d* = #{[[4 · 333.3|π]]} = 20.6 mm', 'Từ *A* = π*d*²/4, nhân 4, chia π rồi lấy căn.'], ['Chọn cỡ bán sẵn', '*d* = 22 mm', 'Cỡ 20 mm nhỏ hơn 20.6 mm nên thiếu. Cỡ 22 mm là cỡ nhỏ nhất đủ an toàn.'], ['Kiểm lại', '*σ* = [[50 000|380.1]] = 131.5 MPa', 'Nhỏ hơn 150 MPa, nên thanh đạt.']] },
  { h: 'Chỗ dễ nhầm' }, 'Tính ra 20.6 mm thì làm tròn lên hay xuống?', { doi: [{ khung: [0, 0, 340, 132], hinh: chonD(1), t: 'Luôn lấy cỡ lớn hơn. Đường kính 22 mm cho *σ* = 131.5 MPa, dưới mức 150 MPa.' }, { khung: [0, 0, 340, 132], hinh: chonD(0), t: 'Thấy 20.6 gần 20 nên lấy 20 mm. Khi đó *σ* = 50 000/314.2 = 159.2 MPa, vượt mức 150 MPa.' }] },
  { h: 'Luyện tập' }, { cau: 'c1-b4' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c1', ct: 'F.S. = [[*σ*_{fail}|*σ*_{allow}]]', khi: ['*σ*_{fail}: ứng suất làm vật liệu hỏng. *σ*_{allow}: ứng suất cho phép.', 'Dùng để đổi từ mức hỏng sang mức cho phép, hoặc để kiểm xem thanh còn an toàn mấy lần.'] },
  { mon: 'tr2005', chuong: 'c1', ct: '*A* ≥ [[{n:*N*}|*σ*_{allow}]]', khi: ['Dùng khi đề hỏi kích thước. Bu lông thì thay bằng *A* ≥ *V*/*τ*_{allow}.', 'Mặt cắt tròn: *d* ≥ #{[[4*A*|π]]}. Chọn cỡ bán sẵn thì lấy cỡ lớn hơn.'] });
})();
