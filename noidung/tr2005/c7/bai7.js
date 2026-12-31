(() => {
const { truc, o, van } = HK.c7, f = HK.f;
/* 7.1: cùng bị vặn, thép mềm gãy ngang, phấn gãy xiên */
const gay = { so: '7.1', chuThich: 'Thanh thép mềm và viên phấn bị vặn.', khung: [0, 0, 600, 250], p0: { q: 0, g: 0 }, ve(b, p) {
  [[54, 0, 'Thép mềm', 70], [174, 1, 'Phấn', 26]].forEach(([y, xien, ten, v]) => { van(b, 120, 480, y, 30, 300, { q: p.q * (1 - p.g), v: v * p.q, g: p.g, xien }); b.chu(300, y + 64, ten, { a: 'giua' }); });
}, canh: [
  { ten: 'Vặn hai thanh', chu: 'Hai thanh bị vặn cùng một kiểu. Thép mềm xoắn được nhiều hơn phấn.', buoc: [[1600, { q: 1 }]] },
  { ten: 'Hai thanh gãy', chu: 'Thép mềm yếu khi bị trượt, nên gãy theo mặt cắt có {t:*τ*} lớn nhất. Phấn yếu khi bị kéo, nên gãy theo mặt cắt có {s:*σ*} lớn nhất, xiên 45°.', buoc: [[1400, { g: 1 }]] }] };
/* 7.2: so vòng tròn của điểm đang xét với vòng tròn của thanh thử, vật vẽ ở bên trái. a: thanh thử, b: điểm đang xét, m: tải gấp mấy lần */
const so1 = { so: '7.2', chuThich: 'Thanh thử và điểm đang xét (MPa).', khung: [0, 0, 600, 290], p0: { a: 0, b: 0, m: 1 }, ve(b, p) {
  const x0 = 240, y = 146, R = 118, k = R / 120, C = x0 + 40 * p.m * k, r = 50 * p.m * k; truc(b, x0, y, { x1: 206, x2: 526, y1: 12, y2: 284 });
  b.hcn(56, 44, 80, 26).chu(96, 98, 'Thanh thử', { a: 'giua' }); if (p.a > .02) b.ten(54, 57, 22, 57, 's', 4.5, 15, p.a).ten(138, 57, 170, 57, 's', 4.5, 15, p.a).chu(152, 38, '240', { a: 'giua', c: 's', o: p.a });
  if (p.b > .02) { o(b, 96, 188, 24, 0, 90 * p.m, -10 * p.m, 0, .17, { them: 8, min: 15, w: 4, o: p.b }); b.chu(152, 172, String(Math.round(90 * p.m)), { a: 'giua', c: 's', o: p.b }).chu(106, 146, String(Math.round(10 * p.m)), { c: 's', o: p.b }).chu(96, 262, 'Điểm đang xét', { a: 'giua', o: p.b }); }
  if (p.a > .02) b.duong(`M${x0 + 8} ${y - R}H500M${x0 + 8} ${y + R}H500`, { c: 'mut', w: 1.6, da: '7 6', o: p.a }).tron(x0 + R, y, R, { f: 'none', c: 'mut', w: 3, o: p.a }).chu(x0 + 2 * R + 6, y + 27, '240', { c: 's', o: p.a }).chu(506, y - R + 7, '*τ* = 120', { c: 't', o: p.a });
  if (p.b > .02) b.tron(C, y, r, { f: 'none', c: p.m > 2.395 ? 'p' : 'ink', w: 4, o: p.b }).duong(`M${f(C)} ${y}V${f(y - r)}`, { c: 't', w: 5, o: p.b }).tron(C, y, 4, { f: 'ink', c: 'none', o: p.b }).chu(C + 9, y - r / 2 + 8, String(Math.round(50 * p.m)), { c: 't', o: p.b });
}, canh: [
  { ten: 'Thanh thử lúc bắt đầu chảy', chu: 'Kéo tới 240 MPa thì thanh thử bắt đầu chảy. Lúc đó ứng suất cắt lớn nhất trong thanh là 120 MPa.', buoc: [[1200, { a: 1 }]] },
  { ten: 'Điểm đang xét', chu: 'Điểm này bị kéo 90 MPa và bị nén 10 MPa. Ứng suất cắt lớn nhất mới là 50 MPa, nên thép chưa chảy.', buoc: [[1200, { b: 1 }]] },
  { ten: 'Tăng tải', chu: 'Tải tăng tới 2.4 lần thì ứng suất cắt lớn nhất chạm 120 MPa, thép bắt đầu chảy. Vậy hệ số an toàn là 2.4.', buoc: [[2600, { m: 2.4 }]], keo: { ten: 'Kéo để tăng tải', k: 'm', min: 1, max: 2.4, buoc: .01, so: p => `<span>${p.m.toFixed(1)} lần</span><span>{t:*τ*_{max} = ${Math.round(50 * p.m)}}</span>` } }] };
/* 7.3: mỗi loại vật liệu so một đoạn khác nhau trên vòng tròn */
const hai = { so: '7.3', chuThich: '(a) Vật liệu dẻo so đường kính, (b) vật liệu giòn so *σ*_{1}.', khung: [0, 0, 600, 250], p0: {}, ve(b) {
  [[62, 0, '(a)'], [352, 1, '(b)']].forEach(([x0, g, t]) => { const y = 108, k = 1.6, C = x0 + 40 * k, R = 50 * k; truc(b, x0, y, { x1: x0 - 34, x2: x0 + 176, y1: 12, y2: 200 }); b.tron(C, y, R, { f: 'none', c: 'ink', w: 2.2 }).duong(`M${g ? x0 : C - R} ${y}H${C + R}`, { c: 's', w: 7 }).tron(C - R, y, 5, { f: 'ink', c: 'none' }).tron(C + R, y, 5, { f: 'ink', c: 'none' }).chu(C + R + 5, y - 13, '*σ*_{1}', { c: 's' }).chu(C - R - 6, y - 13, '*σ*_{2}', { a: 'phai', c: 's' }).chu(C, 238, t, { a: 'giua' }); }); } };
const nham = sai => b => { const x0 = 78, y = 104, k = 1.5, C = x0 + 40 * k, R = 50 * k, c = sai ? 'p' : 'dung'; truc(b, x0, y, { x1: x0 - 34, x2: 250, y1: 12, y2: 192 }); b.tron(C, y, R, { f: 'none', c: 'ink' }).duong(`M${sai ? x0 : C - R} ${y}H${C + R}`, { c, w: 7 }).chu(C + 4, y + 28, sai ? '90' : '100', { a: 'giua', c }); };
HK.bai['tr2005-c7-b7'] = { mon: 'tr2005', ten: 'Chuẩn bền', phut: 7, khoi: [
  'Vặn một thanh thép mềm và một viên phấn cho tới khi gãy. Thanh thép gãy ngang, viên phấn gãy xiên.', { hinh: gay },
  'Khi kéo thì {t:*τ*} lớn nhất nằm ở mặt cắt xoay 45°. Khi vặn thì {t:*τ*} lớn nhất nằm ngay ở mặt cắt ngang, vì chấm của mặt này ở đúng chỗ thấp nhất của vòng tròn Mohr. Vì vậy thanh thép bị vặn gãy ngang.',
  'Vậy muốn biết một điểm đã hỏng chưa thì xem vật liệu hỏng kiểu nào. Vật liệu dẻo như thép thì so {t:*τ*} lớn nhất, vật liệu giòn như gang thì so {s:*σ*} lớn nhất. Quy tắc so đó gọi là **chuẩn bền**.',
  { h: 'Vật liệu dẻo: chuẩn Tresca' }, 'Bảng vật liệu chỉ cho biết kết quả kéo thử: thép này bắt đầu chảy ở *σ*_{Y} = 240 MPa. Điểm đang xét thì có *σ*_{1} = 90 MPa, *σ*_{2} = −10 MPa. Chuẩn Tresca so bằng ứng suất cắt lớn nhất, tức là bán kính vòng tròn Mohr.', { hinh: so1 },
  'So bán kính hay so đường kính cũng như nhau. Đường kính của thanh thử lúc chảy đúng bằng *σ*_{Y}, nên lấy đường kính của điểm đang xét so thẳng với *σ*_{Y} cho tiện. Con số đem so với *σ*_{Y} như vậy gọi là **ứng suất tương đương** *σ*_{tđ}.',
  { ct: '*σ*_{tđ} = *σ*_{1} − *σ*_{2}, F.S. = [[*σ*_{Y}|*σ*_{tđ}]]', khi: ['Chuẩn Tresca. *σ*_{2} thế cả dấu. F.S.: hệ số an toàn. *σ*_{Y}: giới hạn chảy (MPa).', 'Dùng khi *σ*_{1} dương, *σ*_{2} âm hoặc bằng 0. Hai số cùng dấu thì lấy số có độ lớn lớn hơn, vì phương thứ ba, vuông góc với mặt vật, có ứng suất bằng 0.'] },
  { h: 'Vật liệu dẻo: chuẩn von Mises' }, 'Vặn một trục làm bằng thép này thì chuẩn Tresca đoán trục chảy khi {t:*τ*} = 120 MPa. Kết quả thí nghiệm thường muộn hơn, vào khoảng 0.58*σ*_{Y}, tức là gần 139 MPa. Chuẩn von Mises khớp với con số này hơn.',
  { ct: '*σ*_{tđ} = #{*σ*_{1}² − *σ*_{1}*σ*_{2} + *σ*_{2}²}', khi: ['*σ*_{2} thế cả dấu. F.S. vẫn bằng *σ*_{Y}/*σ*_{tđ}.', 'Thử lại với trục bị vặn: *σ*_{1} = *τ*, *σ*_{2} = −*τ* nên *σ*_{tđ} = #{3} · *τ*. Cho *σ*_{tđ} = *σ*_{Y} thì *τ* = 0.58*σ*_{Y}, đúng như thí nghiệm.', 'Chuẩn Tresca cho hệ số an toàn nhỏ hơn hoặc bằng, nên thiên về an toàn. Đề ghi chuẩn nào thì dùng chuẩn đó.'] },
  { h: 'Vật liệu giòn' }, 'Gang yếu khi bị kéo, nên chỉ so {s:*σ*_{1}} với giới hạn bền khi kéo *σ*_{u}.', { hinh: hai },
  { ct: 'F.S. = [[*σ*_{u}|*σ*_{1}]]', khi: ['Chuẩn ứng suất pháp lớn nhất, dùng cho vật liệu giòn bị kéo.', 'Nếu *σ*_{2} âm thì so thêm độ lớn của *σ*_{2} với giới hạn bền khi nén.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Một điểm có *σ*_{1} = 90 MPa, *σ*_{2} = −10 MPa. Tính hệ số an toàn khi vật liệu là thép có *σ*_{Y} = 240 MPa, và khi là gang có *σ*_{u} = 180 MPa.',
  { mau: [['Thép, chuẩn Tresca', '*σ*_{tđ} = 90 − (−10) = 100 MPa, F.S. = [[240|100]] = 2.4', 'Trừ một số âm thành cộng.'], ['Thép, chuẩn von Mises', '*σ*_{tđ} = #{90² + 90 · 10 + 10²} = 95.4 MPa, F.S. = [[240|95.4]] = 2.52', '−*σ*_{1}*σ*_{2} thành +90 · 10 vì *σ*_{2} âm.'], ['Gang', 'F.S. = [[180|90]] = 2', '*σ*_{2} chỉ nén 10 MPa, rất nhỏ so với giới hạn bền khi nén, nên chỉ xét *σ*_{1}.']] },
  { h: 'Chỗ dễ nhầm' }, 'Với thép, chia 240 MPa cho số nào?', { doi: [{ khung: [30, 0, 300, 196], hinh: nham(0), t: 'Chia cho cả đường kính, 100 MPa, ra hệ số an toàn 2.4.' }, { khung: [30, 0, 300, 196], hinh: nham(1), t: 'Chia cho *σ*_{1} = 90 MPa, ra 2.67. Phần bị nén 10 MPa cũng góp vào ứng suất cắt mà bị bỏ quên.' }] },
  { h: 'Luyện tập' }, { cau: 'c7-b7' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c7', ct: '*σ*_{tđ} = *σ*_{1} − *σ*_{2}', khi: ['Chuẩn Tresca cho vật liệu dẻo, khi *σ*_{1} dương và *σ*_{2} âm hoặc bằng 0. F.S. = *σ*_{Y}/*σ*_{tđ}.', '*σ*_{1} và *σ*_{2} cùng dấu thì lấy số có độ lớn lớn hơn.'] },
  { mon: 'tr2005', chuong: 'c7', ct: '*σ*_{tđ} = #{*σ*_{1}² − *σ*_{1}*σ*_{2} + *σ*_{2}²}', khi: ['Chuẩn von Mises cho vật liệu dẻo. F.S. = *σ*_{Y}/*σ*_{tđ}.'] },
  { mon: 'tr2005', chuong: 'c7', ct: 'F.S. = [[*σ*_{u}|*σ*_{1}]]', khi: ['Vật liệu giòn bị kéo. *σ*_{u}: giới hạn bền khi kéo.'] });
})();
