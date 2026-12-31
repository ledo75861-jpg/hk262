(() => {
const { mat, th, cat, ghep, CN } = HK.c6, f = HK.f;
const p0 = { q: 0, s: 1, k: 1, g: 0, t: 0, d: 0 };
const van = { so: '5.1', chuThich: 'Bốn tấm ván chồng lên nhau bị ấn xuống.', khung: [0, 0, 600, 268], p0, ve: ghep({ y: 108, sy: 134, vr: 58, vk: 58 / 16, noi: 2, lop: [[-32, -16], [-16, 0], [0, 16], [16, 32]] }), canh: [
  { ten: 'Bốn tấm đặt chồng, không dán', chu: 'Tấm nào cũng tự cong riêng. Tấm trên trượt lên tấm dưới, nên hai đầu chồng ván lệch thành bậc.', buoc: [[2200, { q: 1 }]], keo: { ten: 'Kéo để tăng, giảm lực ấn', k: 'q', min: 0, max: 1, buoc: .05, so: p => `<span>{p:${Math.round(p.q * 100)}%}</span>` } },
  { ten: 'Dán bốn tấm lại rồi ấn mạnh như cũ', chu: 'Các tấm không trượt lên nhau được nữa. Hai đầu vẫn bằng phẳng và chồng ván cong ít hơn hẳn.', buoc: [[900, { q: 0 }], [300, { s: 0 }], [1500, { q: 1 }]] },
  { ten: 'Nhìn gần lớp keo ở giữa', chu: 'Đây là chỗ nằm giữa gối bên trái và lực ấn. Hai tấm phía trên sắp trượt sang trái nên bị keo kéo sang phải. Hai tấm phía dưới sắp trượt sang phải nên bị keo kéo sang trái.', buoc: [[1400, { k: 2.6 }], [800, { g: 17 }], [700, { t: 1 }]] }] };
/* phân tố vuông giữa dầm */
const o4 = { so: '5.2', chuThich: 'Một ô vuông nhỏ cắt ra từ bên trong dầm.', khung: [0, 0, 600, 250], p0: { r: 0, a: 0, c: 0 }, ve(b, p) {
  const X = 300, Y = 124, h = 52; b.s += `<g transform="rotate(${f(-p.r)} ${X} ${Y})">`; b.hcn(X - h, Y - h, 2 * h, 2 * h); b.ten(X + 40, Y - h - 14, X - 44, Y - h - 14, 't', 4.5, 18, p.a).ten(X - 40, Y + h + 14, X + 44, Y + h + 14, 't', 4.5, 18, p.a); b.ten(X + h + 14, Y - 40, X + h + 14, Y + 44, 't', 4.5, 18, p.c).ten(X - h - 14, Y + 40, X - h - 14, Y - 44, 't', 4.5, 18, p.c); b.s += '</g>';
  b.chu(X, 26, '*τ*', { a: 'giua', c: 't', o: p.a * (1 - Math.min(1, p.r / 8)) }).chu(X + h + 34, Y + 7, '*τ*', { c: 't', o: p.c }).chu(X - h - 34, Y + 7, '*τ*', { a: 'phai', c: 't', o: p.c }).chu(X, 236, '*τ*', { a: 'giua', c: 't', o: p.a * (1 - Math.min(1, p.r / 8)) });
}, canh: [
  { ten: 'Nếu chỉ mặt trên và mặt dưới bị kéo trượt', chu: 'Hai lực ngược chiều nằm lệch nhau, nên ô vuông quay ngược chiều kim đồng hồ.', buoc: [[700, { a: 1 }], [1500, { r: 38 }]] },
  { ten: 'Ô vuông thật nằm yên', chu: 'Vậy hai mặt bên cũng chịu ứng suất cắt, có tác dụng quay xuôi chiều kim đồng hồ. Hai tác dụng quay triệt tiêu nhau, nên cả bốn ứng suất cắt lớn bằng nhau.', buoc: [[900, { r: 0 }], [900, { c: 1 }]] }] };
/* khối dầm giữa hai mặt cắt gần nhau; y là mức cắt (mm), g mở khe */
const khoi = { so: '5.3', chuThich: 'Phần dầm nằm giữa hai mặt cắt gần nhau.', khung: [0, 0, 600, 270], p0: { s: 0, g: 0, y: 40, t: 0 }, ve(b, p) {
  const x1 = 210, x2 = 390, yn = 142, h = 88, l1 = 74, l2 = 122, muc = yn - p.y * h / 100, up = 26 * p.g, mo = 1 - .72 * p.g, n = 5;
  if (p.g < .02) b.hcn(x1, yn - h, x2 - x1, 2 * h); else b.hcn(x1, muc, x2 - x1, yn + h - muc, { o: mo }).hcn(x1, yn - h - up, x2 - x1, Math.max(0, muc - yn + h));
  th(b, 90, 520, yn, 1); const ve1 = (z, o, d) => { const a = l1 * Math.abs(z) / h * p.s, c = l2 * Math.abs(z) / h * p.s, y = yn + z - d; z < 0 ? b.ten(x1 - a, y, x1, y, 's', 2.4, 12, o).ten(x2 + c, y, x2, y, 's', 2.4, 12, o) : b.ten(x1, y, x1 - a, y, 's', 2.4, 12, o).ten(x2, y, x2 + c, y, 's', 2.4, 12, o); };
  for (let i = 1; i <= n; i++) { const z = h * i / n; ve1(z, mo, 0); if (yn - z <= muc + 1) ve1(-z, 1, up); else ve1(-z, mo, 0); }
  const r = 1 - (p.y / 100) ** 2, l = 150 * r * p.t; b.ten(300 - l / 2, muc - 11, 300 + l / 2, muc - 11, 't', 5, 19, p.t).chu(304 + l / 2, muc - 5, '*τ*', { c: 't', o: p.t * (p.y < 95 ? 1 : 0) }); b.chu(x1 - 12, 262, '*M* nhỏ hơn', { a: 'phai', c: 'm', o: p.s }).chu(x2 + 12, 262, '*M* lớn hơn', { c: 'm', o: p.s });
}, canh: [
  { ten: 'Hai mặt cắt gần nhau, giữa *A* và *C*', chu: 'Càng gần *C* thì *M* càng lớn, nên mặt cắt bên phải chịu ứng suất pháp lớn hơn mặt cắt bên trái.', buoc: [[1500, { s: 1 }]] },
  { ten: 'Tách phần nằm phía trên', chu: 'Phần tách ra bị nén từ hai phía. Bên phải nén mạnh hơn nên phần này sắp trượt sang trái. Lớp bên dưới kéo phần này sang phải bằng *τ*. Hạ mức cắt xuống thì hai bên chênh nhau nhiều hơn, nên *τ* lớn hơn.', buoc: [[900, { g: 1 }], [700, { t: 1 }], [1500, { y: 0 }]], keo: { ten: 'Kéo để dời mức cắt', k: 'y', min: 0, max: 100, buoc: 5, so: p => `<span>*y* = ${Math.round(p.y)} mm</span><span>{t:*τ* = ${Math.round(100 - p.y * p.y / 100)}%} mức lớn nhất</span>` } }] };
const pb = { so: '5.4', chuThich: 'Ứng suất cắt trên mặt cắt chữ nhật.', khung: [0, 0, 600, 242], p0: {}, ve(b) {
  const yd = 220, k = 1; mat(b, CN, 130, yd, k); th(b, 66, 500, 120); cat(b, CN, 8000, 270, yd, k, 150); b.chu(430, 110, '*τ*_{max}', { c: 't' }).chu(258, 30, '*τ* = 0', { a: 'phai', c: 't' }).chu(258, 226, '*τ* = 0', { a: 'phai', c: 't' }).chu(440, 148, 'Trục trung hòa');
} };
const nham = sai => b => { const k = .72, yd = 164; mat(b, CN, 60, yd, k); if (sai) { b.duong(`M130 ${yd}h80v-144h-80Z`, { f: 'tt' }); for (let y = 32; y < yd; y += 12) b.duong(`M130 ${y}h80`, { c: 't', w: 1.4 }); b.duong(`M130 ${yd}h80v-144h-80`, { c: 't', w: 2.8 }).duong(`M130 ${yd + 8}V12`, { c: 'ink' }).chu(222, 98, '0.67 MPa', { c: 'p' }); } else { cat(b, CN, 8000, 130, yd, k, 120); b.chu(260, 98, '1 MPa', { c: 't' }); } };
HK.bai['tr2005-c6-b5'] = { mon: 'tr2005', ten: 'Ứng suất cắt trong dầm', phut: 8, khoi: [
  'Chồng mấy tấm ván lên nhau rồi ấn xuống thì các tấm trượt lên nhau.', { hinh: van },
  'Lực giữ cho hai lớp không trượt lên nhau, tính trên mỗi đơn vị diện tích tiếp xúc, cũng là {t:ứng suất cắt *τ*} như ở chương 1. Dầm liền một khối không có keo, nhưng các lớp bên trong vẫn giữ nhau như vậy. {v:Lực cắt *V*} càng lớn thì *τ* càng lớn.',
  { h: 'Ứng suất cắt trên mặt cắt ngang' },
  'Lấy một ô vuông nhỏ trong dầm liền khối, ở chỗ vừa nhìn gần. Giống lớp keo ở Hình 5.1, mặt trên của ô vuông bị kéo sang trái, mặt dưới bị kéo sang phải. Hai mặt bên của ô vuông nằm trên mặt cắt ngang. Hai mặt bên có chịu lực gì không?', { hinh: o4 },
  'Vậy tại mỗi điểm, ứng suất cắt giữa hai lớp nằm ngang bằng ứng suất cắt trên mặt cắt ngang. Cộng lực do *τ* gây ra trên cả mặt cắt ngang thì được đúng {v:*V*}.', { moc: 1 },
  { h: 'Ứng suất cắt lớn nhất ở đâu' },
  'Ứng suất pháp lớn nhất ở hai mép. Ứng suất cắt thì khác. Xét một đoạn dầm ngắn nằm giữa *A* và *C*.', { hinh: khoi },
  '{v:*V*} là độ dốc của biểu đồ *M*. *V* càng lớn thì *M* ở hai mặt cắt chênh nhau càng nhiều, nên *τ* càng lớn. Còn khi mức cắt xuống dưới trục trung hòa, phần thêm vào bị kéo chứ không bị nén, nên độ chênh giảm lại. Vì vậy {t:*τ*} lớn nhất tại trục trung hòa và bằng 0 ở mép trên, mép dưới.',
  'Với mặt cắt chữ nhật, giá trị lớn nhất gấp 1.5 lần giá trị trung bình *V*/*A*. Bài 6 có phần chứng minh số 1.5. Vạch ngang trong hình chỉ cho biết độ lớn, còn chiều thật của *τ* trên mặt cắt ngang là thẳng đứng, theo chiều của *V*.', { hinh: pb },
  { ct: '{t:*τ*_{max}} = 1.5 · [[{v:*V*}|*A*]]', khi: ['{v:*V*}: lực cắt tại mặt cắt đó (N), chỉ lấy độ lớn.', '*A*: diện tích cả mặt cắt ngang (mm²).', 'Chỉ dùng cho mặt cắt chữ nhật đặc. {t:*τ*_{max}} nằm tại trục trung hòa.', 'Mặt cắt càng hẹp so với chiều cao thì càng đúng.'] },
  { h: 'Bài mẫu' }, 'Dầm *AB* có *A*_{y} = 8 kN, *B*_{y} = 4 kN, mặt cắt 60 × 200 mm. Tìm ứng suất cắt lớn nhất trong dầm.',
  { mau: [['Lực cắt lớn nhất', '*V* = 8 kN', 'Trên đoạn *AC*, *V* = 8 kN. Trên đoạn *CB*, *V* = 8 − 12 = −4 kN. So độ lớn thì lấy 8 kN.'], ['Diện tích mặt cắt', '*A* = 60 · 200 = 12 000 mm²', 'Lấy cả mặt cắt ngang.'], ['Ứng suất cắt lớn nhất', '*τ*_{max} = 1.5 · [[8000|12 000]] = 1 MPa', 'Nằm tại trục trung hòa, ở mọi mặt cắt từ *A* tới *C*.']] },
  'Ứng suất pháp lớn nhất của dầm này là 40 MPa, gấp 40 lần. Dầm dài như vậy thì ứng suất cắt thường nhỏ, nhưng dầm ngắn hoặc dầm gỗ thì vẫn cần kiểm.',
  { h: 'Chỗ dễ nhầm' }, 'Ứng suất cắt có chia đều trên mặt cắt ngang không?', { doi: [{ khung: [10, 0, 330, 180], hinh: nham(0), t: 'Không đều, lớn nhất tại trục trung hòa: 1.5 · 8000/12 000 = 1 MPa.' }, { khung: [10, 0, 330, 180], hinh: nham(1), t: 'Lấy *V*/*A* = 0.67 MPa cho mọi chỗ. Đây chỉ là giá trị trung bình, nhỏ hơn giá trị lớn nhất.' }] },
  { h: 'Luyện tập' }, { cau: 'c6-b5' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c6', ct: '{t:*τ*_{max}} = 1.5 · [[{v:*V*}|*A*]]', khi: ['*τ*_{max}: ứng suất cắt lớn nhất (MPa), nằm tại trục trung hòa. *V*: lực cắt tại mặt cắt (N). *A*: diện tích cả mặt cắt ngang (mm²).', 'Chỉ dùng cho mặt cắt chữ nhật đặc. Ở mép trên và mép dưới thì *τ* = 0.'] });
})();
