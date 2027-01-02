(() => {
const { cua, duong, truc, cham, nhen } = HK.dt, f = HK.f, g = x => 2 / Math.sqrt(x + 1), NG = 1.31459621227, lap = (x, n) => { const o = [x]; while (n--) o.push(g(o.at(-1))); return o; };
const XS = lap(1.5, 5), XM = lap(1, 3), CAN = '[[2|#{*x* + 1}]]';
const G = cua(1.2, 1.56, 60, 470, 330, 1.2, 800), nen = (b, G, u, v, r) => { b.duong(`M${f(G.X(u))} ${f(G.Y(u))}L${f(G.X(v))} ${f(G.Y(v))}`, { c: 'ink', w: 2.2 }).duong(duong(G, g, u, v), { c: 'v', w: 3 }); truc(b, G, G.X(u) - 24, r); };
const chan = (b, G, x, k, o = 1, c = 'm') => { b.duong(`M${f(G.X(x))} ${G.oy}V${f(G.Y(k ? Math.min(x, x) : g(x)))}`, { c, w: 1.6, da: '5 4', o }).duong(`M${f(G.X(x))} ${G.oy - 6}v12`, { c: 'ink', w: 2, o }).chu(G.X(x), G.oy + 30, `*x*_{${k}}`, { a: 'giua', c, o }); };
const nhenH = { so: '4.1', chuThich: 'Các lần lặp trên đồ thị.', khung: [0, 0, 600, 370], p0: { t: 0, a: 0, b: 0, n: 0 }, ve(b, p) { nen(b, G, 1.2, 1.56, 500); b.chu(G.X(1.56) + 8, G.Y(1.56) + 8, '*y* = *x*').chu(G.X(1.56) + 8, G.Y(g(1.56)) + 8, '*y* = *g*(*x*)', { c: 'v' });
    nhen(b, G, XS, p.t); chan(b, G, XS[0], 0); chan(b, G, XS[1], 1, p.a); chan(b, G, XS[2], 2, p.b); cham(b, G.X(NG), G.Y(NG), 's', 4.5, p.n); b.chi(G.X(1.36), 76, G.X(NG) + 3, G.Y(NG) - 10, 'Nghiệm', { a: 'giua', dx: 0, dy: -10, o: p.n }); },
  canh: [{ ten: 'Lần lặp thứ nhất', chu: 'Từ *x*_{0} = 1.5 đi thẳng lên đồ thị của *g* để đọc giá trị *g*(1.5). Đi ngang tới đường *y* = *x*, nơi hoành độ bằng tung độ, rồi xuống trục *x* thì đọc được *x*_{1} = 1.2649.', buoc: [[1200, { t: 1 }], [1400, { t: 2 }], [700, { a: 1 }]] },
    { ten: 'Lần lặp thứ hai', chu: 'Làm lại đúng như vậy, lần này bắt đầu từ *x*_{1}. Ta được *x*_{2} = 1.3289, gần giao điểm của hai đường hơn.', buoc: [[1900, { t: 4 }], [700, { b: 1 }]] },
    { ten: 'Các lần lặp sau', chu: 'Đường đi xoắn dần vào giao điểm. Tại giao điểm, *g*(*x*) bằng đúng *x*, nên thế vào *g* bao nhiêu lần thì con số vẫn giữ nguyên.', buoc: [[2600, { t: 10 }], [500, { n: 1 }]] }] };
/* chỗ dễ nhầm: đếm x_0 là lần lặp đầu tiên */
const Q = cua(.96, 1.46, 30, 310, 226, .96, 420), nham = sai => b => { nen(b, Q, .98, 1.44, 318); const n = sai ? 2 : 3; nhen(b, Q, XM.slice(0, n + 1), 2 * n, sai ? 'sai' : 'm'); cham(b, Q.X(XM[n]), Q.Y(XM[n]), sai ? 'sai' : 'm', 7); b.chu(Q.X(1), 254, '*x*_{0}', { a: 'giua', c: 'm' }).chu(214, 146, XM[n].toFixed(4), { c: sai ? 'sai' : 'm', dam: 1 }); };
HK.bai['mt1009-c2-b4'] = { mon: 'mt1009', ten: 'Tìm nghiệm bằng phương pháp lặp đơn', phut: 6, moi: ['phương pháp lặp đơn'], khoi: [
  `Nhập 1.5 vào máy tính bỏ túi rồi bấm phím =. Sau đó gõ [[2|#{Ans + 1}]] và bấm phím = nhiều lần. Kết quả lần lượt là 1.2649; 1.3289; 1.3105; 1.3157; … và từ lần thứ bảy thì đứng yên ở 1.3146. Con số 1.3146 chính là nghiệm gần đúng của phương trình *x*³ + *x*² − 4 = 0.`,
  { h: 'Biểu thức đó lấy từ đâu?' }, 'Ta biến đổi phương trình sao cho một vế chỉ còn *x*. Nghiệm đang tìm là số dương, nên lấy căn được:',
  { ct: `*x*² · (*x* + 1) = 4, *x* = ${CAN}`, khi: ['Dòng đầu: chuyển 4 sang vế phải rồi đặt *x*² làm thừa số chung.', 'Dòng sau: chia hai vế cho *x* + 1 rồi lấy căn bậc hai.'] },
  `Gọi vế phải là {v:*g*(*x*)} = ${CAN}. Nghiệm của phương trình là số *x* có *g*(*x*) bằng chính *x*. Trên đồ thị, nghiệm là giao điểm của hai đường *y* = *g*(*x*) và *y* = *x*.`,
  { h: 'Vì sao con số đứng yên ở nghiệm?' }, 'Ta theo dõi từng lần lặp trên đồ thị, bắt đầu từ *x*_{0} = 1.5.', { hinh: nhenH },
  'Cách tìm nghiệm này gọi là **phương pháp lặp đơn**. Mỗi kết quả vừa tính lại được thế vào *g* để tính kết quả tiếp theo:',
  { ct: '{m:*x*_{n}} = *g*({m:*x*_{n−1}})', khi: ['*x*_{0}: giá trị chọn ban đầu. *x*_{n}: nghiệm gần đúng sau *n* lần lặp.', 'Dùng khi phương trình đã viết ở dạng *x* = *g*(*x*) và các kết quả ngày càng gần nhau.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Viết phương trình *x*³ + *x*² − 4 = 0 thành dạng *x* = [[2|#{*x* + 1}]]. Chọn *x*_{0} = 1, dùng phương pháp lặp đơn tính *x*_{3}.',
  { mau: [['Lặp lần thứ nhất', '*x*_{1} = [[2|#{1 + 1}]] = 1.4142', 'Thế *x*_{0} vào *g*.'],
    ['Lặp lần thứ hai', '*x*_{2} = [[2|#{1.4142 + 1}]] = 1.2872', 'Thế *x*_{1} vào *g*. Dùng phím Ans để máy tính giữ đủ chữ số của *x*_{1}.'],
    ['Lặp lần thứ ba', '*x*_{3} = [[2|#{1.2872 + 1}]] = 1.3224', 'Thế *x*_{2} vào *g*.']] },
  { h: 'Chỗ dễ nhầm' }, '*x*_{3} là kết quả của lần lặp nào?', { doi: [{ khung: [0, 0, 340, 262], hinh: nham(0), t: '*x*_{0} là số chọn ban đầu, chưa lặp lần nào. Lặp đủ ba lần mới được *x*_{3}.' }, { khung: [0, 0, 340, 262], hinh: nham(1), t: 'Đếm *x*_{0} là kết quả thứ nhất nên chỉ lặp hai lần. Con số này là *x*_{2}.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c2-b4' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c2', ct: '*x*_{n} = *g*(*x*_{n−1})', khi: ['Phương pháp lặp đơn, sau khi viết phương trình thành *x* = *g*(*x*). *x*_{0}: giá trị chọn ban đầu.', '*x*_{n}: nghiệm gần đúng sau *n* lần lặp.'] });
})();
