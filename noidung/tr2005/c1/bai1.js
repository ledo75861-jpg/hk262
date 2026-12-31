(() => {
/* Thanh bậc ABC dùng cho cả chương: tường ở A, lực 20 kN ở B, 30 kN ở C */
const X = x => 70 + x * .65, c1 = HK.c1 = { X, xB: X(400), xC: X(700),
  thanh(b, y, o = {}) { // phần từ tu tới den (mm), mờ m
    const t = o.tu ?? 0, d = o.den ?? 700, q = { o: o.m ?? 1, f: o.f || 'vat', w: 2 };
    if (t < 400) b.hcn(X(t), y - 26, X(Math.min(d, 400)) - X(t), 52, q); if (d > 400) b.hcn(X(Math.max(t, 400)), y - 14, X(d) - X(Math.max(t, 400)), 28, q); },
  luc(b, y, F1 = '20 kN', F2 = '30 kN') { b.ten(c1.xB + 1, y - 21, c1.xB + 58, y - 21, 'p', 4.5, 18).chu(c1.xB + 64, y - 20, F1, { c: 'p' }).ten(c1.xC + 1, y, c1.xC + 62, y, 'p', 4.5, 18).chu(c1.xC + 14, y - 14, F2, { c: 'p' }); },
  ten(b, y) { b.chu(X(0) - 32, y + 7, '*A*', { a: 'giua' }).chu(c1.xB, y + 48, '*B*', { a: 'giua' }).chu(c1.xC, y + 48, '*C*', { a: 'giua' }); } };
const hai = { // thanh thẳng bị kéo hai đầu, cắt ở giữa
  so: '1.1', chuThich: 'Thanh bị kéo hai đầu.', khung: [0, 0, 600, 170], p0: { q: 0, k: 0, n: 0, l: 0 },
  ve(b, p) {
    const y = 96, g = 74 * p.k, a = 122 - 14 * p.q - 22 * p.k, d = 478 + 14 * p.q + 22 * p.k;
    b.hcn(122, y - 24, 356, 48, { f: 'none', c: 'mut', w: 1.4, da: '7 5', o: p.q });
    if (p.k > .01) { b.hcn(a, y - 24, 300 - g / 2 - a, 48).hcn(300 + g / 2, y - 24, d - 300 - g / 2, 48); b.chu((a + 300 - g / 2) / 2, y + 7, 'Phần bên trái', { a: 'giua', o: p.l }).chu((d + 300 + g / 2) / 2, y + 7, 'Phần bên phải', { a: 'giua', o: p.l }); }
    else b.hcn(a, y - 24, d - a, 48);
    b.duong(`M122 ${y - 34}v68M478 ${y - 34}v68`, { c: 'mut', w: 1.4, da: '6 5', o: p.q * (1 - Math.min(1, p.k)) });
    b.ten(a - 2, y, a - 2 - 62 * p.q, y, 'p', 4.5, 20).ten(d + 2, y, d + 2 + 62 * p.q, y, 'p', 4.5, 20).chu(a - 34, y - 18, '*F*', { a: 'giua', c: 'p', o: p.q }).chu(d + 34, y - 18, '*F*', { a: 'giua', c: 'p', o: p.q });
    b.ten(300 - g / 2, y - 11, 300 - g / 2 + (g / 2 - 3) * p.n + 8, y - 11, 'n', 4, 16, p.n).ten(300 + g / 2, y + 11, 300 + g / 2 - (g / 2 - 3) * p.n - 8, y + 11, 'n', 4, 16, p.n).chu(300, y - 38, 'Lực dọc *N*', { a: 'giua', c: 'n', o: p.n });
  },
  canh: [
    { ten: 'Kéo hai đầu thanh', chu: 'Hai lực {p:*F*} kéo hai đầu thanh về hai phía. Thanh dài ra một chút nhưng vẫn là một khối liền.', buoc: [[1500, { q: 1 }]] },
    { ten: 'Nếu cắt rời thanh ở giữa', chu: 'Mỗi phần của thanh chỉ còn một lực {p:*F*} kéo ra ngoài, nên hai phần của thanh rời xa nhau.', buoc: [[1500, { k: 1.25, l: 1 }]] },
    { ten: 'Thanh thật giữ hai phần lại', chu: 'Thanh thật là một khối liền. Tại chỗ cắt, mỗi phần của thanh bị phần kia kéo lại, ngược với chiều nó sắp rời đi. Lực kéo lại đó là {n:lực dọc *N*}.', buoc: [[900, { k: 1 }], [800, { n: 1 }]] }]
};
const de = { so: '1.2', chuThich: 'Thanh bậc *ABC* và hai lực kéo.', khung: [0, 0, 600, 200], p0: {}, ve(b) { b.tuong(70, 30, 122); c1.thanh(b, 76); c1.luc(b, 76); c1.ten(b, 76); b.kt(X(0), c1.xB, 166, '400 mm', { g: 46 }).kt(c1.xB, c1.xC, 166, '300 mm', { g: 46 }); } };
const N = x => x < 400 ? 50 : 30;
const quet = { so: '1.3', chuThich: 'Phần thanh được giữ lại và biểu đồ lực dọc *N*.', khung: [0, 0, 600, 300], p0: { x: 690 },
  ve(b, p) {
    const y = 76, x = X(p.x), y0 = 262; b.tuong(70, 30, 122); if (p.x > 1) c1.thanh(b, y, { den: p.x, m: .35 }); c1.thanh(b, y, { tu: p.x }); c1.luc(b, y); if (p.x > 400) b.duong('M0 0'); c1.ten(b, y);
    b.duong(`M${HK.f(x)} 28V${y0}`, { c: 'ink', w: 1.8, da: '8 6' }).ten(x, y, x - N(p.x) * 1.15, y, 'n', 4.5, 18).chu(x < 178 ? x + 10 : x - 10, y - 46, `*N* = ${N(p.x)} kN`, { a: x < 178 ? '' : 'phai', c: 'n' });
    const h = v => y0 - v * 1.5, d = p.x < 400 ? `M${c1.xC} ${y0}V${h(30)}H${c1.xB}V${h(50)}H${HK.f(x)}` : `M${c1.xC} ${y0}V${h(30)}H${HK.f(x)}`;
    b.duong(d + `V${y0}Z`, { f: 'nt' }); for (let i = 1; i < 28; i++) { const m = i * 25; if (m > p.x && m !== 400) b.ten(X(m), y0, X(m), h(N(m)), 'n', 1.4, 8); } b.duong(d, { c: 'n', w: 3 });
    b.ten(50, y0, 580, y0, 'ink', 2, 11).chu(590, y0 + 7, '*x*', { a: 'giua' }).chu(X(550), h(30) - 9, '30 kN', { a: 'giua', c: 'n' }); if (p.x < 330) b.chu(X(260), h(50) - 9, '50 kN', { a: 'giua', c: 'n' });
  },
  canh: [{ ten: 'Đưa mặt cắt từ *C* về *A*', chu: 'Phần thanh bên phải mặt cắt bị kéo ra bao nhiêu thì {n:lực dọc *N*} kéo nó lại bấy nhiêu. Cắt trong đoạn *BC*, phần này chỉ có lực 30 kN. Cắt trong đoạn *AB*, phần này có thêm lực 20 kN đặt ở *B*, nên *N* tăng lên 50 kN.', buoc: [[5200, { x: 8 }, 1], [900, { x: 180 }]], keo: { ten: 'Kéo để dời mặt cắt', k: 'x', min: 5, max: 695, buoc: 5, so: p => `<span>Cách *A* ${Math.round(p.x)} mm</span><span>{n:*N* = ${N(p.x)} kN}</span>` } }] };
const nho = (l2) => b => { b.duong('M40 24V100', { c: 'ink', w: 1.8, da: '8 6' }).hcn(40, 36, 90, 52).hcn(130, 48, 90, 28).ten(131, 41, 175, 41, 'p', 4, 16).chu(180, 40, '20 kN', { c: 'p' }); if (l2) b.ten(221, 62, 270, 62, 'p', 4, 16).chu(222, 92, '30 kN', { c: 'p' }); else b.chu(224, 98, 'Quên 30 kN', { c: 'p' }).duong('M226 52l22 20M248 52l-22 20', { c: 'p', w: 3 }); b.ten(40, 62, l2 ? -14 : 8, 62, 'n', 4, 16).chu(2, 44, l2 ? '50 kN' : '20 kN', { a: 'giua', c: 'n' }); };
HK.bai['tr2005-c1-b1'] = { mon: 'tr2005', ten: 'Lực bên trong vật', phut: 6, khoi: [
  'Kéo hai đầu một thanh thép, thanh dài ra một chút nhưng không đứt.', { hinh: hai },
  '{n:Lực dọc *N*} nằm bên trong thanh, do phần này của thanh kéo phần kia, nên thuộc loại **nội lực**. Hai lực {p:*F*} do bên ngoài kéo vào thanh, nên gọi là **ngoại lực**. Kéo thanh càng mạnh thì lực dọc càng lớn.',
  { h: 'Muốn biết lực dọc thì cắt thanh' },
  'Khi thanh còn nguyên thì không thấy được lực dọc, vì lực đó nằm bên trong. Vì vậy ta tưởng tượng cắt thanh tại chỗ cần tính, rồi chỉ giữ lại một phần. Chỗ cắt đó gọi là **mặt cắt**.',
  'Phần thanh được giữ lại vẫn đứng yên, nên các lực kéo phần đó sang trái và sang phải bằng nhau. Biết các lực bên ngoài là tính ra được {n:*N*}.',
  { h: 'Thanh dùng trong cả chương' },
  'Thanh bậc *ABC* gắn chặt vào tường ở đầu *A*, đoạn *AB* to, đoạn *BC* nhỏ. Hai lực cùng kéo thanh sang phải: {p:20 kN} đặt ở *B* và {p:30 kN} đặt ở *C*.', { hinh: de }, { moc: 1 },
  { h: 'Lực dọc ở từng chỗ trên thanh' },
  'Ta giữ lại phần thanh bên phải mặt cắt, vì mọi lực bên ngoài lên phần này đều đã biết. Phần bên trái còn dính với tường, mà lực của tường thì chưa biết. **Biểu đồ lực dọc** ở dưới thanh cho biết *N* tại từng chỗ: trục ngang là vị trí mặt cắt, chiều cao là {n:*N*}.', { hinh: quet },
  { ct: '{n:*N*} = tổng lực kéo phần giữ lại ra xa mặt cắt', khi: ['Lực bên ngoài kéo phần giữ lại ra xa mặt cắt thì lấy dấu cộng, đẩy phần đó về phía mặt cắt thì lấy dấu trừ.', '*N* dương: thanh bị kéo tại chỗ đó. *N* âm: thanh bị nén tại chỗ đó.'] },
  { h: 'Bài mẫu' }, 'Tính lực dọc trong đoạn *BC* và trong đoạn *AB* của thanh ở trên.',
  { mau: [['Cắt trong đoạn *BC*, giữ phần thanh bên phải mặt cắt', '{n:*N*_{BC}} = 30 kN'.replace('*N*_{BC}', '*N*_{BC}'), 'Phần này chỉ có một lực bên ngoài là 30 kN ở *C*, kéo nó ra xa mặt cắt.'], ['Cắt trong đoạn *AB*, giữ phần thanh bên phải mặt cắt', '*N*_{AB} = 20 + 30 = 50 kN', 'Phần này có cả lực ở *B* và lực ở *C*. Hai lực cùng kéo nó ra xa mặt cắt nên cộng lại.']] },
  { h: 'Chỗ dễ nhầm' }, { doi: [{ khung: [-34, 0, 380, 116], hinh: nho(1), t: 'Cắt trong đoạn *AB* thì phần bên phải có cả hai lực, nên *N*_{AB} = 50 kN.' }, { khung: [-34, 0, 380, 116], hinh: nho(0), t: 'Thấy lực 20 kN đặt ở *B* thì lấy *N*_{AB} = 20 kN. Sai vì lực 30 kN ở *C* cũng truyền qua đoạn *AB* để về tới tường.' }] },
  { h: 'Luyện tập' }, { cau: 'c1-b1' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c1', ct: '{n:*N*} = tổng lực kéo phần giữ lại ra xa mặt cắt', khi: ['*N*: lực dọc tại mặt cắt, dương khi thanh bị kéo, âm khi thanh bị nén.', 'Dùng khi mọi lực nằm dọc theo trục thanh.'] });
})();
