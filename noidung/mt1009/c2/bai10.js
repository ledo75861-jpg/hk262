(() => {
const { he, cua, duong, truc, moc, cham } = HK.dt, f = HK.f;
/* đảo cách bờ 3 km, trạm điện cách D 8 km, cáp trên bờ 2 tỉ, dưới biển 3 tỉ một km */
const C = x => 2 * (8 - x) + 3 * Math.hypot(3, x), dC = x => -2 + 3 * x / Math.hypot(3, x), X0 = 6 / Math.sqrt(5);
/* bản đồ: bờ biển nằm ngang, D bên trái, trạm A bên phải, đảo B phía dưới D */
const XD = 130, KM = 48, BO = 84, XA = XD + 8 * KM, YB = BO + 3 * KM;
const banDo = (b, x, nhan, k = 1) => { const P = XD + x * KM; b.hcn(0, 0, 600, BO, { f: 'vat2', c: 'none' }).hcn(0, BO, 600, 216, { f: 'tt', c: 'none', o: .6 }).duong(`M0 ${BO}H600`, { c: 'mut', w: 1.6 });
  b.chu(588, 26, 'Đất liền', { a: 'phai', c: 'mut' }).chu(588, 286, 'Biển', { a: 'phai', c: 'mut' });
  b.duong(`M${f(P)} ${BO}H${XA}`, { c: 'c', w: 6 }).duong(`M${f(P)} ${BO}L${f(P + (XD - P) * k)} ${f(BO + (YB - BO) * k)}`, { c: 't', w: 6 }); b.hcn(XA - 11, BO - 11, 22, 22).tron(XD, YB, 15); if (nhan) b.duong(`M${XD} ${BO}V${YB - 15}`, { c: 'mut', w: 1.4, da: '5 4' });
  cham(b, P, BO, 'm', 8); };
const keo = { so: '10.1', chuThich: 'Hai cách kéo cáp từ trạm điện ra đảo.', khung: [0, 0, 600, 300], p0: { x: 8, k: 0 }, ve(b, p) { banDo(b, p.x, 0, p.k); b.chu(XA, BO - 22, 'Trạm điện', { a: 'giua' }).chu(XD - 24, YB + 7, 'Đảo', { a: 'phai' }); },
  canh: [{ ten: 'Đi thẳng ra đảo', chu: 'Cáp ngắn nhất, nhưng toàn bộ cáp nằm dưới biển.', buoc: [[1800, { k: 1 }]] },
    { ten: 'Đi dọc bờ trước', chu: 'Phần cáp dưới biển ngắn nhất, nhưng tổng chiều dài cáp lại lớn nhất. Cách rẻ nhất có thể nằm giữa hai cách này.', buoc: [[2600, { x: 0 }]] }] };
const ghi = { so: '10.2', chuThich: 'Các độ dài viết theo *x*, tính bằng km.', khung: [0, 0, 600, 300], p0: {}, ve(b) { const x = 4, P = XD + x * KM; banDo(b, x, 1); b.chu(XD - 10, BO - 12, '*D*', { a: 'giua' }).chu(P, BO - 18, '*P*', { a: 'giua', c: 'm' }).chu(XA, BO - 20, '*A*', { a: 'giua' }).chu(XD - 24, YB + 7, '*B*', { a: 'phai' });
  cham(b, XD, BO, 'ink', 4.5); b.chu((XD + P) / 2, BO - 12, '*x*', { a: 'giua' }).chu((P + XA) / 2, BO - 14, '8 − *x*', { a: 'giua', c: 'c' }).chu(XD - 12, (BO + YB) / 2 + 7, '3', { a: 'phai' }).chu((XD + P) / 2 + 16, (BO + YB) / 2 + 22, '√(9 + *x*²)', { c: 't' }); } };
/* chi phí theo x, và đạo hàm của chi phí ngay bên dưới */
const G = cua(0, 8, 90, 530, 196, 21, 30), H = he(0, 8, 90, 530, 300, 38);
const gia = { so: '10.3', chuThich: 'Chi phí *C*(*x*) và đạo hàm *C*′(*x*), cùng trục *x*.', khung: [0, 0, 600, 396], p0: { x: 0, d: 0 }, ve(b, p) {
    truc(b, G, 70, 556); b.ten(90, 206, 90, 20, 'ink', 2, 12); [22, 24, 26].forEach(v => b.duong(`M84 ${G.Y(v)}h12`, { c: 'ink', w: 2 }).chu(76, G.Y(v) + 7, String(v), { a: 'phai' })); [0, 2, 4, 6, 8].forEach(v => moc(b, G, v, String(v))); b.duong('M90 192l-7 -4l14 -7l-7 -4', { c: 'bg', w: 7 }).duong('M90 192l-7 -4l14 -7l-7 -4', { c: 'ink', w: 2 }).chu(102, 24, 'Tỉ đồng', { c: 'mut' });
    b.duong(duong(G, C, 0, 8), { c: 'v', w: 3 }).chu(G.X(6.9), G.Y(C(6.9)) + 34, '*C*(*x*)', { c: 'v' });
    if (p.d > .01) { b.duong(`M${f(G.X(X0))} ${f(G.Y(C(X0)))}V${H.oy}`, { c: 's', w: 1.8, da: '5 4', o: p.d }).ten(90, 384, 90, 246, 'ink', 2, 12, p.d).ten(70, H.oy, 556, H.oy, 'ink', 2, 12, p.d).chu(562, H.oy + 7, '*x*', { o: p.d }).chu(62, H.oy + 7, '0', { a: 'phai', o: p.d })
      .duong(duong(H, dC, 0, 8), { c: 'e', w: 3, o: p.d }).chu(H.X(6.9), H.Y(dC(6.9)) - 14, '*C*′(*x*)', { c: 'e', a: 'giua', o: p.d }).chu(H.X(2), H.oy + 52, 'âm', { a: 'giua', c: 'mut', o: p.d }).chu(H.X(4.5), H.oy - 34, 'dương', { a: 'giua', c: 'mut', o: p.d }); cham(b, H.X(X0), H.oy, 's', 7, p.d); }
    cham(b, G.X(p.x), G.Y(C(p.x)), 'm', 8); },
  canh: [{ ten: 'Đổi vị trí của *P*', chu: 'Dời *P* từ *D* về phía *A* thì chi phí giảm dần rồi tăng trở lại. Điểm thấp nhất của đồ thị cho biết *x* nào có chi phí nhỏ nhất.', buoc: [[2600, { x: 8 }], [1600, { x: X0 }]], keo: { ten: 'Kéo để đổi *x*', k: 'x', min: 0, max: 8, buoc: .1, so: p => `<span>*x* = ${p.x.toFixed(1)}, {v:${C(p.x).toFixed(2)} tỉ}</span>` } },
    { ten: 'Xét đạo hàm', chu: 'Khi chi phí còn giảm thì *C*′ âm, khi chi phí tăng thì *C*′ dương. Ở vị trí rẻ nhất, *C*′ đổi từ âm sang dương nên bằng 0.', buoc: [[900, { d: 1 }]] }] };
/* chỗ dễ nhầm */
const N1 = he(0, 8, 46, 290, 96, 30), N2 = he(0, 8, 46, 290, 150, 4.2), nham = sai => b => { const g = sai ? N2 : N1, h = sai ? C : dC; truc(b, g, 42, 308); b.ten(46, sai ? 160 : 166, 46, 14, 'ink', 2, 12); b.duong(duong(g, h, 0, 8), { c: sai ? 'v' : 'e', w: 3 }).chu(g.X(6.4), g.Y(h(6.4)) + (sai ? 32 : -14), sai ? '*C*(*x*)' : '*C*′(*x*)', { c: sai ? 'v' : 'e', a: 'giua' }).chu(34, g.oy + 7, '0', { a: 'phai' }); if (!sai) cham(b, g.X(X0), g.oy, 's', 7); };
HK.bai['mt1009-c2-b10'] = { mon: 'mt1009', ten: 'Lập phương trình từ một bài toán thực tế', phut: 7, moi: ['hàm chi phí'], khoi: [
  'Từ trạm điện trên bờ biển, người ta cần kéo cáp ra một hòn đảo. Mỗi km cáp dưới biển đắt hơn mỗi km cáp trên bờ, nên đường ngắn nhất chưa chắc rẻ nhất.', { hinh: keo },
  'Gọi *A* là trạm điện, *B* là đảo và *D* là điểm trên bờ gần đảo nhất. Đảo cách bờ 3 km, *A* cách *D* 8 km. Mỗi km cáp trên bờ giá 2 tỉ đồng, mỗi km cáp dưới biển giá 3 tỉ đồng. Cáp đi dọc bờ từ *A* tới một điểm *P*, rồi đi thẳng ra đảo. Đặt *P* ở đâu để tổng chi phí nhỏ nhất?',
  { h: 'Đặt ẩn rồi viết chi phí' }, 'Vị trí của *P* là điều cần tìm, nên ta lấy khoảng cách {m:*x*} từ *D* tới *P* làm ẩn. Điểm *P* nằm giữa *D* và *A*, nên *x* từ 0 tới 8.', { hinh: ghi },
  'Đoạn dưới biển là cạnh huyền của tam giác vuông *BDP*, nên dài #{9 + *x*²}. Nhân mỗi đoạn với giá của đoạn đó rồi cộng lại thì được **hàm chi phí**, tức là chi phí tính theo *x*:',
  { ct: '{v:*C*(*x*)} = 2 · (8 − *x*) + 3 · #{9 + *x*²}', khi: ['{v:*C*(*x*)}: tổng chi phí, tính bằng tỉ đồng.', '*x*: khoảng cách từ *D* tới *P*, tính bằng km, 0 ≤ *x* ≤ 8.'] },
  { h: 'Từ chi phí nhỏ nhất ra phương trình' }, 'Với *x* bằng bao nhiêu thì *C*(*x*) nhỏ nhất?', { hinh: gia },
  'Vậy muốn tìm vị trí rẻ nhất, ta giải phương trình *C*′(*x*) = 0. Đạo hàm của #{9 + *x*²} là [[2*x*|2#{9 + *x*²}]], rút gọn còn [[*x*|#{9 + *x*²}]], nên:',
  { ct: '{e:*C*′(*x*)} = −2 + [[3*x*|#{9 + *x*²}]] = 0', khi: ['Nếu trên đoạn đang xét *C*′ chỉ bằng 0 một lần và đổi từ âm sang dương tại đó, thì nghiệm là vị trí rẻ nhất.'] },
  { h: 'Bài mẫu' }, 'Dùng phương pháp chia đôi trên đoạn [0, 8] để tìm vị trí của *P* có tổng chi phí nhỏ nhất. Tính *x*_{4}.',
  'Đặt *f*(*x*) = *C*′(*x*). Ta có *f*(0) = −2 và *f*(8) ≈ 0.81 trái dấu, nên đoạn [0, 8] chứa nghiệm. Điểm giữa đầu tiên là *x*_{0} = 4, có *f*(4) = −2 + [[3 · 4|#{9 + 4²}]] = 0.4 dương, nên ta giữ đoạn [0, 4]. Các lần chia sau làm tương tự.',
  { bang: { cot: ['*n*', '*a*_{n}', '*b*_{n}', '*x*_{n}', 'Dấu của *f*(*x*_{n})'], hang: [['0', '0', '8', '4', '+'], ['1', '0', '4', '2', '−'], ['2', '2', '4', '3', '+'], ['3', '2', '3', '2.5', '−'], ['4', '2.5', '3', '**2.75**', '']] } },
  'Vậy nên đặt *P* cách *D* khoảng 2.75 km, sai số không vượt quá [[8|2⁵]] = 0.25 km. Chi phí khi đó là *C*(2.75) ≈ 22.71 tỉ đồng. Đi thẳng ra đảo tốn *C*(8) ≈ 25.63 tỉ, đi dọc bờ tới tận *D* tốn *C*(0) = 25 tỉ.',
  { h: 'Chỗ dễ nhầm' }, 'Muốn chi phí nhỏ nhất thì cho biểu thức nào bằng 0?', { doi: [{ khung: [0, 0, 340, 180], hinh: nham(0), t: 'Cho đạo hàm *C*′(*x*) bằng 0. Đồ thị của *C*′ cắt trục *x* đúng tại vị trí rẻ nhất.' }, { khung: [0, 0, 340, 180], hinh: nham(1), t: 'Cho chi phí *C*(*x*) bằng 0. Kéo cáp thì luôn tốn tiền, nên phương trình này không có nghiệm.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c2-b10' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c2', ct: '*C*′(*x*) = 0', khi: ['Phương trình để tìm *x* cho *C*(*x*) nhỏ nhất, như chi phí thấp nhất. Giải bằng một phương pháp của chương này.', 'Dùng khi *C*′ đổi từ âm sang dương tại nghiệm và chỉ bằng 0 một lần trên đoạn đang xét.'] });
})();
