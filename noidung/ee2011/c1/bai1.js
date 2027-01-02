(() => {
const ee = HK.ee, f = HK.f, H = 128, G = ee.goc;
const mach = { so: '1.1', chuThich: 'Sơ đồ mạch gồm một ắc quy và hai bóng đèn.', khung: [0, 0, 600, 254], p0: { s: 1, ho: 0, i: 0 }, ve(b, p) { ee.haiDen(b, p); b.chu(96, 176, 'Ắc quy', { a: 'giua' }); }, canh: [
  { ten: 'Mạch kín', chu: 'Dòng điện *I* chạy từ cực dương của ắc quy, lần lượt qua đèn 1, đèn 2 rồi về cực âm.', buoc: [[1100, { i: 1 }]] },
  { ten: 'Mạch hở', chu: 'Ngắt dây ở bất kỳ điểm nào thì cả hai đèn cùng tắt, vì dòng điện chỉ chạy khi mạch kín.', buoc: [[700, { ho: 1, s: 0 }]] }] };
/* ba điểm a, b, c và tên hai đèn trên mạch có độ cao */
const ten = (b, cao, ng = 1) => { const P = t => ee.cho(t, cao, 1 / 3, ng), a = P(G.a), z = P(G.b), c = P(G.c), d = P(ee.giua[1]), e = P(ee.giua[2]); b.tron(a[0], a[1], 5, { f: 'ink', c: 'none' }).chu(a[0] - 10, a[1] - 10, '*a*', { a: 'giua' }).tron(z[0], z[1], 5, { f: 'ink', c: 'none' }).chu(z[0] + 14, z[1] - 6, '*b*', { a: 'giua' }).tron(c[0], c[1], 5, { f: 'ink', c: 'none' }).chu(c[0] + 12, c[1] + 22, '*c*', { a: 'giua' }); b.chu(d[0] + 12 * ng, d[1] - 38 + 2 * ng, 'Đèn 1', { a: 'giua' }).chu(490 + 32 * ng, e[1] + 7 + 11 * ng, 'Đèn 2'); };
const dang = t => { const u = ee.the(t - 3), v = ee.the(t + 3); return v > u + .001 ? 'Điện thế tăng' : v < u - .001 ? 'Điện thế giảm' : 'Điện thế không đổi'; };
const the = { so: '1.2', chuThich: 'Điện thế vẽ thành độ cao.', khung: [0, 0, 600, 302], p0: { ng: 0, cao: 0, s: 1, t: 0, c: 0 }, ve(b, p) {
  const k = Math.max(0, 1 - 2 * p.ng), a = ee.cho(G.a, 0, 1 / 3, p.ng), n = ee.cho(ee.giua[0], 0, 1 / 3, p.ng); b.ten(a[0] + 20, a[1] - 20, a[0] + 74, a[1] - 20, 'm', 4, 16, k).chu(a[0] + 82, a[1] - 13, '*I*', { c: 'm', o: k }).chu(n[0] - 34, n[1] + 7, '12 V', { a: 'phai', c: 'v', o: k });
  ee.vong(b, p); ten(b, p.cao, p.ng); const q = ee.cho(p.t, p.cao); b.ten(q[0], q[2], q[0], q[1], 'v', 4, 16, p.c).tron(q[0], q[1], 9, { f: 'm', c: 'ink', o: p.c });
  b.chu(250, 292, '0 V', { c: 'v', a: 'giua', o: p.cao / H }).chu(238, 32, '12 V', { c: 'v', a: 'giua', o: p.cao / H }); }, canh: [
  { ten: 'Đặt mạch nằm ngang', chu: 'Ta đặt mạch nằm ngang để dùng chiều cao biểu diễn điện thế của từng điểm.', buoc: [[2000, { ng: 1 }]] },
  { ten: 'Ắc quy tạo ra chênh lệch điện thế', chu: 'Ắc quy giữ cho điện thế ở cực dương luôn cao hơn điện thế ở cực âm một lượng 12 V, nên có dòng điện chạy qua hai đèn.', buoc: [[2000, { cao: H }]] },
  { ten: 'Đi dọc mạch theo chiều dòng điện', chu: 'Qua mỗi đèn, điện thế giảm đi một phần, vì điện tích truyền năng lượng cho đèn. Dây nối lấy rất ít năng lượng, nên ta coi điện thế dọc theo dây nối là không đổi.', buoc: [[300, { c: 1 }], [4600, { t: ee.CV - 130 }, 1]], keo: { ten: 'Kéo điện tích đi dọc mạch', k: 't', min: 0, max: ee.CV, buoc: 20, so: p => `<span>{v:${dang(p.t)}}</span>` } }] };
const ap = { so: '1.3', chuThich: 'Điện áp giữa hai đầu mỗi đèn.', khung: [0, 0, 600, 302], p0: {}, ve(b) {
  ee.vong(b, { cao: H, s: 1 }); ten(b, H); const P = t => ee.cho(t, H), cot = (x, y1, y2, t, a, tx) => b.duong(`M${f(x - 8)} ${f(y1)}h16M${f(x - 8)} ${f(y2)}h16`, { c: 'v', w: 1.6 }).ten(x, y1, x, y2, 'v', 3.5, 14).chu(tx, (y1 + y2) / 2 + 7, t, { a, c: 'v' });
  const a = P(G.a), z = P(G.b), c = P(G.c), m = P(ee.giua[1] + 34), muc = (q, r) => b.duong(`M${f(q[0])} ${f(q[1])}L${f(r[0])} ${f(r[1])}`, { c: 'v', w: 1.4, da: '5 4' });
  muc([P(ee.giua[1] - 34)[0], a[1]], [m[0] + 30, a[1]]); cot(m[0] + 22, a[1], z[1], '*U*_{ab}', '', m[0] + 36);
  muc(z, [c[0], c[1] - H * 2 / 3]); cot(c[0], c[1] - H * 2 / 3, c[1] - 3, '*U*_{bc}', 'phai', c[0] - 14); b.chu(238, 32, '12 V', { c: 'v', a: 'giua' }).chu(250, 292, '0 V', { c: 'v', a: 'giua' }); } };
/* cắt lấy cạnh sau của mạch có độ cao: từ a qua đèn 1 tới b */
const nham = sai => b => { const u1 = sai ? 2 / 3 : 1 / 3, P = t => ee.cho(t, H, u1), a = P(G.a), z = P(G.b); let d = '', v = ''; for (let i = 0; i <= 60; i++) { const q = P(G.a + (G.b - G.a) * i / 60); d += `${i ? 'L' : 'M'}${f(q[0])} ${f(q[1])}`; v = `L${f(q[0])} ${f(q[2])}` + v; }
  b.duong(d + v + 'Z', { f: 'vt', o: .8 }); ee.day(b, d); b.duong(`M${f(a[0])} ${f(a[2])}H${f(z[0])}`, { c: 'mut', w: 1.4, da: '6 5' }); const m = P(ee.giua[1]); ee.den(b, m[0], m[1], .45, 20);
  for (const [q, t, n, c] of [[a, '12 V', 'a', 'v'], [z, sai ? '4 V' : '8 V', 'b', sai ? 'p' : 'v']]) b.ten(q[0], q[2], q[0], q[1], c, 3.5, 14).tron(q[0], q[1], 5, { f: 'ink', c: 'none' }).chu(q[0], q[1] - 14, `*${n}*`, { a: 'giua' }).chu(q[0] + (n === 'a' ? 12 : -12), q[2] - 18, t, { a: n === 'a' ? '' : 'phai', c }); };
HK.bai['ee2011-c1-b1'] = { mon: 'ee2011', ten: 'Dòng điện và điện thế trong mạch kín', phut: 6, moi: ['điện thế', 'điện áp'], khoi: [
  'Nối hai bóng đèn với một ắc quy 12 V thành mạch kín thì cả hai đèn cùng sáng.', { hinh: mach },
  'Cả bài xét mạch kín ở Hình 1.1. Người ta đo được dòng điện ở điểm *a* là {m:2 A}, và hiệu điện thế giữa hai đầu đèn 1 là {v:4 V}.',
  { h: 'Dòng điện bằng nhau ở mọi điểm' },
  'Mạch này không rẽ nhánh. Có bao nhiêu điện tích chạy vào đèn 1 thì có bấy nhiêu chạy ra, và toàn bộ số điện tích đó chạy tiếp qua đèn 2. Vì vậy dòng điện ở *b* và ở *c* cũng bằng 2 A.',
  'Dòng điện đi qua đèn mà không giảm, vậy đèn lấy năng lượng ở đâu để phát sáng?',
  { h: 'Điện thế giảm khi đi qua đèn' },
  'Điện tích chạy trong mạch mang theo năng lượng do ắc quy cung cấp. Năng lượng mà mỗi culông điện tích có khi ở một điểm gọi là {v:điện thế} của điểm đó, ký hiệu {v:*V*}, đơn vị là vôn (V).', { hinh: the },
  'Ta chọn điện thế ở cực âm làm mốc 0 V. Điểm *a* nối với cực dương bằng dây dẫn nên {v:*V*_{a}} = 12 V, điểm *c* nối với cực âm bằng dây dẫn nên {v:*V*_{c}} = 0 V.',
  { h: 'Điện áp giữa hai đầu đèn' },
  'Hiệu điện thế giữa hai điểm còn gọi là {v:điện áp *U*}. Điện áp giữa hai đầu một bóng đèn cho biết điện thế giảm bao nhiêu vôn khi đi qua đèn đó. Đèn 1 nằm giữa *a* và *b* nên điện áp của đèn 1 viết là {v:*U*_{ab}}, còn điện áp của đèn 2 viết là {v:*U*_{bc}}.', { hinh: ap },
  { ct: '{v:*U*_{ab}} = {v:*V*_{a}} − {v:*V*_{b}}', khi: ['Dùng được cho hai điểm bất kỳ trong mạch. Trong *U*_{ab}, chữ *a* viết trước nên lấy điện thế ở *a* trừ điện thế ở *b*.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính điện thế ở *b*, điện áp giữa hai đầu đèn 2 và dòng điện qua đèn 2.',
  { mau: [['Điện thế ở *b*', '*V*_{b} = 12 − 4 = 8 V', 'Đi từ *a* qua đèn 1 tới *b* thì điện thế giảm 4 V.'], ['Điện áp giữa hai đầu đèn 2', '*U*_{bc} = *V*_{b} − *V*_{c} = 8 − 0 = 8 V', 'Hai đầu đèn 2 là *b* và *c*.'], ['Dòng điện qua đèn 2', '*I* = 2 A', 'Mạch không rẽ nhánh nên dòng điện qua hai đèn bằng nhau.']] },
  { h: 'Chỗ dễ nhầm' }, 'Điện thế ở *b* bằng bao nhiêu?', { doi: [{ khung: [130, 20, 420, 180], hinh: nham(0), t: 'Điện thế ở *a* là 12 V, qua đèn 1 giảm 4 V, nên ở *b* còn 8 V.' }, { khung: [130, 20, 420, 180], hinh: nham(1), t: 'Lấy luôn 4 V làm điện thế ở *b*. Số 4 V là phần điện thế giảm đi khi qua đèn 1, còn điện thế ở *b* là phần còn lại, 8 V.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c1-b1' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c1', ct: '{v:*U*_{ab}} = {v:*V*_{a}} − {v:*V*_{b}}', khi: ['*U*_{ab}: điện áp giữa *a* và *b* (V). *V*_{a}, *V*_{b}: điện thế ở *a* và ở *b* (V).', 'Dùng được cho hai điểm bất kỳ trong mạch.'] });
})();
