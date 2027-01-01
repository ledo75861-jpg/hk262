(() => {
const { mat, th, dai, cn } = HK.c6, { goi } = HK.c5, f = HK.f;
/* dầm gỗ tải ở giữa: l nửa nhịp (px), q lực, n nứt mép dưới, t tách dọc */
const hai = { so: '8.1', chuThich: 'Dầm gỗ dài và dầm gỗ ngắn hỏng theo hai cách.', khung: [0, 0, 600, 240], p0: { l: 240, q: 0, n: 0, t: 0, w: 1 }, ve(b, p) {
  const h = 24, Y = 104, A = 300 - p.l, B = 300 + p.l, k = 34 * p.q * (p.l / 240) ** 3 * p.w, g = x => { const u = Math.min(x - A, B - x) / (2 * p.l); return u * (3 - 4 * u * u); }, v = x => Y + k * g(x), vd = x => { const a = Math.max(A, x - 2), c = Math.min(B, x + 2); return (v(c) - v(a)) / (c - a); };
  const W = (z1, z2) => dai(A, B, z1, z2, 0, v, vd, 60); b.duong(W(-h, h), { f: 'vat', c: 'ink' });
  if (p.n > .02) { const y = v(300) + h, u = p.n; b.duong(`M${300 - 7 * u} ${f(y + 1)}L${300 - 4 * u} ${f(y - 12 * u)}L${300 + 3 * u} ${f(y - 19 * u)}L299 ${f(y - 32 * u)}L${300 + 6 * u} ${f(y - 18 * u)}L${300 + 2 * u} ${f(y - 10 * u)}L${300 + 8 * u} ${f(y + 1)}Z`, { f: 'bg', c: 'ink', w: 1.8 }); b.chi(300, 226, 300, y + 6, 'Nứt ở mép dưới', { dx: 12, dy: 2, o: u }); }
  if (p.t > .02) { const u = p.t, x1 = B - (p.l - 16) * u; b.duong(`M${f(x1)} ${f(v(x1))}L${f(B + 1)} ${f(Y - 5 * u)}V${f(Y + 5 * u)}Z`, { f: 'bg', c: 'ink', w: 1.8 }); b.chi(B + 62, Y - 44, B + 6, Y - 2, 'Tách dọc', { dx: 6, dy: 2, o: u }); }
  goi(b, A, Y + h, 'co'); goi(b, B, Y + h, 'lan'); if (p.q > .02) { const y = v(300) - h - 2, m = 22 + (p.l < 150 ? 48 : 26) * p.q; b.ten(300, y - m, 300, y, 'p', p.l < 150 ? 7 : 4.5, p.l < 150 ? 24 : 18).chu(316, y - m + 14, 'Lực ấn', { c: 'p' }); }
}, canh: [
  { ten: 'Dầm dài', chu: 'Gối cách xa lực ấn nên mô men uốn lớn. Mép dưới ở giữa dầm bị kéo đứt trước.', buoc: [[1700, { q: 1 }], [900, { n: 1 }]] },
  { ten: 'Dầm ngắn, cùng mặt cắt', chu: 'Gối ở gần nên mô men uốn nhỏ, dầm chịu được lực ấn lớn hơn nhiều. Khi đó lực cắt cũng lớn, và gỗ tách dọc theo thớ ở giữa chiều cao, chỗ ứng suất cắt lớn nhất.', buoc: [[600, { q: 0 }], [300, { n: 0 }], [1100, { l: 96 }], [1500, { q: 1 }], [900, { t: 1 }]] }] };
const baS = { so: '8.2', chuThich: 'Ba mặt cắt cùng diện tích 12 000 mm², *S* tính theo 10³ mm³.', khung: [0, 0, 600, 250], p0: {}, ve(b) {
  const y = 100; [[60, 200, 90, '60 × 200', '400'], [100, 120, 270, '100 × 120', '240'], [200, 60, 470, '200 × 60', '120']].forEach(([w, h, x, t, s]) => { mat(b, cn(w, h), x, y + h * .4, .8); b.chu(x, 212, t, { a: 'giua' }).chu(x, 240, `*S* = ${s}`, { a: 'giua' }); }); th(b, 24, 576, y);
} };
const tronh = { so: '8.3', chuThich: 'Mặt cắt tròn đặc (a) và ứng suất cắt theo chiều cao (b).', khung: [0, 0, 600, 240], p0: {}, ve(b) {
  const y = 104, r = 80, X = 380, L = 130, g = z => L * (1 - (z / r) ** 2); b.tron(150, y, r); th(b, 62, 560, y); b.ktd(y - r, y + r, 34, '*d*').duong(`M150 ${y}V${y - r}`, { c: 'mut', w: 1.2 }).ten(150, y - 30, 150, y - r, 'mut', 1.4, 9).ten(150, y - 40, 150, y, 'mut', 1.4, 9).chu(160, y - 34, '*c*');
  const P = Array.from({ length: 33 }, (_, i) => { const z = -r + 2 * r * i / 32; return `${HK.f(X + g(z))} ${HK.f(y + z)}`; }).join('L'); b.duong(`M${X} ${y - r}L${P}Z`, { f: 'tt' }); for (let z = -72; z <= 72; z += 12) b.duong(`M${X} ${y + z}h${HK.f(g(z))}`, { c: 't', w: 1.4 }); b.duong('M' + P, { c: 't', w: 2.8 }).duong(`M${X} ${y - r - 8}V${y + r + 8}`, { c: 'ink', w: 2 }).chu(X + L + 2, y + 40, '*τ*_{max}', { c: 't' });
  b.chu(150, 226, '(a)', { a: 'giua' }).chu(X + 50, 226, '(b)', { a: 'giua' });
} };
const nham = sai => b => { const w = sai ? 65 : 70; mat(b, cn(sai ? 130 : 140, sai ? 260 : 280), 100, 160, .5); b.chu(190, 78, sai ? '130 × 260' : '140 × 280').chu(190, 112, sai ? '*σ* = 10.9 MPa' : '*σ* = 8.75 MPa', { c: sai ? 'p' : 's' }).chu(190, 146, sai ? 'lớn hơn 10' : 'nhỏ hơn 10', { c: sai ? 'p' : 's' }); };
HK.bai['tr2005-c6-b8'] = { mon: 'tr2005', ten: 'Chọn kích thước dầm', phut: 7, khoi: [
  'Dầm gỗ dài thì gãy ở giữa. Dầm gỗ ngắn chịu lực thật lớn thì tách dọc theo thớ.', { hinh: hai },
  'Vì có hai cách hỏng nên dầm cần đạt hai điều kiện: {s:ứng suất pháp} lớn nhất và {t:ứng suất cắt} lớn nhất đều không vượt mức cho phép.',
  { h: 'Mặt cắt nào chịu uốn tốt' },
  'Ứng suất pháp ở mép là *M* · *c*/*I*. Hai số *c* và *I* đều của riêng mặt cắt, nên gộp thành một số: lấy *I* chia cho *c* thì được **mô đun chống uốn** *S*, tính bằng mm³. *S* càng lớn thì cùng một mô men uốn, ứng suất ở mép càng nhỏ. Các mặt cắt chữ nhật cùng diện tích thì mặt cắt nào cao hơn có *S* lớn hơn.', { hinh: baS },
  { ct: '*S* = [[*I*|*c*]], chữ nhật thì *S* = [[*b* · *h*²|6]]', khi: ['*c*: khoảng cách từ trục trung hòa tới mép xa nhất (mm).', '*b*, *h*: cạnh nằm ngang và cạnh thẳng đứng của mặt cắt chữ nhật (mm). Số 6 có từ [[*b* · *h*³|12]] chia cho [[*h*|2]].', 'Nhiều sách tiếng Việt ký hiệu mô đun chống uốn là *W*.'] },
  { h: 'Hai điều kiện' },
  { ct: '{s:*σ*_{max}} = [[{m:*M*}|*S*]] ≤ {s:*σ*_{allow}}', khi: ['{m:*M*}: mô men uốn có độ lớn lớn nhất trong dầm (N·mm).', '{s:*σ*_{allow}}: ứng suất pháp cho phép của vật liệu (MPa), đề cho sẵn hoặc tính theo hệ số an toàn như ở chương 1.', 'Dùng khi vật liệu có cùng ứng suất cho phép khi kéo và khi nén. Nếu khác nhau thì kiểm riêng từng mép.'] },
  { ct: '{t:*τ*_{max}} ≤ {t:*τ*_{allow}}', khi: ['{t:*τ*_{max}}: tính từ lực cắt có độ lớn lớn nhất trong dầm, theo công thức ở bài 5 hoặc bài 6. Chỗ *V* lớn nhất có thể khác chỗ *M* lớn nhất.', '{t:*τ*_{allow}}: ứng suất cắt cho phép của vật liệu (MPa).'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Làm dầm *AB* bằng gỗ, mặt cắt chữ nhật có *h* = 2*b*. Dầm có {m:*M* = 16 kN·m} và {v:*V* = 8 kN} là hai giá trị lớn nhất. Gỗ có *σ*_{allow} = 10 MPa, *τ*_{allow} = 1 MPa. Chọn *b*, làm tròn theo bội số của 10 mm.',
  { mau: [['*S* cần có', '*S* = [[16 · 10⁶|10]] = 1.6 · 10⁶ mm³', 'Từ *M*/*S* ≤ *σ*_{allow} suy ra *S* ≥ *M*/*σ*_{allow}.'], ['Viết *S* theo *b*', '*S* = [[*b* · (2*b*)²|6]] = [[2 · *b*³|3]]', 'Thế *h* = 2*b* vào công thức chữ nhật.'], ['Tìm *b*', '*b*³ = [[3 · 1.6 · 10⁶|2]] = 2.4 · 10⁶, *b* = 133.9 mm', 'Lấy căn bậc ba.'], ['Chọn kích thước', '*b* = 140 mm, *h* = 280 mm', 'Làm tròn lên, vì bề rộng nhỏ hơn 133.9 mm thì không đủ.'], ['Kiểm ứng suất cắt', '*τ*_{max} = 1.5 · [[8000|140 · 280]] = 0.31 MPa', 'Nhỏ hơn 1 MPa nên đạt. Nếu không đạt thì tăng kích thước rồi kiểm lại.']] },
  { h: 'Dầm tròn' }, 'Trục và đòn thường tròn đặc. Trục trung hòa đi qua tâm nên *c* bằng nửa đường kính. Hai điều kiện vẫn như trên, chỉ khác công thức của *S* và *τ*_{max}.', { hinh: tronh },
  { ct: '*S* = [[π · *d*³|32]], {t:*τ*_{max}} = [[4 · {v:*V*}|3 · *A*]]', khi: ['*d*: đường kính (mm). *c* = [[*d*|2]]. *A* = [[π · *d*²|4]]: diện tích mặt cắt (mm²).', '*S* có từ *I* = [[π · *d*⁴|64]] chia cho *c*.', 'Cần tìm *d* thì cho *M*/*S* bằng *σ*_{allow}, ra *d*³ = [[32 · *M*|π · *σ*_{allow}]].', 'Số 4/3 có từ công thức ở bài 6, xét tại trục trung hòa. Mặt cắt chữ nhật là 1.5, mặt cắt tròn là 4/3.', 'Dùng cho mặt cắt tròn đặc.'] },
  { h: 'Chỗ dễ nhầm' }, 'Tính ra *b* = 133.9 mm thì làm tròn về số nào?', { doi: [{ khung: [10, 10, 330, 158], hinh: nham(0), t: 'Làm tròn lên 140 mm. Ứng suất pháp giảm xuống dưới mức cho phép.' }, { khung: [10, 10, 330, 158], hinh: nham(1), t: 'Làm tròn xuống 130 mm vì gần hơn. Ứng suất pháp vượt mức cho phép.' }] },
  { h: 'Luyện tập' }, { cau: 'c6-b8' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c6', ct: '{s:*σ*_{max}} = [[{m:*M*}|*S*]] ≤ {s:*σ*_{allow}}, *S* = [[*I*|*c*]]', khi: ['*M*: mô men uốn lớn nhất trong dầm (N·mm). *S*: mô đun chống uốn (mm³). *σ*_{allow}: ứng suất pháp cho phép (MPa).', 'Mặt cắt chữ nhật: *S* = [[*b* · *h*²|6]], *b* nằm ngang, *h* thẳng đứng.', 'Dùng để chọn kích thước: *S* ≥ *M*/*σ*_{allow}, làm tròn lên, rồi kiểm *τ*_{max} ≤ *τ*_{allow}.'] },
  { mon: 'tr2005', chuong: 'c6', ct: '*S* = [[π · *d*³|32]], {t:*τ*_{max}} = [[4 · {v:*V*}|3 · *A*]]', khi: ['*d*: đường kính (mm). *A* = [[π · *d*²|4]] (mm²). *I* = [[π · *d*⁴|64]] (mm⁴).', 'Dùng cho dầm có mặt cắt tròn đặc.'] });
})();
