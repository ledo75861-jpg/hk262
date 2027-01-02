(() => {
const { he, duong, truc, moc } = HK.dt, f = HK.f;
/* đồ thị √(1 + x³) trên [0, 2], dùng cho cả bài */
const ham = x => Math.sqrt(1 + x ** 3), DUNG = 3.2413, Y = [0, .5, 1, 1.5, 2].map(ham), G = he(0, 2, 50, 372, 322, 98);
const tp = (a, b) => `<span style="font-size:1.45em;line-height:0;vertical-align:-.12em">∫</span><span class="mu"><sup>${b}</sup><sub>${a}</sub></span> `, CAN = '#{1 + *x*³}';
const duoi = (b, g, t) => b.duong(`${duong(g, ham, 0, 2)}L${g.X(2)} ${g.oy}L${g.X(0)} ${g.oy}Z`, { f: t }), vom = (b, g) => b.duong(duong(g, ham, 0, 2), { c: 'v', w: 3 });
const khung = (b, g) => { truc(b, g, g.X(0) - 34, g.X(2) + 36); [0, 1, 2].forEach(x => moc(b, g, x, String(x))); };
const dt = { so: '1.1', chuThich: 'Tích phân là diện tích dưới đồ thị.', khung: [0, 0, 600, 364], p0: {}, ve(b) { duoi(b, G, 'vat2'); b.duong(`M${G.X(0)} ${G.oy}V${G.Y(1)}M${G.X(2)} ${G.oy}V${G.Y(3)}`, { c: 'ink', w: 2 }); vom(b, G); khung(b, G); b.chu(G.X(1.5) - 12, G.Y(2.3), '*f*(*x*)', { a: 'phai', c: 'v' }).chi(440, 190, G.X(1.55), 232, 'Tích phân'); } };
/* hình 1.2: nối 2 đoạn thẳng, tô khe hở, rồi chia thành 4 đoạn. c: 0 là hai hình thang, 1 là bốn hình thang */
const gap = c => [0, 1, 2, 3, 4].map(k => { if (k % 2 === 0) return Y[k]; const d = (Y[k - 1] + Y[k + 1]) / 2; return d + (Y[k] - d) * c; });
const thay = { so: '1.2', chuThich: 'Thay đồ thị bằng hai rồi bốn đoạn thẳng.', khung: [0, 0, 600, 364], p0: { d: 0, to: 0, h: 0, c: 0 }, ve(b, p) {
  const D = gap(p.c).map((y, k) => [G.X(k / 2), G.Y(y)]), P = D.map(([x, y]) => `${f(x)} ${f(y)}`), day = `L${G.X(2)} ${G.oy}L${G.X(0)} ${G.oy}Z`; duoi(b, G, 'vat2');
  if (p.to > .01) b.duong(`M${P.join('L')}${day}`, { f: 'vt', o: p.to }); if (p.h > .01) b.duong(`${duong(G, ham, 0, 2)}L${P.slice().reverse().join('L')}Z`, { f: 'e', o: p.h });
  D.forEach(([x, y], k) => b.duong(`M${x} ${G.oy}V${f(y)}`, { c: 'm', w: 3, o: k % 2 ? p.c : Math.max(p.d, .0) })); vom(b, G);
  const m = p.d * 4, i = Math.floor(m); if (m > 0) { let s = `M${P.slice(0, i + 1).join('L')}`; if (i < 4) s += `L${f(D[i][0] + (D[i + 1][0] - D[i][0]) * (m - i))} ${f(D[i][1] + (D[i + 1][1] - D[i][1]) * (m - i))}`; b.duong(s, { c: 'ink', w: 2.5 }); } khung(b, G);
  b.chi(150, 130, G.X(.58), G.Y(1.19) + 4, 'Khe hở', { a: 'giua', dx: 0, dy: -10, o: p.h * (1 - p.c) });
  [['Hai hình thang', '3.4142', p.h], ['Bốn hình thang', '3.2833', p.c], ['Tích phân', '3.2413', p.h]].forEach(([t, v, o], k) => b.chu(418, 110 + k * 62, t, { o }).chu(418, 136 + k * 62, v, { c: k < 2 ? 'ink' : 'v', dam: 1, o })); },
  canh: [{ ten: 'Hai hình thang', chu: 'Chia đoạn [0, 2] thành hai đoạn bằng nhau, rồi nối ba điểm của đồ thị tại *x* = 0; 1; 2 bằng hai đoạn thẳng. Phần nằm dưới mỗi đoạn thẳng là một hình thang, nên tính được diện tích.', buoc: [[1700, { d: 1 }], [700, { to: 1 }]] },
    { ten: 'Phần thừa', chu: 'Hai đoạn thẳng nằm phía trên đồ thị, nên tổng diện tích hai hình thang lớn hơn tích phân. Phần thừa là khe hở giữa đoạn thẳng và đồ thị.', buoc: [[900, { h: 1 }]] },
    { ten: 'Bốn hình thang', chu: 'Chia đôi mỗi đoạn trên trục *x* thì khe hở mỏng đi nhiều, nên tổng diện tích bốn hình thang gần với tích phân hơn.', buoc: [[2000, { c: 1 }]] }] };
/* hình 1.3: tách rời bốn hình thang, hình nào cũng ghi tên cả hai cạnh */
const tach = { so: '1.3', chuThich: 'Bốn hình thang và các cạnh của từng hình.', khung: [0, 0, 600, 360], p0: { t: 0 }, ve(b, p) {
  const g = he(0, 2, 110, 450, 322, 92); b.duong('M10 322H590', { c: 'ink', w: 2 });
  for (let k = 0; k < 4; k++) { const dx = (k - 1.5) * 66 * p.t + 14, u = g.X(k / 2) + dx, v = g.X(k / 2 + .5) + dx, yu = g.Y(Y[k]), yv = g.Y(Y[k + 1]); b.duong(`M${u} 322V${f(yu)}L${v} ${f(yv)}V322Z`, { f: 'vt', c: 'ink', w: 2 }).duong(`M${u} 322V${f(yu)}M${v} 322V${f(yv)}`, { c: 'm', w: 4 }).chu((u + v) / 2, 350, '*h*', { a: 'giua' });
    b.chu(u - (k ? 16 : 2), yu - 11, `*y*_{${k}}`, { a: 'giua', c: 'm', o: k ? p.t : 1 }).chu(v - (k < 3 ? 16 - 14 * p.t : 0), yv - 11, `*y*_{${k + 1}}`, { a: 'giua', c: 'm' }); } },
  canh: [{ ten: 'Tách rời bốn hình thang', chu: 'Hai hình thang đứng cạnh nhau có chung một cạnh, nên *y*_{1}, *y*_{2}, *y*_{3} đều xuất hiện hai lần. Còn *y*_{0} và *y*_{4} chỉ xuất hiện một lần.', buoc: [[1900, { t: 1 }]] }] };
/* chỗ dễ nhầm: cùng bốn hình thang, bên nhầm thừa hai dải rộng h/2 nằm ngoài đoạn */
const Q = he(0, 2, 62, 262, 218, 60), nham = sai => b => { const P = Y.map((y, k) => `${f(Q.X(k / 2))} ${f(Q.Y(y))}`); b.duong(`M${P.join('L')}L${Q.X(2)} 218L${Q.X(0)} 218Z`, { f: 'vt', c: 'ink', w: 2 });
  if (sai) [[-.25, 0, 1], [2, 2.25, 3]].forEach(([u, v, y]) => b.hcn(Q.X(u), Q.Y(y), Q.X(v) - Q.X(u), 218 - Q.Y(y), { f: 'sait', c: 'sai', w: 2 }).chu((Q.X(u) + Q.X(v)) / 2, Q.Y(y) - 10, '*h*/2', { a: 'giua', c: 'sai' })); Y.forEach((y, k) => b.duong(`M${Q.X(k / 2)} 218V${f(Q.Y(y))}`, { c: 'm', w: 2.5 }).chu(Q.X(k / 2), 244, `*y*_{${k}}`, { a: 'giua', c: 'm' })); b.duong('M14 218H322', { c: 'ink', w: 2 }); };
HK.bai['mt1009-c5-b2'] = { mon: 'mt1009', ten: 'Tính gần đúng tích phân bằng hình thang', phut: 6, moi: ['bước chia', 'mốc', 'công thức hình thang mở rộng'], khoi: [
  `Tích phân ${tp('0', '2')}${CAN} d*x* không tính được bằng nguyên hàm, vì nguyên hàm của {v:*f*(*x*)} = ${CAN} không viết được bằng các hàm đã học. Nhưng tích phân này là diện tích dưới đồ thị của *f*, nên ta vẫn ước lượng được.`, { hinh: dt },
  { h: 'Thay đồ thị bằng các đoạn thẳng' }, 'Ta thay đồ thị cong bằng các đoạn thẳng để được những hình tính được diện tích. Để so sánh, máy tính chia đoạn [0, 2] thành hàng nghìn đoạn nhỏ và cho tích phân xấp xỉ 3.2413.', { hinh: thay },
  { h: 'Cộng diện tích bốn hình thang' }, 'Các giá trị *x* dùng để chia đoạn gọi là **mốc**. Gọi {m:*y*_{0}}, {m:*y*_{1}}, …, {m:*y*_{4}} là giá trị của *f* tại năm mốc 0; 0.5; 1; 1.5; 2. Khoảng cách *h* = 0.5 giữa hai mốc liền nhau gọi là **bước chia**.', { hinh: tach },
  'Diện tích hình thang bằng nửa tổng hai cạnh song song nhân với khoảng cách *h* giữa hai cạnh đó. Cộng diện tích bốn hình thang rồi gom các số hạng giống nhau:',
  { ct: '*I*_{4} = *h* · [[{m:*y*_{0}} + {m:*y*_{1}}|2]] + *h* · [[{m:*y*_{1}} + {m:*y*_{2}}|2]] + *h* · [[{m:*y*_{2}} + {m:*y*_{3}}|2]] + *h* · [[{m:*y*_{3}} + {m:*y*_{4}}|2]], *I*_{4} = *h* · ([[{m:*y*_{0}}|2]] + {m:*y*_{1}} + {m:*y*_{2}} + {m:*y*_{3}} + [[{m:*y*_{4}}|2]])', khi: ['*I*_{4}: tổng diện tích bốn hình thang. Hai lần một nửa *y*_{1} gom lại thành một *y*_{1}, tương tự với *y*_{2} và *y*_{3}.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, `Tính gần đúng ${tp('0', '2')}${CAN} d*x* bằng bốn hình thang.`,
  { mau: [['Tính bước chia', '*h* = [[2 − 0|4]] = 0.5', 'Lấy độ dài đoạn [0, 2] chia cho số đoạn.'],
    ['Tính giá trị của *f* tại các mốc', '*y*_{0} = #{1 + 0³} = 1, *y*_{1} = #{1 + 0.5³} ≈ 1.0607, *y*_{2} = #{1 + 1³} ≈ 1.4142, *y*_{3} = #{1 + 1.5³} ≈ 2.0917, *y*_{4} = #{1 + 2³} = 3', 'Lưu đủ số lẻ trong máy tính, chỉ làm tròn ở đáp số.'],
    ['Cộng lại', '*I*_{4} = 0.5 · ([[1|2]] + 1.0607 + 1.4142 + 2.0917 + [[3|2]]) ≈ 3.2833', 'Giá trị ở mốc đầu và mốc cuối chia 2, giá trị ở ba mốc giữa giữ nguyên.']] },
  { h: 'Khi chia thành *n* đoạn' }, 'Chia đoạn [*a*, *b*] thành *n* đoạn bằng nhau thì ta vẫn cộng và gom như trên. Kết quả gọi là **công thức hình thang mở rộng**:',
  { ct: `${tp('*a*', '*b*')}*f*(*x*) d*x* ≈ *I*_{n} = *h* · ([[{m:*y*_{0}}|2]] + {m:*y*_{1}} + {m:*y*_{2}} + … + {m:*y*_{n−1}} + [[{m:*y*_{n}}|2]])`, khi: ['*h* = [[*b* − *a*|*n*]]: bước chia. Có *n* + 1 mốc: *a*; *a* + *h*; *a* + 2*h*; …; *b*.', '*y*_{k}: giá trị của *f* tại mốc thứ *k*, tính từ 0. Đề chỉ cho số đo mà không cho hàm số thì lấy số đo làm *y*_{k}.', 'Dùng khi *f* liên tục trên [*a*, *b*] và các mốc cách đều nhau.'] },
  { h: 'Chỗ dễ nhầm' }, { doi: [{ khung: [0, 0, 336, 254], hinh: nham(0), t: 'Chia 2 ở *y*_{0} và *y*_{4} thì tổng bằng đúng diện tích bốn hình thang, là 3.2833.' }, { khung: [0, 0, 336, 254], hinh: nham(1), t: 'Quên chia 2 thì thừa hai dải rộng [[*h*|2]], cao *y*_{0} và *y*_{4}, nằm ngoài đoạn [0, 2]. Kết quả thành 4.2833.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c5-b2' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c5', ct: '*I*_{n} = *h* · ([[*y*_{0}|2]] + *y*_{1} + … + *y*_{n−1} + [[*y*_{n}|2]])', khi: ['Công thức hình thang mở rộng, tính gần đúng tích phân của *f* từ *a* tới *b*. *h* = (*b* − *a*)/*n*: bước chia, *n*: số đoạn.', '*y*_{k}: giá trị của *f* hoặc số đo tại mốc thứ *k*, tính từ 0.', 'Dùng khi *f* liên tục và các mốc cách đều nhau.'] });
})();
