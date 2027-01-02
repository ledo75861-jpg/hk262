(() => {
const ee = HK.ee, f = HK.f, CV = ee.CV, KH = [-20, 0, 600, 300];
/* tên hai đèn: phang khi nhìn từ trên xuống, nghieng khi nhìn nghiêng (cách bóng l px) */
const phang = (b, o = 1) => b.chu(300, 126, 'Đèn 1', { a: 'giua', o }).chu(452, 158, 'Đèn 2', { a: 'phai', o });
const nghieng = (b, cao, l, o = 1) => { const q = ee.cho(ee.giua[1], 1, cao), z = ee.cho(ee.giua[2], 1, cao); b.chu(q[0], q[1] - l, 'Đèn 1', { a: 'giua', o }).chu(528, z[1] + 7, 'Đèn 2', { o }); };
/* hiện tượng mở bài: p: ho khe hở, s độ sáng */
const sang = { so: '1.1', chuThich: 'Hai bóng đèn khác nhau nối với một ắc quy.', khung: KH, p0: { ho: 1, s: 0 }, ve(b, p) { ee.vong(b, p); b.chu(62, 158, 'Ắc quy', { a: 'phai' }); phang(b); }, canh: [
  { ten: 'Nối kín vòng', chu: 'Hai bóng sáng lên cùng lúc. Đèn 2 sáng hơn đèn 1.', buoc: [[900, { ho: 0 }], [700, { s: 1 }]] },
  { ten: 'Hở một chỗ', chu: 'Hai bóng tắt cùng lúc, dù chỗ hở nằm xa cả hai. Vậy có một thứ chạy qua cả hai bóng, và chỉ chạy khi vòng kín.', buoc: [[700, { ho: 1, s: 0 }]] }] };
/* dòng điện: hai chỗ đếm trên dây */
const k = CV / 40, dem = p => Math.floor(p.dd / k + .001);
const dong = { so: '1.2', chuThich: 'Đếm điện tích chạy qua hai chỗ trên dây.', khung: KH, p0: { ho: 1, s: 0, dd: 0, hat: 1, d: 0 }, ve(b, p) {
  ee.vong(b, p); phang(b); const a = ee.cho(170 + 66), c = ee.cho(590 + 170 + 66 - 24);
  [[a, 'Chỗ 1', -1], [c, 'Chỗ 2', 1]].forEach(([q, t, h]) => { b.duong(`M${f(q[0])} ${f(q[1] - 22)}v44`, { c: 'mut', w: 1.8, da: '5 4' }).chu(q[0], h < 0 ? q[1] - 30 : q[1] + 42, p.d > .5 ? `${t}: ${dem(p)} điện tích` : t, { a: 'giua' }); }); }, canh: [
  { ten: 'Vòng hở', chu: 'Điện tích, vẽ thành các chấm, có sẵn ở khắp dây. Vòng hở thì các điện tích đứng yên.', buoc: [[900, { d: 0 }]] },
  { ten: 'Vòng kín', chu: 'Mọi điện tích cùng chạy. Số điện tích qua chỗ 1 và qua chỗ 2 luôn bằng nhau, vì không điện tích nào mất đi ở hai đèn.', buoc: [[700, { ho: 0, d: 1 }], [3600, { s: 1, dd: 12.02 * k }, 1]] }] };
/* điện thế là độ cao */
const H = 128, cham = (b, p) => { const q = ee.cho(p.t, p.ng, p.cao); b.ten(q[0], q[2], q[0], q[1], 'v', 4, 16, p.c).tron(q[0], q[1], 9, { f: 'm', c: 'ink', o: p.c }); };
const the = { so: '1.3', chuThich: 'Điện thế vẽ thành độ cao.', khung: [0, 0, 600, 306], p0: { ng: 0, cao: 0, s: 0, dd: 0, hat: 1, ao: 0, t: 20, c: 0 }, ve(b, p) { ee.vong(b, p); phang(b, Math.max(0, 1 - p.ng * 4)); nghieng(b, p.cao, 38, Math.max(0, p.ng * 4 - 3)); if (p.c > .01) cham(b, p); const o = p.ao * Math.max(0, p.ng * 2 - 1) * (p.cao / H); b.chu(232, 38, 'Cao nhất', { o, c: 'v', a: 'giua' }).chu(300, 290, 'Thấp nhất', { a: 'giua', o, c: 'v' }); }, canh: [
  { ten: 'Nếu chỉ có dây và hai đèn', chu: 'Vòng mạch nằm phẳng, mọi chỗ cao bằng nhau. Vòng đã kín nhưng điện tích không chạy.', buoc: [[1500, { ng: 1 }]] },
  { ten: 'Lắp ắc quy vào', chu: 'Ắc quy nâng điện tích lên cao, rồi điện tích tụt xuống qua hai đèn và làm đèn sáng.', buoc: [[500, { ao: 1 }], [1300, { cao: H }], [1800, { s: 1, dd: 6 * k }, 1]] },
  { ten: 'Đi theo một điện tích', chu: 'Điện tích lên cao ở ắc quy, tụt xuống ở mỗi đèn. Dây nối coi như không cản nên độ cao trên dây giữ nguyên. Hết vòng thì điện tích về đúng độ cao ban đầu.', buoc: [[300, { hat: 0, c: 1 }], [3900, { t: CV - 130 }, 1]], keo: { ten: 'Kéo để dời điện tích', k: 't', min: 0, max: CV, buoc: 20, so: p => `<span>{v:Độ cao ${Math.round(ee.the(p.t) * 100)}%}</span>` } }] };
/* điện áp là độ chênh */
const ap = { so: '1.4', chuThich: 'Điện áp của ắc quy và của hai đèn.', khung: [0, 0, 600, 300], p0: {}, ve(b) {
  ee.vong(b, { ng: 1, cao: H, s: 0 }); nghieng(b, H, 29); const P = t => ee.cho(t, 1, H), cot = (x, y1, y2, t, a, tx) => { b.duong(`M${f(x - 8)} ${f(y1)}h16M${f(x - 8)} ${f(y2)}h16`, { c: 'v', w: 1.6 }).ten(x, y1, x, y2, 'v', 3.5, 14).chu(tx, (y1 + y2) / 2 + 7, t, { a, c: 'v' }); };
  const a = P(170), e = P(0), c = P(760), m = P(ee.giua[1] + 34), muc = (q, z) => b.duong(`M${f(q[0])} ${f(q[1])}L${f(z[0])} ${f(z[1])}`, { c: 'v', w: 1.4, da: '5 4' });
  /* đo ở hai góc trước, nét đứt dẫn mức cao theo cạnh của vòng, nên trên hình E đúng bằng U1 cộng U2 */
  muc(a, [e[0], e[1] - H]); cot(e[0], e[1] - 3, e[1] - H, '*E*', 'phai', e[0] - 14); muc([P(ee.giua[1] - 34)[0], a[1]], [m[0] + 26, a[1]]); cot(m[0] + 18, a[1], m[1], '*U*_{1}', '', m[0] + 32);
  muc(P(590), [c[0], c[1] - H * 2 / 3]); cot(c[0], c[1] - H * 2 / 3, c[1] - 3, '*U*_{2}', 'phai', c[0] - 14); } };
/* điện trở: hai đèn nối riêng, áp chỉnh được. u: áp trên đèn 2; g: 1 thì đèn 1 chỉ còn nửa áp */
const moi = (b, x, u, i, t, s, n) => { const y0 = 220, h = 130 * u, y = y0 - h, c = x + 125; b.duong(`M${x} ${f(y)}H${x + 91}L${x + 159} ${y0}H${x + 225}V${y0}H${x}Z`, { f: 'vt', o: .8 }); ee.day(b, `M${x} ${f(y)}H${x + 91}L${x + 159} ${y0}H${x + 225}`); ee.den(b, c, (y + y0) / 2, s, 20); b.duong(`M${x} ${y0}H${x + 150}`, { c: 'mut', w: 1.4, da: '6 5' }); if (h > 8) b.ten(x + 24, y, x + 24, y0, 'v', 3.5, 14).chu(x + 32, y0 - h / 2 + 7, `*U*_{${n}}`, { c: 'v', o: Math.min(1, h / 30) }); b.ten(x + 152, y0 + 26, x + 152 + 68 * i, y0 + 26, 'm', 4.5, 18).chu(x + 142, y0 + 33, `*I*_{${n}}`, { a: 'phai', c: 'm', o: Math.min(1, i * 5) }).chu(c, 34, t, { a: 'giua' }); };
const tro = { so: '1.5', chuThich: 'Mỗi đèn nối riêng với một nguồn chỉnh được.', khung: [0, 0, 600, 270], p0: { u: 0, g: 0 }, ve(b, p) { const u1 = p.u * (1 - p.g / 2); moi(b, 40, u1, u1, 'Đèn 1', u1 * u1, 1); moi(b, 340, p.u, p.u / 2, 'Đèn 2', p.u * p.u / 2, 2); }, canh: [
  { ten: 'Cùng một điện áp', chu: 'Điện áp gấp đôi thì dòng qua mỗi đèn cũng gấp đôi. Dòng qua đèn 2 chỉ bằng nửa dòng qua đèn 1, vì đèn 2 cản dòng điện mạnh hơn. Lúc này đèn 1 sáng hơn vì có dòng lớn hơn.', buoc: [[2600, { u: 1 }]], keo: { ten: 'Kéo để đổi điện áp', k: 'u', min: 0, max: 1, buoc: .05, so: p => `<span>{v:${Math.round(p.u * 100)}%}</span>` } },
  { ten: 'Cùng một dòng', chu: 'Trong vòng mạch ở Hình 1.1, hai đèn có cùng một dòng. Muốn vậy, điện áp trên đèn 2 lớn gấp đôi, nên đèn 2 sáng hơn.', buoc: [[1500, { g: 1 }]] }] };
/* đề bài: vật thật và sơ đồ mạch */
ee.haiR = (b, x, y, w, h, o) => { ee.R(b, x, y, x + w, y); ee.R(b, x + w, y, x + w, y + h); ee.day(b, `M${x} ${y}V${y + h}H${x + w}`); ee.E(b, x, y + h / 2); [[x, y, 'a', -12], [x + w, y, 'b', -12], [x + w, y + h, 'c', 26]].forEach(([u, v, t, d]) => { ee.nut(b, u, v); b.chu(u, v + d, `*${t}*`, { a: 'giua' }); }); b.chu(x - 32, y + h / 2 + 7, o.E, { a: 'phai', c: 'v' }).chu(x + w / 2, y + 36, o.R1, { a: 'giua' }).chu(x + w + 20, y + h / 2 + 7, o.R2).ten(x + 12, y - 18, x + 62, y - 18, 'm', 4, 16).chu(x + 70, y - 12, '*I*', { c: 'm' }); };
const de = { so: '1.6', chuThich: 'Sơ đồ mạch của ắc quy và hai đèn.', khung: [0, 0, 600, 232], p0: {}, ve(b) { ee.haiR(b, 170, 50, 250, 140, { E: '*E* = 12 V', R1: '*R*_{1} = 2 Ω', R2: '*R*_{2} = 4 Ω' }); } };
/* kết quả: mạch trải thẳng, điện thế bên dưới cùng trục */
const X = [90, 200, 330, 500], ket = { so: '1.7', chuThich: 'Mạch trải thẳng và điện thế dọc theo mạch.', khung: [0, 0, 600, 330], p0: {}, ve(b) {
  const y = 46, y0 = 300, v = x => y0 - x * 14; ee.day(b, `M${X[0]} ${y}H${X[0] + 50}`); ee.R(b, 140, y, 260, y); ee.R(b, 330, y, 450, y); ee.day(b, `M260 ${y}H330M450 ${y}H530`); b.chu(200, y - 20, '*R*_{1}', { a: 'giua' }).chu(390, y - 20, '*R*_{2}', { a: 'giua' });
  [[90, 'a'], [295, 'b'], [530, 'c']].forEach(([x, t]) => { ee.nut(b, x, y); b.chu(x, y + 32, `*${t}*`, { a: 'giua' }); b.duong(`M${x} ${y + 40}V${y0}`, { c: 'mut', w: 1.4, da: '6 5' }); });
  const d = `M90 ${y0}V${v(12)}H169L231 ${v(8)}H359L421 ${y0}H530`; b.duong(d + 'Z', { f: 'vt' }); for (const x of [110, 130, 150, 169, 185, 200, 216, 231, 251, 271, 313, 335, 359, 375, 390, 405]) b.ten(x, y0, x, v(x < 169 ? 12 : x < 231 ? 12 - 4 * (x - 169) / 62 : x < 359 ? 8 : 8 - 8 * (x - 359) / 62), 'v', 1.4, 8);
  b.duong(`M90 ${v(12)}H169L231 ${v(8)}H359L421 ${y0}H530`, { c: 'v', w: 3 }).duong(`M60 ${y0}H560`, { c: 'ink', w: 2 }).chu(80, v(12) + 7, '12 V', { a: 'phai', c: 'v' }).chu(309, v(8) - 10, '8 V', { c: 'v' }).chu(522, y0 - 12, '0 V', { a: 'phai', c: 'v' }).chu(188, v(12) - 8, '*U*_{1} = 4 V', { c: 'v' }).chu(412, v(4) + 7, '*U*_{2} = 8 V', { c: 'v' }); } };
const nham = sai => b => { const y0 = 130, v = x => y0 - x * 8, d = `M24 ${v(12)}H84L144 ${v(sai ? 0 : 8)}H204L264 ${y0}H316`; b.duong(`${d}H24Z`, { f: 'vt' }).duong(d, { c: 'v', w: 3 }).duong(`M14 ${y0}H326`, { c: 'ink', w: 2 }); b.chu(20, v(12) - 10, '12 V', { c: 'v' }).chu(114, 158, '*R*_{1}', { a: 'giua' }).chu(234, 158, '*R*_{2}', { a: 'giua' }); if (sai) b.duong(`M196 ${y0 - 54}l34 34M230 ${y0 - 54}l-34 34`, { c: 'p', w: 3.5 }).chu(240, y0 - 30, '0 V', { c: 'p' }); else b.chu(152, v(8) - 10, '8 V', { c: 'v' }); };
HK.bai['ee2011-c1-b1'] = { mon: 'ee2011', ten: 'Dòng điện và điện áp trong một vòng mạch', phut: 9, khoi: [
  'Nối một ắc quy với hai bóng đèn khác nhau thành một vòng kín thì hai bóng cùng sáng, nhưng một bóng sáng hơn.', { hinh: sang },
  'Vì sao hai bóng **cùng sáng, cùng tắt**? Vì sao đèn 2 **sáng hơn**?',
  { h: 'Cái gì chạy qua cả hai bóng' },
  'Thứ chạy quanh vòng là **điện tích**. Đếm điện tích chạy qua chỗ 1 trước hai đèn và chỗ 2 sau hai đèn thì có bằng nhau không?', { hinh: dong },
  'Lượng điện tích chạy qua một chỗ trong mỗi giây gọi là {m:dòng điện *I*}, đo bằng ampe (A). Mỗi giây có càng nhiều điện tích chạy qua thì dòng điện càng lớn. Vòng hở thì {m:*I*} = 0. Vòng kín không rẽ nhánh thì {m:*I*} ở mọi chỗ bằng nhau.',
  { h: 'Cái gì làm điện tích chạy' },
  'Nước chảy qua thác vì đầu thác cao hơn chân thác. Điện tích chạy qua đèn cũng vậy, nên ta vẽ cho mỗi chỗ trên mạch một độ cao.', { hinh: the },
  'Độ cao đó gọi là {v:điện thế} của chỗ đang xét, đo bằng vôn (V). Điện thế cao nhất ở cực dương (+) của ắc quy, thấp nhất ở cực âm (−). Ta lấy cực âm làm mốc 0 V. Dòng điện chạy từ cực dương, qua hai đèn, về cực âm.',
  { h: 'Mỗi đèn làm điện thế tụt bao nhiêu' },
  'So điện thế ở hai chỗ, trước đèn và sau đèn.', { hinh: ap },
  'Độ chênh điện thế giữa hai chỗ gọi là {v:điện áp *U*} giữa hai chỗ đó, cũng đo bằng vôn. Hai chỗ cao thấp khác nhau càng nhiều thì điện áp càng lớn. Điện áp giữa hai cực của nguồn điện, ở đây là ắc quy, ký hiệu là {v:*E*}. Nguồn giữ {v:*E*} không đổi, dù nối với đèn nào.',
  'Đèn sáng nhờ điện tích tụt xuống. Hai đèn có cùng một dòng, mà điện thế tụt ở đèn 2 nhiều hơn, nên đèn 2 sáng hơn.',
  { h: 'Vì sao hai đèn có điện áp khác nhau' },
  'Nối riêng mỗi đèn với một nguồn, rồi tăng dần điện áp để so.', { hinh: tro },
  'Số vôn cần để có 1 A chạy qua một vật gọi là **điện trở** *R* của vật đó, đo bằng ôm (Ω). Vật cản dòng điện càng mạnh thì điện trở càng lớn.',
  { ct: '{v:*U*} = *R* · {m:*I*}', khi: ['{v:*U*}: điện áp giữa hai đầu vật có điện trở *R*. {m:*I*}: dòng điện qua chính vật đó.', 'Đây là **định luật Ôm**, dùng khi *R* không đổi. Trong bài này, *R* của đèn coi như không đổi.'] },
  'Vậy trong một vòng, {m:dòng điện} ở mọi chỗ bằng nhau, còn {v:điện áp} lớn hơn ở đèn có điện trở lớn hơn.', { moc: 1 },
  { h: 'Đề bài' },
  'Ắc quy có {v:*E* = 12 V}. Đèn 1 có điện trở *R*_{1} = 2 Ω, đèn 2 có điện trở *R*_{2} = 4 Ω. Trong sơ đồ mạch, nguồn vẽ thành vòng tròn, điện trở vẽ thành đường gấp khúc. Các chữ *a*, *b*, *c* đánh dấu ba chỗ trên dây.', { hinh: de },
  { h: 'Đi hết một vòng' },
  'Điện thế về đúng mức cũ, nên phần ắc quy nâng lên bằng tổng các phần tụt xuống ở hai đèn. Đó là **định luật Kirchhoff về áp**, viết tắt là ĐKA.',
  { ct: '{v:*E*} = {v:*U*_{1}} + {v:*U*_{2}}, {m:*I*} = [[{v:*E*}|*R*_{1} + *R*_{2}]]', khi: ['Thay {v:*U*_{1}} = *R*_{1} · {m:*I*}, {v:*U*_{2}} = *R*_{2} · {m:*I*} vào công thức trên thì {v:*E*} = (*R*_{1} + *R*_{2}) · {m:*I*}, từ đó ra công thức dưới.', 'Dùng khi vòng có một nguồn và các điện trở có cùng một dòng, gọi là **mắc nối tiếp**.'] },
  { h: 'Bài mẫu' }, 'Tính dòng điện và điện áp trên từng đèn.',
  { mau: [['Dòng điện trong vòng', '*I* = [[12|2 + 4]] = 2 A', 'Hai điện trở mắc nối tiếp.'], ['Điện áp trên đèn 1, từ *a* tới *b*', '*U*_{1} = 2 · 2 = 4 V', 'Định luật Ôm cho đèn 1.'], ['Điện áp trên đèn 2, từ *b* tới *c*', '*U*_{2} = 4 · 2 = 8 V', 'Cộng lại để kiểm: 4 + 8 = 12 V.']] }, { hinh: ket },
  { h: 'Chỗ dễ nhầm' }, 'Dòng điện qua đèn 1 bằng bao nhiêu?', { doi: [{ khung: [0, 0, 340, 166], hinh: nham(0), t: 'Cả 12 V đẩy dòng qua hai đèn: *I* = [[12|2 + 4]] = 2 A. Riêng đèn 1 chỉ có 4 V.' }, { khung: [0, 0, 340, 166], hinh: nham(1), t: 'Lấy *I* = [[12|2]] = 6 A. Sai vì như vậy điện thế tụt hết 12 V ở đèn 1, không còn điện áp cho đèn 2.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c1-b1' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c1', ct: '{v:*U*} = *R* · {m:*I*}', khi: ['*U*: điện áp giữa hai đầu điện trở (V). *R*: điện trở (Ω). *I*: dòng điện qua điện trở (A).', 'Dùng cho từng điện trở, với điện áp và dòng của chính nó.'] },
  { mon: 'ee2011', chuong: 'c1', ct: '{v:*E*} = {v:*U*_{1}} + {v:*U*_{2}}, {m:*I*} = [[{v:*E*}|*R*_{1} + *R*_{2}]]', khi: ['*E*: điện áp của nguồn (V). *U*_{1}, *U*_{2}: điện áp trên từng điện trở (V).', 'Dùng khi một nguồn nuôi các điện trở mắc nối tiếp.'] });
})();
