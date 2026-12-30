(() => {
const c2 = HK.c2;
const dut = { so: '4.1', chuThich: 'Thanh thép và thanh gang bị kéo tới đứt.', khung: [0, 0, 600, 236], p0: { q: 0, g: 0, d: 0, t: 0, h: 0 },
  ve(b, p) {
    const v = (y, d, th, ho, q, ten) => { const a = 180 - d / 2, z = 420 + d / 2; c2.than(b, a, z, y, 40, th, ho); b.duong(`M180 ${y - 34}v68M420 ${y - 34}v68`, { c: 'mut', w: 1.4, da: '6 5' }); c2.keo2(b, a - ho / 2, z + ho / 2, y, 50 * q, Math.min(1, q * 3)); b.chu(300, y - 38, ten, { a: 'giua' }); };
    v(62, p.d, p.t, p.h * 36, p.q * (1 - p.h), 'Thép'); v(178, p.g > 0 ? 2 : p.q * 2, 0, p.g * 12, p.q * (1 - p.g), 'Gang');
  },
  canh: [{ ten: 'Kéo cả hai thanh', chu: 'Hai vạch đứt đánh dấu chiều dài lúc đầu. Thanh gang đứt đột ngột khi hai đầu thanh gang gần như chưa rời khỏi vạch.', buoc: [[1500, { q: .7, d: 12 }], [350, { g: 1 }]] },
    { ten: 'Kéo tiếp thanh thép', chu: 'Thanh thép dài ra thấy rõ, thắt lại ở giữa, rồi mới đứt.', buoc: [[1900, { q: 1, d: 60 }], [900, { d: 74, t: .5 }], [400, { h: 1 }]] }] };
const hai = { so: '4.2', chuThich: 'Biểu đồ của thép và của gang khi bị kéo (trục *ε* không theo tỉ lệ).', khung: [0, 0, 600, 306], p0: {}, ve(b) {
  const x0 = 78, y0 = 268, k = .52; c2.truc(b, x0, y0, 556, 26); b.duong(c2.thep(x0, y0, k, 4), { c: 'ink', w: 3.5 }).chu(x0 + 418, y0 - 148, 'Thép đứt', { a: 'phai' });
  b.duong(`M${x0} ${y0}Q${x0 + 34} ${y0 - 72} ${x0 + 72} ${y0 - 180 * k}`, { c: 'ink', w: 3.5 }).tron(x0 + 72, y0 - 180 * k, 6, { f: 'ink' }).chu(x0 + 88, y0 - 180 * k + 18, 'Gang đứt').tron(x0 + 430, y0 - 330 * k, 6, { f: 'ink' }); } };
const ghep = { so: '4.3', chuThich: 'Đo khoảng cách giữa hai dấu trước khi kéo và sau khi đứt.', khung: [0, 0, 600, 270], p0: {}, ve(b) {
  b.hcn(120, 24, 360, 40).duong('M200 24v40M400 24v40', { c: 'e', w: 3 }).kt(200, 400, 98, '*L*_{0}', { g: 24, doc: 28 });
  c2.than(b, 94, 506, 172, 40, .5, 5); b.duong('M174 152v40M426 152v40', { c: 'e', w: 3 }).kt(174, 426, 226, '*L*_{f}', { g: 24, doc: 28 }); b.chu(108, 51, 'Trước', { a: 'phai' }).chu(82, 179, 'Sau', { a: 'phai' }); } };
const chonHong = ok => b => { const x0 = 40, y0 = 118, k = .2; b.ten(x0, y0 + 6, x0, 10, 'ink', 2, 10).ten(x0 - 6, y0, 320, y0, 'ink', 2, 10).chu(28, 22, '*σ*', { a: 'phai', c: 's' }).chu(324, y0 + 6, '*ε*', { c: 'e' }); let d = `M${x0} ${y0}`; for (let i = 1; i <= 40; i++) d += `L${HK.f(x0 + c2.px(i / 10) * .58)} ${HK.f(y0 - c2.sig(i / 10) * k)}`; b.duong(d, { c: 'ink', w: 3 }); const s = ok ? 240 : 400, m = ok ? 's' : 'p'; b.duong(`M${x0} ${y0 - s * k}H300`, { c: m, w: 2.5, da: '7 5' }).chu(ok ? 300 : 44, ok ? y0 - s * k + 26 : y0 - s * k - 10, ok ? '240 MPa' : '400 MPa', { a: ok ? 'phai' : '', c: m }); };
HK.bai['tr2005-c2-b4'] = { mon: 'tr2005', ten: 'Vật liệu dẻo và vật liệu giòn', phut: 6, khoi: [
  'Kéo một thanh thép và một thanh gang cho tới khi đứt. Thanh thép dài ra thấy rõ rồi mới đứt, còn thanh gang đứt đột ngột mà không báo trước.', { hinh: dut },
  'Vật liệu dài ra nhiều trước khi đứt gọi là **vật liệu dẻo**: thép, nhôm, đồng. Vật liệu đứt khi gần như chưa dài ra gọi là **vật liệu giòn**: gang, bê tông, kính.', { hinh: hai },
  'Biểu đồ của thép kéo dài rất xa sang phải, tức là *ε* lúc đứt rất lớn. Biểu đồ của gang dừng lại rất sớm. Gang đứt trước khi kịp dài hẳn ra, nên không có giới hạn chảy, chỉ có {s:giới hạn bền *σ*_{u}} ở chỗ đứt.',
  { h: 'Đo xem vật liệu dẻo tới đâu' }, 'Trước khi kéo, vạch hai dấu lên thanh mẫu, cách nhau *L*_{0}. Kéo tới đứt, ghép hai nửa lại rồi đo khoảng cách giữa hai dấu, được *L*_{f}.', { hinh: ghep },
  'Phần dài thêm sau khi đứt, tính theo phần trăm của *L*_{0}, gọi là **độ giãn dài khi đứt**. Đây là số phần trăm, khác với độ giãn *δ* tính bằng mm. Vật liệu càng dẻo thì số này càng lớn. Mốc thường dùng là 5%: từ 5% trở lên là dẻo, dưới 5% là giòn.',
  { ct: 'Độ giãn dài khi đứt = [[*L*_{f} − *L*_{0}|*L*_{0}]] · 100%', khi: ['*L*_{0}: khoảng cách giữa hai dấu lúc chưa kéo.', '*L*_{f}: khoảng cách giữa hai dấu sau khi đứt và ghép lại, cùng đơn vị với *L*_{0}.'] }, { moc: 1 },
  { h: 'Lấy mức nào làm mức hỏng?' }, 'Ở chương 1, ứng suất cho phép bằng ứng suất làm vật liệu hỏng *σ*_{fail} chia cho hệ số an toàn F.S. Giờ ta biết lấy *σ*_{fail} ở đâu.',
  { ct: '{s:*σ*_{allow}} = [[*σ*_{fail}|F.S.]]', khi: ['Vật liệu dẻo: *σ*_{fail} = *σ*_{Y}, vì chảy là thanh đã dài hẳn ra, không dùng tiếp được.', 'Vật liệu giòn: *σ*_{fail} = *σ*_{u}, vì vật liệu giòn không chảy mà đứt luôn.', 'Mức nén mà gang và bê tông chịu được lớn gấp nhiều lần mức kéo, nên bảng ghi riêng *σ*_{u} khi kéo và *σ*_{u} khi nén. Thanh bị kéo thì lấy số khi kéo.'] },
  { h: 'Bài mẫu' }, 'Đoạn *BC* của thanh bậc *ABC* bị kéo với ứng suất 100 MPa. Lấy F.S. = 2. Làm đoạn này bằng thép (*σ*_{Y} = 240 MPa, *σ*_{u} = 400 MPa) hay bằng gang (*σ*_{u} khi kéo = 180 MPa) thì an toàn?',
  { mau: [['Thép là vật liệu dẻo', '*σ*_{allow} = [[240|2]] = 120 MPa', 'Lấy giới hạn chảy làm mức hỏng.'], ['Gang là vật liệu giòn', '*σ*_{allow} = [[180|2]] = 90 MPa', 'Gang không chảy, nên lấy giới hạn bền khi kéo làm mức hỏng.'], ['So với ứng suất 100 MPa', '100 < 120, 100 > 90', 'Đoạn *BC* bằng thép thì an toàn, bằng gang thì không.']] },
  { h: 'Chỗ dễ nhầm' }, 'Thép có *σ*_{Y} = 240 MPa và *σ*_{u} = 400 MPa. Lấy số nào làm mức hỏng?', { doi: [{ khung: [0, 0, 350, 136], hinh: chonHong(1), t: 'Lấy 240 MPa. Với F.S. = 1.6 thì mức cho phép là 150 MPa, thanh không chảy.' }, { khung: [0, 0, 350, 136], hinh: chonHong(0), t: 'Lấy 400 MPa. Với F.S. = 1.6 thì mức cho phép là 250 MPa, còn cao hơn cả giới hạn chảy. Thanh chưa đứt nhưng đã dài hẳn ra.' }] }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c2', ct: 'Độ giãn dài khi đứt = [[*L*_{f} − *L*_{0}|*L*_{0}]] · 100%', khi: ['*L*_{0}, *L*_{f}: khoảng cách giữa hai dấu trước khi kéo và sau khi đứt.', 'Từ 5% trở lên là vật liệu dẻo, dưới 5% là vật liệu giòn.'] },
  { mon: 'tr2005', chuong: 'c2', ct: '*σ*_{allow} = [[*σ*_{fail}|F.S.]]', khi: ['Vật liệu dẻo: *σ*_{fail} = *σ*_{Y}.', 'Vật liệu giòn: *σ*_{fail} = *σ*_{u}. Bị kéo thì lấy *σ*_{u} khi kéo, bị nén thì lấy *σ*_{u} khi nén.'] });
})();
