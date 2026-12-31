(() => {
const { cos, sin, n, d, noi, xen, hop, mep, thanh, keo } = HK.c7, f = HK.f, T = 35;
/* 1.1: vệt xiên trên thanh thép mềm khi bắt đầu chảy */
const vet = { so: '1.1', chuThich: 'Vệt xiên trên một thanh thép mềm bị kéo.', khung: [0, 0, 600, 180], p0: { k: 0, g: 0, v: 0 }, ve(b, p) {
  const y = 96, H = 36, x1 = 130 - p.g / 2, x2 = 470 + p.g / 2; b.hcn(x1, y - H, x2 - x1, 2 * H); HK.c7.vet(b, x1, x2, y, H, p.v);
  b.ten(x1 - 2, y, x1 - 2 - 54 * p.k, y, 'p', 4.5, 18).ten(x2 + 2, y, x2 + 2 + 54 * p.k, y, 'p', 4.5, 18); if (p.k > .3) b.chu(x1 - 28, y - 16, '*F*', { a: 'giua', c: 'p' }).chu(x2 + 28, y - 16, '*F*', { a: 'giua', c: 'p' });
}, canh: [{ ten: 'Kéo tới lúc thép bắt đầu chảy', chu: 'Lực kéo nằm dọc theo thanh, còn các vệt lại nghiêng khoảng 45°.', buoc: [[1500, { k: 1, g: 6 }], [2200, { v: 1, g: 26 }]] }] };
/* 1.2: bỏ hết lực giữ, thêm từng lực, rồi gộp lại. x: phần bên trái rời ra, s: trượt dọc mặt cắt, n và v: hai lực giữ, g: gộp thành một lực.
   Ba mũi tên đúng tỉ lệ: N = F cos 35°, V = F sin 35° */
const giu = { so: '1.2', chuThich: 'Cái gì giữ cho phần bên trái đứng yên.', khung: [0, 0, 600, 246], p0: { x: 0, s: 0, n: 0, v: 0, g: 0 }, ve(b, p) {
  const y = 140, H = 58, F = 78, c = [350, y], P = hop(194, 520, y, H), u = n(T), w = d(T), dx = -p.x - w[0] * p.s, dy = -w[1] * p.s, L = xen(P, c, T).map(q => [q[0] + dx, q[1] + dy]), a = [c[0] + dx, y + dy], N = F * cos(T), V = F * sin(T), i = [a[0] + u[0] * N, a[1] + u[1] * N], e = [a[0] + w[0] * V, a[1] + w[1] * V];
  b.duong(noi(xen(P, c, T, -1)), { f: 'vat2', c: 'mut', w: 1.6, o: .7 }).duong(`M${f(c[0] - w[0] * 118)} ${f(y - w[1] * 118)}L${f(c[0] + w[0] * 98)} ${f(y + w[1] * 98)}`, { c: 'mut', w: 1.8, da: '8 6' }).chu(c[0] + w[0] * 98 + 10, y + w[1] * 98 + 6, 'Mặt cắt');
  b.duong(noi(L), { f: 'vat', c: 'ink' }).ten(192 + dx, y + dy, 192 + dx - F, y + dy, 'p', 4.5, 18).chu(192 + dx - F / 2, y + dy - 16, '*F*', { a: 'giua', c: 'p' });
  const r = [a[0] - u[0] * 32, a[1] - u[1] * 32], o = Math.min(1, p.s / 24); b.duong(`M${f(r[0] + w[0] * 30)} ${f(r[1] + w[1] * 30)}L${f(r[0] - w[0] * 20)} ${f(r[1] - w[1] * 20)}`, { c: 'e', w: 2.4, da: '6 5', o }).ten(r[0] - w[0] * 21, r[1] - w[1] * 21, r[0] - w[0] * 34, r[1] - w[1] * 34, 'e', 2.4, 13, o).chu(r[0] - 18, r[1] + 12, 'Trượt', { a: 'phai', c: 'e', o });
  if (p.g > .01) b.duong(`M${f(i[0])} ${f(i[1])}L${f(a[0] + F)} ${f(a[1])}L${f(e[0])} ${f(e[1])}`, { c: 'mut', w: 1.4, da: '6 5', o: p.g }).ten(a[0], a[1], a[0] + F * p.g, a[1], 'p', 4, 17, .5).chu(a[0] + F + 7, a[1] + 7, '*F*', { c: 'p', o: p.g });
  b.ten(a[0], a[1], a[0] + u[0] * N * p.n, a[1] + u[1] * N * p.n, 'n', 5, 18).ten(a[0], a[1], a[0] + w[0] * V * p.v, a[1] + w[1] * V * p.v, 'v', 5, 18).chu(i[0] + 9, i[1] + 3, '*N*', { c: 'n', o: p.n }).chu(e[0] + 12, e[1] + 9, '*V*', { c: 'v', o: p.v });
}, canh: [
  { ten: 'Cắt rời ra', chu: 'Không có gì giữ thì phần bên trái chạy theo lực {p:*F*}.', buoc: [[1800, { x: 84 }]] },
  { ten: 'Giữ cho khỏi rời ra', chu: 'Lực {n:*N*} vuông góc với mặt cắt giữ cho phần bên trái không rời mặt cắt. {p:*F*} vẫn kéo sang trái, nên phần bên trái chỉ còn một lối đi: trượt chếch lên dọc theo mặt cắt.', buoc: [[900, { x: 0 }], [800, { n: 1 }], [1700, { s: 46 }]] },
  { ten: 'Giữ cho khỏi trượt', chu: 'Lực {v:*V*} dọc theo mặt cắt kéo phần bên trái trở xuống. Có đủ {n:*N*} và {v:*V*} thì phần bên trái đứng yên.', buoc: [[1600, { s: 0, v: 1 }]] },
  { ten: 'Gộp hai lực lại', chu: '{n:*N*} và {v:*V*} gộp lại đúng bằng một lực {p:*F*} kéo ngược về. Vậy {n:*N*} và {v:*V*} là hai thành phần của lực đó.', buoc: [[1300, { g: 1 }]] }] };
/* 1.3: góc giữa N và F, và so chiều dài hai mặt cắt */
const tach = { so: '1.3', chuThich: '(a) Hai thành phần của lực *F*, (b) so hai mặt cắt.', khung: [0, 0, 600, 262], p0: {}, ve(b) {
  const y = 104, H = 52, c = [190, y], u = n(T), v = d(T), F = 92, N = F * cos(T), V = F * sin(T); b.duong(noi(xen(hop(108, 300, y, H), c, T)), { f: 'vat', c: 'ink' }).ten(106, y, 106 - F, y, 'p', 4.5, 17).chu(60, y - 16, '*F*', { a: 'giua', c: 'p' });
  const e = [c[0] + u[0] * N, c[1] + u[1] * N], g = [c[0] + v[0] * V, c[1] + v[1] * V]; b.duong(`M${f(e[0])} ${f(e[1])}L${c[0] + F} ${y}L${f(g[0])} ${f(g[1])}`, { c: 'mut', w: 1.4, da: '6 5' }).ten(c[0], y, c[0] + F, y, 'p', 4, 17, .5).ten(c[0], y, e[0], e[1], 'n', 5, 17).ten(c[0], y, g[0], g[1], 'v', 5, 17).cung(c[0], y, 42, 0, -T, 'ink', 2, 0);
  b.chu(c[0] + 50, y - 11, '*θ*').chu(c[0] + F + 7, y + 7, '*F*', { c: 'p' }).chu(e[0] + 2, e[1] - 9, '*N*', { a: 'giua', c: 'n' }).chu(g[0] + 14, g[1] + 17, '*V*', { a: 'giua', c: 'v' }).chu(160, 246, '(a)', { a: 'giua' });
  const m = [482, y], s = H / v[1] * v[0]; b.hcn(386, y - H, 192, 2 * H, { f: 'vat2' }).duong(`M${m[0]} ${y - H}V${y + H}`, { c: 'mut', w: 3, da: '8 6' }).duong(`M${f(m[0] - s)} ${y - H}L${f(m[0] + s)} ${y + H}`, { c: 'ink', w: 4 }).cung(m[0], y, 28, -90, -90 - T, 'ink', 2, 0).chu(m[0] - 13, y - 36, '*θ*', { a: 'giua' });
  b.chu(m[0] - s, y - H - 14, 'Mặt cắt nghiêng', { a: 'giua' }).chu(m[0], y + H + 28, 'Mặt cắt ngang', { a: 'giua' }).chu(482, 246, '(b)', { a: 'giua' }); } };
/* 1.4: xoay mặt cắt. Ứng suất vẽ thành nhiều mũi tên rải đều trên mặt cắt như ở chương 1, để không lẫn với hai lực N và V */
const xoay = { so: '1.4', chuThich: 'Xoay mặt cắt của thanh có *σ* = 100 MPa.', khung: [0, 0, 600, 262], p0: { t: 0 }, ve(b, p) {
  const c = [292, 134], H = 60, [s, t] = keo(100, p.t), u = n(p.t), v = d(p.t), k = .8; thanh(b, 140, 444, c[1], H, c, p.t); b.ten(138, c[1], 86, c[1], 'p', 4.5, 18).chu(110, c[1] - 16, '*F*', { a: 'giua', c: 'p' });
  const [g1, g2] = mep(140, 444, c[1], H, c, p.t), g = Math.hypot(g2[0] - g1[0], g2[1] - g1[1]), N = 4, tai = (i, a, e = 0) => { const z = (i + .5) * g / N - g / 2 + e; return [c[0] + v[0] * z + u[0] * a, c[1] + v[1] * z + u[1] * a]; };
  for (let i = 0; i < N; i++) b.ten(...tai(i, 0), ...tai(i, k * s), 's', 3.8, 14); for (let i = 0; i < N - 1; i++) b.ten(...tai(i + .5, 9, -k * t / 2), ...tai(i + .5, 9, k * t / 2), 't', 3.8, 13);
  const q = tai(N - 1, k * s + 20), r = tai(N - 1, 0, g / N / 2 + 20); if (s > 5) b.chu(q[0] + 2, q[1] + 8, '*σ*_{θ}', { a: 'giua', c: 's' }); if (t > 5) b.chu(Math.min(r[0] + 14, 476), Math.min(r[1] + 10, 222), '*τ*_{θ}', { a: 'giua', c: 't' });
  if (p.t > 4) b.duong(`M${c[0]} ${c[1] - 88}V${c[1] + 88}`, { c: 'mut', w: 1.6, da: '7 6' }).cung(c[0], c[1], 78, -90, -90 - p.t, 'ink', 2, 0).chu(c[0] - 93 * sin(p.t / 2), c[1] - 93 * cos(p.t / 2) + 2, '*θ*', { a: 'giua' });
}, canh: [{ ten: 'Mặt cắt xoay dần', chu: '{n:*N*} nhỏ dần mà diện tích lớn dần, nên {s:*σ*_{θ}} giảm suốt. {v:*V*} thì lớn dần cùng với diện tích, nên {t:*τ*_{θ}} tăng lên, lớn nhất ở 45°, rồi giảm.', buoc: [[3600, { t: 80 }], [1400, { t: 45 }]], keo: { ten: 'Kéo để xoay mặt cắt', k: 't', min: 0, max: 88, buoc: 1, so: p => { const [s, t] = keo(100, p.t); return `<span>*θ* = ${Math.round(p.t)}°</span><span>{s:*σ*_{θ} = ${Math.round(s)}}</span><span>{t:*τ*_{θ} = ${Math.round(t)}}</span>`; } } }] };
const nham = sai => b => { const y = 70, H = 40, c = [150, y], v = d(30), s = H / v[1] * v[0]; b.duong(noi(xen(hop(20, 280, y, H), c, 30)), { f: 'vat', c: 'ink' }); sai ? b.duong(`M${c[0]} ${y - H - 6}V${y + H + 6}`, { c: 'p', w: 5 }).chu(196, y + 7, '400 mm²', { c: 'p' }) : b.duong(`M${f(c[0] - s)} ${y - H}L${f(c[0] + s)} ${y + H}`, { c: 'dung', w: 6 }).chu(196, y + 7, '462 mm²', { c: 'dung' }); };
HK.bai['tr2005-c7-b1'] = { mon: 'tr2005', ten: 'Cắt nghiêng một thanh bị kéo', phut: 7, khoi: [
  'Kéo một thanh thép mềm tới lúc thép bắt đầu chảy thì trên mặt thanh hiện ra những vệt xiên.', { hinh: vet },
  'Thanh hỏng theo mặt nghiêng, nên chỉ biết ứng suất trên mặt cắt ngang thì chưa đủ. Cả chương trả lời một câu hỏi: tại một điểm, mặt cắt nào bị kéo và bị cắt mạnh nhất, và vật liệu đã hỏng chưa.',
  { h: 'Trên mặt cắt nghiêng có những lực nào' }, 'Cắt thanh theo một mặt nghiêng rồi giữ lại phần bên trái. Cái gì giữ cho phần này đứng yên?', { hinh: giu },
  'Cắt ngang thanh như ở chương 1 thì phần bên trái chỉ rời ra chứ không trượt, nên trên mặt cắt ngang chỉ có {n:*N*}.',
  { h: 'Mỗi thành phần lớn bao nhiêu' }, 'Gọi *θ* là góc mà mặt cắt đã xoay so với mặt cắt ngang.', { hinh: tach },
  { ds: ['Mặt cắt xoay *θ* thì {n:*N*} cũng xoay *θ*, nên {n:*N*} = *F* cos *θ*, {v:*V*} = *F* sin *θ*.', 'Mặt cắt nghiêng dài hơn mặt cắt ngang, nên có diện tích lớn hơn: *A*/cos *θ*, với *A* là diện tích mặt cắt ngang.'] },
  'Chia {n:*N*} và {v:*V*} cho diện tích của mặt cắt nghiêng thì được ứng suất trên mặt cắt đó:',
  { ct: '{s:*σ*_{θ}} = [[*F* cos *θ*|*A*/cos *θ*]] = *σ* cos² *θ*, {t:*τ*_{θ}} = [[*F* sin *θ*|*A*/cos *θ*]] = *σ* sin *θ* cos *θ*', khi: ['*σ* = *F*/*A*: ứng suất pháp trên mặt cắt ngang (MPa).', '{s:*σ*_{θ}}, {t:*τ*_{θ}}: ứng suất pháp và ứng suất cắt trên mặt cắt xoay góc *θ* (MPa).', 'Dùng cho thanh chỉ bị kéo hoặc bị nén dọc trục. Bị nén thì *σ* âm.'] },
  { hinh: xoay }, 'Thép mềm yếu khi bị trượt, nên các vệt xiên nằm theo mặt cắt có {t:*τ*_{θ}} lớn nhất, nghiêng khoảng 45°.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Thanh thép có diện tích mặt cắt ngang 400 mm², bị kéo bằng lực {p:40 kN}. Tính ứng suất pháp và ứng suất cắt trên mặt cắt đã xoay 30°.',
  { mau: [['Ứng suất trên mặt cắt ngang', '*σ* = [[40 000|400]] = 100 MPa', 'Lấy lực kéo chia cho diện tích mặt cắt ngang.'], ['Ứng suất pháp trên mặt cắt nghiêng', '*σ*_{30} = 100 · cos² 30° = 75 MPa', 'Một lần cos vì {n:*N*} chỉ là một phần của {p:*F*}, một lần cos vì diện tích lớn hơn.'], ['Ứng suất cắt trên mặt cắt nghiêng', '*τ*_{30} = 100 · sin 30° · cos 30° = 43.3 MPa', 'Lấy sin vì {v:*V*} = *F* sin *θ*, lấy cos vì diện tích lớn hơn.']] },
  { h: 'Chỗ dễ nhầm' }, 'Thành phần vuông góc với mặt cắt là *N* = 40 · cos 30° = 34.6 kN. Chia lực này cho diện tích nào?', { doi: [{ khung: [0, 0, 340, 136], hinh: nham(0), t: 'Chia cho diện tích của chính mặt cắt nghiêng, 400/cos 30° = 462 mm², ra 75 MPa.' }, { khung: [0, 0, 340, 136], hinh: nham(1), t: 'Chia cho 400 mm² của mặt cắt ngang, ra 86.6 MPa. Diện tích này không phải của mặt cắt đang xét.' }] },
  { h: 'Luyện tập' }, { cau: 'c7-b1' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c7', ct: '{s:*σ*_{θ}} = *σ* cos² *θ*, {t:*τ*_{θ}} = *σ* sin *θ* cos *θ*', khi: ['*σ*: ứng suất trên mặt cắt ngang của thanh bị kéo (MPa). *θ*: góc mặt cắt đã xoay so với mặt cắt ngang.', 'Chỉ dùng cho thanh bị kéo hoặc bị nén dọc trục. *τ*_{θ} lớn nhất bằng *σ*/2, ở mặt cắt xoay 45°.'] });
})();
