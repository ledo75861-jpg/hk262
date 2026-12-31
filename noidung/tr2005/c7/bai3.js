(() => {
const { cos, sin, mep, thanh, truc } = HK.c7, f = HK.f, TT = ['*σ*_{θ}', '*τ*_{θ}'];
/* 3.1: mặt cắt xoay t độ, chấm đi 2t độ. Thanh không tô riêng phần nào, vì xoay quá 90° thì phần giữ lại đổi bên */
const gap = { so: '3.1', chuThich: '(a) Mặt cắt đang xoay, (b) chấm của mặt cắt đó.', khung: [0, 0, 600, 270], p0: { t: 0 }, ve(b, p) {
  const c = [130, 122], Q = { x: 392, y: 122, R: 92 }, [g1, g2] = mep(34, 226, 122, 46, c, p.t), so = v => `${Math.round(v)}°`; b.hcn(34, 76, 192, 92).duong(`M130 48V196`, { c: 'mut', w: 1.6, da: '7 6' }).duong(`M${f(g1[0])} ${f(g1[1])}L${f(g2[0])} ${f(g2[1])}`, { c: 'ink', w: 4 }).cung(130, 122, 64, -90, -90 - p.t, 'e', 3.5, 13);
  if (p.t > 4) { const r = 86 - 50 * Math.max(0, Math.min(1, (p.t - 92) / 12)); b.chu(130 - r * sin(p.t / 2), 122 - r * cos(p.t / 2) + 5, so(p.t), { a: 'giua', c: 'e' }); }
  truc(b, Q.x - Q.R, Q.y, { x2: 540, y1: 14, y2: 228, ten: TT }); b.tron(Q.x, Q.y, Q.R, { f: 'none', c: 'ink', w: 2.4 }).cung(Q.x, Q.y, Q.R, 0, -Math.min(359.5, 2 * p.t), 'e', 5.5, 0);
  const P = [Q.x + Q.R * cos(2 * p.t), Q.y - Q.R * sin(2 * p.t)]; b.duong(`M${Q.x} ${Q.y}L${f(P[0])} ${f(P[1])}`, { c: 'mut', w: 2 }).cung(Q.x, Q.y, 24, 0, -Math.min(359, 2 * p.t), 'e', 3, 10); if (p.t > 4) b.chu(Q.x + 52 * cos(p.t), Q.y - 46 * sin(p.t) + 7 - 16 * Math.max(0, 1 - 3 * sin(p.t)), so(2 * p.t), { a: 'giua', c: 'e' });
  b.tron(Q.x, Q.y, 5, { f: 'ink', c: 'none' }).tron(Q.x + Q.R, Q.y, 7, { f: 'bg', c: 'ink' }).tron(P[0], P[1], 7, { f: 'ink', c: 'none' }).chu(Q.x + Q.R + 8, Q.y + 34, 'Mặt cắt').chu(Q.x + Q.R + 8, Q.y + 58, 'ngang').chu(130, 262, '(a)', { a: 'giua' }).chu(Q.x, 262, '(b)', { a: 'giua' });
}, canh: [
  { ten: 'Mặt cắt xoay 45°', chu: 'Chấm đã đi 90° quanh tâm, lên tới chỗ cao nhất.', buoc: [[2000, { t: 45 }]] },
  { ten: 'Mặt cắt xoay 90°', chu: 'Chấm đi 180°, tức là nửa vòng, và tới gốc.', buoc: [[1800, { t: 90 }]] },
  { ten: 'Mặt cắt xoay 180°', chu: 'Mặt cắt trùng lại với mặt cắt ngang lúc đầu, nên chấm cũng về chỗ cũ. Chấm đã đi trọn một vòng 360°.', buoc: [[3000, { t: 180 }, 1]], keo: { ten: 'Kéo để xoay mặt cắt', k: 't', min: 0, max: 180, buoc: 1, so: p => `<span>Mặt cắt ${Math.round(p.t)}°</span><span>{e:Chấm ${2 * Math.round(p.t)}°}</span>` } }] };
/* 3.3: mặt cắt xoay θ, đoạn nối gốc với chấm cũng nghiêng θ, bán kính nghiêng 2θ */
const doi = { so: '3.3', chuThich: '(a) Mặt cắt xoay 30°, (b) chấm đi 60° quanh tâm.', khung: [0, 0, 600, 288], p0: {}, ve(b) {
  const c = [130, 128], Q = { x: 390, y: 128, R: 98 }; thanh(b, 34, 226, 128, 46, c, 30); b.duong(`M130 54V202`, { c: 'mut', w: 1.6, da: '7 6' }).cung(130, 128, 64, -90, -120, 'e', 3.5, 12).chu(102, 52, '30°', { a: 'giua', c: 'e' }).chu(130, 276, '(a)', { a: 'giua' });
  const O = Q.x - Q.R, g = [Q.x + Q.R * cos(60), Q.y - Q.R * sin(60)]; truc(b, O, Q.y, { x2: 540, y1: 16, y2: 240, ten: TT }); b.tron(Q.x, Q.y, Q.R, { f: 'none', c: 'ink', w: 2.4 });
  b.duong(`M${O} ${Q.y}L${f(g[0])} ${f(g[1])}L${Q.x} ${Q.y}`, { c: 'mut', w: 2 }).cung(O, Q.y, 50, 0, -30, 'e', 3, 0).chu(O + 57, Q.y - 7, '30°', { c: 'e' }).cung(Q.x, Q.y, 26, 0, -60, 'e', 3.5, 10).chu(Q.x + 46, Q.y - 18, '60°', { a: 'giua', c: 'e' });
  b.tron(Q.x, Q.y, 5, { f: 'ink', c: 'none' }).tron(Q.x + Q.R, Q.y, 7, { f: 'bg', c: 'ink' }).tron(g[0], g[1], 7, { f: 'ink', c: 'none' }).chu(Q.x, Q.y + 28, 'Tâm', { a: 'giua' }).chu(Q.x + Q.R + 8, Q.y + 38, 'Mặt cắt').chu(Q.x + Q.R + 8, Q.y + 62, 'ngang').chu(Q.x, 276, '(b)', { a: 'giua' }); } };
/* 3.2: đi từ gốc tới chấm của mặt cắt xoay 30° */
const duong = { so: '3.2', chuThich: 'Đi từ gốc tới chấm của mặt cắt xoay 30°.', khung: [0, 0, 600, 272], p0: { a: 0, b: 0, c: 0 }, ve(b, p) {
  const x0 = 130, y0 = 136, R = 112, C = x0 + R, x = C + R * cos(60), y = y0 - R * sin(60); truc(b, x0, y0, { x2: 410, y1: 14, y2: 258, ten: TT }); b.tron(C, y0, R, { f: 'none', c: 'ink', w: 2.4 }).chu(x0 - 9, y0 + 26, '0', { a: 'phai' }).chu(C + R + 9, y0 + 28, '100', { c: 's' });
  b.duong(`M${C} ${y0}L${f(x)} ${f(y)}`, { c: 'mut', w: 2 }).cung(C, y0, 19, 0, -60, 'e', 3, 8).chu(C + 33, y0 - 14, '60°', { a: 'giua', c: 'e' }).chu(C + 12, y0 - 56, '*R*', { a: 'giua' });
  b.duong(`M${x0} ${y0}h${f(R * p.a)}`, { c: 's', w: 6 }).duong(`M${C} ${y0}h${f((x - C) * p.b)}`, { c: 's', w: 6 }).duong(`M${f(x)} ${y0}v${f((y - y0) * p.c)}`, { c: 't', w: 6 }).tron(C, y0, 5, { f: 'ink', c: 'none' }).tron(x, y, 7, { f: 'ink', c: 'none' });
  b.chu(x0 + R / 2, y0 + 30, '50', { a: 'giua', c: 's', o: p.a }).chu((C + x) / 2, y0 + 30, '25', { a: 'giua', c: 's', o: p.b }).ten(C + R + 34, y0 - 58, x + 7, y0 - 49, 'mut', 1.4, 9, p.c).chu(C + R + 40, y0 - 51, '43.3', { c: 't', o: p.c });
}, canh: [
  { ten: 'Từ gốc tới tâm', chu: 'Vòng tròn đi từ 0 tới 100 MPa, nên tâm cách gốc 50 MPa, bán kính *R* cũng bằng 50 MPa.', buoc: [[1200, { a: 1 }]] },
  { ten: 'Từ tâm đi ngang', chu: 'Đoạn này dài 50 cos 60° = 25 MPa. Vậy {s:*σ*_{30} = 50 + 25 = 75 MPa}.', buoc: [[1200, { b: 1 }]] },
  { ten: 'Đi lên tới chấm', chu: 'Đoạn này dài 50 sin 60° = 43.3 MPa. Vậy {t:*τ*_{30} = 43.3 MPa}.', buoc: [[1200, { c: 1 }]] }] };
/* cung nằm ngoài vòng tròn là quãng đường chấm đã đi */
const nham = sai => b => { const x0 = 70, y = 104, R = 74, x = x0 + R, g = sai ? 30 : 60, q = [x + R * cos(g), y - R * sin(g)], m = sai ? 'p' : 'e'; truc(b, x0, y, { x2: 252, y1: 14, y2: 190, ten: TT }); b.tron(x, y, R, { f: 'none', c: 'ink' }).duong(`M${f(q[0])} ${f(q[1])}L${x} ${y}`, { c: 'mut', w: 1.6 }).cung(x, y, R + 11, 0, -g, m, 3.5, 13).chu(x + (R + 20) * cos(g / 2), y - (R + 20) * sin(g / 2) + 6, `${g}°`, { c: m });
  b.duong(`M${f(q[0])} ${f(q[1])}V${y}`, { c: 'mut', w: 1.4, da: '5 4' }).chu(q[0] + (sai ? 3 : 0), y + 26, sai ? '93.3' : '75', { a: sai ? 'phai' : 'giua', c: sai ? 'p' : 's' }).tron(x, y, 4, { f: 'ink', c: 'none' }).tron(q[0], q[1], 6, { f: sai ? 'p' : 'ink', c: 'none' }); };
HK.bai['tr2005-c7-b3'] = { mon: 'tr2005', ten: 'Đọc ứng suất từ vòng tròn Mohr', phut: 6, khoi: [
  'Xoay mặt cắt của thanh thì chấm chạy trên vòng tròn Mohr, và chạy nhanh hơn mặt cắt.', { hinh: gap },
  'Mặt cắt xoay nửa vòng thì chấm đi trọn một vòng. Vậy **chấm đi góc gấp đôi mặt cắt**, cùng chiều.',
  { h: 'Từ góc xoay đọc ra ứng suất' }, 'Nhờ quy tắc này, biết góc xoay là tìm được chấm rồi đọc ra ứng suất, kể cả khi vật vừa bị kéo vừa bị cắt. Ta tập đọc với thanh bị kéo trước, vì đáp số đã biết: thanh có *σ* = 100 MPa, trên mặt cắt xoay 30° có *σ*_{30} = 75 MPa, *τ*_{30} = 43.3 MPa. Mặt cắt xoay 30° thì chấm đi 60°.', { hinh: duong },
  'Ra đúng hai số đã biết. Viết cách đọc này cho góc *θ* bất kỳ thì được:',
  { ct: '{s:*σ*_{θ}} = [[*σ*|2]] + [[*σ*|2]] cos 2*θ*, {t:*τ*_{θ}} = [[*σ*|2]] sin 2*θ*', khi: ['*σ*: ứng suất pháp trên mặt cắt ngang (MPa). Số *σ*/2 đứng đầu là vị trí của tâm, số *σ*/2 đứng trước cos và sin là bán kính.', 'Dùng cho thanh chỉ bị kéo hoặc bị nén dọc trục, *σ* âm khi bị nén. Kết quả giống hệt công thức *σ*_{θ} = *σ* cos² *θ*, *τ*_{θ} = *σ* sin *θ* cos *θ*, nên dùng công thức nào cũng được.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Vẫn thanh có *σ* = 100 MPa trên mặt cắt ngang. Tìm ứng suất trên mặt cắt xoay 60° và trên mặt cắt xoay −60°.',
  { mau: [['Bán kính', '*R* = [[100|2]] = 50 MPa', 'Vòng tròn đi từ 0 tới 100 trên trục ngang, nên tâm cũng cách gốc 50 MPa.'], ['Mặt cắt xoay 60°', '*σ*_{60} = 50 + 50 cos 120° = 25 MPa, *τ*_{60} = 50 sin 120° = 43.3 MPa', 'Chấm đi 2 · 60° = 120° nên đã qua bên trái tâm, cos 120° âm.'], ['Mặt cắt xoay −60°', '*σ*_{−60} = 25 MPa, *τ*_{−60} = −43.3 MPa', 'Chấm đi 120° theo chiều kia, nên ứng suất pháp như cũ, ứng suất cắt đổi dấu.']] },
  { h: 'Chỗ dễ nhầm' }, 'Mặt cắt xoay 30° thì chấm đi bao nhiêu độ?', { doi: [{ khung: [30, 0, 300, 196], hinh: nham(0), t: 'Chấm đi 60° quanh tâm, đọc được *σ*_{30} = 75 MPa.' }, { khung: [30, 0, 300, 196], hinh: nham(1), t: 'Cho chấm đi 30° như mặt cắt, đọc ra 93.3 MPa. Số này là của mặt cắt xoay 15°.' }] },
  { them: 'Vì sao đúng gấp đôi ở mọi góc?', nd: [{ hinh: doi }, 'Mặt cắt xoay 30° thì đoạn nối gốc với chấm cũng nghiêng 30°, vì {t:*τ*_{θ}} chia {s:*σ*_{θ}} bằng tan 30°.', 'Góc 30° ở gốc và góc 60° ở tâm cùng chắn một cung của đường tròn. Góc ở tâm luôn gấp đôi góc nội tiếp, nên góc nào cũng vậy.'] },
  { h: 'Luyện tập' }, { cau: 'c7-b3' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c7', ct: '{s:*σ*_{θ}} = [[*σ*|2]] + [[*σ*|2]] cos 2*θ*, {t:*τ*_{θ}} = [[*σ*|2]] sin 2*θ*', khi: ['Đọc từ vòng tròn Mohr của thanh chỉ bị kéo hoặc bị nén dọc trục. *σ*: ứng suất pháp trên mặt cắt ngang.', 'Mặt cắt xoay *θ* thì chấm đi 2*θ* quanh tâm, cùng chiều.'] });
})();
