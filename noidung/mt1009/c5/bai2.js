(() => {
const { he, duong, cham } = HK.dt, f = HK.f;
/* tường rộng 4 m, chiều cao đo cách nhau 1 m: 2.4; 3.5; 4.0; 3.5; 2.4. Mái vẽ bằng đường 4e^(−x²/8), đi qua đúng các số đo đã làm tròn */
const mai = x => 4 * Math.exp(-((x - 2) ** 2) / 8), DO = [2.4, 3.5, 4, 3.5, 2.4];
const mien = g => `${duong(g, mai, 0, 4)}L${g.X(4)} ${g.oy}L${g.X(0)} ${g.oy}Z`, vien = (b, g) => b.duong(`M${g.X(0)} ${g.oy}V${f(g.Y(mai(0)))}M${g.X(4)} ${g.oy}V${f(g.Y(mai(4)))}`, { c: 'ink', w: 2 }), vom = (b, g) => b.duong(duong(g, mai, 0, 4), { c: 'v', w: 3 });
const dat = (b, g, u = 90, v = 510) => b.duong(`M${u} ${g.oy}H${v}`, { c: 'ink', w: 2 });
/* hình 1.1: thước đo đi từ trái sang phải, tới vị trí nào thì để lại vạch đo ở đó */
const A = he(0, 4, 140, 460, 334, 80), doTuong = { so: '1.1', chuThich: 'Đo chiều cao của bức tường ở năm vị trí.', khung: [0, 0, 600, 346], p0: { x: 0 }, ve(b, p) {
  b.duong(mien(A), { f: 'vat2' }); vien(b, A); for (let k = 0; k < 5; k++) if (p.x >= k - .001) b.duong(`M${A.X(k)} 334V${f(A.Y(mai(k)))}`, { c: 'm', w: 3 }); vom(b, A); dat(b, A);
  const x = A.X(p.x), y = A.Y(mai(p.x)); b.ten(x, (y + 334) / 2, x, y, 'm', 4, 15).ten(x, (y + 334) / 2, x, 334, 'm', 4, 15); },
  canh: [{ ten: 'Đo từ mép trái sang mép phải', chu: 'Ta đo chiều cao của tường ở năm vị trí cách đều nhau, kể cả hai mép tường.', buoc: [[3600, { x: 4 }]] }] };
/* hình 1.2: nối các đầu thước, khe hở, rồi đo dày gấp đôi */
const B = he(0, 4, 140, 460, 344, 78), cao = (k, c) => { const x = k / 2; if (k % 2 === 0) return mai(x); const d = (mai(x - .5) + mai(x + .5)) / 2; return d + (mai(x) - d) * c; };
const thay = { so: '1.2', chuThich: 'Thay bức tường bằng các hình thang.', khung: [0, -4, 600, 364], p0: { d: 0, to: 0, h: 0, c: 0 }, ve(b, p) {
  const d = Array.from({ length: 9 }, (_, k) => [B.X(k / 2), B.Y(cao(k, p.c))]), P = d.map(([x, y]) => `${f(x)} ${f(y)}`), day = `L${B.X(4)} ${B.oy}L${B.X(0)} ${B.oy}Z`;
  b.duong(mien(B), { f: 'vat2' }); if (p.h > .01) b.duong(`${duong(B, mai, 0, 4)}L${P.slice().reverse().join('L')}Z`, { f: 'e', o: p.h }); if (p.to > .01) b.duong(`M${P.join('L')}${day}`, { f: 'vt', o: p.to });
  d.forEach(([x, y], k) => b.duong(`M${x} ${B.oy}V${f(y)}`, { c: 'm', w: 3, o: k % 2 ? p.c : 1 })); vom(b, B);
  const m = p.d * 8, i = Math.floor(m); if (m > 0) { let s = `M${P.slice(0, i + 1).join('L')}`; if (i < 8) s += `L${f(d[i][0] + (d[i + 1][0] - d[i][0]) * (m - i))} ${f(d[i][1] + (d[i + 1][1] - d[i][1]) * (m - i))}`; b.duong(s, { c: 'ink', w: 2.5 }); } dat(b, B);
  for (let k = 0; k < 5; k++) b.chu(B.X(k) + [-10, -10, 0, 10, 10][k], B.Y(mai(k)) - 10, `${DO[k].toFixed(1)} m`, { a: ['phai', 'phai', 'giua', 0, 0][k], c: 'm' }); if (p.h > .01) b.chi(470, 34, B.X(2.45), B.Y(3.84), 'Khe hở', { dx: 6, dy: 4, o: p.h }); },
  canh: [{ ten: 'Nối đỉnh các vạch đo bằng đoạn thẳng', chu: 'Thay mái cong bằng bốn đoạn thẳng thì bức tường được chia thành bốn hình thang. Ta tính được diện tích từng hình thang rồi cộng lại.', buoc: [[1800, { d: 1 }], [700, { to: 1 }]] },
    { ten: 'Phần diện tích bị thiếu', chu: 'Giữa mái cong và các đoạn thẳng còn khe hở, nên tổng diện tích bốn hình thang nhỏ hơn diện tích tường một chút.', buoc: [[800, { h: 1 }]] },
    { ten: 'Đo thêm ở giữa', chu: 'Đo thêm một lần ở giữa mỗi đoạn thì khe hở mỏng đi nhiều, nên kết quả gần diện tích thật hơn.', buoc: [[1900, { c: 1 }]] }] };
/* hình 1.3: tách rời bốn hình thang */
const tach = { so: '1.3', chuThich: 'Bốn hình thang được tách rời.', khung: [0, 0, 600, 372], p0: { t: 0 }, ve(b, p) {
  const g = he(0, 4, 152, 448, 330, 74); dat(b, g, 30, 570);
  for (let k = 0; k < 4; k++) { const dx = (k - 1.5) * 42 * p.t, u = g.X(k) + dx, v = g.X(k + 1) + dx, yu = g.Y(DO[k]), yv = g.Y(DO[k + 1]); b.duong(`M${u} 330V${yu}L${v} ${yv}V330Z`, { f: 'vt', c: 'ink', w: 2 }).duong(`M${u} 330V${yu}M${v} 330V${yv}`, { c: 'm', w: 5 }).chu((u + v) / 2, 358, '*h*', { a: 'giua' }); }
  for (let k = 0; k < 5; k++) b.chu(g.X(k) + (k - 2) * 42 * p.t + [-14, -8, 0, 8, 14][k], g.Y(DO[k]) - 12, `*y*_{${k}}`, { a: 'giua', c: 'm' }); },
  canh: [{ ten: 'Tách rời bốn hình thang', chu: 'Mỗi chiều cao ở giữa là cạnh chung của hai hình thang, nên được tính hai lần. Chiều cao ở hai mép tường chỉ được tính một lần.', buoc: [[1900, { t: 1 }]] }] };
/* chỗ dễ nhầm: mỗi y_k · h là một dải rộng h có vạch đo ở chính giữa */
const Q = he(0, 4, 50, 290, 232, 54), dai = sai => b => { for (let k = 0; k < 5; k++) { const u = !sai && k === 0 ? 0 : k - .5, v = !sai && k === 4 ? 4 : k + .5; b.duong(`M${Q.X(u)} 232V${Q.Y(DO[k])}H${Q.X(v)}V232Z`, { f: 'vt', c: 'ink', w: 1.6 }); }
  if (sai) [[-.5, 0], [4, 4.5]].forEach(([u, v]) => b.duong(`M${Q.X(u)} 232V${Q.Y(2.4)}H${Q.X(v)}V232Z`, { f: 'sait', c: 'sai', w: 2 })); vom(b, Q); dat(b, Q, 10, 330); for (let k = 0; k < 5; k++) b.duong(`M${Q.X(k)} 232V${Q.Y(DO[k])}`, { c: 'm', w: 2.5 }).chu(Q.X(k), 258, `*y*_{${k}}`, { a: 'giua', c: 'm' }); };
HK.bai['mt1009-c5-b2'] = { mon: 'mt1009', ten: 'Tính diện tích bằng các hình thang', phut: 6, moi: ['bước chia', 'công thức hình thang mở rộng'], khoi: [
  'Muốn mua đủ sơn cho một bức tường dưới mái vòm thì phải biết diện tích tường. Mái cong nên không có sẵn công thức tính diện tích, nhưng ta đo được chiều cao của tường.', { hinh: doTuong },
  'Tường rộng 4 m. Cứ cách 1 m đo một lần, chiều cao từ trái sang phải là 2.4 m, 3.5 m, 4.0 m, 3.5 m và 2.4 m. Từ năm số đo này, làm sao tính được diện tích bức tường?',
  { h: 'Thay mái cong bằng các đoạn thẳng' }, { hinh: thay },
  { h: 'Cộng diện tích các hình thang' },
  'Gọi {m:*y*_{0}}, {m:*y*_{1}}, …, {m:*y*_{4}} là các chiều cao từ trái sang phải. Khoảng cách *h* giữa hai lần đo liền nhau gọi là **bước chia**. Hình thang đầu tiên có hai cạnh song song là {m:*y*_{0}} và {m:*y*_{1}}, cách nhau một khoảng *h*, nên diện tích bằng *h* · [[*y*_{0} + *y*_{1}|2]].', { hinh: tach },
  'Trong diện tích mỗi hình thang, chiều cao được chia cho 2. Vì vậy chiều cao ở giữa cộng lại đủ cả giá trị, còn chiều cao ở hai mép chỉ góp một nửa.',
  'Chia bề rộng thành *n* đoạn bằng nhau thì tổng diện tích *n* hình thang, ký hiệu *I*_{n}, tính theo **công thức hình thang mở rộng**:',
  { ct: '*I*_{n} = *h* · ([[{m:*y*_{0}}|2]] + {m:*y*_{1}} + {m:*y*_{2}} + … + {m:*y*_{n−1}} + [[{m:*y*_{n}}|2]])', khi: ['*h*: khoảng cách từ lần đo đầu tới lần đo cuối, chia cho *n*. Có *n* đoạn thì có *n* + 1 lần đo, vì phải đo ở cả hai đầu.', 'Dùng khi các lần đo cách đều nhau và đường cong không bị đứt.', 'Diện tích dưới đồ thị của hàm số *f* không âm chính là tích phân của *f*. Vì vậy công thức này cũng dùng để tính gần đúng tích phân, với *y*_{k} là giá trị của *f* tại điểm chia thứ *k*.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính gần đúng diện tích bức tường từ năm số đo ở trên.',
  { mau: [['Tính bước chia', '*h* = [[4|4]] = 1 m', 'Năm lần đo chia bề rộng 4 m thành bốn đoạn.'],
    ['Cộng các chiều cao ở giữa', '3.5 + 4.0 + 3.5 = 11 m', 'Ba chiều cao này không chia 2, nên cộng riêng trước.'],
    ['Tính tổng diện tích bốn hình thang', '*I*_{4} = 1 · ([[2.4|2]] + 11 + [[2.4|2]]) = 13.4 m²', 'Hai mép chia 2, rồi nhân tất cả với bước chia.']] },
  { h: 'Chỗ dễ nhầm' }, 'Có thể xem mỗi số hạng *y*_{k} · *h* là diện tích của một dải chữ nhật rộng *h*, cao *y*_{k}, có vạch đo ở chính giữa.', { doi: [{ khung: [0, 0, 340, 268], hinh: dai(0), t: 'Ở hai mép chỉ lấy nửa dải, nên các dải phủ vừa hết bề rộng bức tường.' }, { khung: [0, 0, 340, 268], hinh: dai(1), t: 'Quên chia 2 ở *y*_{0} và *y*_{4} thì mỗi bên thừa nửa dải nằm ngoài tường. Kết quả là 15.8 m².' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c5-b2' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c5', ct: '*I*_{n} = *h* · ([[*y*_{0}|2]] + *y*_{1} + … + *y*_{n−1} + [[*y*_{n}|2]])', khi: ['Công thức hình thang mở rộng, tính gần đúng diện tích dưới đồ thị hoặc tích phân. *h*: bước chia, *n*: số đoạn.', '*y*_{k}: số đo hoặc giá trị của *f* tại điểm chia thứ *k*, tính từ 0.', 'Dùng khi các điểm chia cách đều nhau và *f* liên tục.'] });
})();
