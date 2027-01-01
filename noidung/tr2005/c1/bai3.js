(() => {
const keo = { so: '3.1', chuThich: 'Bu lông nối hai tấm thép.', khung: [0, 0, 600, 250], p0: { q: 0, s: 0, z: 0, g: 0, v: 0 },
  ve(b, p) {
    const k = 1 + 1.7 * p.z, T = (x, y) => [300 + (x - 300) * k, 125 + (y - 125) * k], h = (x, y, w, c, o) => { const [a, d] = T(x, y); b.hcn(a, d, w * k, c * k, o); }, s = 20 * p.s, g = p.g * 13;
    // tấm trên sang trái, tấm dưới sang phải, thân bu lông tách ở mặt tiếp xúc y = 125
    h(110 - s, 91 - g, 260, 34, { f: 'vat2', c: 'ink' }); h(230 + s, 125 + g, 260, 34, { f: 'vat2', c: 'ink' });
    h(279 - s, 78 - g, 42, 47); h(268 - s, 64 - g, 64, 15); h(279 + s, 125 + g, 42, 47); h(268 + s, 172 + g, 64, 15);
    if (s + g < 1) { const [a, d] = T(280, 124); b.hcn(a, d - 2, 40 * k, 6, { f: 'vat', c: 'none' }); }
    const m = 1 - p.z; b.ten(108 - s, 108, 108 - s - 62 * p.q, 108, 'p', 4.5, 18, m).ten(492 + s, 142, 492 + s + 62 * p.q, 142, 'p', 4.5, 18, m).chu(78 - s, 92, '*F*', { a: 'giua', c: 'p', o: p.q * m }).chu(522 + s, 126, '*F*', { a: 'giua', c: 'p', o: p.q * m }).chi(390, 40, 336, 68, 'Bu lông', { o: m * (1 - p.s) });
    const [cx, y1] = T(300 - s, 125 - g), [dx, y2] = T(300 + s, 125 + g); b.ten(cx - 44, y1 + 13, cx - 44 + 88 * p.v, y1 + 13, 'v', 4.5, 18, p.v).ten(dx + 44, y2 - 13, dx + 44 - 88 * p.v, y2 - 13, 'v', 4.5, 18, p.v);
    b.chu(20, 128, 'Lực cắt *V*', { c: 'v', o: p.v }).chu(cx, y1 - 60, 'Nửa trên', { a: 'giua', o: p.z }).chu(dx, y2 + 72, 'Nửa dưới', { a: 'giua', o: p.z });
  },
  canh: [{ ten: 'Kéo hai tấm thép về hai phía', chu: 'Tấm thép trên bị kéo sang trái, tấm thép dưới bị kéo sang phải. Bu lông xuyên qua cả hai tấm, nên nửa trên của bu lông bị đẩy sang trái, nửa dưới bị đẩy sang phải.', buoc: [[1200, { q: 1 }]] },
    { ten: 'Nếu hai nửa của bu lông không dính vào nhau', chu: 'Hai nửa của bu lông sẽ trượt lệch nhau theo hai tấm thép.', buoc: [[1500, { s: 1 }]] },
    { ten: 'Bu lông thật, nhìn gần', chu: 'Bu lông thật là một khối liền. Nửa trên sắp trượt sang trái thì bị nửa dưới kéo lại sang phải. Nửa dưới sắp trượt sang phải thì bị nửa trên kéo lại sang trái. Lực kéo lại đó là {v:lực cắt *V*}.', buoc: [[1500, { z: 1, s: .3 }], [700, { g: 1 }], [700, { v: 1 }]] }] };
const mat = { so: '3.2', chuThich: '(a) Ứng suất pháp, (b) ứng suất cắt.', khung: [0, 0, 600, 220], p0: {}, ve(b) {
  const tr = x => { b.hcn(x, 40, 110, 120).duong(`M${x + 110} 40v120`, { c: 'ink', w: 3 }); };
  tr(50); for (let i = 0; i < 6; i++) b.ten(160, 50 + i * 20, 216, 50 + i * 20, 's', 3, 13); b.chu(236, 108, '*σ*', { c: 's' }).chu(130, 200, '(a) Kéo thanh', { a: 'giua' });
  tr(350); for (let i = 0; i < 4; i++) b.ten(468, 44 + i * 30, 468, 68 + i * 30, 't', 3, 12); b.chu(486, 108, '*τ*', { c: 't' }).chu(420, 200, '(b) Cắt ngang thân bu lông', { a: 'giua' }); } };
/* mối nối bằng bu lông: n = 2 hoặc 3 tấm thép, tâm bu lông ở x; cat = vẽ chỗ bị cắt; F = chữ ghi lực */
HK.c1.noi = (b, n, x, cat, F = '*F*', nua = '*F*/2') => {
  const bl = (y, h) => b.hcn(x - 15, y, 30, h).hcn(x - 24, y - 11, 48, 12).hcn(x - 24, y + h - 1, 48, 12), vc = y => cat && b.duong(`M${x - 34} ${y}h68`, { c: 'v', w: 3, da: '7 5' }), t = (a, y) => b.hcn(x + a, y, 130, 26, { f: 'vat2' }), F1 = (a, y, d, c) => b.ten(x + a, y, x + a + d, y, 'p', 4, 16).chu(x + a + d * .56, y - 13, c, { c: 'p', a: 'giua' });
  if (n === 2) { t(-89, 84); t(-41, 110); bl(76, 68); vc(110); F1(-90, 97, -47, F); F1(90, 123, 47, F); }
  else { t(-89, 71); t(-41, 97); t(-89, 123); bl(63, 94); vc(97); vc(123); F1(-90, 84, -40, nua); b.ten(x - 90, 136, x - 130, 136, 'p', 4, 16).chu(x - 112, 166, nua, { c: 'p', a: 'giua' }); F1(90, 110, 56, F); }
};
const may = { so: '3.3', chuThich: 'Số chỗ bu lông bị cắt: (a) một chỗ, (b) hai chỗ.', khung: [0, 0, 600, 250], p0: {}, ve(b) {
  HK.c1.noi(b, 2, 145, 1); HK.c1.noi(b, 3, 441, 1);
  b.chu(145, 206, '(a) Hai tấm thép', { a: 'giua' }).chu(145, 234, '*V* = *F*', { a: 'giua', c: 'v' }).chu(441, 206, '(b) Ba tấm thép', { a: 'giua' }).chu(441, 234, '*V* = *F*/2', { a: 'giua', c: 'v' }); } };
/* ba tấm thép, hai bu lông: bốn chỗ bị cắt */
const nhieu = { so: '3.4', chuThich: 'Ba tấm thép nối bằng hai bu lông.', khung: [0, 0, 600, 216], p0: {}, ve(b) {
  b.hcn(120, 62, 280, 26, { f: 'vat2' }).hcn(200, 88, 280, 26, { f: 'vat2' }).hcn(120, 114, 280, 26, { f: 'vat2' });
  for (const x of [250, 350]) { b.hcn(x - 15, 52, 30, 98).hcn(x - 24, 42, 48, 12).hcn(x - 24, 148, 48, 12); for (const y of [88, 114]) b.duong(`M${x - 30} ${y}h60`, { c: 'v', w: 3, da: '7 5' }); }
  b.ten(481, 101, 542, 101, 'p', 4.5, 18).chu(552, 108, '*F*', { c: 'p' }).ten(119, 75, 82, 75, 'p', 4, 16).ten(119, 127, 82, 127, 'p', 4, 16).chu(74, 82, '*F*/2', { c: 'p', a: 'phai' }).chu(74, 134, '*F*/2', { c: 'p', a: 'phai' }).chu(300, 200, 'Mỗi bu lông giữ *F*/2, mỗi chỗ bị cắt *V* = *F*/4', { a: 'giua', c: 'v' }); } };
/* chốt A giữ đầu thanh: hai lực vuông góc, rồi một lực chéo thay cho cả hai */
const cheo = { so: '3.5', chuThich: '(a) Thanh *AB* gắn vào tường bằng chốt *A*, (b) lực mà thanh kéo chốt *A*.', khung: [0, 0, 600, 262], p0: {}, ve(b) {
  b.tuong(40, 40, 170).hcn(40, 94, 206, 20).tron(58, 104, 8, { f: 'bg' }).tron(58, 104, 24, { f: 'none', c: 'mut', da: '6 4' }).ten(80, 92, 362, 40, 'mut', 1.6, 11).chu(54, 152, '*A*').chu(222, 90, '*B*').ten(240, 104, 306, 154, 'p', 4.5, 18).chu(262, 168, 'tải', { a: 'phai', c: 'p' }).chu(150, 250, '(a)', { a: 'giua' });
  const x = 400, y = 46, w = 96, h = 128; b.duong(`M${x + w} ${y}v${h}h${-w}`, { c: 'mut', w: 1.6, da: '7 5' }).ten(x, y, x + w, y, 'n', 4, 16).ten(x, y, x, y + h, 'n', 4, 16).ten(x, y, x + w, y + h, 'v', 4.5, 18).tron(x, y, 8, { f: 'bg' }).chu(x - 14, y - 6, '*A*', { a: 'phai' }).chu(x + w + 8, y + 2, '*A*_{x}', { c: 'n' }).chu(x - 10, y + h - 8, '*A*_{y}', { a: 'phai', c: 'n' }).chu(x + w + 8, y + h + 8, '*F*_{A}', { c: 'v' }).chu(460, 250, '(b)', { a: 'giua' }); } };
const nua = d => b => { b.hcn(130, 20, 60, 34).hcn(130, 54, 60, 34).hcn(130, 88, 60, 34); b.ten(191, 71, 250, 71, 'p', 4, 16).chu(256, 78, '*F*', { c: 'p' }); const l = d ? 30 : 60; b.ten(160 + l / 2, 54, 160 - l / 2, 54, 'v', 4, 14).ten(160 + l / 2, 88, 160 - l / 2, 88, 'v', 4, 14).chu(116, 61, d ? '*F*/2' : '*F*', { a: 'phai', c: 'v' }).chu(116, 95, d ? '*F*/2' : '*F*', { a: 'phai', c: 'v' }); };
HK.bai['tr2005-c1-b3'] = { mon: 'tr2005', ten: 'Ứng suất cắt', phut: 7, khoi: [
  'Hai tấm thép nối với nhau bằng một bu lông. Kéo hai tấm thép về hai phía đủ mạnh thì bu lông đứt ngang thân.', { hinh: keo },
  '{v:Lực cắt *V*} cũng là nội lực, vì do nửa này của bu lông tác dụng lên nửa kia. Lực cắt nằm dọc theo mặt cắt, còn lực dọc thì vuông góc với mặt cắt. Kéo hai tấm thép càng mạnh thì lực cắt càng lớn.',
  { h: 'Chia lực cắt cho diện tích' }, 'Bu lông mảnh dễ đứt hơn bu lông to, vì cùng một lực cắt mà diện tích chịu cắt nhỏ hơn. Vậy ta cũng chia lực cho diện tích, giống như với lực dọc.', { hinh: mat },
  'Phần lực cắt mà mỗi đơn vị diện tích của mặt cắt chịu gọi là {t:ứng suất cắt *τ*}. Lực cắt càng lớn hoặc mặt cắt càng nhỏ thì ứng suất cắt càng lớn.',
  { ct: '{t:*τ*} = [[{v:*V*}|*A*]]', khi: ['{v:*V*}: lực cắt tại mặt cắt đó, tính bằng N.', '*A*: diện tích chỗ bị cắt, tính bằng mm². Với bu lông và chốt thì đó là mặt cắt ngang thân, với mối dán thì đó là diện tích lớp keo.', '{t:*τ*}: tính bằng MPa.', 'Ứng suất cắt thật không chia đều hẳn, nên đây là giá trị trung bình.'] }, { moc: 1 },
  { h: 'Bu lông bị cắt ở mấy chỗ?' }, 'Đếm số chỗ mà hai tấm thép kề nhau muốn trượt lệch nhau. Mỗi chỗ như vậy là một mặt cắt chịu lực.', { hinh: may },
  { ds: ['Nối hai tấm thép thì bu lông bị cắt ở một chỗ. Chỗ đó chịu trọn lực: *V* = *F*.', 'Nối ba tấm thép thì bu lông bị cắt ở hai chỗ. Đoạn bu lông ở giữa bị kéo bằng lực *F* và được hai chỗ giữ lại, mỗi chỗ giữ một nửa: *V* = *F*/2.'] },
  'Có nhiều bu lông giống nhau thì các bu lông chia đều lực kéo. Chia *F* cho số bu lông trước, rồi chia tiếp cho số chỗ bị cắt của một bu lông.', { hinh: nhieu },
  { h: 'Bài mẫu' }, 'Lực kéo *F* = 20 kN, bu lông đường kính *d* = 16 mm. Tính ứng suất cắt trong bu lông khi nối hai tấm và khi nối ba tấm.',
  { mau: [['Diện tích mặt cắt ngang thân bu lông', '*A* = [[π · 16²|4]] = 201.1 mm²', 'Bu lông bị cắt ngang thân, nên lấy diện tích hình tròn đường kính 16 mm.'], ['Nối hai tấm thép: một chỗ bị cắt', '*τ* = [[20 000|201.1]] = 99.5 MPa', 'Chỗ bị cắt duy nhất chịu trọn 20 kN.'], ['Nối ba tấm thép: hai chỗ bị cắt', '*τ* = [[10 000|201.1]] = 49.7 MPa', 'Mỗi chỗ chỉ chịu 10 kN, nên ứng suất cắt giảm một nửa.']] },
  { h: 'Chốt bị kéo theo hai phương' }, 'Đầu *A* của thanh *AB* gắn vào tường bằng một cái chốt. Tải kéo đầu *B* chếch xuống, nên thanh vừa kéo chốt ra xa tường, vừa kéo chốt xuống. Hai lực vuông góc đó gọi là *A*_{x} và *A*_{y}.', { hinh: cheo },
  'Một lực chéo {v:*F*_{A}} thay được cho cả hai lực. Chốt bị cắt bởi lực chéo này, và giữ thanh lại bằng một lực lớn như vậy nhưng ngược chiều.',
  { ct: '{v:*F*_{A}} = #{*A*_{x}² + *A*_{y}²}', khi: ['*A*_{x}: lực ngang ở chốt. *A*_{y}: lực đứng ở chốt.', 'Ví dụ *A*_{x} = 6 kN, *A*_{y} = 8 kN thì *F*_{A} = 10 kN, không phải 14 kN.', 'Có *F*_{A} rồi mới chia cho số chỗ bị cắt của chốt.'] },
  { h: 'Chỗ dễ nhầm' }, 'Nối ba tấm thép, lực cắt ở mỗi chỗ là bao nhiêu?', { doi: [{ khung: [40, 6, 250, 124], hinh: nua(1), t: 'Đoạn giữa của bu lông đứng yên, nên hai lực giữ cộng lại bằng *F*. Mỗi lực là *F*/2.' }, { khung: [40, 6, 250, 124], hinh: nua(0), t: 'Lấy *V* = *F* ở cả hai chỗ. Hai lực giữ cộng lại thành 2*F*, lớn hơn lực kéo, nên đoạn giữa không thể đứng yên.' }] },
  { h: 'Luyện tập' }, { cau: 'c1-b3' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c1', ct: '{t:*τ*} = [[{v:*V*}|*A*]]', khi: ['*τ*: ứng suất cắt trung bình (MPa). *V*: lực cắt (N). *A*: diện tích chỗ bị cắt (mm²).', 'Bu lông bị cắt một chỗ: *V* = *F*. Bị cắt hai chỗ: *V* = *F*/2.', 'Nhiều bu lông giống nhau: chia *F* cho số bu lông, rồi chia cho số chỗ bị cắt của một bu lông.'] },
  { mon: 'tr2005', chuong: 'c1', ct: '{v:*F*_{A}} = #{*A*_{x}² + *A*_{y}²}', khi: ['*F*_{A}: lực mà chốt *A* chịu. *A*_{x}, *A*_{y}: phần ngang và phần đứng của lực đó.', 'Dùng khi chốt vừa bị kéo ngang vừa bị kéo đứng.'] });
})();
