(() => {
const { cham } = HK.dt, f = HK.f, Q = 2 ** -1.5, g = x => 2 / Math.sqrt(x + 1), X = [1.5]; for (let k = 0; k < 3; k++) X.push(g(X[k]));
/* hình 6.1: các bước nhảy còn lại xếp nối tiếp. L: độ dài vẽ của bước nhảy vừa tính */
const L = 270, U = 560, V = U - L, E = V - L * Q / (1 - Q), noi = { so: '6.1', chuThich: 'Các bước nhảy còn lại xếp nối tiếp nhau.', khung: [0, 0, 600, 190], p0: { t: 0, o: 0 }, ve(b, p) {
    b.duong('M10 110H590', { c: 'ink', w: 2 }).ten(U, 84, V, 84, 'm', 4, 15).chu((U + V) / 2, 64, '|*x*_{3} − *x*_{2}| = 0.0184', { a: 'giua', c: 'm' }); let x = V; for (let k = 1; k < 5; k++) { const w = L * Q ** k, q = Math.max(0, Math.min(1, p.t - k + 1)); if (q > 0) b.ten(x, 84, x - w * q, 84, 'e', k > 1 ? 3 : 4, Math.min(13, w * .6)); x -= w; }
    b.duong(`M${U} 72V122M${V} 72V122`, { c: 'mut', w: 1.2 }); cham(b, U, 110, 'm', 7); cham(b, V, 110, 'm', 7); b.chu(U, 144, '*x*_{2}', { a: 'giua', c: 'm' }).chu(V, 144, '*x*_{3}', { a: 'giua', c: 'm' }); if (p.o > .01) { b.duong(`M${f(E)} 72V122`, { c: 'mut', w: 1.2, o: p.o }).duong(`M${V} 110H${f(E)}`, { c: 'e', w: 5, o: p.o }); cham(b, V, 110, 'm', 7); b.chu(V - 24, 144, 'không quá 0.0101', { a: 'phai', c: 'e', o: p.o }); } },
  canh: [{ ten: 'Các bước nhảy sau *x*_{3}', chu: 'Từ *x*_{2} tới *x*_{3}, kết quả vừa nhảy một đoạn 0.0184. Mỗi lần thế vào *g*, khoảng cách giữa hai số còn không quá *q* lần, nên bước nhảy sau không dài quá *q* lần bước liền trước.', buoc: [[1000, { t: 1 }], [700, { t: 2 }], [600, { t: 4 }]] },
    { ten: 'Cộng các bước nhảy còn lại', chu: 'Nghiệm ở xa *x*_{3} nhất khi các bước nhảy còn lại đều về cùng một phía như hình vẽ. Ngay cả khi đó, nghiệm cũng chỉ cách *x*_{3} bằng tổng của các bước này.', buoc: [[900, { o: 1 }]] }] };
/* hình 6.2: bước nhảy co dần kể từ bước đầu tiên */
const W = [1, Q, Q * Q].map(v => v * 330), dan = { so: '6.2', chuThich: 'Các bước nhảy co dần từ bước đầu tiên.', khung: [0, 0, 600, 196], p0: {}, ve(b) { [['|*x*_{1} − *x*_{0}|', '= 0.2351'], ['|*x*_{2} − *x*_{1}|', '≤ *q* · 0.2351'], ['|*x*_{3} − *x*_{2}|', '≤ *q*² · 0.2351']].forEach(([t, s], k) => { const y = 36 + k * 60; b.chu(0, y + 7, t, { c: 'm' }).ten(112, y, 112 + W[k], y, 'm', 4, 15).chu(124 + W[k], y + 7, s); }); } };
/* chỗ dễ nhầm */
const P = x => 40 + (x - 1.2649) * 1060, nham = sai => b => { const [u, v] = sai ? [X[0], X[1]] : [X[2], X[3]], c = sai ? 'sai' : 'e'; b.duong('M0 90H340', { c: 'ink', w: 2 }); b.duong(`M${f(P(u))} 42V90M${f(P(v))} 42V90`, { c: 'mut', w: 1.2 }).ten(P(u), 54, P(v), 54, c, 4, 15); X.forEach((x, k) => { cham(b, P(x), 90, 'm', 6.5); b.chu(P(x) + (k === 2 ? 12 : k === 3 ? -12 : 0), 124, `*x*_{${k}}`, { a: 'giua', c: 'm' }); }); b.chu(sai ? 165 : 98, 34, sai ? '0.2351' : '0.0184', { a: 'giua', c }); };
HK.bai['mt1009-c2-b6'] = { mon: 'mt1009', ten: 'Sai số của phương pháp lặp đơn', phut: 6, moi: ['sai số hậu nghiệm', 'sai số tiên nghiệm'], khoi: [
  'Lặp đơn với *g*(*x*) = [[2|#{*x* + 1}]] từ *x*_{0} = 1.5 thì được 1.2649; 1.3289; 1.3105. Kết quả *x*_{3} = 1.3105 còn cách nghiệm của *x*³ + *x*² − 4 = 0 nhiều nhất bao nhiêu? Trên đoạn [1, 1.5], hệ số co của *g* là {e:*q*} = 0.3536.',
  { h: 'Tính từ hai kết quả cuối cùng' }, { hinh: noi },
  'Tổng *q* + *q*² + *q*³ + … là tổng cấp số nhân lùi vô hạn, bằng [[*q*|1 − *q*]]. Nhân tổng này với bước nhảy vừa tính thì được **sai số hậu nghiệm**, tức là sai số tính sau khi đã có *x*_{n}:',
  { ct: '{e:*Δ*_{n}} = [[*q*|1 − *q*]] · |{m:*x*_{n}} − {m:*x*_{n−1}}|', khi: ['*q*: hệ số co của *g* trên đoạn đang lặp. *x*_{n}, *x*_{n−1}: hai kết quả cuối cùng.', 'Dùng khi *q* < 1 và *g*(*x*) luôn ở lại trong đoạn.'] },
  { h: 'Tính trước khi lặp tới *x*_{n}' }, { hinh: dan },
  'Bước nhảy thứ *n* không dài quá *q*ⁿ⁻¹ lần bước đầu tiên. Thay vào công thức trên, với *q* · *q*ⁿ⁻¹ = *q*ⁿ, thì được **sai số tiên nghiệm**, chỉ cần biết *x*_{0} và *x*_{1}:',
  { ct: '{e:*Δ*_{n}} = [[*q*ⁿ|1 − *q*]] · |{m:*x*_{1}} − {m:*x*_{0}}|', khi: ['*n*: số lần lặp. Điều kiện dùng giống công thức trên.', 'Cả hai sai số đều làm tròn lên.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Lặp đơn với *g*(*x*) = [[2|#{*x* + 1}]] trên đoạn [1, 1.5] từ *x*_{0} = 1.5. Tính sai số hậu nghiệm và sai số tiên nghiệm của *x*_{3}.',
  { mau: [['Tính hệ số co', '*q* = |*g*′(1)| = [[1|#{2³}]] ≈ 0.3536', 'Giá trị lớn nhất của |*g*′(*x*)| trên đoạn nằm ở *x* = 1.'],
    ['Tính hai bước nhảy cần dùng', '|*x*_{1} − *x*_{0}| = |1.2649 − 1.5| ≈ 0.2351, |*x*_{3} − *x*_{2}| = |1.3105 − 1.3289| ≈ 0.0184', 'Giữ đủ chữ số trong máy tính khi trừ.'],
    ['Sai số hậu nghiệm', '*Δ*_{3} = [[0.3536|1 − 0.3536]] · 0.0184 ≈ 0.0101', 'Hậu nghiệm dùng bước nhảy cuối cùng.'],
    ['Sai số tiên nghiệm', '*Δ*_{3} = [[0.3536³|1 − 0.3536]] · 0.2351 ≈ 0.0161', 'Tiên nghiệm dùng bước nhảy đầu tiên, và *q* có số mũ bằng số lần lặp.']] },
  'Số 0.0161 lớn hơn 0.0101 vì công thức tiên nghiệm coi bước nhảy nào cũng dài nhất có thể, còn công thức hậu nghiệm dùng bước nhảy thật vừa tính được.',
  { h: 'Chỗ dễ nhầm' }, 'Sai số hậu nghiệm của *x*_{3} dùng bước nhảy nào?', { doi: [{ khung: [0, 0, 340, 136], hinh: nham(0), t: 'Hậu nghiệm dùng bước nhảy cuối cùng, từ *x*_{2} tới *x*_{3}.' }, { khung: [0, 0, 340, 136], hinh: nham(1), t: 'Lấy bước nhảy đầu tiên nhưng vẫn nhân với [[*q*|1 − *q*]] thì sai số ra 0.1286, lớn hơn nhiều so với cần thiết.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c2-b6' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c2', ct: '*Δ*_{n} = [[*q*|1 − *q*]] · |*x*_{n} − *x*_{n−1}|', khi: ['Sai số hậu nghiệm của lặp đơn, tính sau khi có *x*_{n}. *q*: hệ số co, cần *q* < 1.'] },
  { mon: 'mt1009', chuong: 'c2', ct: '*Δ*_{n} = [[*q*ⁿ|1 − *q*]] · |*x*_{1} − *x*_{0}|', khi: ['Sai số tiên nghiệm của lặp đơn, chỉ cần *x*_{0} và *x*_{1}. *n*: số lần lặp.'] });
})();
