(() => {
const { cua, duong, truc, moc, cham, nhen } = HK.dt, f = HK.f, g = x => 2 / Math.sqrt(x + 1), h = x => Math.sqrt(Math.max(0, 4 - x ** 3)), NG = 1.31459621227, GX = '[[2|#{*x* + 1}]]', HX = '#{4 − *x*³}';
const XS = [1.5, h(1.5), h(h(1.5))];
/* hình 5.1: cách viết thứ hai đi ra xa */
const G = cua(.6, 2, 60, 470, 310, .6, 200), xa = { so: '5.1', chuThich: 'Lặp với *x* = #{4 − *x*³}.'.replace(/#\{(.*?)\}/, '√(4 − *x*³)'), khung: [0, 0, 600, 356], p0: { t: 0, a: 0, b: 0 }, ve(b, p) { const nt = 4 ** (1 / 3); b.duong(`M${G.X(.6)} ${G.Y(.6)}L${G.X(1.96)} ${G.Y(1.96)}`, { c: 'ink', w: 2.2 }).duong(duong(G, h, .6, 1.538), { c: 'v', w: 3 }); truc(b, G, 40, 500); b.chu(G.X(1.96) + 8, G.Y(1.96) + 10, '*y* = *x*').chu(G.X(.64), 24, '*y* = √(4 − *x*³)', { c: 'v' });
    nhen(b, G, XS, p.t); cham(b, G.X(NG), G.Y(NG), 's', 7); [[0, 1], [1, p.a], [2, p.b]].forEach(([k, o]) => { if (k) b.duong(`M${f(G.X(XS[k]))} ${G.oy}V${f(G.Y(XS[k]))}`, { c: 'm', w: 1.6, da: '5 4', o }); b.chu(G.X(XS[k]), G.oy + 30, `*x*_{${k}}`, { a: 'giua', c: 'm', o }); }); b.chi(G.X(NG) + 76, G.Y(NG) + 50, G.X(NG) + 9, G.Y(NG) + 6, 'Nghiệm', {}); },
  canh: [{ ten: 'Hai lần lặp đầu', chu: '*x*_{0} = 1.5 khá gần nghiệm, nhưng *x*_{1} = 0.7906 và *x*_{2} = 1.8724 càng lúc càng xa nghiệm. Tại *x*_{2} thì 4 − *x*³ âm nên không lấy căn được nữa.', buoc: [[1700, { t: 2 }], [500, { a: 1 }], [1900, { t: 4 }], [500, { b: 1 }]] }] };
/* hình 5.2: khoảng cách tới nghiệm trước và sau một lần lặp */
const KH = .07, khung = (px, ham) => { const K = { X: x => px + 80 + (x - NG) * 1500, Y: y => 96 - (y - NG) * 1100, oy: 290 }; return b => { b.duong(duong(K, ham, NG - .03, NG + .09), { c: 'v', w: 3 }).duong(`M${px} 290H${px + 262}M${px + 24} 40V290`, { c: 'ink', w: 2 }); const u = K.X(NG), v = K.X(NG + KH), y0 = K.Y(NG), y1 = K.Y(ham(NG + KH));
  b.duong(`M${f(u)} 290V${f(y0)}H${px + 24}M${f(v)} 290V${f(y1)}H${px + 24}`, { c: 'mut', w: 1.4, da: '5 4' }).duong(`M${f(u)} 290H${f(v)}`, { c: 'm', w: 8 }).duong(`M${px + 24} ${f(y0)}V${f(y1)}`, { c: 'e', w: 8 }); cham(b, u, y0, 's', 6); b.chu((u + v) / 2, 322, 'trước', { a: 'giua', c: 'm' }).chu(px + 36, y1 + (y1 - y0 > 60 ? -10 : 26), 'sau', { c: 'e' }); }; };
const A = khung(0, g), B = khung(320, h), hai = { so: '5.2', chuThich: 'Khoảng cách tới nghiệm trước và sau một lần lặp.', khung: [0, 0, 600, 336], p0: {}, ve(b) { A(b); B(b); b.chu(140, 24, '(a) *g* ít dốc', { a: 'giua' }).chu(460, 24, '(b) *g* dốc', { a: 'giua' }); } };
/* chỗ dễ nhầm */
const Q = cua(.96, 1.56, 30, 310, 190, 1.2, 620), nham = sai => b => { const u = sai ? 1.4 : 1, c = sai ? 'sai' : 'e', x = sai ? 1.5 : 1; truc(b, Q, 10, 318); moc(b, Q, 1, '1'); moc(b, Q, 1.5, '1.5'); b.duong(duong(Q, g, 1, 1.5), { c: 'v', w: 3 }).duong(duong(Q, g, u, u + .1), { c, w: 7 }); cham(b, Q.X(x), Q.Y(g(x)), c, 6.5); b.chu(sai ? 306 : 76, sai ? 78 : 50, sai ? '|*g*′(1.5)| = 0.2530' : '|*g*′(1)| = 0.3536', { a: sai ? 'phai' : 'start', c }); };
HK.bai['mt1009-c2-b5'] = { mon: 'mt1009', ten: 'Khi nào lặp đơn tìm được nghiệm', phut: 6, moi: ['hệ số co'], khoi: [
  `Phương trình *x*³ + *x*² − 4 = 0 còn viết được thành *x* = ${HX}. Cũng bắt đầu từ 1.5 mà lặp với cách viết này thì máy tính báo lỗi ở lần thứ ba.`, { hinh: xa },
  `Cách viết *x* = ${GX} ở bài trước thì tìm được nghiệm. Hai cách viết khác nhau ở điểm nào?`,
  { h: 'Độ dốc của *g* quyết định' }, 'Ta xét một số *x* ở gần nghiệm, rồi so khoảng cách từ số đó tới nghiệm trước và sau một lần lặp. Kết quả sau một lần lặp là *g*(*x*), nên khoảng cách sau đọc trên trục đứng.', { hinh: hai },
  'Đồ thị của *g* ít dốc thì khoảng cách co lại, đồ thị của *g* dốc nhiều thì khoảng cách giãn ra. Độ dốc là đạo hàm *g*′(*x*). Giá trị lớn nhất của |*g*′(*x*)| trên đoạn [*a*, *b*] gọi là **hệ số co** {e:*q*}. Sau mỗi lần lặp, khoảng cách mới không quá {e:*q*} lần khoảng cách cũ, nên ta cần {e:*q*} nhỏ hơn 1:',
  { ct: '{e:*q*} = giá trị lớn nhất của |*g*′(*x*)|, {e:*q*} < 1', khi: ['Lấy giá trị lớn nhất trên đoạn [*a*, *b*] chứa nghiệm.', 'Điều kiện thứ hai: với mọi *x* trong [*a*, *b*] thì *g*(*x*) cũng nằm trong [*a*, *b*], để lần lặp nào cũng ở lại trong đoạn.', 'Đủ cả hai điều kiện thì lặp từ bất kỳ *x*_{0} nào trong [*a*, *b*] cũng tới nghiệm. *q* càng nhỏ thì tới càng nhanh.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, `Kiểm tra xem lặp đơn với *g*(*x*) = ${GX} trên đoạn [1, 1.5] có tìm được nghiệm không.`,
  { mau: [['Lấy đạo hàm', '*g*(*x*) = 2 · (*x* + 1)^{−1/2}, *g*′(*x*) = −[[1|#{(*x* + 1)³}]]'.replace('^{−1/2}', '<sup>−1/2</sup>'), 'Viết căn ở mẫu thành lũy thừa −1/2 rồi lấy đạo hàm như hàm lũy thừa.'],
    ['Tìm hệ số co', '*q* = |*g*′(1)| = [[1|#{2³}]] ≈ 0.3536', 'Khi *x* tăng thì mẫu số tăng, nên |*g*′(*x*)| giảm dần và lớn nhất ở *x* = 1. Số 0.3536 nhỏ hơn 1.'],
    ['Kiểm tra *g*(*x*) có ở lại trong đoạn', '*g*(1) ≈ 1.4142, *g*(1.5) ≈ 1.2649', '*g* giảm dần trên đoạn, nên mọi giá trị *g*(*x*) nằm giữa 1.2649 và 1.4142, tức là vẫn trong [1, 1.5].']] },
  'Cả hai điều kiện đều đúng, nên lặp từ bất kỳ số nào trong đoạn [1, 1.5] cũng tới nghiệm.',
  { h: 'Chỗ dễ nhầm' }, 'Hệ số co lấy ở điểm nào của đoạn [1, 1.5]?', { doi: [{ khung: [0, 0, 340, 232], hinh: nham(0), t: 'Đồ thị của *g* dốc nhất ở *x* = 1, nên *q* = 0.3536.' }, { khung: [0, 0, 340, 232], hinh: nham(1), t: 'Người làm lấy *x* = 1.5 vì 1.5 là số lớn nhất trong đoạn. Nhưng ở đó đồ thị ít dốc nhất, nên *q* tính ra quá nhỏ.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c2-b5' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c2', ct: '*q* = giá trị lớn nhất của |*g*′(*x*)| < 1', khi: ['Hệ số co của *g* trên đoạn [*a*, *b*] chứa nghiệm.', 'Thêm điều kiện *g*(*x*) nằm trong [*a*, *b*] với mọi *x* trong [*a*, *b*] thì lặp đơn từ bất kỳ *x*_{0} nào trong đoạn cũng tới nghiệm.'] });
})();
