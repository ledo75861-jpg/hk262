(() => {
const { o, truc } = HK.c7, { K, diem, tru, mat, tuong, mom } = HK.c4, f = HK.f, R0 = Math.PI / 180;
/* trục cong xuống u px ở đầu tự do và bị vặn w độ; puli gắn ở đầu trục, dây quấn puli kéo xuống ở phía trước */
const X1 = 96, X2 = 386, Y = 96, R = 21, RP = 62;
const cong = u => x => { const s = Math.max(0, (x - X1) / (X2 - X1)); return Y + u * s * s * (3 - s) / 2; };
const khoi = (b, u, w, o = {}) => { const y = cong(u), n = 40, T = [], D = []; for (let i = 0; i <= n; i++) { const x = X1 + (X2 - X1) * i / n; T.push(`${f(x)} ${f(y(x) - R)}`); D.unshift(`${f(x)} ${f(y(x) + R)}`); }
  tuong(b, X1, Y, 58, 58); b.duong(`M${T.join('L')}L${D.join('L')}A${f(K * R)} ${R} 0 0 1 ${X1} ${Y - R}Z`, { f: 'vat', c: 'ink' });
  for (const g of [70, 20, -30]) { const P = []; for (let i = 0; i <= n; i++) { const x = X1 + (X2 - X1) * i / n, a = g - w * i / n; if (Math.cos(a * R0) < -.02) break; const q = diem(x, y(x), R, a); P.push(`${f(q[0])} ${f(q[1])}`); } b.duong('M' + P.join('L'), { c: 'mut', w: 1.6 }); }
  const c = y(X2); tru(b, X2 - 11, X2 + 11, c, RP, { f: 'vat2', fm: 'vat2' }); const a0 = diem(X2 + 11, c, RP - 4, 90 - w), a1 = diem(X2 + 11, c, 8, 90 - w); b.duong(`M${f(a1[0])} ${f(a1[1])}L${f(a0[0])} ${f(a0[1])}`, { c: 'e', w: 4 }).tron(X2 + 11, c, 5, { f: 'ink', c: 'none' }); return c; };
const ca = { so: '8.1', chuThich: 'Dây quấn quanh puli ở đầu trục.', khung: [0, 0, 600, 290], p0: { u: 0, w: 0, k: 0 }, ve(b, p) {
  const c = khoi(b, 26 * p.u, 60 * p.w), x = X2 - K * RP; b.duong(`M${f(x)} ${f(c)}V${f(c + 86)}`, { c: 'mut', w: 3 }).ten(x, c + 86, x, c + 86 + 62 * p.k, 'p', 4.5, 18); if (p.k > .3) b.chu(x + 13, c + 134, '*P*', { c: 'p' });
}, canh: [
  { ten: 'Trục bị uốn', chu: 'Dây kéo đầu trục xuống nên trục cong xuống, bị uốn mạnh nhất ở tường.', buoc: [[1700, { u: 1, k: 1 }]] },
  { ten: 'Trục còn bị xoắn', chu: 'Dây kéo ở vành puli, cách tâm trục một đoạn bằng bán kính puli, nên còn vặn trục. Cả trục bị xoắn như nhau.', buoc: [[1700, { w: 1 }]] }] };
const diemA = { so: '8.2', chuThich: 'Điểm *A* ở mép trên của trục, cạnh tường.', khung: [0, 0, 600, 250], p0: {}, ve(b) {
  const y = 134, R = 34, x1 = 84, x2 = 250; tuong(b, x1, y, 72, 72); tru(b, x1, x2, y, R); const G = [[116, 88], [134, 88], [134, 48], [116, 48]].map(([x, g]) => diem(x, y, R, g)); b.duong('M' + G.map(q => `${f(q[0])} ${f(q[1])}`).join('L') + 'Z', { f: 'vat2', c: 'ink', w: 2 }).chu(124, y - R - 10, '*A*', { a: 'giua' }).duong(`M${f(G[1][0])} ${f(G[1][1])}L372 84M${f(G[2][0])} ${f(G[2][1])}L372 164`, { c: 'mut', w: 1.2, da: '5 5' });
  o(b, 412, 124, 40, 0, 52, 0, -30, 1, { nh: ['*σ*', '', '*τ*'], w: 4.5 }); b.chu(412, 236, 'Nhìn từ trên xuống', { a: 'giua' }); } };
/* 8.3: vòng tròn của điểm chỉ có một σ và một τ */
const vong = { so: '8.3', chuThich: 'Vòng tròn Mohr của điểm *A*.', khung: [0, 0, 600, 282], p0: {}, ve(b) {
  const x0 = 196, y = 122, C = x0 + 80, R = 100, X = [x0 + 160, y - 60]; truc(b, x0, y, { x1: x0 - 44, x2: 432, y1: 8, y2: 236 }); b.tron(C, y, R, { f: 'none', c: 'ink', w: 2.4 }).duong(`M${C} ${y}H${X[0]}`, { c: 's', w: 5 }).duong(`M${X[0]} ${y}V${X[1]}`, { c: 't', w: 5 }).duong(`M${C} ${y}L${X[0]} ${X[1]}`, { c: 'ink', w: 4 }).tron(C, y, 5, { f: 'ink', c: 'none' }).tron(...X, 7, { f: 'ink', c: 'none' });
  b.chu(C + 38, y + 28, '*σ*/2', { a: 'giua', c: 's' }).chi(X[0] + 58, y - 52, X[0] + 6, y - 30, '*τ*', { dx: 6 }).chu(C + 28, y - 34, '*R*', { a: 'giua' }).kt(C - R, C + R, 262, '*σ*_{tđ}', { g: 26, doc: 130 }); } };
/* 8.4: hai nhánh đai dời về tâm trục */
const dai2 = { so: '8.4', chuThich: '(a) Hai nhánh đai kéo puli, (b) hai lực đã dời về tâm trục.', khung: [0, 0, 600, 268], p0: {}, ve(b) {
  const y = 86, r = 64; [[150, '(a)'], [430, '(b)']].forEach(([x, t], i) => { b.tron(x, y, r, { f: 'vat2' }).tron(x, y, 11); b.chu(x, 256, t, { a: 'giua' }); if (!i) b.ten(x - r, y, x - r, y + 124, 'p', 4.5, 18).ten(x + r, y, x + r, y + 72, 'p', 4.5, 18).chu(x - r - 12, y + 112, '*F*_{1}', { a: 'phai', c: 'p' }).chu(x + r + 12, y + 64, '*F*_{2}', { c: 'p' }).ten(x, y, x + 45, y - 45, 'mut', 1.6, 10).chu(x + 10, y - 30, '*r*', { a: 'giua' });
    else b.ten(x, y, x, y + 140, 'p', 4.5, 18).chu(x + 14, y + 134, '*F*_{1} + *F*_{2}', { c: 'p' }).cung(x, y, 40, -20, -220, 'm', 4.5, 17).chu(x + r + 10, y - 30, '*T*', { c: 'm' }); }); } };
const nham = sai => b => { const x = 26, y = sai ? 84 : 58, k = 1.9, A = 79.6 * k, T = 59.7 * k; sai ? b.duong(`M${x} ${y}h${f(A)}`, { c: 's', w: 8 }).duong(`M${f(x + A)} ${y}h${f(29.8 * k)}`, { c: 't', w: 8 }).chu(x + 104, y + 34, '109', { a: 'giua', c: 'p' }) : b.duong(`M${x} ${y + 78}h${f(A)}`, { c: 's', w: 6 }).duong(`M${f(x + A)} ${y + 78}v${f(-T)}`, { c: 't', w: 6 }).duong(`M${x} ${y + 78}L${f(x + A)} ${f(y + 78 - T)}`, { c: 'dung', w: 5 }).chu(x + 40, y + 14, '99.5', { a: 'giua', c: 'dung' }).chu(x + A / 2, y + 102, '*σ*', { a: 'giua', c: 's' }).chu(x + A + 10, y + 36, '2*τ*', { c: 't' }); if (sai) b.chu(x + A / 2, y - 14, '*σ*', { a: 'giua', c: 's' }).chu(x + A + 28, y - 14, '*τ*', { a: 'giua', c: 't' }); };
HK.bai['tr2005-c7-b8'] = { mon: 'tr2005', ten: 'Trục vừa bị uốn vừa bị xoắn', phut: 8, khoi: [
  'Quấn dây quanh một puli gắn ở đầu trục rồi kéo dây xuống. Trục vừa cong xuống, vừa bị vặn.', { hinh: ca },
  { h: 'Điểm nguy hiểm nhất' }, 'Uốn mạnh nhất ở tường. Trục cong xuống nên mép trên bị kéo, mép dưới bị nén, lớn bằng nhau. Còn xoắn thì mạnh nhất ở mọi điểm trên mặt trục. Vậy điểm *A* ở mép trên, cạnh tường, chịu cả hai.', { hinh: diemA },
  { ct: '{s:*σ*} = [[*Mc*|*I*]], {t:*τ*} = [[*Tc*|*J*]]', khi: ['*c*: bán kính trục (mm). *J* = π*d*⁴/32, *I* = π*d*⁴/64 cho trục tròn đặc.', 'Lực cắt *V* không gây ứng suất ở mép trên và mép dưới, nên bỏ qua tại *A*.'] },
  { h: 'Dùng chuẩn bền' }, 'Ô vuông ở *A* chỉ có một {s:*σ*} và một {t:*τ*}, còn *σ*_{y} = 0. Vì vậy tâm vòng tròn Mohr nằm ở {s:*σ*}/2, và cạnh ngang của tam giác cũng dài {s:*σ*}/2.', { hinh: vong }, 'Lần này {t:*τ*} trên mặt bên phải hướng xuống nên chấm nằm phía trên. Nằm trên hay nằm dưới thì bán kính cũng như nhau.',
  'Chuẩn Tresca lấy cả đường kính: *σ*_{tđ} = 2*R* = 2#{*σ*²/4 + *τ*²}. Đưa số 2 vào trong căn thì thành nhân 4:',
  { ct: '*σ*_{tđ} = #{*σ*² + 4*τ*²}', khi: ['Chuẩn Tresca.'] }, 'Thế *σ*_{1}, *σ*_{2} của vòng tròn này vào chuẩn von Mises rồi rút gọn thì được:', { ct: '*σ*_{tđ} = #{*σ*² + 3*τ*²}', khi: ['Chuẩn von Mises.', 'Hai công thức này dùng khi *σ*_{y} = 0: trục, dầm, thanh bị kéo và xoắn.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Trục đặc đường kính 40 mm, dài 200 mm từ tường tới puli. Bán kính puli 150 mm, dây kéo {p:*P* = 2.5 kN}. Thép có *σ*_{Y} = 240 MPa. Tính hệ số an toàn theo chuẩn Tresca.',
  { mau: [['Mô men uốn và mô men xoắn', '*M* = 2.5 · 200 = 500 N·m, *T* = 2.5 · 150 = 375 N·m', 'Uốn lấy khoảng cách dọc trục tới tường, xoắn lấy bán kính puli. kN nhân mm ra N·m.'], ['Ứng suất do uốn', '*I* = [[π · 40⁴|64]] = 125 664 mm⁴, *σ* = [[500 000 · 20|125 664]] = 79.6 MPa', 'Điểm *A* cách trục trung hòa 20 mm.'], ['Ứng suất do xoắn', '*J* = 2 · 125 664 = 251 327 mm⁴, *τ* = [[375 000 · 20|251 327]] = 29.8 MPa', '*J* của mặt cắt tròn gấp đôi *I*.'], ['Chuẩn Tresca', '*σ*_{tđ} = #{79.6² + 4 · 29.8²} = 99.5 MPa, F.S. = [[240|99.5]] = 2.41', 'Bấm liền trong máy, không dùng số đã làm tròn. Hệ số an toàn lớn hơn 1 nên trục chưa chảy.']] },
  { h: 'Puli có hai nhánh đai' }, 'Đai vòng qua puli có hai nhánh cùng kéo xuống, nhánh căng hơn là {p:*F*_{1}}.', { hinh: dai2 },
  { ct: '{p:*P*} = {p:*F*_{1}} + {p:*F*_{2}}, {m:*T*} = ( {p:*F*_{1}} − {p:*F*_{2}} ) · *r*', khi: ['*P*: lực uốn trục, đặt ở puli. Hai nhánh cùng kéo xuống nên cộng lại.', '*T*: mô men xoắn. Hai nhánh nằm ở hai bên tâm trục, vặn ngược chiều nhau nên trừ đi.', 'Trục đặt trên hai ổ đỡ thì tính *M* như dầm trên hai gối. Chỉ đoạn trục từ puli tới máy bị xoắn.'] },
  { h: 'Tìm đường kính trục' }, 'Chưa biết *d* thì chưa có số cho *σ* và *τ*. Viết hai ứng suất theo *d* rồi thế vào công thức *σ*_{tđ} của chuẩn Tresca.',
  { ct: '{s:*σ*} = [[32 · {m:*M*}|π · *d*³]], {t:*τ*} = [[16 · {m:*T*}|π · *d*³]]', khi: ['Thế *c* = *d*/2, *I* = π*d*⁴/64, *J* = π*d*⁴/32 vào hai công thức ở đầu bài.'] },
  { ct: '*d*³ = [[32 · #{*M*² + *T*²}|π · *σ*_{tđ}]], *σ*_{tđ} = [[*σ*_{Y}|F.S.]]', khi: ['Trục tròn đặc, chuẩn Tresca. 2*τ* cũng bằng 32 · *T*/(π · *d*³), nên hai số có chung 32/(π · *d*³) và rút ra ngoài căn được.'] },
  'Trục ở bài mẫu mà cần F.S. = 3 thì *σ*_{tđ} = 240/3 = 80 MPa, #{500² + 375²} = 625 N·m, *d*³ = 32 · 625 000/(π · 80) = 79 577 mm³, *d* = 43 mm.',
  { h: 'Chỗ dễ nhầm' }, 'Gộp *σ* = 79.6 MPa và *τ* = 29.8 MPa thế nào?', { doi: [{ khung: [0, 0, 300, 176], hinh: nham(0), t: 'Gộp bằng chuẩn bền, ra 99.5 MPa.' }, { khung: [0, 0, 300, 176], hinh: nham(1), t: 'Cộng thẳng ra 109 MPa. Ứng suất pháp và ứng suất cắt khác phương nên không cộng thẳng được.' }] },
  { h: 'Luyện tập' }, { cau: 'c7-b8' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c7', ct: '*σ*_{tđ} = #{*σ*² + 4*τ*²}', khi: ['Chuẩn Tresca khi chỉ có một *σ* và một *τ*, như trục vừa bị uốn vừa bị xoắn.'] }, { mon: 'tr2005', chuong: 'c7', ct: '*σ*_{tđ} = #{*σ*² + 3*τ*²}', khi: ['Chuẩn von Mises, cùng điều kiện như trên.'] },
  { mon: 'tr2005', chuong: 'c7', ct: '*d*³ = [[32 · #{*M*² + *T*²}|π · *σ*_{tđ}]], *σ*_{tđ} = [[*σ*_{Y}|F.S.]]', khi: ['Đường kính nhỏ nhất của trục tròn đặc vừa bị uốn vừa bị xoắn, theo chuẩn Tresca. *M*, *T* tính bằng N·mm.'] },
  { mon: 'tr2005', chuong: 'c7', ct: '*I* = [[π*d*⁴|64]], *J* = [[π*d*⁴|32]]', khi: ['Mặt cắt tròn đặc. *I* dùng khi uốn, *J* dùng khi xoắn.'] });
})();
