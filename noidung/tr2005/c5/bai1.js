(() => {
/* Dầm bị ấn lệch, dùng cho ba hình đầu. p: q lực ấn, cu phần cong thật, wf gập, ws trượt, g khe hở, k/fx/fy/sy máy quay */
const { goi } = HK.c5, f = HK.f, A = 50, B = 530, P = 210, L = 6, a = 2, bb = 4, KH = [0, 0, 600, 284];
const vong = X => { const x = (X - A) / 80; return x <= a ? bb * x * (L * L - bb * bb - x * x) : a * (L - x) * (2 * L * x - x * x - a * a); };
let vm = 0, xv = P; for (let X = A; X <= B; X++) { const y = vong(X); if (y > vm) { vm = y; xv = X; } }
const p0 = { q: 0, la: 1, cu: 1, wf: 0, ws: 0, g: 0, tl: 0, col: 0, fx: 300, fy: 84, sy: 134, k: 1, xc: P, od: 1, mk: 0, hg: 0, fa: 0, pp: 0, ma: 0, sh: 0, ga: 0, lb: 0 };
const ve = so => (b, p) => {
  const T = (x, y) => [300 + (x - p.fx) * p.k, p.sy + (y - p.fy) * p.k], { xc, k } = p, pt = (x, y) => { const t = T(x, y); return `${f(t[0])} ${f(t[1])}`; };
  const yc = (x, phai) => 84 + p.q * (30 * vong(x) / vm * p.cu + p.wf * 40 * (x <= P ? (x - A) / (P - A) : (B - x) / (B - P)) + (phai ? p.ws * 16 * (B - x) / (B - 130) : 0));
  const nua = (x0, tren, duoi, phai) => { const n = 40, up = [], dn = []; for (let i = 0; i <= n; i++) { const x = x0 + (tren - x0) * i / n, z = x0 + (duoi - x0) * i / n; up.push(pt(x, yc(x, phai) - 12)); dn.push(pt(z, yc(z, phai) + 12)); } return 'M' + up.reverse().join('L') + 'L' + dn.join('L') + 'Z'; };
  const lien = p.g / 4 + p.wf + p.ws < .01, hw = p.hg * p.wf, cq = Math.min(1, Math.abs(k - 1.5) * 4) * p.la;
  b.duong(`M${pt(A, 72)}L${pt(B, 72)}L${pt(B, 96)}L${pt(A, 96)}Z`, { c: 'mut', w: 1.4, da: '7 5', o: p.od * p.q });
  const S = o => f(p.col * p.q * o * 100) / 100; b.s += `<defs><linearGradient id="g-c5${so}" gradientUnits="userSpaceOnUse" x1="${f(T(A, 0)[0])}" x2="${f(T(B, 0)[0])}"><stop offset="0" stop-color="var(--m)" stop-opacity="0"/><stop offset="${f((P - A) / (B - A) * 1000) / 1000}" stop-color="var(--m)" stop-opacity="${S(.85)}"/><stop offset="1" stop-color="var(--m)" stop-opacity="0"/></linearGradient></defs>`;
  const phan = d => b.duong(d, { f: 'vat' }).duong(d, { f: `url(#g-c5${so})` }).duong(d, { c: 'ink' });
  if (lien) phan(nua(A, B, B, 0)); else { phan(nua(A, xc - p.g / 2 + p.tl, xc - p.g / 2 - p.tl - 6 * hw, 0)); phan(nua(B, xc + p.g / 2 - p.tl, xc + p.g / 2 + p.tl + 3.5 * hw, 1)); }
  if (k < 2.4) { const o = { o: Math.min(1, (2.4 - k) / .8) }; goi(b, T(A, 0)[0], T(0, 96)[1], 'co', o); goi(b, T(B, 0)[0], T(0, 96)[1], 'lan', o); }
  { const t = T(P, yc(P, P > xc) - 12), y = t[1] - 2, xa = k > 1.5; if (p.q > .02) b.ten(t[0], y - 24 - 46 * p.q, t[0], y, 'p', 4.5, 20, p.la).chu(t[0] + (xa ? -14 : 14), y - 46 * p.q, 'Lực ấn', { c: 'p', a: xa ? 'phai' : '', o: cq }); }
  if (p.ga > .01) { const t = T(A, 96), y = t[1] + 38 * k + 5; b.ten(t[0], y + 46, t[0], y, 'ink', 4, 18, p.ga).chu(t[0] + 16, y + 42, 'Gối đẩy lên', { o: p.ga }); }
  if (p.mk > .01) [[P, 'Cong gắt nhất', 'phai', 10], [xv, 'Võng thấp nhất', '', -10]].forEach(([x, t, an, dx]) => { const q = T(x, yc(x, 0) + 12); b.ten(q[0], 226, q[0], q[1] + 4, 'mut', 1.4, 9, p.mk).chu(q[0] + dx, 246, t, { a: an, o: p.mk }); });
  if (p.hg > .01) { const t = T(P, yc(P, 0) - 12); b.tron(t[0], t[1], 6.5, { f: 'bg', o: p.hg }); }
  if (p.fa > .01) { const z = Math.min(1, (k - 1) / 1.6), xl = P - (82 - 24 * z), xr = P + (142 - 84 * z), l = T(xl, yc(xl, 0) - 12), r = T(xr, yc(xr, 1) - 12), dy = 6 - 10 * z; b.cung(l[0], l[1] + dy, 44, 206, 318, 'ink', 3, 17, p.fa).cung(r[0], r[1] + dy, 44, 334, 222, 'ink', 3, 17, p.fa).chu(r[0] + (z > .5 ? 20 : 26), r[1] + dy - 50, 'Chiều gập', { o: p.fa }); }
  const [x, y] = T(xc, yc(xc, 0)), gx = p.g * k / 2;
  if (p.pp > .01) { const e = gx - 4, d = Math.min(1, p.pp * 1.4), l = (e - 4) * d, o = p.pp, c = p.pp * (1 - p.ma); b.ten(x - 6, y - 23, x - 6 - l, y - 23, 'm', 3.5, 16, o).ten(x + 6, y - 23, x + 6 + l, y - 23, 'm', 3.5, 16, o).ten(x - e - 6, y + 23, x - e - 6 + l, y + 23, 'm', 3.5, 16, o).ten(x + e + 6, y + 23, x + e + 6 - l, y + 23, 'm', 3.5, 16, o).chu(x, y - 46, 'Đẩy nhau ra', { a: 'giua', c: 'm', o: c }).chu(x, y + 62, 'Kéo nhau lại', { a: 'giua', c: 'm', o: c }); }
  if (p.ma > .01) b.cung(x - 67, y, 46, 62, 62 - 132 * p.ma, 'm', 4, 20, p.ma).cung(x + 67, y, 46, 118, 118 + 132 * p.ma, 'm', 4, 20, p.ma).chu(x, y - 62, 'Mô men uốn', { a: 'giua', c: 'm', o: p.ma });
  if (p.sh > .01) { const l = 58 * p.sh; b.ten(x - gx + 16, y - 50, x - gx + 16, y - 50 + 2 * l, 'v', 4.5, 20, p.sh).ten(x + gx - 16, y + 62, x + gx - 16, y + 62 - 2 * l, 'v', 4.5, 20, p.sh).chu(x, y - 66, 'Lực cắt', { a: 'giua', c: 'v', o: p.sh }); }
  if (p.lb > .01) { const xl = (Math.max(T(A, 0)[0], 14) + x - gx) / 2 - 8, xr = (Math.min(T(B, 0)[0], 586) + x + gx) / 2 + 8, bx = X => p.fx + (X - 300) / k; b.chu(xl, T(0, yc(bx(xl), 0))[1] + 7, 'Phần bên trái', { a: 'giua', o: p.lb }).chu(xr, T(0, yc(bx(xr), 1))[1] + 7, 'Phần bên phải', { a: 'giua', o: p.lb }); }
};
const keo = { ten: 'Kéo để tăng, giảm lực ấn', k: 'q', min: 0, max: 1, buoc: .05, so: p => `<span>{p:${Math.round(p.q * 100)}%}</span>` };
const cong = { so: '1.1', chuThich: 'Dầm bị ấn cong xuống.', khung: KH, p0, ve: ve(1), canh: [
  { ten: 'Lực ấn tăng dần', chu: 'Mũi tên càng dài thì lực càng lớn, và dầm càng cong. Chỗ nào cong càng gắt thì tô càng đậm. Đậm nhất là ngay dưới lực ấn, nên dầm dễ gãy nhất ở đó.', buoc: [[2400, { q: 1, col: 1 }]], keo },
  { ten: 'Hai chỗ dễ lẫn', chu: 'Chỗ võng thấp nhất không trùng với chỗ cong gắt nhất. Đó là chỗ dầm hạ xuống nhiều nhất so với đường nét đứt, nằm lệch về phía đoạn dầm dài hơn.', buoc: [[600, { mk: 1 }]], keo }] };
const gap = { so: '1.2', chuThich: 'Vì sao dầm không gập lại.', khung: KH, p0: { ...p0, q: 1, col: 1 }, ve: ve(2), canh: [
  { ten: 'Nếu hai phần chỉ nối bằng bản lề', chu: 'Bản lề không giữ được, nên dầm gập hẳn lại. Phần bên trái quay xuôi chiều kim đồng hồ, phần bên phải quay ngược chiều kim đồng hồ.', buoc: [[500, { hg: 1, col: 0 }], [1700, { cu: 0, wf: 1, fa: 1 }]] },
  { ten: 'Dầm thật, nhìn gần chỗ đó', chu: 'Dầm thật là một khối liền. Hai mép trên ép vào nhau nên đẩy nhau ra, hai mép dưới sắp tách ra nên kéo nhau lại.', buoc: [[1000, { cu: 1, wf: 0, hg: 0, fa: 0, col: 1 }], [1400, { k: 2.6, fx: P, fy: 115, sy: 158, la: 0, od: 0 }], [900, { g: 42, tl: 3, cu: .6, wf: .4, col: 0, lb: 1 }], [700, { pp: 1 }]] },
  { ten: 'Mỗi phần bị quay ngược với chiều gập', chu: 'Phần bên trái bị đẩy sang trái ở mép trên và bị kéo sang phải ở mép dưới. Hai lực đó làm phần bên trái quay ngược với chiều gập. Phần bên phải cũng vậy.', buoc: [[1000, { ma: 1, pp: .3 }], [500, { fa: 1 }]] }] };
const truot = { so: '1.3', chuThich: 'Vì sao hai phần dầm không trượt lệch nhau.', khung: KH, p0: { ...p0, q: 1, xc: 130 }, ve: ve(3), canh: [
  { ten: 'Nếu hai phần của dầm không dính vào nhau', chu: 'Gối đẩy phần bên trái lên, lực ấn đẩy phần bên phải xuống. Phần bên phải tụt xuống so với phần bên trái.', buoc: [[500, { ga: 1 }], [1600, { cu: 0, ws: 1 }]] },
  { ten: 'Dầm thật, nhìn gần chỗ đó', chu: 'Dầm thật là một khối liền. Phần bên trái sắp trượt lên thì bị phần bên phải kéo xuống. Phần bên phải sắp trượt xuống thì bị phần bên trái kéo lên.', buoc: [[1400, { k: 2.6, fx: 130, fy: 92, sy: 148, od: 0, ga: 0 }], [900, { g: 44, ws: .6, lb: 1 }], [700, { sh: 1 }]] }] };
/* dầm dùng cho cả chương */
const DAM = HK.c5.chinh = { L: 6, P: [[2, 12]] }, TEN = HK.c5.tenChinh = { 0: '*A*', 2: '*C*', 6: '*B*' };
const de = { so: '1.4', chuThich: 'Dầm *AB* chịu tải *P* ở *C*.', khung: [0, 0, 600, 212], p0: {}, ve(b) { HK.c5.dam(b, DAM, { ten: TEN, y: 104, tai: { P: ['*P* = 12 kN'] } }); } };
const phanLuc = (b, y, sai) => { const X = HK.c5.truc(6); b.hcn(60, y - 11, 480, 22).ten(X(2), y - 70, X(2), y - 12, 'p', 4.5, 18).chu(X(2) + 12, y - 48, '12 kN', { c: 'p' }).ten(60, y + 66, 60, y + 13, 'ink', 4, 17).ten(530, y + 66, 530, y + 13, 'ink', 4, 17).chu(74, y + 62, '*A*_{y}').chu(516, y + 62, '*B*_{y}', { a: 'phai' }); };
const quay = { so: '1.5', chuThich: 'Hai phản lực và khoảng cách tới *B*.', khung: [0, 0, 600, 250], p0: {}, ve(b) { phanLuc(b, 84); b.tron(540, 84, 5, { f: 'ink' }).chu(562, 74, '*B*', { a: 'giua' }).chu(38, 74, '*A*', { a: 'giua' }).chu(220, 122, '*C*', { a: 'giua' }).kt(220, 540, 184, '4 m', { g: 28, doc: 34 }).kt(60, 540, 228, '6 m', { g: 28, doc: 58 }); } };
const nham = sai => b => { b.hcn(30, 50, 280, 14).ten(123, 8, 123, 49, 'p', 4, 15).ten(30, 104, 30, 66, 'ink', 3.5, 14).tron(310, 57, 5, { f: 'ink' }).chu(326, 46, '*B*', { a: 'giua' }).chu(138, 28, '12 kN', { c: 'p' }).chu(44, 100, '*A*_{y}'); sai ? b.ten(100, 134, 30, 134, 'p', 1.6, 9).ten(60, 134, 123, 134, 'p', 1.6, 9).duong('M30 112v30M123 72v70', { c: 'mut', w: 1.2 }).chu(140, 142, '2 m', { c: 'p' }) : b.kt(123, 310, 134, '4 m', { g: 28, doc: 60 }); };
HK.bai['tr2005-c5-b1'] = { mon: 'tr2005', ten: 'Lực cắt và mô men uốn', phut: 8, khoi: [
  'Ấn xuống một cây dầm thì nó cong đi, nhưng không phải chỗ nào cũng cong như nhau.', { hinh: cong },
  'Thanh dài bị ấn vuông góc với chiều dài như vậy gọi là **dầm**. Hai chỗ đỡ dầm gọi là **gối**.',
  { h: 'Cái gì giữ cho dầm không gập lại' },
  'Xét ngay chỗ cong gắt nhất, và coi dầm gồm hai phần nằm hai bên chỗ đó. Lực ấn làm hai phần này gập lại, nhưng dầm chỉ cong một chút rồi dừng. Vậy tại chỗ đó, cái gì chống lại việc gập?', { hinh: gap },
  'Tác dụng quay chống lại việc gập đó gọi là {m:mô men uốn *M*}. Chỗ nào bị uốn càng mạnh thì mô men uốn càng lớn, nên mô men uốn lớn nhất ngay dưới lực ấn.',
  { h: 'Cái gì giữ cho hai phần dầm không trượt lệch nhau' },
  'Lực ấn còn gây ra một chuyện thứ hai. Lần này xét một chỗ nằm giữa gối bên trái và lực ấn, và cũng coi dầm gồm hai phần.', { hinh: truot },
  'Lực kéo ngược chiều trượt đó gọi là {v:lực cắt *V*}. Hai phần của dầm bị đẩy lệch càng mạnh thì lực cắt càng lớn.',
  'Vậy tại mỗi chỗ trên dầm có hai nội lực. {m:Mô men uốn} giữ cho dầm không gập lại. {v:Lực cắt} giữ cho hai phần của dầm không trượt lệch nhau.', { moc: 1 },
  { h: 'Dầm dùng trong chương' },
  'Dầm *AB* dài 6 m, chịu tải {p:*P* = 12 kN} ấn xuống ở *C*, cách *A* 2 m. Trọng lượng dầm bỏ qua. **Gối cố định** ở *A* giữ dầm đứng yên một chỗ. **Gối di động** ở *B* lăn ngang được, nên chỉ đẩy dầm theo phương thẳng đứng.', { hinh: de },
  { h: 'Tính lực của hai gối trước' },
  'Lực mà gối tác dụng lên dầm gọi là **phản lực**, ở đây là *A*_{y} và *B*_{y}. Gối càng gần tải thì phản lực càng lớn.',
  '**Mô men của một lực** quanh một điểm là tác dụng làm vật quay quanh điểm đó, bằng lực nhân khoảng cách từ điểm đó tới đường của lực. Lực càng mạnh hoặc càng xa điểm đó thì mô men càng lớn.', { hinh: quay },
  'Quanh *B*, *A*_{y} và *P* làm dầm quay theo hai chiều ngược nhau. Dầm đứng yên nên hai mô men này bằng nhau. *B*_{y} đi qua *B* nên khoảng cách bằng 0, không có mô men.',
  { ct: '*A*_{y} · *AB* = {p:*P*} · *CB*', khi: ['*AB*, *CB*: khoảng cách từ *B* tới *A*_{y} và tới *P*, tính bằng m.', 'Có nhiều tải ấn xuống giữa hai gối thì vế phải cộng mô men của từng tải.', 'Dầm không chạy lên hay xuống nên *A*_{y} + *B*_{y} = tổng tải.'] },
  { h: 'Bài mẫu' }, 'Tính hai phản lực của dầm *AB*.',
  { mau: [['Lấy mô men quanh *B*', '*A*_{y} · 6 = 12 · 4, *A*_{y} = 8 kN', 'Chọn *B* thì *B*_{y} không có trong phương trình, chỉ còn một ẩn.'], ['Tìm *B*_{y}', '*B*_{y} = 12 − 8 = 4 kN', 'Hai gối cùng đỡ hết 12 kN.']] },
  { h: 'Chỗ dễ nhầm' }, 'Lấy mô men quanh *B* thì *P* nhân với khoảng cách nào?', { doi: [{ khung: [0, 0, 340, 150], hinh: nham(0), t: '*P* cách *B* 4 m, nên *A*_{y} = 12 · 4/6 = 8 kN.' }, { khung: [0, 0, 340, 150], hinh: nham(1), t: 'Lấy khoảng cách 2 m từ *A*, ra *A*_{y} = 12 · 2/6 = 4 kN. Khi đó gối *A* gần tải hơn mà lại đỡ ít hơn gối *B*.' }] },
  { h: 'Luyện tập' }, { cau: 'c5-b1' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c5', ct: '*A*_{y} · *AB* = tổng (tải · khoảng cách tới *B*)', khi: ['*A*_{y}: phản lực ở gối *A* (kN). *AB*: khoảng cách giữa hai gối (m).', 'Dùng trước khi tính *V* và *M*, cho dầm đặt trên hai gối. Tải nằm ngoài đoạn *AB* về phía bên kia *B* thì mô men của tải đó lấy dấu trừ.', 'Sau đó *B*_{y} = tổng tải − *A*_{y}.'] });
})();
