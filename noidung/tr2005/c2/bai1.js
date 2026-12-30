(() => {
/* Dùng chung cho cả chương: loại thép E = 200 GPa, giới hạn chảy 240 MPa, giới hạn bền 400 MPa */
const noi = (a, s) => { const i = Math.max(0, Math.min(a.length - 2, Math.floor(s))); return a[i] + (a[i + 1] - a[i]) * Math.min(1, Math.max(0, s - i)); };
const c2 = HK.c2 = { noi,
  /* s đi dọc biểu đồ: 0–1 đoạn thẳng, 1–2 chảy, 2–3 lên đỉnh, 3–4 thắt lại, 4 là đứt */
  eps: s => noi([0, .0012, .02, .2, .3], s), sig: s => s <= 1 ? 240 * s : s <= 2 ? 240 : s <= 3 ? 240 + 160 * (1 - (3 - s) ** 2) : 400 - 70 * (Math.min(s, 4) - 3) ** 2,
  px: s => noi([0, 56, 140, 330, 430], s),
  thep(x0, y0, k, den) { let d = `M${x0} ${y0}`; for (let i = 1; i <= 80; i++) { const s = Math.min(den, i / 20); d += `L${HK.f(x0 + c2.px(s))} ${HK.f(y0 - c2.sig(s) * k)}`; if (s >= den) break; } return d; },
  truc(b, x0, y0, x1, y1, o = {}) { b.ten(x0, y0 + 10, x0, y1, 'ink', 2, 11).ten(x0 - 10, y0, x1, y0, 'ink', 2, 11).chu(x0 - 12, y1 + 12, o.y || '*σ*', { a: 'phai', c: o.cy || 's' }).chu(x1 + 6, y0 + 7, o.x || '*ε*', { c: 'e' }); },
  /* thanh từ x1 tới x2, cao h, that = mức thắt lại ở giữa (0–1), ho = khe hở khi đứt */
  than(b, x1, x2, y, h, that = 0, ho = 0, o = {}) {
    const m = (x1 + x2) / 2, H = x => h / 2 * (1 - that * Math.exp(-(((x - m) / 26) ** 2))), nua = (a, z, g, r) => { const t = [], d = []; for (let i = 0; i <= 24; i++) { const x = a + (z - a) * i / 24; t.push(`${HK.f(x + g)} ${HK.f(y - H(x))}`); d.unshift(`${HK.f(x + g)} ${HK.f(y + H(x))}`); } b.duong(`M${t.join('L')}${r ? `L${HK.f(z + g + 6)} ${HK.f(y - H(m) * .3)}L${HK.f(z + g - 5)} ${HK.f(y + H(m) * .35)}` : ''}L${d.join('L')}Z`, { f: 'vat', c: 'ink', ...o }); };
    if (ho > .3) { nua(x1, m, -ho / 2, 1); /* nửa phải: lật mép răng cưa cho khớp */ const t = [], d = []; for (let i = 0; i <= 24; i++) { const x = m + (x2 - m) * i / 24; t.push(`${HK.f(x + ho / 2)} ${HK.f(y - H(x))}`); d.unshift(`${HK.f(x + ho / 2)} ${HK.f(y + H(x))}`); } b.duong(`M${t.join('L')}L${d.join('L')}L${HK.f(m + ho / 2 - 5)} ${HK.f(y + H(m) * .35)}L${HK.f(m + ho / 2 + 6)} ${HK.f(y - H(m) * .3)}Z`, { f: 'vat', c: 'ink', ...o }); }
    else nua(x1, x2, 0, 0); },
  keo2(b, x1, x2, y, l, o = 1, ten = '*F*') { b.ten(x1 - 2, y, x1 - 2 - l, y, 'p', 4.5, 18, o).ten(x2 + 2, y, x2 + 2 + l, y, 'p', 4.5, 18, o); if (l > 14) b.chu(x1 - 8 - l, y + 7, ten, { a: 'phai', c: 'p', o }).chu(x2 + 8 + l, y + 7, ten, { c: 'p', o }); },
  /* thanh ABC kèm ứng suất từng đoạn */
  abc(b, o = {}) { const g = HK.c1, y = 76; b.tuong(70, 30, 122); g.thanh(b, y); g.luc(b, y, o.F1, o.F2); g.ten(b, y); b.chu(200, y - 40, o.a || '*σ*_{AB} = 50 MPa', { a: 'giua', c: 's' }).chu(g.xB + 98, y + 40, o.c || '*σ*_{BC} = 100 MPa', { a: 'giua', c: 's' }); b.kt(g.X(0), g.xB, 166, '400 mm', { g: 46 }).kt(g.xB, g.xC, 166, '300 mm', { g: 46 }); } };
const tha = { so: '1.1', chuThich: 'Kéo rồi thả một thanh thép (độ dài thêm đã phóng to).', khung: [0, 0, 600, 180], p0: { q: 0, d: 0, h: 0 },
  ve(b, p) {
    const y = 76, a = 130 - p.d / 2, z = 470 + p.d / 2; c2.than(b, a, z, y, 48); b.duong(`M130 34v84M470 34v84`, { c: 'mut', w: 1.4, da: '6 5' }); c2.keo2(b, a, z, y, 62 * p.q, Math.min(1, p.q * 3));
    b.chu(300, 25, 'Vạch đứt: chiều dài lúc đầu', { a: 'giua', c: 'mut' }); if (p.h > .01) { b.hcn(a, y - 24, 130 - a, 48, { f: 'et', o: p.h }).hcn(470, y - 24, z - 470, 48, { f: 'et', o: p.h }); b.chu(300, 158, 'Hai đoạn dài thêm này không mất đi', { a: 'giua', c: 'e', o: p.h }).ten(138, 134, 122, 105, 'mut', 1.4, 9, p.h).ten(462, 134, 478, 105, 'mut', 1.4, 9, p.h); }
  },
  canh: [{ ten: 'Kéo nhẹ', chu: 'Hai lực {p:*F*} nhỏ kéo hai đầu thanh, thanh dài ra một chút.', buoc: [[1300, { q: .5, d: 18 }]] }, { ten: 'Thả ra', chu: 'Hai đầu thanh lùi về đúng vạch cũ. Thanh dài như lúc chưa kéo.', buoc: [[1100, { q: 0, d: 0 }]] },
    { ten: 'Kéo mạnh', chu: 'Hai lực {p:*F*} lớn hơn nhiều, thanh dài ra nhiều hơn hẳn lần trước.', buoc: [[1900, { q: 1, d: 76 }]] }, { ten: 'Thả ra lần nữa', chu: 'Thanh co lại một chút rồi dừng, hai đầu thanh vẫn nằm ngoài vạch cũ. Thanh đã dài hẳn ra.', buoc: [[1100, { q: 0, d: 58 }], [600, { h: 1 }]] }] };
const keoDut = { so: '1.2', chuThich: 'Thanh mẫu bị kéo tới đứt và biểu đồ ứng suất - biến dạng (trục *ε* không theo tỉ lệ, đoạn đầu đã kéo rộng ra).', khung: [0, 0, 600, 346], p0: { s: 0 },
  ve(b, p) {
    const x0 = 78, y0 = 318, k = .5, s = p.s, r = Math.min(4, s), hi = (a, z) => Math.min(1, Math.max(0, (s - a) / (z - a))), dai = c2.noi([0, 8, 24, 60, 82], r), a = 190 - dai / 2, z = 410 + dai / 2, th = Math.max(0, r - 3) * .5, ho = 40 * hi(4, 4.3);
    c2.than(b, a, z, 34, 38, th, ho); c2.keo2(b, a - ho / 2, z + ho / 2, 34, (c2.sig(r) * .11 + (s > 0 ? 10 : 0)) * (1 - hi(4, 4.3)), Math.min(1, s * 4)); if (r > 3.3) b.chi(330, 82, 306, 48, 'Chỗ thắt', { o: hi(3.3, 3.7) * (1 - hi(4, 4.2)), dx: 4, dy: 9 });
    c2.truc(b, x0, y0, 556, 92);
    if (r > 1) b.duong(`M${x0} ${y0 - 120}H520`, { c: 'mut', w: 1.4, da: '7 5', o: hi(1, 1.4) }).chu(400, y0 - 94, '*σ*_{Y} = 240 MPa', { a: 'giua', c: 's', o: hi(1, 1.4) });
    if (r > 2.7) b.duong(`M${x0} ${y0 - 200}H520`, { c: 'mut', w: 1.4, da: '7 5', o: hi(2.7, 3) }).chu(200, y0 - 208, '*σ*_{u} = 400 MPa', { a: 'giua', c: 's', o: hi(2.7, 3) });
    if (s > 0) b.duong(c2.thep(x0, y0, k, r), { c: 'ink', w: 3.5 }).tron(x0 + c2.px(r), y0 - c2.sig(r) * k, 6, { f: 'ink' });
    if (s > 4) b.chu(x0 + 424, y0 - 138, 'Đứt', { a: 'phai', o: hi(4, 4.3) });
  },
  canh: [{ ten: 'Đoạn đầu là đường thẳng', chu: 'Ứng suất tăng gấp mấy lần thì biến dạng dài tăng gấp bấy nhiêu lần. Thả ra lúc này thì thanh về như cũ.', buoc: [[1700, { s: 1 }]] },
    { ten: 'Thép chảy', chu: 'Biểu đồ nằm ngang: ứng suất đứng yên ở 240 MPa mà thanh vẫn dài ra. Mức ứng suất làm thép bắt đầu chảy gọi là {s:giới hạn chảy *σ*_{Y}}.', buoc: [[2000, { s: 2 }]] },
    { ten: 'Biểu đồ lên tới đỉnh', chu: 'Muốn thanh dài thêm nữa thì lại cần kéo mạnh hơn. Ứng suất lớn nhất mà thép chịu được, ở đỉnh biểu đồ, gọi là {s:giới hạn bền *σ*_{u}}.', buoc: [[2400, { s: 3 }]] },
    { ten: 'Thanh thắt lại rồi đứt', chu: 'Một chỗ trên thanh nhỏ hẳn đi. Chỗ thắt càng nhỏ thì càng cần ít lực để kéo tiếp. Ở đây *σ* là lực chia cho diện tích lúc chưa kéo, nên lực giảm thì biểu đồ đi xuống, tới 330 MPa thì thanh đứt.', buoc: [[2200, { s: 4 }], [600, { s: 4.3 }]], keo: { ten: 'Kéo để đi dọc biểu đồ', k: 's', min: 0, max: 4.3, buoc: .1, so: p => `<span>{s:*σ* = ${Math.round(c2.sig(Math.min(4, p.s)))} MPa}</span><span>{e:*ε* = ${c2.eps(p.s).toFixed(4)}}</span>` } }] };
const abc = { so: '1.3', chuThich: 'Thanh bậc *ABC* và ứng suất pháp đã tính ở chương 1.', khung: [0, 0, 600, 200], p0: {}, ve(b) { c2.abc(b); } };
const oDay = dut => b => { b.duong('M70 20v70M270 20v70', { c: 'mut', w: 1.4, da: '6 5' }); c2.than(b, dut ? 64 : 58, dut ? 276 : 282, 55, 36, 0, dut ? 26 : 0); const e = dut ? 13 : 0; if (!dut) c2.keo2(b, 58, 282, 55, 30, 1, ''); else b.ten(48, 55, 20, 55, 'p', 4.5, 18).ten(292, 55, 320, 55, 'p', 4.5, 18); b.chu(170, 116, dut ? 'Đứt ngay' : 'Dài ra, vẫn liền', { a: 'giua', c: dut ? 'p' : 'ink' }); };
HK.bai['tr2005-c2-b1'] = { mon: 'tr2005', ten: 'Kéo thanh thép tới đứt', phut: 7, khoi: [
  'Kéo nhẹ một thanh thép rồi thả ra thì thanh trở về chiều dài cũ. Kéo đủ mạnh rồi thả ra thì thanh dài hẳn ra, không về như cũ được nữa.', { hinh: tha },
  'Biến dạng mất hết sau khi bỏ lực gọi là **biến dạng đàn hồi**. Kéo nhẹ thì thanh thép chỉ có biến dạng đàn hồi.',
  '“Dài hẳn ra” nghĩa là thả ra rồi mà thanh vẫn dài hơn lúc đầu. Khi thép bị kéo tới mức dài hẳn ra, ta nói thép bị **chảy**. Thép lúc đó vẫn rắn và nguội, không phải nóng chảy thành nước. Ứng suất trong thanh đủ lớn thì thép mới chảy.',
  { h: 'Kéo một thanh mẫu cho tới khi đứt' },
  'Muốn biết thép chảy ở mức ứng suất nào và đứt ở mức ứng suất nào, người ta kẹp một thanh mẫu vào máy rồi kéo chậm cho tới khi thanh mẫu đứt. Trong lúc kéo, máy ghi lại hai đại lượng đã học ở chương 1:',
  { ds: ['{s:Ứng suất pháp *σ*} = [[{n:*N*}|*A*]]: lực dọc chia cho diện tích mặt cắt. Ở đây *A* là diện tích lúc chưa kéo.', '{e:Biến dạng dài *ε*} = [[*δ*|*L*_{0}]]: độ giãn chia cho chiều dài lúc chưa kéo.'] },
  'Mỗi lúc cho một cặp số *ε* và *σ*, vẽ thành một điểm. Các điểm nối lại thành **biểu đồ ứng suất - biến dạng**. Thép trong hình là loại thép dùng cho các bài mẫu của chương này.', { hinh: keoDut },
  '{s:Giới hạn chảy *σ*_{Y}} của loại thép này là 240 MPa. Chữ *Y* lấy từ “yield”, nghĩa là chảy. Thép có giới hạn chảy càng cao thì cần kéo càng mạnh mới dài hẳn ra.',
  '{s:Giới hạn bền *σ*_{u}} của loại thép này là 400 MPa. Chữ *u* lấy từ “ultimate”, nghĩa là cao nhất. Thép có giới hạn bền càng cao thì cần kéo càng mạnh mới đứt.',
  { ct: '{s:*σ*} < {s:*σ*_{Y}}', khi: ['Khi *σ* còn nhỏ hơn *σ*_{Y} thì thanh chỉ biến dạng đàn hồi, thả ra là về như cũ.', '{s:*σ*} tới *σ*_{Y}: thép chảy, thanh dài hẳn ra.', '{s:*σ*} tới *σ*_{u}: thanh bắt đầu thắt lại rồi đứt.', '*σ*_{Y} và *σ*_{u} tra trong bảng vật liệu, tính bằng MPa.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Thanh bậc *ABC* của chương 1 làm bằng loại thép ở trên. Hai lực {p:20 kN} và {p:30 kN} được tăng dần lên cùng một số lần. Đoạn nào chảy trước, và lúc đó hai lực bằng bao nhiêu?', { hinh: abc },
  { mau: [['Tìm đoạn chảy trước', '*σ*_{BC} = 100 MPa > *σ*_{AB} = 50 MPa', 'Hai lực tăng cùng số lần thì ứng suất ở hai đoạn cũng tăng cùng số lần đó. Đoạn *BC* đang có ứng suất lớn hơn nên tới giới hạn chảy trước.'], ['Tính số lần cần tăng', '[[*σ*_{Y}|*σ*_{BC}]] = [[240|100]] = 2.4 lần', 'Ứng suất trong đoạn *BC* cần đi từ 100 MPa lên 240 MPa.'], ['Hai lực lúc đoạn *BC* bắt đầu chảy', '2.4 · 20 = 48 kN, 2.4 · 30 = 72 kN', 'Lực ở *B* là 48 kN, lực ở *C* là 72 kN.'], ['Xem lại đoạn *AB*', '*σ*_{AB} = 2.4 · 50 = 120 MPa', 'Nhỏ hơn 240 MPa, nên đoạn *AB* vẫn chỉ biến dạng đàn hồi.']] },
  { h: 'Chỗ dễ nhầm' }, 'Ứng suất vừa tới giới hạn chảy 240 MPa thì thanh thép ra sao?', { doi: [{ khung: [0, 0, 340, 126], hinh: oDay(0), t: 'Thanh dài hẳn ra nhưng chưa đứt. Ứng suất còn cần lên tới 400 MPa thì thanh mới thắt lại rồi đứt.' }, { khung: [0, 0, 340, 126], hinh: oDay(1), t: 'Tưởng chảy là đứt. Người thiết kế vẫn tránh để thép chảy, vì thanh dài hẳn ra thì máy móc bị lệch, dù thanh chưa đứt.' }] },
  { them: 'Giới hạn tỉ lệ và giới hạn đàn hồi trong sách là gì?', nd: ['Giới hạn tỉ lệ là mức ứng suất mà biểu đồ hết thẳng. Giới hạn đàn hồi là mức ứng suất lớn nhất mà thả ra thì thanh còn về như cũ.', 'Với thép, hai mức này rất gần giới hạn chảy, nên bài này coi cả ba là một.'] }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c2', ct: '*σ* < *σ*_{Y}', khi: ['*σ*_{Y}: giới hạn chảy, mức ứng suất làm vật liệu bắt đầu dài hẳn ra (MPa).', '*σ*_{u}: giới hạn bền, ứng suất lớn nhất vật liệu chịu được trước khi đứt (MPa).', 'Dùng để kiểm xem thanh còn đàn hồi không, trước khi dùng định luật Hooke.'] });
})();
