(() => {
const { duong, truc, moc, cham } = HK.dt, f = HK.f, ham = x => x ** 3 + x * x - 4, XS = 1.3, FS = ham(XS), NG = 1.31459621227;
/* máy quay phóng từ cả đồ thị trên [1, 2] vào gần x* = 1.3. z: 0 là cả đồ thị, 1 là nhìn gần */
const may = z => { const sx = 340 * (13600 / 340) ** z, sy = 21 * (1290 / 21) ** z, px = 222 + (196 - 222) * z, oy = 196 - 96 * z; return { X: x => px + (x - XS) * sx, Y: y => oy - y * sy, oy }; };
const nen = (b, G, z) => { const u = Math.max(1, XS - 70 / (340 * 40 ** z)), v = Math.min(2, XS + (z < .3 ? 1 : 470 / (340 * 40 ** z))); let a = u, e = v; while (G.Y(ham(e)) < 8 && e > XS) e -= (v - u) / 200; while (G.Y(ham(a)) > 300 && a < XS) a += (v - u) / 200; b.duong(duong(G, ham, a, e), { c: 'v', w: 3 }); truc(b, G, 20, 560); };
const diem = (b, G, o = 1) => { cham(b, G.X(XS), G.Y(FS), 'm', 7, o); b.chu(G.X(XS) - 4, G.oy - 14, '*x∗*', { a: 'giua', c: 'm', o }); };
const gan = { so: '3.1', chuThich: 'Đồ thị ở gần nghiệm gần đúng *x∗*.', khung: [0, 0, 600, 290], p0: { z: 0, h: 0 }, ve(b, p) { const G = may(p.z); nen(b, G, p.z); if (p.z < .1) { moc(b, G, 1, '1', 1); moc(b, G, 2, '2'); }
    b.duong(`M${f(G.X(XS))} ${G.oy}V${f(G.Y(FS))}`, { c: 'm', w: 3.5 }); diem(b, G); cham(b, G.X(NG), G.oy, 's', 7); if (p.z > .9 || p.z < .01) b.chu(G.X(NG) + 12, G.oy + 30, 'Nghiệm', { c: 's', o: p.z > .5 ? (p.z - .9) * 10 : 1 });
    b.chu(G.X(XS) - 12, 186, '|*f*(*x∗*)| = 0.113', { a: 'phai', c: 'm', o: p.h }); },
  canh: [{ ten: 'Nhìn gần vào *x∗*', chu: 'Đặt *f*(*x*) = *x*³ + *x*² − 4. Tại *x∗* = 1.3, đồ thị của *f* còn cách trục *x* một đoạn.', buoc: [[2800, { z: 1 }]] },
    { ten: 'Tính được theo phương đứng', chu: '*f*(1.3) = −0.113, nên tại *x∗* đồ thị cách trục *x* một đoạn 0.113 theo phương đứng. Khoảng cách theo phương ngang tới nghiệm thì ta chưa biết.', buoc: [[600, { h: 1 }]] }] };
/* đường thẳng dốc m đi từ điểm trên đồ thị tới trục x */
const tia = (b, G, m, c, o = 1, w = 2.6) => { b.duong(`M${f(G.X(XS))} ${f(G.Y(FS))}L${f(G.X(XS - FS / m))} ${G.oy}`, { c, w, o }); };
const L = may(1), doc = { so: '3.2', chuThich: 'Độ dốc càng nhỏ thì điểm cắt trục càng xa.', khung: [0, 0, 600, 290], p0: { m: 16, o: 0 }, ve(b, p) { nen(b, L, 1); b.duong(`M${f(L.X(XS))} ${L.oy}V${f(L.Y(FS))}`, { c: 'm', w: 3.5 }); tia(b, L, p.m, 'ink'); const x = L.X(XS - FS / p.m);
    b.duong(`M${f(L.X(XS))} ${L.oy - 62}V${L.oy - 34}M${f(x)} ${L.oy - 62}V${L.oy}`, { c: 'mut', w: 1.2 }).ten(L.X(XS), L.oy - 48, x, L.oy - 48, 'e', 4, 15); b.chu((L.X(XS) + x) / 2, L.oy - 62, (-FS / p.m).toFixed(4), { a: 'giua', c: 'e' }); diem(b, L); cham(b, L.X(NG), L.oy, 's', 7); b.chu(340, 218, `Độ dốc ${p.m.toFixed(p.m > 9.95 || p.m < 5.05 ? 0 : 1)}`); },
  canh: [{ ten: 'Giảm dần độ dốc', chu: 'Từ cùng một điểm, đường thẳng càng ít dốc thì cắt trục *x* càng xa. Nghiệm nằm trong đoạn [1, 2]. Trên đoạn này, đồ thị của *f* có độ dốc từ 5 tới 16, nên điểm cắt xa nhất ứng với độ dốc 5.', buoc: [[2600, { m: 5 }]], keo: { ten: 'Kéo để đổi độ dốc', k: 'm', min: 5, max: 16, buoc: .5, so: p => `<span>{e:Cách ${(-FS / p.m).toFixed(4)}}</span>` } }] };
/* chỗ dễ nhầm */
const N = { X: x => 46 + (x - XS) * 10600, Y: y => 92 - y * 1000, oy: 92 }, nham = sai => b => { const m = sai ? 16 : 5, c = sai ? 'sai' : 'e', x = N.X(XS - FS / m); b.duong(duong(N, ham, 1.2985, 1.3175), { c: 'v', w: 3 }).duong('M0 92H340', { c: 'ink', w: 2 }); tia(b, N, m, c); b.ten(N.X(XS), 44, x, 44, c, 4, 15).duong(`M${f(N.X(XS))} 34V92M${f(x)} 34V92`, { c: 'mut', w: 1.2 }); cham(b, N.X(XS), N.Y(FS), 'm', 7); cham(b, N.X(NG), 92, 's', 7); b.chu((N.X(XS) + x) / 2, 28, (-FS / m).toFixed(4), { a: 'giua', c }); };
HK.bai['mt1009-c2-b3'] = { mon: 'mt1009', ten: 'Sai số của một nghiệm gần đúng', phut: 6, moi: ['công thức sai số tổng quát'], khoi: [
  'Một bạn cùng lớp đưa nghiệm gần đúng *x∗* = 1.3 của phương trình *x*³ + *x*² − 4 = 0 mà không nói tìm bằng cách nào. Con số này có thể lệch với nghiệm bao nhiêu?', { hinh: gan },
  { h: 'Từ khoảng cách đứng ra khoảng cách ngang' }, 'Muốn biết nghiệm nằm xa tới đâu, ta cần biết đồ thị dốc tới mức nào. Độ dốc của đồ thị tại mỗi điểm chính là đạo hàm {v:*f*′(*x*)}.', { hinh: doc },
  'Lấy khoảng cách đứng chia cho độ dốc thì được khoảng cách ngang. Với độ dốc nhỏ nhất là 5, nghiệm cách *x∗* không quá [[0.113|5]] = 0.0226. Cách tính này gọi là **công thức sai số tổng quát**:',
  { ct: '{e:*Δ*} = [[∣*f*(*x∗*)∣|{v:*m*}]]', khi: ['{e:*Δ*}: sai số, tức là nghiệm cách *x∗* không quá *Δ*.', '{v:*m*}: giá trị nhỏ nhất của |*f*′(*x*)| trên đoạn [*a*, *b*] chứa cả *x∗* và nghiệm.', 'Dùng khi *f*′ không đổi dấu trên [*a*, *b*] và *m* > 0.', 'Dùng cho mọi nghiệm gần đúng, dù tìm bằng cách nào. Sai số làm tròn lên.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Phương trình *x*³ + *x*² − 4 = 0 có một nghiệm trong đoạn [1, 2]. Tính sai số của nghiệm gần đúng *x∗* = 1.3.',
  { mau: [['Lấy đạo hàm', '*f*′(*x*) = 3*x*² + 2*x*', 'Đạo hàm cho biết độ dốc của đồ thị tại từng điểm.'],
    ['Tìm độ dốc nhỏ nhất *m*', '*m* = *f*′(1) = 3 · 1² + 2 · 1 = 5', 'Trên đoạn [1, 2], *f*′ dương và tăng dần nên nhỏ nhất ở *x* = 1. Nếu *f*′ không tăng đều hoặc giảm đều thì xét thêm điểm có *f*″(*x*) = 0.'],
    ['Tính giá trị của *f* tại *x∗*', '|*f*(1.3)| = |1.3³ + 1.3² − 4| = 0.113', 'Lấy độ lớn, vì chỉ cần khoảng cách tới trục *x*.'],
    ['Chia', '*Δ* = [[0.113|5]] = 0.0226', 'Nghiệm cách 1.3 không quá 0.0226.']] },
  { h: 'Chỗ dễ nhầm' }, 'Chia cho độ dốc nhỏ nhất hay lớn nhất?', { doi: [{ khung: [0, 0, 340, 226], hinh: nham(0), t: 'Chia cho độ dốc nhỏ nhất là 5. Nghiệm nằm trong khoảng 0.0226 tính từ *x∗*.' }, { khung: [0, 0, 340, 226], hinh: nham(1), t: 'Chia cho độ dốc lớn nhất là 16 thì ra 0.0071. Nghiệm nằm ngoài khoảng này, nên con số 0.0071 không dùng làm sai số được.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c2-b3' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c2', ct: '*Δ* = [[∣*f*(*x∗*)∣|*m*]]', khi: ['Sai số của nghiệm gần đúng *x∗*, dù tìm bằng cách nào, làm tròn lên.', '*m*: giá trị nhỏ nhất của |*f*′(*x*)| trên đoạn [*a*, *b*] chứa *x∗* và nghiệm.', 'Dùng khi *f*′ không đổi dấu trên [*a*, *b*] và *m* > 0.'] });
})();
