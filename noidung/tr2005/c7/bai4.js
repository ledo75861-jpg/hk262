(() => {
const { cos, sin, noi, o, haiO } = HK.c7, { tru, mom, vanh, diem } = HK.c4, f = HK.f;
/* 4.1: hai ô vuông trên cùng một thanh bị kéo. q: thanh đã dài ra mấy phần */
const cung = { so: '4.1', chuThich: 'Hai ô vuông kẻ trên cùng một thanh bị kéo.', khung: [0, 0, 600, 316], p0: { q: 0, o1: 1, o2: 1, m: 0, g: 0 }, ve(b, p) {
  const y = 50, H = 30 - 2.5 * p.q, d = 14 * p.q; b.hcn(110 - d, y - H, 380 + 2 * d, 2 * H).ten(108 - d, y, 108 - d - 52 * p.q, y, 'p', 4.5, 18).ten(492 + d, y, 492 + d + 52 * p.q, y, 'p', 4.5, 18); if (p.q > .3) b.chu(80 - d, y - 15, '*F*', { a: 'giua', c: 'p' }).chu(520 + d, y - 15, '*F*', { a: 'giua', c: 'p' });
  haiO(b, { D: [[.3, 0], [0, -.09]], S: [100, 0, 0], x: [220, 380], y }, p);
}, canh: [
  { ten: 'Ô đặt thẳng', chu: 'Ô này dài ra và hẹp lại, nhưng bốn góc vẫn vuông.', buoc: [[1700, { q: 1 }], [500, { g: 1, o2: .25 }]] },
  { ten: 'Ô đặt xoay 45°', chu: 'Cùng một lực kéo, nhưng ô này bị lệch thành hình thoi. Bốn góc không còn vuông.', buoc: [[700, { o1: .25, o2: 1 }]] },
  { ten: 'Vì sao hai ô khác nhau', chu: 'Mỗi cạnh là một mẩu nhỏ của một mặt cắt. Mặt bên trái và bên phải của ô đặt thẳng nằm theo mặt cắt ngang nên chỉ có {s:*σ*}. Bốn mặt của ô đặt xoay nằm theo mặt cắt xoay 45° nên có thêm {t:*τ*}, và {t:*τ*} làm ô bị lệch.', buoc: [[900, { o1: 1, g: 0, m: 1 }]] }] };
/* 4.2: tấm thép và ô vuông kẻ trên mặt tấm cùng biến dạng. x, y, c: độ lớn của kéo ngang, kéo đứng, cắt */
const ke = { so: '4.2', chuThich: 'Một ô vuông nhỏ kẻ trên mặt tấm thép.', khung: [0, 0, 600, 276], p0: { x: 0, y: 0, c: 0 }, ve(b, p) {
  const T = (cx, cy) => (u, v) => { const e = .2 * p.x - .06 * p.y, h = .2 * p.y - .06 * p.x, g = .13 * p.c; return [cx + u * (1 + e) + v * g, cy - v * (1 + h) - u * g]; }, A = T(140, 140), B = T(430, 140), hv = (Q, a, c) => noi([Q(-a, -c), Q(a, -c), Q(a, c), Q(-a, c)]);
  const mt = (Q, a, c, w, L, s, m, h) => { const R = (P, l, dx, dy, k) => l > 2 && b.ten(P[0], P[1], P[0] + dx * l, P[1] + dy * l, k, w, h);
    [1, -1].forEach(e => { R(Q(e * (a + 4), 0), L * p.x, e, 0, s); R(Q(0, e * (c + 4)), L * p.y, 0, -e, s); }); if (p.c > .02) { const l = Math.min(a, c) * .62 * p.c, G = (P, S) => { const q = Q(...P), r = Q(...S); b.ten(q[0], q[1], r[0], r[1], m, w, h); }; G([a + 9, -l], [a + 9, l]); G([-a - 9, l], [-a - 9, -l]); G([-l, c + 9], [l, c + 9]); G([l, -c - 9], [-l, -c - 9]); } };
  b.duong(hv(A, 78, 62), { f: 'vat2', c: 'ink' }).duong(hv(A, 13, 13), { f: 'vat', c: 'ink', w: 2 }); mt(A, 78, 62, 4, 38, 'p', 'p', 15);
  const a1 = A(13, 13), a2 = A(13, -13), b1 = B(-56, 56), b2 = B(-56, -56); b.duong(`M${f(a1[0])} ${f(a1[1])}L${f(b1[0])} ${f(b1[1])}M${f(a2[0])} ${f(a2[1])}L${f(b2[0])} ${f(b2[1])}`, { c: 'mut', w: 1.2, da: '5 5' });
  b.duong('M374 84h112v112h-112Z', { c: 'mut', w: 1.4, da: '6 5' }).duong(hv(B, 56, 56), { f: 'vat', c: 'ink' }); mt(B, 56, 56, 5, 46, 's', 't', 17);
  b.ten(24, 252, 64, 252, 'mut', 1.8, 10).ten(24, 252, 24, 212, 'mut', 1.8, 10).chu(70, 259, '*x*').chu(24, 204, '*y*', { a: 'giua' }); const r = B(60, 0), t = B(0, 60); b.chu(r[0] + 54, r[1] + 7, '*σ*_{x}', { c: 's', o: p.x }).chu(t[0] + 12, t[1] - 32, '*σ*_{y}', { c: 's', o: p.y }).chu(B(72, 40)[0] + 6, B(72, 40)[1] + 4, '*τ*_{xy}', { c: 't', o: p.c });
}, canh: [
  { ten: 'Kéo sang hai bên', chu: 'Ô vuông dài ra theo phương ngang, vì mặt bên trái và mặt bên phải bị kéo. Ứng suất pháp đó là {s:*σ*_{x}}.', buoc: [[1500, { x: 1 }]] },
  { ten: 'Kéo lên và xuống', chu: 'Ô vuông dài ra theo phương đứng, vì mặt bên trên và mặt bên dưới bị kéo. Ứng suất pháp đó là {s:*σ*_{y}}.', buoc: [[900, { x: 0 }], [1500, { y: 1 }]] },
  { ten: 'Kéo dọc theo các cạnh', chu: 'Ô vuông bị lệch thành hình thoi. Ứng suất cắt trên bốn mặt đó là {t:*τ*_{xy}}.', buoc: [[900, { y: 0 }], [1500, { c: 1 }]] }] };
/* 4.3: vì sao bốn mặt đều có τ. r: góc quay, a, b: hai cặp mũi tên */
const quay = { so: '4.3', chuThich: 'Ứng suất cắt trên bốn mặt của ô vuông.', khung: [0, 0, 600, 226], p0: { r: 0, a: 0, b: 0 }, ve(b, p) {
  const x = 300, y = 114, a = 52, P = o(b, x, y, a, 24 * p.r, 0, 0, 62 * p.a, 1, { haiMat: 1, w: 5 }), T = 31 * p.b, g = a + 7; b.ten(...P(-T, g), ...P(T, g), 't', 5, 14).ten(...P(T, -g), ...P(-T, -g), 't', 5, 14); if (p.r > .05) b.cung(x, y, 24, 140, -120, 'ink', 3, 13, p.r);
}, canh: [
  { ten: 'Chỉ có ở mặt bên trái và bên phải', chu: 'Một mũi tên lên, một mũi tên xuống thì ô vuông quay ngược chiều kim đồng hồ.', buoc: [[900, { a: 1 }], [1400, { r: 1 }]] },
  { ten: 'Thêm ở mặt bên trên và bên dưới', chu: 'Hai mũi tên này quay ô vuông theo chiều ngược lại, nên ô vuông đứng yên. Vì vậy ứng suất cắt trên bốn mặt lớn bằng nhau.', buoc: [[1500, { r: 0, b: 1 }]] }] };
/* 4.4: trục vừa kéo vừa xoắn và ô vuông trên mặt trục */
const truc3 = { so: '4.4', chuThich: 'Ô vuông kẻ trên mặt trục.', khung: [0, 0, 600, 250], p0: {}, ve(b) {
  const y = 128, R = 40, x1 = 100, x2 = 270; tru(b, x1, x2, y, R); vanh(b, 136, y, R); vanh(b, 226, y, R); b.ten(x2 + 2, y, x2 + 52, y, 'p', 4.5, 17).ten(x1 - 16, y, x1 - 64, y, 'p', 4.5, 17); mom(b, 226, y, R + 17, -1, { h: 15, w: 4 }); mom(b, 136, y, R + 17, 1, { h: 15, w: 4 });
  b.chu(x2 + 56, y - 46, '100 kN', { a: 'giua', c: 'p' }).chu(x1 - 58, y - 16, '100 kN', { a: 'giua', c: 'p' }).chu(200, y - R - 34, '375 N·m', { a: 'giua', c: 'p' }); b.hcn(166, y - 10, 20, 20, { f: 'vat2', w: 2 });
  b.duong(`M186 ${y - 10}L412 88M186 ${y + 10}L412 168`, { c: 'mut', w: 1.2, da: '5 5' }); o(b, 452, y, 40, 0, 40, 0, 32, 1, { nh: ['*σ*_{x}', '', '*τ*_{xy}'], w: 4.5 }); } };
const nham = sai => b => { const x = 150, y = 82, a = 42, r = sai ? 16 : 0, c = sai ? 'p' : 'dung', P = (u, v) => [x + u * cos(r) - v * sin(r), y - u * sin(r) - v * cos(r)], g = a + 9, T = 26, s = sai ? -1 : 1; b.duong(noi([P(-a, -a), P(a, -a), P(a, a), P(-a, a)]), { f: 'vat', c: 'ink' }); b.ten(...P(g, -T), ...P(g, T), c, 4.5, 15).ten(...P(-g, T), ...P(-g, -T), c, 4.5, 15).ten(...P(-T * s, g), ...P(T * s, g), c, 4.5, 15).ten(...P(T * s, -g), ...P(-T * s, -g), c, 4.5, 15); if (sai) b.cung(x, y, 20, 140, -120, 'ink', 3, 12); };
HK.bai['tr2005-c7-b4'] = { mon: 'tr2005', ten: 'Ô vuông ứng suất', phut: 6, khoi: [
  'Kẻ hai ô vuông lên cùng một thanh thép, một ô đặt thẳng, một ô đặt xoay 45°, rồi kéo thanh. Hai ô biến dạng khác hẳn nhau. Hình vẽ biến dạng lớn hơn thật cho dễ thấy.', { hinh: cung },
  'Vậy một ô vuông nhỏ cho biết ứng suất trên bốn mặt cắt quanh một điểm, và ứng suất đó đổi theo hướng đặt ô.',
  { h: 'Ba số của một ô vuông' }, 'Một điểm trong vật có thể vừa bị kéo vừa bị cắt cùng lúc. Để ghi lại cho đủ, ta lấy một ô vuông nhỏ đặt thẳng ở điểm đó, trục *x* nằm ngang, trục *y* hướng lên.', { hinh: ke },
  'Ba số {s:*σ*_{x}}, {s:*σ*_{y}}, {t:*τ*_{xy}} cho biết điểm đó đang bị kéo và bị cắt ra sao, gọi là **trạng thái ứng suất** tại điểm đó.',
  { ds: ['{s:*σ*_{x}}, {s:*σ*_{y}} dương khi kéo ra, âm khi nén vào.', '{t:*τ*_{xy}} nằm trên mặt vuông góc với trục *x*, theo phương của trục *y*. Dương khi mũi tên trên mặt bên phải hướng lên.'] },
  { h: 'Vì sao bốn mặt đều có ứng suất cắt' }, 'Thử bỏ ứng suất cắt ở mặt bên trên và mặt bên dưới.', { hinh: quay }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Ba số đó tính bằng công thức của các chương trước. Trục thép đường kính 40 mm vừa bị kéo {p:100 kN}, vừa bị xoắn {p:375 N·m}. Tìm trạng thái ứng suất tại một điểm trên mặt trục.', { hinh: truc3 },
  { mau: [['Do lực kéo', '*A* = π · 20² = 1257 mm², *σ*_{x} = [[100 000|1257]] = 79.6 MPa', 'Kéo dọc trục thì chỉ mặt bên trái và mặt bên phải của ô vuông bị kéo.'], ['Do mô men xoắn', '*J* = [[π · 40⁴|32]] = 251 327 mm⁴, *τ*_{xy} = [[375 000 · 20|251 327]] = 29.8 MPa', 'Điểm nằm trên mặt trục nên cách tâm 20 mm.'], ['Mặt bên trên và mặt bên dưới', '*σ*_{y} = 0', 'Không có lực nào kéo trục theo phương ngang trục.']] },
  { h: 'Chỗ dễ nhầm' }, 'Vẽ bốn mũi tên ứng suất cắt thế nào?', { doi: [{ khung: [0, 0, 300, 164], hinh: nham(0), t: 'Hai mũi tên cùng chỉ vào một góc, hai mũi tên kia cùng chỉ vào góc đối diện. Ô vuông đứng yên.' }, { khung: [0, 0, 300, 164], hinh: nham(1), t: 'Bốn mũi tên nối đuôi nhau thành vòng. Ô vuông quay chứ không đứng yên.' }] },
  { h: 'Luyện tập' }, { cau: 'c7-b4' }
] };
})();
