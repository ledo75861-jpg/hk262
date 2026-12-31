(() => {
const { tru, mat, ke, quay, mom, tuong, ung, J } = HK.c4;
/* hai thanh cùng lượng cao su: đặc 40 mm và ống ngoài 50 mm, trong 30 mm. Góc xoắn tỉ lệ với 1/J */
const A = 84, C = 440, TI = J(50, 30) / J(40);
const on = { so: '4.1', chuThich: 'Hai thanh cao su nặng bằng nhau: một thanh đặc, một thanh rỗng.', khung: [0, 0, 600, 280], p0: { v: 0 }, ve(b, p) {
  for (const [y, d, r, v, t] of [[70, 40, 0, p.v, 'Đặc'], [206, 50, 30, p.v / TI, 'Rỗng']]) { const R = d / 2 * 1.7, r1 = r / 2 * 1.7, q = p.v / 110; tuong(b, A, y, 62); tru(b, A, C, y, R); ke(b, A, C, y, R, x => v * (x - A) / (C - A), { buoc: 400, dam: 90 }); if (r) mat(b, C, y, r1, { f: 'mut' });
    quay(b, C, y, R, v, { r1 }); mom(b, C - 30, y, R + 16, 1, { q, h: 16 }); b.chu(C + 40, y + 7, t); } },
  canh: [{ ten: 'Vặn hai thanh bằng hai mô men như nhau', chu: 'Phần tô màu là góc mà đầu thanh đã quay. Đầu thanh rỗng quay chưa bằng một nửa đầu thanh đặc.', buoc: [[3000, { v: 90 }]], keo: { ten: 'Kéo để vặn mạnh, nhẹ', k: 'v', min: 0, max: 110, buoc: 5.5, so: p => `<span>{p:${Math.round(p.v / 1.1)}%}</span>` } }] };
const so = { so: '4.2', chuThich: 'Ứng suất cắt do cùng một mô men xoắn: (a) trục đặc, (b) trục rỗng.', khung: [0, 0, 600, 268], p0: {}, ve(b) {
  const k = 3.9, s = d => 1.25 * d; b.tron(150, 122, 20 * k, { f: 'vat2' }); for (const g of [0, 90, 180, 270]) ung(b, 150, 122, 20 * k, g, s(47.7), { n: 4 }); b.tron(150, 122, 4, { f: 'ink', c: 'none' });
  b.tron(440, 122, 25 * k, { f: 'vat2' }).tron(440, 122, 15 * k, { f: 'bg' }); for (const g of [0, 90, 180, 270]) ung(b, 440, 122, 25 * k, g, s(28.1), { n: 2, r1: 15 * k }); b.tron(440, 122, 3, { f: 'ink', c: 'none' }); b.chu(150, 258, '(a)', { a: 'giua' }).chu(440, 258, '(b)', { a: 'giua' }); } };
const mcat = (b, x, y, R, r1, o = {}) => { b.tron(x, y, R); if (r1) b.tron(x, y, r1, { f: 'bg' }); return b; };
const de = { so: '4.3', chuThich: 'Mặt cắt của trục rỗng.', khung: [0, 0, 600, 236], p0: {}, ve(b) { const x = 300, y = 96, k = 3.5; mcat(b, x, y, 25 * k, 15 * k).kt(x - 15 * k, x + 15 * k, y, '30 mm', { g: 36, doc: 0 }).kt(x - 25 * k, x + 25 * k, 218, '50 mm', { g: 40, doc: 20 }); } };
const nh = ok => b => { const y = 80, k = 2.5; if (ok) mcat(b, 170, y, 25 * k, 15 * k).chu(170, y + 7, '50⁴ − 30⁴', { a: 'giua', co: .8 }); else b.tron(170, y, 25 * k, { f: 'none', c: 'mut', w: 1.4, da: '7 5' }).tron(170, y, 10 * k, { c: 'p', w: 3 }).chu(170, y + 7, '20⁴', { a: 'giua', c: 'p', co: .9 }); };
HK.bai['tr2005-c4-b4'] = { mon: 'tr2005', ten: 'Trục rỗng và chọn đường kính', phut: 7, khoi: [
  'Lấy hai thanh cao su dài bằng nhau, nặng bằng nhau, một thanh đặc và một thanh rỗng như cái ống. Vặn hai thanh bằng hai mô men như nhau thì thanh rỗng bị xoắn ít hơn.', { hinh: on },
  'Lý do nằm ở phần lõi. Ứng suất cắt gần tâm rất nhỏ, nên lõi của thanh đặc góp vào mô men xoắn rất ít. Thanh rỗng đưa phần cao su đó ra xa tâm, chỗ góp được nhiều hơn. Cùng một mô men thì mỗi chỗ chỉ cần ứng suất nhỏ hơn, nên các vạch xiên ít hơn và thanh rỗng xoắn ít hơn.', { hinh: so },
  'Hai mặt cắt trong hình có diện tích bằng nhau, và mũi tên dài đúng theo tỉ lệ. Trục rỗng có ứng suất lớn nhất nhỏ hơn hẳn.',
  { h: 'Tính *J* của trục rỗng' },
  'Mặt cắt của trục rỗng là hình tròn lớn bỏ đi hình tròn nhỏ ở giữa. {t:*τ*_{max}} vẫn nằm ở mặt ngoài, nên *c* là bán kính ngoài.',
  { ct: '*J* = [[π(*d*_{o}⁴ − *d*_{i}⁴)|32]]', khi: ['*d*_{o}: đường kính ngoài (outer). *d*_{i}: đường kính trong (inner). Tính bằng mm.', 'Mỗi đường kính lũy thừa 4 trước, rồi mới trừ.', '{t:*τ*_{max}} = *Tc*/*J*, với *c* = *d*_{o}/2.'] }, { moc: 1 },
  { h: 'Chọn đường kính cho trục đặc' },
  'Trục an toàn khi {t:*τ*_{max}} không vượt ứng suất cắt cho phép *τ*_{allow}. Với trục đặc, thế *c* = *d*/2 và *J* = π*d*⁴/32 vào *Tc*/*J* thì được *τ*_{max} = [[16*T*|π*d*³]]. Cho *τ*_{max} bằng *τ*_{allow} thì ra đường kính nhỏ nhất:',
  { ct: '*d*³ ≥ [[16{m:*T*}|π*τ*_{allow}]]', khi: ['{m:*T*}: độ lớn mô men xoắn lớn nhất trong trục, tính bằng N·mm.', 'Lấy căn bậc ba rồi chọn cỡ có sẵn lớn hơn.', 'Chỉ dùng cho trục tròn đặc.'] },
  'Trục có đoạn to, đoạn nhỏ gọi là **trục bậc**. Với trục bậc thì tính {t:*τ*_{max}} của từng đoạn rồi mới so, vì đoạn nhỏ có thể nguy hiểm hơn dù chịu mô men xoắn nhỏ hơn.',
  { h: 'Bài mẫu' }, 'Một trục chịu mô men xoắn {m:*T* = 600 N·m}. Người ta có hai cách làm: dùng trục rỗng đường kính ngoài 50 mm, đường kính trong 30 mm, hoặc dùng trục đặc với các cỡ 35, 40, 45 mm. Thép có *τ*_{allow} = 60 MPa. Tính {t:*τ*_{max}} trong trục rỗng và chọn cỡ cho trục đặc.', { hinh: de },
  { mau: [['*J* của trục rỗng', '*J* = [[π · (50⁴ − 30⁴)|32]] = 534 071 mm⁴', 'Lấy cả hình tròn 50 mm trừ đi phần lỗ 30 mm.'], ['Ứng suất lớn nhất trong trục rỗng', '*τ*_{max} = [[600 000 · 25|534 071]] = 28.1 MPa', '*c* = 50/2 = 25 mm, đổi 600 N·m = 600 000 N·mm. Nhỏ hơn 60 MPa nên trục rỗng đạt.'], ['Đường kính nhỏ nhất của trục đặc', '*d*³ = [[16 · 600 000|π · 60]] = 50 930 mm³, *d* = 37.1 mm', 'Lấy căn bậc ba của 50 930.'], ['Chọn cỡ có sẵn', '*d* = 40 mm', 'Cỡ 35 mm thiếu, cỡ 40 mm là cỡ nhỏ nhất đủ an toàn. Khi đó *τ*_{max} = 47.7 MPa.'], ['So lượng thép', '50² − 30² = 40² = 1600', 'Diện tích hình tròn là π*d*²/4 nên chỉ cần so *d*². Hai trục tốn thép như nhau, nhưng ứng suất trong trục rỗng nhỏ hơn 1.7 lần.']] },
  { h: 'Chỗ dễ nhầm' }, 'Tính *J* của trục rỗng thì trừ lúc nào?', { doi: [{ khung: [0, 8, 340, 144], hinh: nh(1), t: 'Lũy thừa 4 từng đường kính rồi mới trừ: *J* = 534 071 mm⁴.' }, { khung: [0, 8, 340, 144], hinh: nh(0), t: 'Trừ trước, 50 − 30 = 20, rồi mới lũy thừa 4: *J* = 15 708 mm⁴. Đó là *J* của một trục đặc chỉ to 20 mm.' }] },
  { h: 'Luyện tập' }, { cau: 'c4-b4' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c4', ct: '*J* = [[π(*d*_{o}⁴ − *d*_{i}⁴)|32]]', khi: ['Mô men quán tính độc cực của trục rỗng. *d*_{o}: đường kính ngoài, *d*_{i}: đường kính trong (mm).', '*τ*_{max} = *Tc*/*J*, với *c* = *d*_{o}/2.'] },
  { mon: 'tr2005', chuong: 'c4', ct: '*d*³ ≥ [[16{m:*T*}|π*τ*_{allow}]]', khi: ['Đường kính nhỏ nhất của trục tròn đặc. *T* (N·mm) là độ lớn mô men xoắn lớn nhất, *τ*_{allow} (MPa) là ứng suất cắt cho phép.', 'Lấy căn bậc ba rồi chọn cỡ có sẵn lớn hơn.'] });
})();
