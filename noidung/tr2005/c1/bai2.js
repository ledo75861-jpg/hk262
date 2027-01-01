(() => {
const c1 = HK.c1, F2 = F => F / .2, F1 = F => F / .6; // ứng suất MPa với A = 200 và 600 mm²
const canhDut = { so: '2.1', chuThich: 'Thanh to và thanh mảnh cùng chịu một lực kéo.', khung: [0, 0, 600, 216], p0: { F: 0, d: 0 },
  ve(b, p) {
    const ve1 = (y, h, s, d) => { const o = Math.min(1, s / 400), L = 120, R = 480, m = 300; const phan = (x, w) => b.hcn(x, y - h / 2, w, h).hcn(x, y - h / 2, w, h, { f: 's', c: 'none', o: o * .85 }).hcn(x, y - h / 2, w, h, { f: 'none' });
      if (d > .01) { const g = 34 * d; b.duong(`M${L - g} ${y - h / 2}H${m - g}l7 ${h * .3}l-9 ${h * .3}l6 ${h * .4}H${L - g}Z`, { f: 'vat', c: 'ink' }).duong(`M${R + g} ${y - h / 2}H${m + g}l7 ${h * .3}l-9 ${h * .3}l6 ${h * .4}H${R + g}Z`, { f: 'vat', c: 'ink' }); } else phan(L, R - L);
      const l = 24 + p.F * .5, e = d > .01 ? 34 * d : 0; if (p.F > .5) b.ten(L - 2 - e, y, L - 2 - e - l * (1 - d), y, 'p', 4.5, 18).ten(R + 2 + e, y, R + 2 + e + l * (1 - d), y, 'p', 4.5, 18).chu(L - 24, y - 16, '*F*', { a: 'giua', c: 'p', o: 1 - d }).chu(R + 24, y - 16, '*F*', { a: 'giua', c: 'p', o: 1 - d }); };
    ve1(62, 60, F1(p.F), 0); ve1(158, 20, F2(p.F), p.d); b.chu(300, 20, 'Thanh to', { a: 'giua' }).chu(300, 198, 'Thanh mảnh', { a: 'giua' });
  },
  canh: [{ ten: 'Tăng dần lực kéo', chu: 'Hai thanh cùng loại thép, bị kéo bằng cùng một lực {p:*F*}. Chỗ tô càng đậm thì thép ở đó bị kéo càng căng. Thanh mảnh đậm lên nhanh hơn thanh to.', buoc: [[2600, { F: 70 }]], keo: { ten: 'Kéo để tăng, giảm lực *F*', k: 'F', min: 0, max: 78, buoc: 1, so: p => `<span>{p:*F* = ${Math.round(p.F)} kN}</span>` } },
    { ten: 'Thanh mảnh đứt trước', chu: 'Lực tăng tới 80 kN thì thanh mảnh đứt, còn thanh to vẫn nguyên. Vậy chỉ biết lực kéo thì chưa đủ để biết một thanh có đứt hay không.', buoc: [[700, { F: 80 }], [500, { d: 1 }]] }] };
const o6 = { so: '2.2', chuThich: 'Lực dọc 60 kN chia cho các ô của mặt cắt, mỗi ô 100 mm².', khung: [0, 0, 600, 236], p0: {}, ve(b) {
  const khoi = (x, n, l, ten, t) => { const h = 26, y = 104 - n * h / 2; b.hcn(x, y, 92, n * h); for (let i = 0; i < n; i++) { if (i) b.duong(`M${x + 82} ${y + i * h}h10`, { c: 'ink', w: 1.4 }); b.ten(x + 92, y + i * h + h / 2, x + 92 + l, y + i * h + h / 2, 's', 3.5, 14); } b.duong(`M${x + 92} ${y}v${n * h}`, { c: 'ink', w: 3 }).chu(x + 70, 208, ten, { a: 'giua' }).chu(x + 70, 232, t, { a: 'giua', c: 's' }); };
  khoi(60, 6, 38, 'Thanh to: 6 ô', 'mỗi ô 10 kN'); khoi(350, 2, 114, 'Thanh mảnh: 2 ô', 'mỗi ô 30 kN'); } };
const bac = { so: '2.3', chuThich: 'Lực dọc *N* và ứng suất pháp *σ* dọc theo thanh *ABC*.', khung: [0, 0, 600, 420], p0: {}, ve(b) {
  const { X, xB, xC } = c1, y = 76; b.tuong(70, 30, 122); c1.thanh(b, y); b.hcn(X(0), y - 26, xB - X(0), 52, { f: 's', c: 'none', o: .3 }).hcn(xB, y - 14, xC - xB, 28, { f: 's', c: 'none', o: .75 }); c1.thanh(b, y, { f: 'none' }); c1.luc(b, y); c1.ten(b, y);
  const bd = (y0, k, a, c, m, mt, t, dv) => { const d = `M${X(0)} ${y0}V${y0 - a * k}H${xB}V${y0 - c * k}H${xC}V${y0}`; b.duong(d + 'Z', { f: mt }); for (let i = 1; i < 28; i++) if (i !== 16) b.ten(X(i * 25), y0, X(i * 25), y0 - (i < 16 ? a : c) * k, m, 1.4, 8); b.duong(d, { c: m, w: 3 }).ten(50, y0, 580, y0, 'ink', 2, 11).chu(590, y0 + 7, '*x*', { a: 'giua' }).chu(X(200), y0 - a * k - 9, `${t} = ${a} ${dv}`, { a: 'giua', c: m }).chu(X(550), y0 - c * k - 9, `${t} = ${c} ${dv}`, { a: 'giua', c: m }); };
  bd(248, 1.4, 50, 30, 'n', 'nt', '*N*', 'kN'); bd(392, .95, 50, 100, 's', 'st', '*σ*', 'MPa'); b.duong(`M${xB} 134V392`, { c: 'mut', w: 1.4, da: '7 5' }); } };
const ong = { so: '2.4', chuThich: 'Diện tích thép của ống: hình tròn ngoài trừ hình tròn rỗng.', khung: [0, 0, 600, 178], p0: {}, ve(b) {
  b.tron(110, 74, 60).chu(206, 84, '−', { a: 'giua' }).tron(300, 74, 48, { f: 'bg', da: '7 5' }).chu(396, 84, '=', { a: 'giua' }).tron(490, 74, 60).tron(490, 74, 48, { f: 'bg' });
  b.kt(50, 170, 74, '*D*', { g: 16, doc: 0 }).kt(252, 348, 74, '*d*', { g: 16, doc: 0 }).chu(110, 168, 'hình tròn ngoài', { a: 'giua' }).chu(300, 168, 'phần rỗng', { a: 'giua' }).chu(490, 168, 'thép', { a: 'giua' }); } };
const tron = (r, d) => b => { b.tron(110, 66, 46); b.kt(64, 156, 66, 'd = 20'.replace('d', '*d*'), { g: 36, doc: 0 }); if (!r) b.duong('M64 20h92v92h-92Z', { c: 'p', w: 2.5, da: '7 5' }); b.chu(200, 74, d, { c: r ? 'ink' : 'p' }); };
HK.bai['tr2005-c1-b2'] = { mon: 'tr2005', ten: 'Ứng suất pháp', phut: 7, khoi: [
  'Kéo một thanh to và một thanh mảnh bằng cùng một lực. Thanh mảnh đứt trước, dù hai thanh cùng một loại thép.', { hinh: canhDut },
  { h: 'Chia lực dọc cho diện tích' }, 'Mặt cắt của thanh to có 6 ô, mặt cắt của thanh mảnh có 2 ô, mỗi ô rộng 100 mm². Lực dọc trong cả hai thanh đều là {n:60 kN}.', { hinh: o6 },
  'Thanh to chia 60 kN cho 6 ô, nên mỗi ô chịu 10 kN. Thanh mảnh chia 60 kN cho 2 ô, nên mỗi ô chịu tới 30 kN. Vì vậy thép trong thanh mảnh căng hơn.',
  'Phần lực dọc mà mỗi đơn vị diện tích của mặt cắt chịu gọi là {s:ứng suất pháp *σ*}. Chữ “pháp” nghĩa là vuông góc, vì các mũi tên này vuông góc với mặt cắt. Lực dọc càng lớn hoặc mặt cắt càng nhỏ thì ứng suất pháp càng lớn.',
  { ct: '{s:*σ*} = [[{n:*N*}|*A*]]', khi: ['{n:*N*}: lực dọc tại mặt cắt đó, tính bằng N.', '*A*: diện tích mặt cắt, tính bằng mm².', '{s:*σ*}: tính bằng MPa, vì 1 MPa = 1 N/mm².', 'Dùng khi lực nằm đúng trục thanh và mặt cắt không quá gần chỗ đặt lực. Khi đó ứng suất coi như chia đều.'] }, { moc: 1 },
  { h: 'Chỗ có lực dọc lớn nhất chưa chắc nguy hiểm nhất' }, 'Trở lại thanh bậc *ABC*. Lực dọc là 50 kN trong đoạn *AB* và 30 kN trong đoạn *BC*. Đoạn *AB* có diện tích mặt cắt 1000 mm², đoạn *BC* có diện tích 300 mm².', { hinh: bac },
  'Lực dọc lớn nhất nằm ở đoạn *AB*, nhưng ứng suất pháp lớn nhất nằm ở đoạn *BC*. Thép đứt hay không là do ứng suất, nên đoạn *BC* mới là đoạn nguy hiểm.',
  { h: 'Bài mẫu' }, 'Tính ứng suất pháp trong hai đoạn của thanh *ABC*.',
  { mau: [['Đổi lực dọc sang N', '*N*_{AB} = 50 000 N, *N*_{BC} = 30 000 N', 'Lấy N chia cho mm² thì ra thẳng MPa, không phải đổi thêm lần nào.'], ['Đoạn *AB*', '*σ*_{AB} = [[50 000|1000]] = 50 MPa', 'Đoạn *AB* có lực dọc lớn, nhưng mặt cắt cũng to.'], ['Đoạn *BC*', '*σ*_{BC} = [[30 000|300]] = 100 MPa', 'Lực dọc nhỏ hơn, nhưng mặt cắt nhỏ hơn nhiều nên ứng suất lớn gấp đôi.']] },
  { h: 'Làm tiếp bài đang dở' }, { cau: 'c1-do1' },
  { h: 'Chỗ dễ nhầm' }, 'Mặt cắt tròn đường kính 20 mm thì diện tích là bao nhiêu?', { doi: [{ khung: [0, 0, 340, 132], hinh: tron(1, '*A* = 314 mm²'), t: '*A* = [[π*d*^2|4]] = [[π · 20²|4]] = 314 mm².'.replace('*d*^2', '*d*²') }, { khung: [0, 0, 340, 132], hinh: tron(0, '1257 mm²'), t: 'Lấy *A* = π*d*² = 1257 mm², quên chia 4. Diện tích này còn lớn hơn cả hình vuông cạnh 20 mm bao ngoài (400 mm²). Ứng suất tính ra nhỏ đi 4 lần, nên thanh sắp đứt lại tưởng là an toàn.' }] },
  { h: 'Mặt cắt của ống' }, 'Cắt ngang một cái ống thì phần giữa rỗng, chỉ còn vành thép ở ngoài chịu lực. Gọi đường kính ngoài của ống là *D*, đường kính phần rỗng là *d*.', { hinh: ong },
  { ct: '*A* = [[π(*D*² − *d*²)|4]]', khi: ['Bình phương từng đường kính rồi mới trừ.', 'Ví dụ *D* = 50 mm, *d* = 40 mm: *A* = [[π · (50² − 40²)|4]] = 706.9 mm².'] },
  { them: 'Vì sao ứng suất coi như chia đều trên mặt cắt?', nd: ['Kẻ hai vạch vuông góc với trục lên thanh, rồi kéo thanh. Ở chỗ xa hai đầu, hai vạch đó vẫn thẳng và vẫn song song.', 'Vậy mọi thớ thép nằm giữa hai vạch dài ra như nhau. Các thớ cùng một loại thép và dài ra như nhau thì chịu lực như nhau, nên ứng suất chia đều.', 'Gần chỗ đặt lực thì hai vạch bị cong, nên ở đó không dùng công thức này được.'] },
  { h: 'Luyện tập' }, { cau: 'c1-b2' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c1', ct: '{s:*σ*} = [[{n:*N*}|*A*]]', khi: ['*σ*: ứng suất pháp (MPa). *N*: lực dọc (N). *A*: diện tích mặt cắt (mm²).', 'Dùng khi lực nằm đúng trục thanh và mặt cắt xa chỗ đặt lực.', 'Mặt cắt tròn: *A* = π*d*²/4. Ống: *A* = π(*D*² − *d*²)/4, với *D* là đường kính ngoài, *d* là đường kính phần rỗng.'] });
})();
