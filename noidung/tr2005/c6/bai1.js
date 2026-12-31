(() => {
const { mat, th, ung, CN } = HK.c6, f = HK.f;
/* cục tẩy bị bẻ cong thành cung tròn: lớp giữa giữ nguyên chiều dài */
const L = 340, D = 45, YG = 128;
const tay = { so: '1.1', chuThich: 'Bẻ cong một cục tẩy có kẻ vạch.', khung: [0, 0, 600, 250], p0: { q: 0, c: 0 }, ve(b, p) {
  const k = Math.max(1e-5, .0034 * p.q), R = 1 / k, P = (s, w) => [300 + (R + w) * Math.sin(s * k), YG + (R + w) * Math.cos(s * k) - R + 14 * p.q], t = a => `${f(a[0])} ${f(a[1])}`, lop = w => Array.from({ length: 31 }, (_, i) => t(P(-L / 2 + L * i / 30, w)));
  const n = 6; b.duong('M' + lop(-D).join('L') + 'L' + lop(D).reverse().join('L') + 'Z', { f: 'vat2' });
  for (let i = 0; i < n; i++) { const w = -D + 2 * D * (i + .5) / n; b.duong('M' + lop(-D + 2 * D * i / n).join('L') + 'L' + lop(-D + 2 * D * (i + 1) / n).reverse().join('L') + 'Z', { f: 'et', o: Math.abs(w) / D * p.q }); }
  for (let i = 1; i < 11; i++) { const s = -L / 2 + L * i / 11; b.duong(`M${t(P(s, -D))}L${t(P(s, D))}`, { c: 'mut', w: 1.8 }); }
  b.duong('M' + lop(-D).join('L') + 'L' + lop(D).reverse().join('L') + 'Z', { c: 'ink' });
  const z = P(-L / 2, 0), r = P(L / 2, 0), g = p.q * 33, d = p.q * 96, a = 1 - p.c; b.cung(z[0], z[1], 66, 132 + g, 132 + g + d, 'p', 4.5, 18, a).cung(r[0], r[1], 66, 48 - g, 48 - g - d, 'p', 4.5, 18, a);
  if (p.c > .01) { b.duong('M' + lop(0).join('L'), { c: 'ink', w: 3.5, da: '12 6', o: p.c }).duong('M' + lop(-D).join('L'), { c: 'e', w: 5, o: p.c }).duong('M' + lop(D).join('L'), { c: 'e', w: 5, o: p.c }); b.chu(300, 66, 'Ngắn lại', { a: 'giua', c: 'e', o: p.c }).chu(300, 222, 'Dài ra', { a: 'giua', c: 'e', o: p.c }).chu(r[0] + 14, r[1] + 4, 'Dài như cũ', { o: p.c }); }
}, canh: [
  { ten: 'Bẻ hai đầu lên', chu: 'Ở mặt trên, các vạch dồn lại gần nhau. Ở mặt dưới, các vạch giãn ra xa nhau. Chỗ tô càng đậm thì cục tẩy bị ngắn lại hoặc dài ra càng nhiều.', buoc: [[2200, { q: 1 }]], keo: { ten: 'Kéo để bẻ cong nhiều hay ít', k: 'q', min: 0, max: 1, buoc: .05, so: p => `<span>${Math.round(p.q * 100)}%</span>` } },
  { ten: 'Ba lớp của cục tẩy', chu: 'Lớp trên cùng ngắn lại, lớp dưới cùng dài ra. Lớp ở giữa vẫn dài như lúc chưa bẻ.', buoc: [[800, { c: 1 }]] }] };
const hai = { so: '1.2', chuThich: 'Dầm nhìn từ (a) bên cạnh và (b) đầu dầm.', khung: [0, 0, 600, 262], p0: {}, ve(b) {
  b.hcn(40, 60, 270, 120); th(b, 24, 326, 120); b.chi(118, 28, 96, 116, 'Lớp trung hòa', { dx: 8 });
  mat(b, [[-30, 0, 60, 120]], 440, 180, 1); th(b, 388, 492, 120); b.chi(470, 28, 480, 116, 'Trục trung hòa', { a: 'giua', dx: 14, dy: -6 });
  b.tron(440, 164, 4.5, { f: 'ink' }).ktd(120, 164, 528, '*y*').duong('M446 164H520M492 120H520', { c: 'mut', w: 1.2 });
  b.chu(175, 236, '(a) Nhìn từ bên cạnh', { a: 'giua' }).chu(450, 236, '(b) Mặt cắt ngang', { a: 'giua' });
} };
const ung3 = { so: '1.3', chuThich: 'Ứng suất trên mặt cắt của phần dầm bên trái.', khung: [0, 0, 600, 262], p0: { e: 0, s: 0, m: 0 }, ve(b, p) {
  const X = 290, y = 124, h = 84, d = 34 * p.e * (1 - p.s); b.duong(`M60 ${y - h}H${f(X - d)}L${f(X + d)} ${y + h}H60Z`, { f: 'vat', c: 'ink' }); th(b, 44, X + 16, y); b.chu(72, y - 12, 'Trục trung hòa');
  if (d > 1) { b.duong(`M${X} ${y - h - 10}V${y + h + 10}`, { c: 'mut', w: 1.6, da: '7 5' }); const o = p.e * (1 - p.s); for (const i of [1, 2, 3, 4]) { const z = h * i / 4; b.ten(X, y - z, X - d * i / 4, y - z, 'e', 2.6, 11, o).ten(X, y + z, X + d * i / 4, y + z, 'e', 2.6, 11, o); } b.chu(X + 18, y - h + 14, 'Ngắn lại', { c: 'e', o }).chu(X + 46, y + h, 'Dài ra', { c: 'e', o }); }
  ung(b, X, y, h, h, 96 * p.s, { o: p.s }); b.chu(X + 110, y - h + 18, 'Bị nén', { c: 's', o: p.s }).chu(X + 110, y + h - 6, 'Bị kéo', { c: 's', o: p.s });
  b.cung(X + 128, y, 58, 62, 62 - 124 * p.m, 'm', 4.5, 19, p.m).chu(X + 200, y + 7, '*M*', { c: 'm', o: p.m });
}, canh: [
  { ten: 'Dầm cong võng xuống', chu: 'Phần dầm bên trái ngắn lại ở mép trên, dài ra ở mép dưới. Mặt cắt vẫn thẳng như các vạch trên cục tẩy, nên xa trục trung hòa gấp đôi thì đổi chiều dài gấp đôi.', buoc: [[1500, { e: 1 }]] },
  { ten: 'Biến dạng gấp đôi thì ứng suất gấp đôi', chu: 'Đó là định luật Hooke. Vì vậy mũi tên dài dần từ trục trung hòa ra tới mép. Các mũi tên này là lực của phần dầm bên phải tác dụng lên phần bên trái.', buoc: [[1500, { s: 1 }]] },
  { ten: 'Nén ở trên và kéo ở dưới tạo ra mô men uốn', chu: 'Lực nén ở nửa trên đẩy sang trái, lực kéo ở nửa dưới kéo sang phải. Hai lực đó cùng làm phần dầm quay ngược chiều kim đồng hồ. Tác dụng quay này là *M* của chương 5.', buoc: [[1000, { m: 1 }]] }] };
const DAM = HK.c5.chinh, TEN = HK.c5.tenChinh;
const de = { so: '1.4', chuThich: 'Dầm *AB* và mặt cắt ngang của dầm.', khung: [0, 0, 600, 240], p0: {}, ve(b) {
  HK.c5.dam(b, DAM, { ten: TEN, y: 104, X: HK.c5.truc(6, 360, 50), tai: { P: ['*P* = 12 kN'] } }); mat(b, CN, 510, 180, .75); b.kt(487.5, 532.5, 214, '', { g: 0, doc: 26 }).chu(510, 238, '60 mm', { a: 'giua' }).ktd(30, 180, 572, '').hcn(556, 90, 40, 28, { f: 'bg', c: 'none' }).chu(572, 111, '200', { a: 'giua' });
} };
const nham = sai => b => { mat(b, CN, 90, 158, .7); th(b, 50, 140, 88); b.tron(90, 137, 4.5, { f: 'ink' }).chu(90, 126, '*K*', { a: 'giua' }).duong('M96 137H190', { c: 'mut', w: 1.2 }); const y1 = sai ? 158 : 88; b.duong(`M112 ${y1}H190`, { c: 'mut', w: 1.2 }); sai ? b.duong('M176 137V158', { c: 'p', w: 3 }).chu(198, 156, '*y* = 30 mm', { c: 'p' }) : b.ktd(88, 137, 176, '').hcn(168, 104, 16, 16, { f: 'bg', c: 'none' }).chu(198, 118, '*y* = 70 mm'); };
HK.bai['tr2005-c6-b1'] = { mon: 'tr2005', ten: 'Ứng suất pháp khi dầm bị uốn', phut: 7, khoi: [
  'Bẻ cong một cục tẩy thì mặt trên bị dồn lại, còn mặt dưới bị căng ra.', { hinh: tay },
  { h: 'Lớp không đổi chiều dài' },
  'Dầm bị uốn cũng giống cục tẩy. Lớp dài như cũ gọi là **lớp trung hòa**.',
  'Cắt dầm vuông góc với chiều dài rồi nhìn từ đầu dầm thì thấy **mặt cắt ngang**. Trên mặt cắt ngang, lớp trung hòa hiện ra thành một đường thẳng, gọi là **trục trung hòa**. Nhìn dầm từ bên cạnh thì lớp trung hòa và trục trung hòa nằm trên cùng một đường. Khoảng cách từ một điểm của mặt cắt tới trục trung hòa ký hiệu là *y*.', { hinh: hai },
  { h: 'Ứng suất trên mặt cắt' },
  'Cắt dầm tại một chỗ và giữ phần bên trái. Lớp ngắn lại thì bị nén, lớp dài ra thì bị kéo. Chỗ nào trên mặt cắt bị nén hay bị kéo mạnh nhất?', { hinh: ung3 },
  'Lực nén hoặc kéo vuông góc với mặt cắt, tính trên mỗi đơn vị diện tích, vẫn là {s:ứng suất pháp *σ*} như ở chương 1. Khi dầm bị uốn, *σ* lớn nhất ở mép xa trục trung hòa nhất và bằng 0 ngay tại trục trung hòa.',
  { ct: '{s:*σ*} = {s:*σ*_{max}} · [[*y*|*c*]]', khi: ['{s:*σ*_{max}}: ứng suất ở mép xa nhất (MPa).', '*c*: khoảng cách từ trục trung hòa tới mép xa nhất (mm).', '*y*: khoảng cách từ trục trung hòa tới điểm đang xét (mm).', 'Dùng khi dầm làm bằng một loại vật liệu và chưa bị chảy.', 'Dầm cong võng thì phía dưới trục trung hòa bị kéo, phía trên bị nén. Dầm cong vồng thì ngược lại.'] }, { moc: 1 },
  { h: 'Dầm dùng trong chương' },
  'Vẫn là dầm *AB* của chương 5, dài 6 m, chịu {p:*P* = 12 kN} ở *C*, cách *A* 2 m. Mặt cắt ngang của dầm là hình chữ nhật rộng 60 mm, cao 200 mm. Với mặt cắt chữ nhật, trục trung hòa nằm đúng giữa chiều cao.', { hinh: de },
  { h: 'Bài mẫu' }, 'Tại *C*, mép dưới của dầm *AB* bị kéo với {s:*σ*_{max} = 40 MPa}. Bài 3 sẽ chỉ cách tính số này. Tính ứng suất tại điểm *K* nằm trên mặt cắt đó, cao hơn mép dưới 30 mm.',
  { mau: [['Khoảng cách tới mép xa nhất', '*c* = [[200|2]] = 100 mm', 'Trục trung hòa nằm giữa chiều cao 200 mm.'], ['Khoảng cách từ trục trung hòa tới *K*', '*y* = 100 − 30 = 70 mm', 'Đề cho khoảng cách từ mép dưới, nên lấy 100 trừ đi.'], ['Ứng suất tại *K*', '*σ* = 40 · [[70|100]] = 28 MPa, bị kéo', 'Điểm *K* nằm dưới trục trung hòa và dầm cong võng, nên bị kéo.']] },
  { h: 'Chỗ dễ nhầm' }, 'Khoảng cách *y* của điểm *K* đo từ đâu?', { doi: [{ khung: [10, 0, 330, 176], hinh: nham(0), t: 'Đo từ trục trung hòa: *y* = 70 mm, *σ* = 28 MPa.' }, { khung: [10, 0, 330, 176], hinh: nham(1), t: 'Đo từ mép dưới: *y* = 30 mm, ra *σ* = 12 MPa. Số này lại nhỏ, trong khi *K* nằm gần mép, là chỗ bị kéo mạnh.' }] },
  { h: 'Luyện tập' }, { cau: 'c6-b1' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c6', ct: '{s:*σ*} = {s:*σ*_{max}} · [[*y*|*c*]]', khi: ['*σ*_{max}: ứng suất pháp ở mép xa trục trung hòa nhất (MPa). *y*, *c*: khoảng cách từ trục trung hòa tới điểm đang xét và tới mép xa nhất (mm).', 'Dùng khi đã biết ứng suất ở mép, dầm một loại vật liệu và chưa chảy.', '*M* dương: phía dưới bị kéo, phía trên bị nén. *M* âm thì ngược lại.'] });
})();
