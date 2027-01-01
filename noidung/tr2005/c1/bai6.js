(() => {
const khoiVe = (b, x, y, w, h, d, o = {}) => b.duong(`M${x} ${y}h${w}L${HK.f(x + w + d)} ${y - h}h${-w}Z`, { f: 'vat', c: 'ink', ...o });
const xo = { so: '6.1', chuThich: 'Khối cao su bị xô nghiêng.', khung: [0, 0, 600, 250], p0: { d: 0, g: 0 },
  ve(b, p) {
    const x = 190, y = 206, w = 200, h = 130, a = Math.atan2(h, p.d) * 180 / Math.PI; b.hcn(150, y, 280, 12, { c: 'none' }).duong(`M150 ${y}h280`, { c: 'ink' }); khoiVe(b, x, y, w, h, p.d); b.duong(`M${x} ${y}v${-h}h${w}v${h}`, { c: 'mut', w: 1.4, da: '7 5' });
    const q = Math.min(1, p.d / 10), l = 72 * p.d / 46; b.ten(x + p.d - 6 - l, y - h, x + p.d - 6, y - h, 'p', 4.5, 18).chu(x + p.d - 46, y - h - 14, 'Lực đẩy', { a: 'giua', c: 'p', o: q });
    b.cung(x, y, 74, -90, -a, 'e', 3, 12, p.g).chu(x + 12 + p.d * .28, y - 84, '*γ*', { c: 'e', a: 'giua', o: p.g }).cung(x, y, 40, -a, 0, 'ink', 2, 0, p.g).chu(x + 58, y - 22, '*θ*′', { o: p.g });
    b.ktd(y, y - h, x + w + 92, '*h*', { o: p.g }).chu(x + p.d / 2, y - h - 38, '', {}); if (p.g > .3 && p.d > 14) b.duong(`M${x + w} ${y - h - 6}v-16M${HK.f(x + w + p.d)} ${y - h - 6}v-16`, { c: 'mut', w: 1.2, o: p.g }).chu(x + w + p.d / 2, y - h - 28, 'lệch', { a: 'giua', o: p.g });
  },
  canh: [{ ten: 'Đẩy ngang mặt trên', chu: 'Mặt dưới của khối dính chặt vào bàn, mặt trên bị đẩy sang phải. Bốn cạnh của khối gần như không dài ra, nhưng khối không còn vuông vức nữa.', buoc: [[1800, { d: 46 }]] },
    { ten: 'Góc vuông ở chân khối hẹp lại', chu: 'Góc ở chân khối lúc đầu là góc vuông, giờ chỉ còn *θ*′. Phần góc vuông bị mất đi là {e:*γ*}.', buoc: [[800, { g: 1 }]], keo: { ten: 'Kéo để đẩy mặt trên', k: 'd', min: 0, max: 80, buoc: 1, so: p => `<span>{e:*γ* = ${(Math.atan2(p.d, 130)).toFixed(2)} rad}</span>` } }] };
const hai = { so: '6.2', chuThich: '(a) Biến dạng dài, (b) biến dạng góc.', khung: [0, 0, 600, 190], p0: {}, ve(b) {
  b.hcn(60, 50, 176, 70).hcn(60, 50, 140, 70, { f: 'none', c: 'mut', w: 1.4, da: '7 5' }).ten(237, 85, 280, 85, 'p', 4, 16).ten(59, 85, 16, 85, 'p', 4, 16).chu(218, 40, '*δ*', { a: 'giua', c: 'e' }).duong('M200 50v-14M236 50v-14', { c: 'mut', w: 1.2 }).chu(148, 172, '(a) *ε*', { a: 'giua', c: 'e' });
  khoiVe(b, 370, 130, 130, 90, 34); b.duong('M370 130v-90h130v90', { c: 'mut', w: 1.4, da: '7 5' }).ten(340, 40, 398, 40, 'p', 4, 16).cung(370, 130, 56, -90, -69, 'e', 3, 10).chu(388, 62, '*γ*', { a: 'giua', c: 'e' }).chu(440, 172, '(b) *γ*', { a: 'giua', c: 'e' }); } };
/* góc vuông ở A, hai cạnh nghiêng; u, v: đoạn lệch của đầu cạnh nằm ngang (lên là dương) và của đầu cạnh đứng (sang phải là dương) */
const canh2 = { so: '6.3', chuThich: '(a) Hai cạnh nghiêng vào trong góc, (b) một cạnh nghiêng vào, một cạnh nghiêng ra.', khung: [0, 0, 600, 268], p0: {}, ve(b) {
  const goc = (x, v, t, n) => { const y = 176, l = 150, h = 130, u = 26, g = 180 / Math.PI; b.duong(`M${x} ${y}L${x + l} ${y - u}L${x + l + v} ${y - u - h}L${x + v} ${y - h}Z`, { f: 'vat', c: 'ink' }).duong(`M${x} ${y}h${l}M${x} ${y}v${-h}`, { c: 'mut', w: 1.6, da: '7 5' }).cung(x, y, 104, 0, -Math.atan2(u, l) * g, 'e', 3, 9).cung(x, y, 92, -90, -90 + Math.atan2(v, h) * g, 'e', 3, 9).chu(x + 118, y + 26, '0.010', { c: 'e', a: 'giua' }).chu(x + v / 2, y - h - 12, '0.006', { c: 'e', a: 'giua' }).chu(x - 10, y + 20, '*A*', { a: 'phai' }).chu(x + 70, 232, t, { a: 'giua', c: 'e' }).chu(x + 70, 260, n, { a: 'giua' }); };
  goc(80, 30, '*γ* = 0.010 + 0.006', '(a)'); goc(396, -30, '*γ* = 0.010 − 0.006', '(b)'); } };
/* cạnh bên của miếng đệm nghiêng đúng góc: 0.04 rad hoặc 2.29 rad */
const nghieng = sai => b => { const g = sai ? 2.29 : .04, x = 120, y = 100, h = 72, X = x + h * Math.sin(g), Y = y - h * Math.cos(g), c = sai ? 'p' : 'e'; b.duong('M40 100h240', { c: 'ink' }).duong(`M${x} ${y}v${-h}`, { c: 'mut', w: 1.4, da: '7 5' }); if (!sai) khoiVe(b, x, y, 110, h, h * Math.tan(g)); b.duong(`M${x} ${y}L${HK.f(X)} ${HK.f(Y)}`, { c, w: 4 }); if (sai) b.cung(x, y, 44, -90, 41, 'p', 3, 13); b.chu(sai ? 176 : 120, sai ? 78 : 136, sai ? '2.29 rad = 131°' : '0.04 rad = 2.29°', { c }); };
HK.bai['tr2005-c1-b6'] = { mon: 'tr2005', ten: 'Biến dạng góc', phut: 6, khoi: [
  'Đặt một khối cao su trên bàn rồi đẩy ngang mặt trên của khối. Khối cao su không dài ra mà bị xô nghiêng.', { hinh: xo },
  'Phần góc vuông bị mất đi gọi là {e:biến dạng góc *γ*}, tính bằng radian. Khối cao su bị xô càng nghiêng thì biến dạng góc càng lớn.', { hinh: hai },
  'Vậy có hai kiểu biến dạng, trả lời hai câu hỏi khác nhau. {e:*ε*} cho biết chiều dài thay đổi bao nhiêu phần. {e:*γ*} cho biết góc vuông thay đổi bao nhiêu radian.',
  { ct: '{e:*γ*} = [[π|2]] − *θ*′', khi: ['*θ*′: góc còn lại sau khi vật biến dạng, lúc đầu là góc vuông (π/2 rad).', '*γ* dương khi góc hẹp lại, âm khi góc mở rộng ra.', 'Khi *γ* nhỏ thì *γ* ≈ [[lệch|*h*]], với “lệch” là đoạn mặt trên bị đẩy sang ngang, *h* là chiều cao khối.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Một miếng đệm cao su cao 50 mm nằm giữa hai tấm thép. Tấm thép trên bị đẩy lệch 2 mm so với tấm thép dưới. Tính biến dạng góc của miếng đệm và góc còn lại ở chân miếng đệm.',
  { mau: [['Biến dạng góc của miếng đệm', '*γ* = [[2|50]] = 0.04 rad', 'Đoạn lệch nhỏ hơn chiều cao rất nhiều, nên lấy lệch chia chiều cao là đủ chính xác.'], ['Góc còn lại', '*θ*′ = [[π|2]] − 0.04 = 1.531 rad', 'Góc vuông là π/2 = 1.571 rad, bớt đi phần bị mất. Đổi ra độ là 87.7°.']] },
  { h: 'Hai cạnh cùng nghiêng' }, 'Ở miếng đệm chỉ có cạnh đứng nghiêng đi. Khi kéo lệch một tấm nhựa thì cả hai cạnh của góc vuông ở *A* đều có thể nghiêng. Cạnh nào nghiêng vào trong góc thì làm góc hẹp lại, cạnh nào nghiêng ra ngoài thì làm góc rộng ra.', { hinh: canh2 },
  { ct: '{e:*γ*} = góc nghiêng của cạnh ngang + góc nghiêng của cạnh đứng', khi: ['Góc nghiêng của một cạnh ≈ đoạn lệch ở đầu cạnh chia cho chiều dài cạnh đó, tính bằng rad.', 'Nghiêng vào trong góc thì lấy dấu cộng, nghiêng ra ngoài thì lấy dấu trừ.'] },
  { h: 'Chỗ dễ nhầm' }, 'Miếng đệm ở trên có biến dạng góc bao nhiêu?', { doi: [{ khung: [0, 0, 340, 170], hinh: nghieng(0), t: '*γ* = 0.04, tính bằng radian. Mọi công thức sau này đều dùng *γ* theo radian.' }, { khung: [0, 0, 340, 170], hinh: nghieng(1), t: 'Bấm máy ra 2.29 rồi ghi *γ* = 2.29. Đó là số đo theo độ. Góc 2.29 rad là 131°, tức là cạnh bên của miếng đệm quay xuống dưới cả mặt đáy.' }] },
  { them: 'Vì sao góc nhỏ thì lấy lệch chia chiều cao được?', nd: ['Trong tam giác vuông có hai cạnh là đoạn lệch và chiều cao *h*, ta có tan *γ* = lệch/*h*.', 'Góc nhỏ thì tan *γ* gần bằng *γ* khi tính theo radian. Ví dụ *γ* = 0.04 thì tan *γ* = 0.04002, chỉ khác nhau ở chữ số thứ năm sau dấu chấm.'] },
  { h: 'Luyện tập' }, { cau: 'c1-b6' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c1', ct: '{e:*γ*} = [[π|2]] − *θ*′ ≈ [[lệch|*h*]]', khi: ['*γ*: biến dạng góc (rad). *θ*′: góc còn lại. *h*: chiều cao khối.', 'Dạng gần đúng chỉ dùng khi đoạn lệch nhỏ hơn chiều cao nhiều lần.'] },
  { mon: 'tr2005', chuong: 'c1', ct: '{e:*γ*} = góc nghiêng của cạnh ngang + góc nghiêng của cạnh đứng', khi: ['Góc nghiêng của một cạnh ≈ đoạn lệch ở đầu cạnh chia cho chiều dài cạnh đó (rad).', 'Dùng khi cả hai cạnh của góc vuông đều nghiêng. Nghiêng vào trong góc thì cộng, nghiêng ra ngoài thì trừ.'] });
})();
