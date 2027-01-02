(() => {
const { he, duong, truc, cham } = HK.dt, f = HK.f, ham = x => x ** 3 + x * x - 4, dh = x => 3 * x * x + 2 * x, NG = 1.31459621227, T = [2]; for (let k = 0; k < 3; k++) T.push(T[k] - ham(T[k]) / dh(T[k]));
const G = he(1.1, 2.1, 50, 490, 290, 31), nen = (b, G, u, v, r) => { truc(b, G, G.X(u) - 30, r); b.duong(duong(G, ham, u, v), { c: 'v', w: 3 }); };
/* tiếp tuyến tại x_k, đi từ điểm trên đồ thị xuống trục x. t: phần đã vẽ */
const tt = (b, G, x, t, c = 'ink', d = dh(x)) => { const x1 = x - ham(x) / d, u = [G.X(x), G.Y(ham(x))], v = [G.X(x1), G.oy]; if (t > .01) b.duong(`M${f(u[0])} ${f(u[1])}L${f(u[0] + (v[0] - u[0]) * t)} ${f(u[1] + (v[1] - u[1]) * t)}`, { c, w: 2.6 }); };
const dung = (b, G, x, o = 1, c = 'm') => { b.duong(`M${f(G.X(x))} ${G.oy}V${f(G.Y(ham(x)))}`, { c, w: 1.8, da: '5 4', o }); cham(b, G.X(x), G.Y(ham(x)), c, 6.5, o); };
const ten = (b, G, k, o = 1, c = 'm') => b.duong(`M${f(G.X(T[k]))} ${G.oy - 6}v12`, { c: 'ink', w: 2, o }).chu(G.X(T[k]), G.oy + 32, `*x*_{${k}}`, { a: 'giua', c, o });
const tiep = { so: '8.1', chuThich: 'Đi theo tiếp tuyến về phía nghiệm.', khung: [0, 0, 600, 332], p0: { a: 0, x1: 0, d1: 0, b: 0, x2: 0 }, ve(b, p) { nen(b, G, 1.1, 2.06, 530); dung(b, G, T[0]); ten(b, G, 0); tt(b, G, T[0], p.a); ten(b, G, 1, p.x1); dung(b, G, T[1], p.d1); tt(b, G, T[1], p.b); ten(b, G, 2, p.x2); cham(b, G.X(NG), G.oy, 's', 7); b.chu(G.X(1.84), G.Y(6.6), '*f*(*x*)', { a: 'phai', c: 'v' }).chi(G.X(1.16) + 10, 200, G.X(NG) - 3, G.oy - 10, 'Nghiệm', { a: 'giua', dx: 0, dy: -10 }); },
  canh: [{ ten: 'Tiếp tuyến thứ nhất', chu: 'Ta bắt đầu từ *x*_{0} = 2 và vẽ tiếp tuyến của đồ thị tại đó. Ở gần *x*_{0}, tiếp tuyến gần trùng với đồ thị, nên nó cắt trục *x* ở điểm *x*_{1} = 1.5, gần nghiệm hơn *x*_{0}.', buoc: [[1700, { a: 1 }], [500, { x1: 1 }]] },
    { ten: 'Tiếp tuyến thứ hai', chu: 'Từ *x*_{1}, ta trở lại đồ thị rồi vẽ tiếp tuyến mới. Tiếp tuyến này cắt trục *x* ở *x*_{2} = 1.3333, chỉ còn cách nghiệm khoảng 0.02.', buoc: [[700, { d1: 1 }], [1400, { b: 1 }], [500, { x2: 1 }]] }] };
/* hình 8.2: tam giác dưới tiếp tuyến */
const K = he(1.4, 2.1, 60, 430, 260, 27), tam = { so: '8.2', chuThich: 'Tam giác dưới tiếp tuyến tại *x*_{0}.', khung: [0, 0, 600, 302], p0: {}, ve(b) { b.duong(`M${f(K.X(1.5))} 260H${f(K.X(2))}V${f(K.Y(8))}Z`, { f: 'vt' }); nen(b, K, 1.42, 2.05, 480); tt(b, K, 2, 1); b.duong(`M${f(K.X(2))} 260V${f(K.Y(8))}`, { c: 'm', w: 3.5 }); cham(b, K.X(2), K.Y(8), 'm', 7); [[1.5, 1], [2, 0]].forEach(([x, k]) => b.chu(K.X(x), 292, `*x*_{${k}}`, { a: 'giua', c: 'm' })); b.chu(K.X(2) + 12, 160, '*f*(*x*_{0}) = 8', { c: 'm' }).chu(K.X(1.93), 196, 'độ dốc 16', { a: 'phai' }); } };
/* chỗ dễ nhầm */
const N = he(1.25, 1.62, 20, 320, 170, 46), nham = sai => b => { nen(b, N, 1.27, 1.6, 306); dung(b, N, 1.5); const d = sai ? 16 : dh(1.5), x = 1.5 - ham(1.5) / d, c = sai ? 'sai' : 'ink'; tt(b, N, 1.5, 1, c, d); cham(b, N.X(NG), 170, 's', 7); cham(b, N.X(x), 170, sai ? 'sai' : 'm', 6.5); b.chu(N.X(1.5), 202, '*x*_{1}', { a: 'giua', c: 'm' }).chu(N.X(x), 202, x.toFixed(4), { a: 'giua', c: sai ? 'sai' : 'm' }); };
HK.bai['mt1009-c2-b8'] = { mon: 'mt1009', ten: 'Tìm nghiệm bằng phương pháp Newton', phut: 6, moi: ['phương pháp Newton'], khoi: [
  'Với phương trình *x*³ + *x*² − 4 = 0, phương pháp chia đôi cần 9 lần để sai số không vượt quá 0.001. Nếu đi theo tiếp tuyến của đồ thị thì chỉ cần 3 lần.', { hinh: tiep },
  { h: 'Tính điểm cắt của tiếp tuyến' }, { hinh: tam },
  'Cạnh đứng của tam giác dài {v:*f*(*x*_{0})} = 8. Độ dốc của tiếp tuyến là {v:*f*′(*x*_{0})} = 16. Lấy cạnh đứng chia cho độ dốc thì được cạnh nằm ngang, bằng [[8|16]] = 0.5, nên {m:*x*_{1}} = 2 − 0.5 = 1.5.',
  'Làm lại như vậy từ mỗi kết quả vừa tính thì được **phương pháp Newton**, còn gọi là phương pháp tiếp tuyến:',
  { ct: '{m:*x*_{n}} = {m:*x*_{n−1}} − [[{v:*f*(*x*_{n−1})}|{v:*f*′(*x*_{n−1})}]]', khi: ['*x*_{0}: giá trị chọn ban đầu. *x*_{n}: nghiệm gần đúng sau *n* lần.', 'Dùng khi *f* có đạo hàm khác 0 tại các điểm *x*_{n−1}.', 'Sai số của *x*_{n} tính theo công thức sai số tổng quát ở bài 3.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Phương trình *x*³ + *x*² − 4 = 0 có một nghiệm trong đoạn [1, 2]. Dùng phương pháp Newton với *x*_{0} = 2, tính *x*_{2} và sai số của *x*_{2}.',
  { mau: [['Lấy đạo hàm', '*f*(*x*) = *x*³ + *x*² − 4, *f*′(*x*) = 3*x*² + 2*x*', 'Mỗi lần lặp cần cả *f* và *f*′.'],
    ['Lần thứ nhất', '*x*_{1} = 2 − [[*f*(2)|*f*′(2)]] = 2 − [[8|16]] = 1.5', 'Thế *x*_{0} = 2.'],
    ['Lần thứ hai', '*x*_{2} = 1.5 − [[*f*(1.5)|*f*′(1.5)]] = 1.5 − [[1.625|9.75]] ≈ 1.3333', 'Thế *x*_{1} = 1.5 vào cả *f* và *f*′.'],
    ['Sai số', '*Δ*_{2} = [[∣*f*(*x*_{2})∣|*m*]] = [[0.1481|5]] ≈ 0.0297', '*m* = *f*′(1) = 5 là giá trị nhỏ nhất của |*f*′(*x*)| trên [1, 2]. Sai số làm tròn lên.']] },
  { h: 'Chỗ dễ nhầm' }, 'Ở lần thứ hai, chia cho đạo hàm tại điểm nào?', { doi: [{ khung: [0, 0, 340, 212], hinh: nham(0), t: 'Tính lại đạo hàm tại *x*_{1}, được *f*′(1.5) = 9.75. Đường thẳng cần vẽ là tiếp tuyến tại *x*_{1}.' }, { khung: [0, 0, 340, 212], hinh: nham(1), t: 'Dùng lại *f*′(2) = 16 của lần trước. Đường thẳng này dốc hơn tiếp tuyến, nên cắt trục *x* ở điểm còn xa nghiệm.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c2-b8' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c2', ct: '*x*_{n} = *x*_{n−1} − [[*f*(*x*_{n−1})|*f*′(*x*_{n−1})]]', khi: ['Phương pháp Newton. Mỗi lần lặp tính lại cả *f* và *f*′ tại kết quả vừa có.', 'Sai số của *x*_{n} tính theo công thức sai số tổng quát.'] });
})();
