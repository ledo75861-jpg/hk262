(() => {
const { mat, th, ung, dai, CN } = HK.c6, { goi, vong, giai, truc } = HK.c5, f = HK.f;
const DAM = HK.c5.chinh, TEN = HK.c5.tenChinh, s = giai(DAM), v0 = vong(DAM); let vm = 0; for (let i = 0; i <= 60; i++) vm = Math.max(vm, v0(i / 10));
const A = 60, B = 540, C = 220, h = 26, Y = 92;
const nut = { so: '3.1', chuThich: 'Dầm gỗ bị ấn tới lúc nứt.', khung: [0, 0, 600, 236], p0: { q: 0, n: 0 }, ve(b, p) {
  const k = 42 * p.q, v = x => Y + k * v0((x - A) / 80) / vm, vd = x => { const a = Math.max(A, x - 2), c = Math.min(B, x + 2); return (v(c) - v(a)) / (c - a); }, W = (z1, z2) => dai(A, B, z1, z2, 0, v, vd, 60);
  b.duong(W(-h, h), { f: 'vat2' }); b.s += `<defs><linearGradient id="g-c6n" gradientUnits="userSpaceOnUse" x1="${A}" x2="${B}"><stop offset="0" stop-color="var(--s)" stop-opacity="0"/><stop offset=".333" stop-color="var(--s)"/><stop offset="1" stop-color="var(--s)" stop-opacity="0"/></linearGradient></defs>`;
  for (let i = 0; i < 8; i++) { const z = -h + 2 * h * (i + .5) / 8; b.duong(W(-h + 2 * h * i / 8, -h + 2 * h * (i + 1) / 8), { f: 'url(#g-c6n)', o: .9 * p.q * Math.abs(z) / h }); }
  b.duong(W(-h, h), { c: 'ink' }); if (p.n > .02) { const y = v(C) + h, u = p.n; b.duong(`M${C - 7 * u} ${f(y + 1)}L${C - 4 * u} ${f(y - 12 * u)}L${C + 3 * u} ${f(y - 20 * u)}L${C - 1} ${f(y - 34 * u)}L${C + 6 * u} ${f(y - 19 * u)}L${C + 2 * u} ${f(y - 11 * u)}L${C + 8 * u} ${f(y + 1)}Z`, { f: 'bg', c: 'ink', w: 1.8 }); b.chi(C, 224, C, y + 6, 'Vết nứt', { dx: 12, dy: 2, o: u }); }
  goi(b, A, Y + h, 'co'); goi(b, B, Y + h, 'lan'); if (p.q > .02) { const y = v(C) - h - 2; b.ten(C, y - 20 - 40 * p.q, C, y, 'p', 4.5, 19).chu(C + 14, y - 34 * p.q, 'Lực ấn', { c: 'p' }); }
}, canh: [
  { ten: 'Lực ấn tăng dần', chu: 'Chỗ tô càng đậm thì ứng suất pháp càng lớn. Đậm nhất là mép trên và mép dưới, ngay dưới lực ấn.', buoc: [[2200, { q: 1 }]], keo: { ten: 'Kéo để tăng, giảm lực ấn', k: 'q', min: 0, max: 1, buoc: .05, so: p => `<span>{p:${Math.round(p.q * 100)}%}</span>` } },
  { ten: 'Gỗ nứt từ mép dưới', chu: 'Hai mép chịu ứng suất lớn như nhau. Nhưng mép dưới bị kéo nên mỗi vết nứt nhỏ ở đó bị mở rộng ra, rồi lan dần lên.', buoc: [[1300, { n: 1 }]] }] };
const X = truc(6);
const kq = { so: '3.2', chuThich: 'Mặt cắt tại *C* và ứng suất trên mặt cắt đó.', khung: [0, 0, 600, 244], p0: {}, ve(b) {
  const yn = 116, u = 88; mat(b, CN, 96, yn + u, .88); th(b, 50, 480, yn); b.ktd(yn, yn + u, 158, '').hcn(142, yn + 30, 60, 28, { f: 'bg', c: 'none' }).chu(146, yn + 51, '100 mm');
  b.hcn(256, yn - u, 74, 2 * u); ung(b, 330, yn, u, u, 104); b.chu(446, yn - u + 16, '40 MPa', { c: 's' }).chu(446, yn + u, '40 MPa', { c: 's' }).chu(446, yn + 26, 'Trục trung hòa');
} };
const quet = { so: '3.3', chuThich: 'Ứng suất trên các mặt cắt khác nhau của dầm.', khung: [0, -16, 600, 366], p0: { x: .5 }, ve(b, p) {
  HK.c5.dam(b, DAM, { ten: { 0: '*A*', 6: '*B*' }, y: 90, ktat: 0 }); b.chu(X(2) - 18, 130, '*C*', { a: 'giua' }); const x = X(p.x), M = s.M(p.x); b.duong(`M${f(x)} 62V112`, { c: 'ink', w: 2.6, da: '8 5' });
  const yn = 264, u = 74; b.hcn(150, yn - u, 120, 2 * u); th(b, 134, 430, yn); ung(b, 270, yn, u, u, 5.5 * M); b.duong(`M${f(x)} 118L270 ${yn - u - 6}`, { c: 'mut', w: 1.4, da: '5 5' });
  b.chu(384, yn - u + 16, `${HK.soViet(+(2.5 * M).toFixed(1))} MPa`, { c: 's' }).chu(384, yn + u, `${HK.soViet(+(2.5 * M).toFixed(1))} MPa`, { c: 's' });
}, canh: [{ ten: 'Dời mặt cắt từ *A* sang *B*', chu: 'Mặt cắt càng gần *C* thì *M* càng lớn, và ứng suất ở hai mép lớn theo đúng số lần đó. Qua khỏi *C* thì cả hai cùng giảm.', buoc: [[2200, { x: 2 }, 1], [2600, { x: 5.8 }, 1], [900, { x: 2 }]], keo: { ten: 'Kéo để dời mặt cắt', k: 'x', min: 0, max: 6, buoc: .1, so: p => `<span>*x* = ${p.x.toFixed(1)} m</span><span>{m:*M* = ${s.M(p.x).toFixed(1)} kN·m}</span><span>{s:*σ*_{max} = ${(2.5 * s.M(p.x)).toFixed(1)} MPa}</span>` } }] };
const nham = sai => b => { const yn = 92, u = 70; b.hcn(40, yn - u, 80, 2 * u); th(b, 36, 136, yn); ung(b, 120, yn, u, u, sai ? 120 : 60); sai ? b.duong(`M22 ${yn - u}V${yn - 16}M22 ${yn + 14}V${yn + u}`, { c: 'p', w: 3 }).chu(22, yn + 6, '*c*', { a: 'giua', c: 'p' }).chu(sai ? 252 : 192, yn + u, '80 MPa', { c: 'p' }) : b.ktd(yn, yn + u, 22, '*c*').chu(192, yn + u, '40 MPa', { c: 's' }); };
HK.bai['tr2005-c6-b3'] = { mon: 'tr2005', ten: 'Công thức uốn', phut: 8, khoi: [
  'Ấn mạnh dần xuống một cây dầm gỗ thì vết nứt đầu tiên hiện ra ở mép dưới, ngay dưới lực ấn.', { hinh: nut },
  { h: 'Tính ứng suất từ mô men uốn' },
  'Ứng suất pháp tại một điểm trên dầm phụ thuộc vào ba thứ:',
  { ds: ['{m:Mô men uốn *M*} tại mặt cắt đó. *M* gấp đôi thì lực kéo và nén trên mặt cắt cũng gấp đôi, nên {s:*σ*} tỉ lệ với *M*.', 'Khoảng cách *y* từ trục trung hòa tới điểm đó. Theo bài 1, {s:*σ*} tỉ lệ với *y*.', 'Mô men quán tính *I* của mặt cắt. Theo bài 2, *I* lớn thì dầm khó cong. Dầm cong ít thì biến dạng ít, nên cùng một *M* thì {s:*σ*} nhỏ. Vì vậy *I* nằm ở mẫu số.'] },
  { ct: '{s:*σ*} = [[{m:*M*} · *y*|*I*]]', khi: ['{m:*M*}: mô men uốn tại mặt cắt đó, đổi sang N·mm.', '*y*: khoảng cách từ trục trung hòa (mm). Lấy *y* = *c* thì được {s:*σ*_{max}} ở mép xa nhất.', '*I*: mô men quán tính của mặt cắt (mm⁴).', 'Dùng khi dầm làm bằng một loại vật liệu, chưa bị chảy, mặt cắt đối xứng trái phải và tải nằm trong mặt phẳng đối xứng đó.', 'Bị kéo hay bị nén thì nhìn dầm cong võng hay cong vồng, như ở bài 1.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Dầm *AB* dài 6 m, chịu {p:12 kN} ở *C* cách *A* 2 m, mặt cắt 60 × 200 mm. Tìm ứng suất pháp lớn nhất trong dầm.',
  { mau: [['Phản lực ở *A*', '*A*_{y} = [[12 · 4|6]] = 8 kN', 'Lấy mô men quanh *B*: *A*_{y} cách *B* 6 m, tải cách *B* 4 m.'], ['Mô men uốn lớn nhất, tại *C*', '*M* = 8 · 2 = 16 kN·m', '*A*_{y} cách *C* 2 m. Biểu đồ *M* cao nhất ngay dưới tải.'], ['Đổi đơn vị', '*M* = 16 · 10⁶ N·mm', '1 kN = 1000 N và 1 m = 1000 mm, nên 1 kN·m = 10⁶ N·mm.'], ['Mô men quán tính', '*I* = [[60 · 200³|12]] = 40 · 10⁶ mm⁴', 'Cạnh thẳng đứng là 200 mm.'], ['Ứng suất ở mép', '*σ*_{max} = [[16 · 10⁶ · 100|40 · 10⁶]] = 40 MPa', '*c* = 200/2 = 100 mm. N/mm² chính là MPa. Dầm cong võng nên mép dưới bị kéo 40 MPa, mép trên bị nén 40 MPa.']] }, { hinh: kq },
  { h: 'Chỗ nào trên dầm nguy hiểm nhất' },
  'Mặt cắt của dầm giống nhau từ *A* tới *B*, nên *c* và *I* không đổi. Khi đó {s:*σ*_{max}} chỉ còn thay đổi theo *M*.', { hinh: quet },
  { h: 'Chỗ dễ nhầm' }, 'Thế *c* bằng cả chiều cao hay nửa chiều cao?', { doi: [{ khung: [4, 6, 330, 172], hinh: nham(0), t: '*c* đo từ trục trung hòa tới mép, bằng 100 mm: *σ*_{max} = 40 MPa.' }, { khung: [4, 6, 330, 172], hinh: nham(1), t: 'Thế *c* = 200 mm, là cả chiều cao, ra 80 MPa, lớn gấp đôi.' }] },
  { them: 'Vì sao *σ* = *M* · *y*/*I*', nd: ['Cộng tác dụng quay của mọi dải trên mặt cắt lại thì bằng *M*:', { ds: ['Dải ở khoảng cách *y* có ứng suất *σ*_{max} · *y*/*c*.', 'Lực của dải là ứng suất nhân diện tích d*A* của dải. Tác dụng quay của dải là lực nhân *y*, bằng [[*σ*_{max}|*c*]] · *y*² · d*A*.', 'Cộng mọi dải: *σ*_{max}/*c* giống nhau ở mọi dải, còn tổng của *y*² · d*A* là *I*. Vậy *M* = [[*σ*_{max}|*c*]] · *I*.', 'Suy ra *σ*_{max} = [[*M* · *c*|*I*]], và *σ* = *σ*_{max} · [[*y*|*c*]] = [[*M* · *y*|*I*]].'] }] },
  { h: 'Luyện tập' }, { cau: 'c6-b3' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c6', ct: '{s:*σ*} = [[{m:*M*} · *y*|*I*]], {s:*σ*_{max}} = [[{m:*M*} · *c*|*I*]]', khi: ['*M*: mô men uốn tại mặt cắt (N·mm, 1 kN·m = 10⁶ N·mm). *y*: khoảng cách từ trục trung hòa tới điểm đang xét (mm). *c*: tới mép xa nhất (mm). *I*: mô men quán tính (mm⁴).', 'Dùng khi dầm một loại vật liệu, chưa chảy, mặt cắt đối xứng trái phải.', 'Mặt cắt không đổi thì chỗ nguy hiểm nhất là chỗ độ lớn của *M* lớn nhất.'] });
})();
