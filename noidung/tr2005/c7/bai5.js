(() => {
const { cos, sin, truc, o, mat, chieu } = HK.c7, { tru, vanh, mom } = HK.c4, f = HK.f, SX = 80, SY = 0, T0 = 30;
/* 5.1: trục vừa bị kéo vừa bị xoắn, và ô vuông trên mặt trục */
const de = { so: '5.1', chuThich: 'Trục vừa bị kéo vừa bị xoắn, và ô vuông trên mặt trục (MPa).', khung: [0, 0, 600, 214], p0: {}, ve(b) {
  const y = 104, R = 40, x1 = 100, x2 = 270; tru(b, x1, x2, y, R); vanh(b, 136, y, R); vanh(b, 226, y, R); b.ten(x2 + 2, y, x2 + 52, y, 'p', 4.5, 17).ten(x1 - 16, y, x1 - 64, y, 'p', 4.5, 17); mom(b, 226, y, R + 17, -1, { h: 15, w: 4 }); mom(b, 136, y, R + 17, 1, { h: 15, w: 4 }); b.hcn(166, y - 10, 20, 20, { f: 'vat2', w: 2 });
  b.duong(`M186 ${y - 10}L412 64M186 ${y + 10}L412 144`, { c: 'mut', w: 1.2, da: '5 5' }); o(b, 452, y, 40, 0, 40, 0, 32, 1, { nh: ['80', '', '30'], w: 4.5 }); } };
/* 5.2: chấm nằm trên hay dưới là theo chiều quay. Mỗi khung một mặt của ô vuông */
const chieuO = { so: '5.2', chuThich: '(a) Mặt bên phải, (b) mặt bên trên.', khung: [0, 0, 600, 244], p0: {}, ve(b) {
  [[96, -1, '(a)'], [396, 1, '(b)']].forEach(([x, c, t]) => { const y = 104, a = 44, X = x + 122; b.hcn(x - a, y - a, 2 * a, 2 * a); if (c < 0) b.duong(`M${x + a} ${y - a}V${y + a}`, { c: 'e', w: 6 }).ten(x + a + 13, y + 26, x + a + 13, y - 26, 't', 5, 16).chu(x + a + 26, y - 30, '30', { c: 't' }); else b.duong(`M${x - a} ${y - a}H${x + a}`, { c: 'e', w: 6 }).ten(x - 26, y - a - 13, x + 26, y - a - 13, 't', 5, 16).chu(x + 34, y - a - 12, '30', { c: 't' });
    chieu(b, x, y, 21, c); b.ten(X - 16, y, X + 56, y, 'ink', 2, 11).chu(X + 60, y + 7, '*σ*', { c: 's' }).duong(`M${X + 16} ${y}v${-40 * c}`, { c: 't', w: 5 }).tron(X + 16, y - 40 * c, 7, { f: 'ink', c: 'none' }); b.chu(x + 48, 192, c < 0 ? 'Quay ngược: chấm ở dưới' : 'Quay xuôi: chấm ở trên', { a: 'giua' }).chu(x + 48, 230, t, { a: 'giua' }); }); } };
/* 5.3: hai mặt của ô vuông là hai chấm. x, y: hai chấm đã ghi, l: đường nối, c: vòng tròn */
const hai = { so: '5.3', chuThich: 'Hai mặt của ô vuông cho hai chấm.', khung: [0, 0, 600, 276], p0: { x: 0, y: 0, l: 0, c: 0 }, ve(b, p) {
  const cx = 150, cy = 140, a = 42, X0 = 362, Y0 = 138, K = 1.7, X = [X0 + K * SX, Y0 + K * T0], Y = [X0, Y0 - K * T0], C = X0 + 40 * K;
  o(b, cx, cy, a, 0, SX, SY, T0, .8, { nh: ['80', '', '30'] }); if (p.x > .02) b.duong(`M${cx + a} ${cy - a}V${cy + a}`, { c: 'e', w: 6, o: p.x * (1 - p.y) }); if (p.y > .02) b.duong(`M${cx - a} ${cy - a}H${cx + a}`, { c: 'e', w: 6, o: p.y * (1 - p.l) });
  truc(b, X0, Y0, { x1: X0 - 26, x2: 552, y1: 26, y2: 258 }); if (p.c > .01) b.tron(C, Y0, 50 * K, { f: 'none', c: 'ink', w: 2.6, o: p.c });
  if (p.x > .02) b.duong(`M${X0} ${Y0}H${f(X0 + (X[0] - X0) * Math.min(1, p.x * 2))}`, { c: 's', w: 5, o: 1 - p.l * .7 }).duong(`M${X[0]} ${Y0}V${f(Y0 + (X[1] - Y0) * Math.max(0, p.x * 2 - 1))}`, { c: 't', w: 5, o: 1 - p.l * .7 }); if (p.y > .02) b.duong(`M${X0} ${Y0}V${f(Y0 + (Y[1] - Y0) * p.y)}`, { c: 't', w: 5, o: 1 - p.l * .7 });
  if (p.l > .01) b.duong(`M${f(X[0])} ${f(X[1])}L${f(X[0] + (Y[0] - X[0]) * p.l)} ${f(X[1] + (Y[1] - X[1]) * p.l)}`, { c: 'mut', w: 2.4 }).tron(C, Y0, 5, { f: 'ink', c: 'none', o: p.l }).chu(C + 4, Y0 + 25, 'Tâm', { a: 'phai', o: p.l });
  if (p.x > .95) b.tron(...X, 7, { f: 'ink', c: 'none' }).chu(X[0] + 14, X[1] + 16, '*X*'); if (p.y > .95) b.tron(...Y, 7, { f: 'ink', c: 'none' }).chu(Y[0] - 13, Y[1] - 4, '*Y*', { a: 'phai' });
}, canh: [
  { ten: 'Chấm của mặt bên phải', chu: 'Mặt này có {s:*σ* = 80 MPa} nên đi ngang 80, rồi đi xuống 30. Đó là chấm *X*.', buoc: [[2000, { x: 1 }]] },
  { ten: 'Chấm của mặt bên trên', chu: 'Mặt này có {s:*σ* = 0} nên không đi ngang, chỉ đi lên 30. Đó là chấm *Y*.', buoc: [[1500, { y: 1 }]] },
  { ten: 'Nối hai chấm', chu: 'Hai mặt cách nhau 90° nên hai chấm cách nhau 180°, vậy *XY* là đường kính. *X* thấp hơn trục ngang 30, *Y* cao hơn 30, nên điểm giữa *XY* nằm đúng trên trục ngang. Đó là tâm.', buoc: [[1300, { l: 1 }]] },
  { ten: 'Vẽ vòng tròn', chu: 'Vòng tròn đi qua *X* và *Y*. Mỗi mặt cắt nghiêng qua điểm đó là một chấm trên vòng tròn này.', buoc: [[1000, { c: 1 }]] }] };
/* 5.4: tam giác cho bán kính */
const tam = { so: '5.4', chuThich: 'Tâm và bán kính của vòng tròn Mohr.', khung: [0, 0, 600, 262], p0: {}, ve(b) {
  const x0 = 170, y = 130, k = 2.1, C = x0 + 40 * k, X = [x0 + 80 * k, y + 30 * k], R = 50 * k; truc(b, x0, y, { x1: x0 - 40, x2: 420, y1: 14, y2: 250 }); b.tron(C, y, R, { f: 'none', c: 'ink', w: 2.4 });
  b.duong(`M${x0} ${y}H${C}`, { c: 's', w: 6 }).duong(`M${C} ${y}H${X[0]}`, { c: 'e', w: 5 }).duong(`M${X[0]} ${y}V${X[1]}`, { c: 't', w: 5 }).duong(`M${C} ${y}L${X[0]} ${X[1]}`, { c: 'ink', w: 4 }).tron(C, y, 5, { f: 'ink', c: 'none' }).tron(...X, 7, { f: 'ink', c: 'none' });
  b.chu((x0 + C) / 2, y - 13, '*σ*_{avg}', { a: 'giua', c: 's' }).chu((C + X[0]) / 2 + 2, y - 13, 'Cạnh ngang', { a: 'giua', c: 'e' }).chu(C + 32, y + 52, '*R*', { a: 'giua' }).chi(X[0] + 60, y + 58, X[0] + 6, y + 40, '*τ*_{xy}', { dx: 6 }).chu(X[0] + 10, X[1] + 26, '*X*'); } };
const nham = sai => b => { const x0 = 70, y = 104, k = 1.5, X = [x0 + 80 * k, y + (sai ? -30 : 30) * k], Y = [x0, y - 30 * k], c = sai ? 'p' : 'dung'; truc(b, x0, y, { x1: x0 - 24, x2: 246, y1: 12, y2: 192 }); if (!sai) b.tron(x0 + 40 * k, y, 50 * k, { f: 'none', c: 'ink' }).tron(x0 + 40 * k, y, 4, { f: 'ink', c: 'none' }); b.duong(`M${X[0]} ${X[1]}L${Y[0]} ${Y[1]}`, { c, w: 4 }).tron(...X, 6, { f: 'ink', c: 'none' }).tron(...Y, 6, { f: 'ink', c: 'none' }).chu(X[0] + 11, X[1] + (sai ? 4 : 18), '*X*').chu(Y[0] - 10, Y[1] + 2, '*Y*', { a: 'phai' }); };
HK.bai['tr2005-c7-b5'] = { mon: 'tr2005', ten: 'Vẽ vòng tròn Mohr từ ô vuông ứng suất', phut: 7, khoi: [
  'Kéo một cái trục và đồng thời vặn trục đó. Ô vuông trên mặt trục vừa bị kéo vừa bị cắt, làm tròn thì {s:*σ*_{x} = 80 MPa}, {s:*σ*_{y} = 0}, {t:*τ*_{xy} = 30 MPa}. Mặt cắt nào qua điểm này bị kéo mạnh nhất?', { hinh: de },
  'Công thức của thanh bị kéo không dùng được, vì ở đây còn có ứng suất cắt. Vòng tròn Mohr thì vẫn dùng được. Hai mặt của ô vuông là hai mặt cắt đã biết ứng suất, nên cho sẵn hai chấm.',
  { h: 'Chấm nằm trên hay nằm dưới' }, '{t:*τ*_{xy} = 30} là số ghi trên ô vuông, dương vì mũi tên trên mặt bên phải hướng lên. Chấm nằm trên hay dưới thì không theo dấu này. Vẫn xét riêng {t:*τ*} trên từng mặt, xem ô vuông có xu hướng quay chiều nào.', { hinh: chieuO },
  { ds: ['Mặt bên phải: {t:*τ*} hướng lên, ô vuông có xu hướng quay ngược chiều kim đồng hồ, nên chấm nằm phía dưới trục ngang.', 'Mặt bên trên: {t:*τ*} hướng sang phải, ô vuông có xu hướng quay xuôi chiều kim đồng hồ, nên chấm nằm phía trên trục ngang.'] },
  { h: 'Từ hai chấm vẽ ra vòng tròn' }, 'Quy tắc chấm đi góc gấp đôi mặt cắt vẫn đúng khi có thêm ứng suất cắt, lý do nằm ở cuối bài.', { hinh: hai },
  { h: 'Tính tâm và bán kính' }, 'Không cần vẽ đúng tỉ lệ. Phác vòng tròn ra rồi tính bằng tam giác vuông.', { hinh: tam },
  { ds: ['Tâm nằm giữa *X* và *Y*, nên cách gốc một đoạn bằng trung bình cộng của {s:*σ*_{x}} và {s:*σ*_{y}}.', 'Cạnh ngang đi từ tâm tới {s:*σ*_{x}}, dài (*σ*_{x} − *σ*_{y})/2. Cạnh đứng dài {t:*τ*_{xy}}. Bán kính là cạnh huyền.'] },
  { ct: '*σ*_{avg} = [[*σ*_{x} + *σ*_{y}|2]], *R* = #{(*σ*_{x} − *σ*_{y})²/4 + *τ*_{xy}²}', khi: ['*σ*_{avg}: vị trí của tâm trên trục *σ* (MPa). *R*: bán kính (MPa). *σ*_{avg} ở chương 3 là ứng suất trung bình quanh lỗ, khác với ở đây.', '*σ*_{x}, *σ*_{y} thế cả dấu: kéo dương, nén âm.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính tâm và bán kính vòng tròn Mohr của điểm ở trên: *σ*_{x} = 80 MPa, *σ*_{y} = 0, *τ*_{xy} = 30 MPa.',
  { mau: [['Tâm', '*σ*_{avg} = [[80 + 0|2]] = 40 MPa', 'Nằm giữa 0 và 80.'], ['Cạnh ngang', '[[80 − 0|2]] = 40 MPa', 'Đi từ tâm 40 tới 80.'], ['Bán kính', '*R* = #{40² + 30²} = 50 MPa', 'Hai cạnh góc vuông là 40 và 30.']] },
  'Chấm ngoài cùng bên phải nằm ở 40 + 50 = 90 MPa. Vậy mặt cắt bị kéo mạnh nhất chịu 90 MPa, lớn hơn *σ*_{x} = 80 MPa. Bài sau tìm hướng của mặt cắt đó.',
  { h: 'Chỗ dễ nhầm' }, 'Hai mặt đều có *τ* = 30 MPa. Chấm *X* và chấm *Y* nằm ở đâu?', { doi: [{ khung: [30, 0, 300, 196], hinh: nham(0), t: 'Hai mặt làm ô vuông quay ngược chiều nhau, nên một chấm ở trên, một chấm ở dưới.' }, { khung: [30, 0, 300, 196], hinh: nham(1), t: 'Ghi cả hai chấm phía trên. Đường *XY* không cắt trục ngang nên không có tâm.' }] },
  { them: 'Sách Hibbeler vẽ trục *τ* hướng xuống, có khác gì không?', nd: ['Hibbeler ghi {t:*τ*_{xy}} dương về phía dưới trục ngang. Chấm *X* có {t:*τ*_{xy} = 30} nên cũng nằm phía dưới, đúng chỗ của hình ở trên. Vòng tròn, tâm, bán kính và chiều xoay đều giống nhau.'] },
  { them: 'Vì sao các chấm vẫn nằm trên một đường tròn?', nd: ['Cắt ô vuông theo mặt cắt xoay *θ* rồi cho các lực trên phần giữ lại cân bằng, như ở bài “Cắt nghiêng một thanh bị kéo”, thì được:', { ct: '*σ*_{θ} − *σ*_{avg} = [[*σ*_{x} − *σ*_{y}|2]] cos 2*θ* + *τ*_{xy} sin 2*θ*, *τ*_{θ} = [[*σ*_{x} − *σ*_{y}|2]] sin 2*θ* − *τ*_{xy} cos 2*θ*', khi: ['Đây là công thức biến đổi ứng suất. *τ*_{θ} dương khi làm ô vuông quay xuôi chiều kim đồng hồ.'] }, 'Bình phương hai vế rồi cộng lại, cos và sin gộp thành 1, còn (*σ*_{θ} − *σ*_{avg})² + *τ*_{θ}² = *R*². Đây là đường tròn tâm *σ*_{avg}, bán kính *R*.'] },
  { h: 'Luyện tập' }, { cau: 'c7-b5' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c7', ct: '*σ*_{avg} = [[*σ*_{x} + *σ*_{y}|2]], *R* = #{(*σ*_{x} − *σ*_{y})²/4 + *τ*_{xy}²}', khi: ['Tâm và bán kính vòng tròn Mohr của một điểm. *σ*_{x}, *σ*_{y} thế cả dấu.', '*τ* làm ô vuông quay xuôi chiều kim đồng hồ thì chấm nằm phía trên trục ngang.'] });
})();
