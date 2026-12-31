(() => {
const { cos, sin, n, d, thanh, truc, keo, chieu, vet } = HK.c7, f = HK.f, TT = ['*σ*_{θ}', '*τ*_{θ}'];
/* 2.1: hai vật liệu hỏng ở hai mặt cắt khác nhau. k: lực kéo, g: gang đứt, v: vệt xiên trên thép */
const hong = { so: '2.1', chuThich: 'Thanh gang và thanh thép mềm bị kéo.', khung: [0, 0, 600, 228], p0: { k: 0, g: 0, k2: 0, v: 0 }, ve(b, p) {
  const H = 27, luc = (x1, x2, y, k) => { b.ten(x1 - 2, y, x1 - 2 - 54 * k, y, 'p', 4.5, 18).ten(x2 + 2, y, x2 + 2 + 54 * k, y, 'p', 4.5, 18); if (k > .3) b.chu(x1 - 30, y - 15, '*F*', { a: 'giua', c: 'p' }).chu(x2 + 30, y - 15, '*F*', { a: 'giua', c: 'p' }); };
  const h = 20 * p.g, x1 = 140 - h, x2 = 460 + h, y = 48, R = [0, 5, -3, 4, -4, 2, 0]; if (p.g < .02) b.hcn(x1, y - H, x2 - x1, 2 * H); else [[-1, x1], [1, x2]].forEach(([e, x]) => { const P = R.map((r, i) => `${f(300 + e * h + r)} ${f(y - H + 2 * H * i / 6)}`); b.duong(`M${f(x)} ${y - H}L${P.join('L')}L${f(x)} ${y + H}Z`, { f: 'vat', c: 'ink' }); });
  luc(x1, x2, y, p.k * (1 - p.g)); b.chu(300, y + H + 25, 'Gang', { a: 'giua' });
  const z = 160, a1 = 140 - 9 * p.v, a2 = 460 + 9 * p.v; b.hcn(a1, z - H, a2 - a1, 2 * H); vet(b, a1, a2, z, H, p.v); luc(a1, a2, z, p.k2); b.chu(300, z + H + 25, 'Thép mềm', { a: 'giua' });
}, canh: [
  { ten: 'Kéo thanh gang tới khi hỏng', chu: 'Gang đứt ở mặt cắt ngang.', buoc: [[1300, { k: 1 }], [900, { g: 1 }]] },
  { ten: 'Kéo thanh thép mềm tới khi hỏng', chu: 'Thép mềm chảy theo những mặt cắt nghiêng khoảng 45°.', buoc: [[1300, { k2: 1 }], [1700, { v: 1 }]] }] };
/* 2.2: bên trái là mặt cắt đang xoay, bên phải là chấm của mặt cắt đó. Hai bên cùng tỉ lệ nên mũi tên dài đúng bằng đoạn đường tới chấm.
   Góc đi từ −90° tới 90° để phần được giữ lại luôn là phần bên trái. k: mũi tên của mặt cắt ngang lớn dần; a, b: chấm đã đi tới góc lớn nhất và nhỏ nhất nào */
const X0 = 366, Y0 = 128, K = 1.3, S = 100;
const ghi = { so: '2.2', chuThich: 'Mỗi mặt cắt của thanh ứng với một chấm.', khung: [0, 0, 600, 256], p0: { k: 0, t: 0, a: 0, b: 0 }, ve(b, p) {
  const c = [170, Y0], [s, t] = keo(S * p.k, p.t), u = n(p.t), v = d(p.t), dat = (w, l) => [c[0] + w[0] * l, c[1] + w[1] * l], q = Math.min(1, Math.abs(cos(p.t)) * 4), g = Math.max(-16, Math.min(16, p.t / 2));
  thanh(b, 80, 260, Y0, 42, c, p.t); b.ten(78, Y0, 34, Y0, 'p', 4.5, 17, q).chu(56, Y0 - 16, '*F*', { a: 'giua', c: 'p', o: q });
  if (Math.abs(p.t) > 3) b.duong(`M${c[0]} ${Y0 - 72}V${Y0 + 72}`, { c: 'mut', w: 1.6, da: '7 6' }).cung(c[0], Y0, 64, -90, -90 - p.t, 'ink', 2, 0).chu(c[0] - 80 * sin(g), Y0 - 80 * cos(g) + 6, '*θ*', { a: 'giua' });
  const A = dat(u, K * s), B = dat(v, K * t), i = dat(u, K * s + 18), e = dat(v, K * t + 18 * Math.sign(t)); b.ten(...c, ...A, 's', 5, 17).ten(...c, ...B, 't', 5, 17); if (s > 12) b.chu(i[0], i[1] + 7, TT[0], { a: 'giua', c: 's' }); if (Math.abs(t) > 8) b.chu(e[0] + 16 * Math.max(0, 1 - Math.abs(p.t) / 40), e[1] + 9, TT[1], { a: 'giua', c: 't' });
  if (Math.abs(t) > 6) chieu(b, 110, Y0, 15, t, Math.min(1, Math.abs(t) / 30));
  truc(b, X0, Y0, { x2: 540, y1: 34, y2: 220, ten: TT }); b.duong(`M${X0 + K * S} ${Y0 - 5}v10`, { c: 'ink', w: 2 }).chu(X0 + K * S + 10, Y0 + 28, '100', { c: 's' }).chu(X0 - 9, Y0 + 26, '0', { a: 'phai' });
  const P = []; for (let j = 0; j <= 90; j++) { const [x, y] = keo(S, p.b + (p.a - p.b) * j / 90); P.push(`${f(X0 + K * x)} ${f(Y0 - K * y)}`); } if (p.a - p.b > .5) b.duong('M' + P.join('L'), { c: 'ink', w: 3 });
  const x = X0 + K * s, y = Y0 - K * t; b.duong(`M${X0} ${Y0}H${f(x)}`, { c: 's', w: 5 }).duong(`M${f(x)} ${Y0}V${f(y)}`, { c: 't', w: 5 }); if (p.k > .02) b.tron(x, y, 7, { f: 'ink', c: 'bg', w: 1.6 });
}, canh: [
  { ten: 'Mặt cắt ngang', chu: 'Mặt cắt ngang có {s:*σ*_{θ} = 100 MPa}, {t:*τ*_{θ} = 0}, nên chấm nằm trên trục ngang, cách gốc 100.', buoc: [[1500, { k: 1 }]] },
  { ten: 'Mặt cắt xoay 30°', chu: 'Từ gốc đi ngang một đoạn {s:*σ*_{θ}}. Xét riêng {t:*τ*_{θ}} thì phần bên trái có xu hướng quay xuôi chiều kim đồng hồ, nên đi **lên** một đoạn {t:*τ*_{θ}} là tới chấm.', buoc: [[2200, { t: 30, a: 30 }]] },
  { ten: 'Xoay tới 90°', chu: '{t:*τ*_{θ}} tăng tới 45° rồi giảm, {s:*σ*_{θ}} giảm suốt. Tới 90° thì cả hai bằng 0, nên chấm về tới gốc.', buoc: [[3000, { t: 90, a: 90 }]] },
  { ten: 'Xoay theo chiều kia', chu: '{t:*τ*_{θ}} đổi chiều, phần bên trái có xu hướng quay ngược chiều kim đồng hồ, nên chấm đi **xuống** phía dưới trục ngang. Vết của chấm khép kín một đường tròn.', buoc: [[1100, { t: 0 }], [3000, { t: -90, b: -90 }], [1300, { t: -45 }]], keo: { ten: 'Kéo để xoay mặt cắt', k: 't', min: -90, max: 90, buoc: 1, so: p => { const [s, t] = keo(S, p.t), z = v => (Math.round(v) < 0 ? '−' : '') + Math.abs(Math.round(v)); return `<span>*θ* = ${z(p.t)}°</span><span>{s:*σ*_{θ} = ${z(s)}}</span><span>{t:*τ*_{θ} = ${z(t)}}</span>`; } } }] };
/* 2.3: ba mặt cắt nguy hiểm */
const ba = { so: '2.3', chuThich: 'Ba mặt cắt của cùng một thanh và ba chấm.', khung: [0, 0, 600, 330], p0: {}, ve(b) {
  const x0 = 120, y0 = 165, R = 92, C = x0 + R; truc(b, x0, y0, { x2: 352, y1: 40, y2: 290, ten: TT }); b.tron(C, y0, R, { f: 'none', c: 'ink', w: 2.4 });
  [[0, C + R, y0, 500, 206, '0°'], [45, C, y0 - R, 440, 52, '45°'], [-45, C, y0 + R, 440, 296, '−45°']].forEach(([t, x, y, u, v, ten]) => { const w = u - 64, l = Math.hypot(w - x, v - y); b.duong(`M${f(x + (w - x) / l * 11)} ${f(y + (v - y) / l * 11)}L${w} ${v}`, { c: 'mut', w: 1.4, da: '5 5' }); thanh(b, u - 58, u + 58, v, 22, [u, v], t, { mo: .7 }); b.tron(x, y, 7, { f: 'ink', c: 'none' }).chu(u, v - 30, ten, { a: 'giua' }); }); } };
/* đúng: chiều cao của chấm cao nhất là bán kính; nhầm: lấy cả đường kính */
const nham = sai => b => { const x0 = 70, y = 104, R = 74, x = x0 + R, m = sai ? 'p' : 'dung'; truc(b, x0, y, { x2: 252, y1: 14, y2: 190, ten: TT }); b.tron(x, y, R, { f: 'none', c: 'ink' }).duong(sai ? `M${x0} ${y}H${x + R}` : `M${x} ${y - R}V${y}`, { c: m, w: 6 }); sai ? b.chu(x, y + 28, '100', { a: 'giua', c: m }).tron(x + R, y, 6, { f: 'ink', c: 'none' }) : b.chu(x + 10, y - R / 2 + 6, '50', { c: m }).tron(x, y - R, 6, { f: 'ink', c: 'none' }); };
/* 2.4: góc tại chấm luôn vuông */
const vuong = { so: '2.4', chuThich: '*O* là gốc, *P* là chấm của mặt cắt xoay *θ*, *D* là chấm của mặt cắt ngang.', khung: [0, 0, 600, 250], p0: {}, ve(b) {
  const x0 = 170, y = 126, R = 104, x = x0 + R, t = 32, l = 2 * R * cos(t), P = [x0 + l * cos(t), y - l * sin(t)], D = [x0 + 2 * R, y], a = [-cos(t), sin(t)], e = [sin(t), cos(t)]; truc(b, x0, y, { x2: 430, y1: 12, y2: 240, ten: TT }); b.tron(x, y, R, { f: 'none', c: 'ink', w: 2.2 }).duong(`M${x0} ${y}L${f(P[0])} ${f(P[1])}L${D[0]} ${y}`, { c: 'e', w: 3 }).cung(x0, y, 46, 0, -t, 'ink', 2, 0).chu(x0 + 54, y - 9, '*θ*');
  b.duong(`M${f(P[0] + a[0] * 14)} ${f(P[1] + a[1] * 14)}L${f(P[0] + a[0] * 14 + e[0] * 14)} ${f(P[1] + a[1] * 14 + e[1] * 14)}L${f(P[0] + e[0] * 14)} ${f(P[1] + e[1] * 14)}`, { c: 'ink', w: 2 }).tron(x0, y, 5, { f: 'ink', c: 'none' }).tron(P[0], P[1], 6, { f: 'ink', c: 'none' }).tron(D[0], y, 6, { f: 'ink', c: 'none' }).chu(x0 - 12, y + 26, '*O*', { a: 'phai' }).chu(P[0] + 10, P[1] - 8, '*P*').chu(D[0] + 8, y + 28, '*D*'); } };
HK.bai['tr2005-c7-b2'] = { mon: 'tr2005', ten: 'Vòng tròn Mohr', phut: 6, khoi: [
  'Kéo một thanh gang và một thanh thép mềm cho tới khi hỏng. Hai thanh hỏng ở hai mặt cắt khác nhau.', { hinh: hong },
  'Vậy xem một mặt cắt thì chưa đủ để biết thanh có hỏng hay không. Ta cần xem hết mọi mặt cắt nghiêng của thanh.',
  { h: 'Ghi mỗi mặt cắt thành một chấm' }, 'Mỗi mặt cắt có hai số {s:*σ*_{θ}} và {t:*τ*_{θ}}. Ta ghi hai số đó thành một chấm: đi ngang là {s:*σ*_{θ}}, đi lên hoặc đi xuống là {t:*τ*_{θ}}. Thanh dưới đây có *σ* = 100 MPa trên mặt cắt ngang.', { hinh: ghi },
  'Đường tròn này gọi là **vòng tròn Mohr**. Mỗi chấm trên vòng tròn là một mặt cắt của thanh. Cách ghi chấm dùng chung cho cả chương:',
  { ds: ['Bị kéo thì chấm nằm bên phải gốc, bị nén thì nằm bên trái gốc.', 'Xét riêng {t:*τ*_{θ}}: phần đang xét có xu hướng quay xuôi chiều kim đồng hồ thì chấm nằm phía trên trục ngang, quay ngược thì nằm phía dưới.', '*θ* dương khi mặt cắt xoay ngược chiều kim đồng hồ.'] },
  { h: 'Mặt cắt nào nguy hiểm' }, 'Trở lại thanh gang và thanh thép mềm ở đầu bài.', { hinh: ba },
  { ds: ['Chấm ngoài cùng bên phải là mặt cắt ngang, có {s:*σ*_{θ}} lớn nhất. Gang yếu khi bị kéo, nên đứt ở mặt cắt này.', 'Chấm cao nhất và chấm thấp nhất là mặt cắt xoay 45° và −45°, có độ lớn của {t:*τ*_{θ}} lớn nhất. Thép mềm yếu khi bị trượt, nên chảy theo hai mặt cắt này.'] },
  'Chấm cao nhất cách trục ngang một bán kính, nên ứng suất cắt lớn nhất trong thanh là:',
  { ct: '{t:*τ*_{max}} = *R* = [[*σ*|2]]', khi: ['*R*: bán kính vòng tròn (MPa). *σ*: ứng suất pháp trên mặt cắt ngang (MPa).', 'Dùng cho thanh chỉ bị kéo hoặc bị nén dọc trục. Bị nén thì lấy độ lớn của *σ*.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Thanh thép có diện tích mặt cắt ngang 400 mm², bị kéo bằng lực {p:40 kN}. Ứng suất cắt cho phép của thép là 60 MPa. Thanh có chịu được không, và chịu được lực kéo tới bao nhiêu?',
  { mau: [['Ứng suất trên mặt cắt ngang', '*σ* = [[40 000|400]] = 100 MPa', 'Vòng tròn Mohr của thanh đi từ 0 tới 100 MPa trên trục ngang.'], ['Ứng suất cắt lớn nhất', '*τ*_{max} = [[100|2]] = 50 MPa', 'Bằng bán kính vòng tròn. 50 MPa nhỏ hơn 60 MPa nên thanh chịu được.'], ['Lực kéo lớn nhất', '*σ* = 2 · 60 = 120 MPa, *F* = 120 · 400 = 48 000 N = 48 kN', 'Bán kính lên tới 60 MPa thì đường kính, tức là *σ*, lên tới 120 MPa.']] },
  { h: 'Chỗ dễ nhầm' }, 'Vòng tròn đi từ 0 tới 100 MPa. Ứng suất cắt lớn nhất bằng bao nhiêu?', { doi: [{ khung: [30, 0, 300, 196], hinh: nham(0), t: 'Đo từ trục ngang lên chấm cao nhất, bằng bán kính, là 50 MPa.' }, { khung: [30, 0, 300, 196], hinh: nham(1), t: 'Lấy cả đường kính là 100 MPa. Số này là ứng suất pháp trên mặt cắt ngang.' }] },
  { them: 'Vì sao các chấm nằm trên một đường tròn?', nd: ['Trên mặt cắt xoay *θ*, lực {p:*F*} chia cho diện tích *A*/cos *θ* thì được *σ* cos *θ*. {s:*σ*_{θ}} và {t:*τ*_{θ}} là hai thành phần của số đó, nên đoạn nối gốc với chấm dài *σ* cos *θ* và nghiêng góc *θ*.', { hinh: vuong }, '*OD* = *σ* và *OP* = *OD* cos *θ*, nên *P* là chân đường vuông góc hạ từ *D* xuống *OP*. Góc *OPD* luôn bằng 90°, vì vậy *P* luôn nằm trên đường tròn đường kính *OD*.'] },
  { h: 'Luyện tập' }, { cau: 'c7-b2' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c7', ct: '{t:*τ*_{max}} = [[*σ*|2]]', khi: ['Ứng suất cắt lớn nhất trong thanh chỉ bị kéo hoặc bị nén dọc trục, bằng bán kính vòng tròn Mohr. Nằm trên mặt cắt xoay 45° và −45°.', '*σ*: ứng suất pháp trên mặt cắt ngang (MPa).'] });
})();
