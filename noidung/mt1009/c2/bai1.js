(() => {
const { he, duong, truc, moc, cham } = HK.dt, so = v => String(+v.toFixed(4)).replace('-', '−');
/* cái thùng: đáy vuông cạnh x, cao x + 1 (dm), đổ vào 4 lít. du > 0 là còn dư chỗ, du < 0 là thiếu chỗ */
const chua = x => x * x * (x + 1), du = x => chua(x) - 4, K = 48;
/* vẽ thùng theo phép chiếu xiên: cx là giữa mặt trước, y là đáy */
const thung = (b, x, cx, y, k = K) => {
  const w = x * k, h = (x + 1) * k, s = w * .34, l = cx - w / 2 - s / 2, r = l + w, m = Math.min(x + 1, 4 / (x * x)) * k, tr = Math.max(0, Math.min(1, -du(x) / 1.2));
  if (tr > .02) b.duong(`M${l - 26 * tr} ${y + 5}Q${l - 20 * tr} ${y - 5} ${l} ${y - 4}H${r + s}Q${r + s + 20 * tr} ${y - 5} ${r + s + 26 * tr} ${y + 5}Z`, { f: 'tt', c: 't', w: 1.4, o: tr });
  b.duong(`M${l} ${y}h${w}l${s} ${-s}v${-h}h${-w}l${-s} ${s}Z`, { f: 'vat2' });
  b.duong(`M${l + s} ${y - s - h}V${y - s}H${r + s}M${l + s} ${y - s}L${l} ${y}`, { c: 'mut', w: 1.2, da: '5 4' });
  b.duong(`M${l} ${y}h${w}l${s} ${-s}v${-m}h${-w}l${-s} ${s}Z`, { f: 'tt' }).duong(`M${l} ${y - m}h${w}l${s} ${-s}M${l} ${y - m}l${s} ${-s}h${w}`, { c: 't', w: 2 });
  if (tr > .02) [[l, y - h * .96], [l + w * .45, y - h], [r + s, y - s - h * .96]].forEach(([u, v], i) => b.duong(`M${u} ${v - 3}C${u - 2} ${v + 20} ${u + 2} ${(v + y) / 2} ${u} ${y - (i === 2 ? s : 0)}`, { c: 't', w: 4, o: tr * .6 }));
  b.duong(`M${l} ${y}h${w}v${-h}h${-w}ZM${l} ${y - h}l${s} ${-s}h${w}l${-s} ${s}M${r + s} ${y - s - h}v${h}L${r} ${y}`, { c: 'ink', w: 2 });
  return { l, r, s, h, w, m };
};
const lit = x => { const d = du(x), t = Math.abs(d - Math.round(d)) < 1e-9 ? Math.abs(Math.round(d)) : Math.abs(d).toFixed(3); return Math.abs(d) < .005 ? 'Vừa khít' : d > 0 ? `Dư ${t} lít` : `Thiếu ${t} lít`; };
/* hình 1.1: hiện tượng, không ghi số */
const lon = { so: '1.1', chuThich: 'Thùng to dần, lượng nước đổ vào không đổi.', khung: [0, 0, 600, 250], p0: { x: 1 },
  ve(b, p) { b.duong('M60 226H540', { c: 'ink', w: 2 }); thung(b, p.x, 300, 226, 56); },
  canh: [{ ten: 'Thùng to dần', chu: 'Cho thùng to dần thì đi từ tràn nước sang dư chỗ. Ở giữa có một cỡ vừa khít.', buoc: [[3200, { x: 2 }]], keo: { ten: 'Kéo để đổi cỡ thùng', k: 'x', min: 1, max: 2, buoc: .05, so: p => Math.abs(du(p.x)) < .06 ? 'Vừa khít' : du(p.x) < 0 ? 'Tràn nước' : 'Dư chỗ' } }] };
/* hình 1.2: đề bài */
const de = { so: '1.2', chuThich: 'Thùng đáy vuông cạnh *x*, cao *x* + 1.', khung: [0, 0, 600, 246], p0: {}, ve(b) {
  const k = 66, x = 1.3146, y = 196, { l, r, s, h } = thung(b, x, 300, y, k);
  b.kt(l, r, y + 28, '*x*', { g: 14, doc: 18 }).ktd(y - h, y, l - 40, '*x* + 1', { g: 14 }).duong(`M${l - 46} ${y}H${l - 6}M${l - 46} ${y - h}H${l - 6}`, { c: 'mut', w: 1.2 }).chu(r + s / 2 + 12, y - s / 2 + 20, '*x*').chi(r + s + 54, y - h * .55, r + s / 2, y - h * .55, 'Nước: 4 lít'); } };
/* hình 1.3 và 1.4: thùng bên trái, đồ thị f(x) bên phải, cả hai cùng một giá trị x */
const G = he(1, 2, 246, 560, 204, 22.5), nen = b => { truc(b, G, 216, 574); moc(b, G, 1, '1', 1); moc(b, G, 2, '2'); };
const benTrai = (b, x) => { b.duong('M8 226H196', { c: 'ink', w: 2 }); thung(b, x, 102, 226, 46); b.chu(102, 262, lit(x), { a: 'giua' }); };
const nghiem = 1.31459621227, diem = (b, x, c = 'v', o = 1) => { b.duong(`M${G.X(x)} ${G.oy}V${G.Y(du(x))}`, { c, w: 2, da: '5 4', o }); cham(b, G.X(x), G.Y(du(x)), c, 6.5, o); };
const cat = { so: '1.3', chuThich: 'Chỗ thừa, thiếu của thùng và đồ thị của *f*(*x*).', khung: [0, 0, 600, 276], p0: { x: 1, het: 1.001, ng: 0 },
  /* het: chỗ đường cong đã vẽ tới, giữ nguyên khi chấm quay về chỗ cắt */
  ve(b, p) { benTrai(b, p.x); nen(b); b.duong(duong(G, du, 1, Math.max(p.het, p.x)), { c: 'v', w: 3 }); diem(b, p.x); b.chu(G.X(1.72), G.Y(6.4), '*f*(*x*)', { a: 'phai', c: 'v', o: Math.max(0, Math.min(1, (p.het - 1.75) * 5)) }); if (p.ng > .01) { cham(b, G.X(nghiem), G.oy, 's', 7, p.ng); b.chi(G.X(nghiem) - 14, 128, G.X(nghiem), G.oy - 9, 'Nghiệm', { a: 'phai', dx: 20, dy: -8, o: p.ng }); } },
  canh: [{ ten: 'Cho *x* chạy từ 1 tới 2', chu: 'Thùng thiếu chỗ thì chấm nằm dưới trục, dư chỗ thì chấm nằm trên trục. Đường mà chấm vẽ ra là đồ thị của *f*(*x*).', buoc: [[3600, { x: 2, het: 2 }]], keo: { ten: 'Kéo để đổi *x*', k: 'x', min: 1, max: 2, buoc: .05, so: p => `*x* = ${p.x.toFixed(2)}` } },
    { ten: 'Chỗ cắt trục', chu: 'Đường liền đi từ dưới lên trên trục thì phải cắt trục ở giữa. Đúng chỗ đó, thùng không thừa cũng không thiếu.', buoc: [[1500, { x: nghiem }], [500, { ng: 1 }]] }] };
const DOAN = [[1, 2], [1, 1.5], [1.25, 1.5], [1.25, 1.375]], giua = ([u, v]) => (u + v) / 2, HY = 292, HC = 31;
const chia = { so: '1.4', chuThich: 'Đoạn chứa nghiệm ngắn đi một nửa sau mỗi lần chia.', khung: [0, 0, 600, 398], p0: { a: 1, b: 2, x: 1, d: 0, r0: 1, r1: 0, r2: 0, r3: 0, t0: 0, t1: 0, t2: 0, t3: 0 },
  ve(b, p) {
    b.hcn(G.X(p.a), 16, G.X(p.b) - G.X(p.a), 236, { f: 'st', c: 'none', o: .55 });
    benTrai(b, p.x); nen(b); b.duong(duong(G, du, 1, 2), { c: 'v', w: 3 }).chu(G.X(1.72), G.Y(6.4), '*f*(*x*)', { a: 'phai', c: 'v' });
    if (p.d > .01) diem(b, p.x, 'm', p.d);
    DOAN.forEach((d, n) => { const o = p['r' + n], y = HY + n * HC; if (o < .01) return; const u = G.X(d[0]), v = G.X(d[1]);
      b.hcn(u, y - 6, v - u, 12, { f: 's', c: 'none', o }).chu(u - 8, y + 7, so(d[0]), { a: 'phai', o }).chu(v + 8, y + 7, so(d[1]), { o });
      b.chu(8, y + 7, `*x*_{${n}} = ${so(giua(d))}`, { c: 'm', o: p['t' + n] }); cham(b, G.X(giua(d)), y, 'm', 6, p['t' + n]); });
  },
  canh: [['Thử điểm giữa của đoạn [1, 2]', 'Đồ thị nằm dưới trục tại 1, nằm trên trục tại *x*_{0} = 1.5. Chỗ cắt trục nằm giữa hai điểm đó, nên bỏ nửa bên phải.'],
    ['Chia đôi đoạn [1, 1.5]', 'Đồ thị nằm dưới trục tại *x*_{1} = 1.25, nằm trên trục tại 1.5. Lần này bỏ nửa bên trái.'],
    ['Chia đôi đoạn [1.25, 1.5]', 'Đồ thị nằm dưới trục tại 1.25, nằm trên trục tại *x*_{2} = 1.375. Lại bỏ nửa bên phải.'],
    ['Dừng ở *x*_{3}', 'Cứ chia tiếp được mãi, ở đây ta dừng ở *x*_{3} = 1.3125, điểm giữa của [1.25, 1.375]. Thùng cỡ này đã gần vừa khít.']].map(([ten, chu], n) => ({ ten, chu,
      buoc: [[n ? 300 : 10, { d: 0 }], [900, { x: giua(DOAN[n]) }], [500, { d: 1, ['t' + n]: 1 }], ...(n < 3 ? [[500, {}], [1000, { a: DOAN[n + 1][0], b: DOAN[n + 1][1], ['r' + (n + 1)]: 1 }]] : [])] })) };
/* hình 1.5: nghiệm nằm đâu đó trong đoạn cuối, x_3 ở chính giữa */
const L = he(1.25, 1.375, 90, 510, 96, 1);
const lech = { so: '1.5', chuThich: 'Khoảng cách từ *x*_{3} tới nghiệm.', khung: [0, 0, 600, 186], p0: { r: 1.3125, h: 0 },
  ve(b, p) { const xm = L.X(1.3125), xr = L.X(p.r); b.hcn(90, 88, 420, 16, { f: 'st', c: 'none' }); truc(b, L, 50, 560); moc(b, L, 1.25, '1.25'); moc(b, L, 1.375, '1.375');
    b.ten(xm, 58, xr, 58, 'e', 4, 15).duong(`M${xm} 48V96M${HK.f(xr)} 48V96`, { c: 'mut', w: 1.2 }); cham(b, xm, 96, 'm', 7); cham(b, xr, 96, 's', 7); b.chu(xm, 124, '*x*_{3}', { a: 'giua', c: 'm' }).chu(xr + (p.r < 1.3125 ? -8 : 8) * Math.min(1, Math.abs(xr - xm) / 30), 34, 'Nghiệm', { a: 'giua', c: 's' });
    b.kt(xm, 510, 160, 'nửa đoạn', { g: 50, doc: 26, o: p.h }); },
  canh: [{ ten: 'Nghiệm ở đầu đoạn là lệch nhất', chu: 'Ta chỉ biết nghiệm nằm đâu đó trong đoạn. Dù nghiệm ra tới đầu đoạn thì cũng chỉ cách *x*_{3} nửa đoạn.', buoc: [[2200, { r: 1.375 }], [500, { h: 1 }]], keo: { ten: 'Kéo để dời nghiệm', k: 'r', min: 1.25, max: 1.375, buoc: .0125, so: p => `<span>{e:Lệch ${Math.abs(p.r - 1.3125).toFixed(4)}}</span>` } }] };
/* hình 1.6: nửa đoạn sau mỗi lần chia */
const nua = { so: '1.6', chuThich: 'Độ dài đoạn và sai số sau mỗi lần chia.', khung: [0, 0, 600, 222], p0: {}, ve(b) {
  const X = x => 66 + (x - 1) * 290, pt = ['1', '[1|2]', '[1|4]', '[1|8]']; b.chu(470, 26, 'Đoạn dài', { a: 'giua' }).chu(566, 26, 'Sai số', { a: 'giua', c: 'e' });
  DOAN.forEach((d, n) => { const y = 64 + n * 44, m = X(giua(d)), u = X(d[0]), v = X(d[1]); b.hcn(u, y - 7, v - u, 14, { f: 'st', c: 'none' }); b.duong(`M${u} ${y - 10}v20M${v} ${y - 10}v20`, { c: 's', w: 2 }).ten(m, y, v, y, 'e', 3.5, 14); cham(b, m, y, 'm', 6); b.chu(0, y + 7, `*n* = ${n}`).chu(470, y + 7, so(1 / 2 ** n), { a: 'giua' }).chu(566, y + 7, so(1 / 2 ** (n + 1)), { a: 'giua', c: 'e' }); }); } };
/* chỗ dễ nhầm: hàm đi xuống */
const N = he(1, 2, 50, 290, 92, 1), xuong = x => 62 - 104 * (x - 1) ** 1.35, nham = sai => b => { b.hcn(N.X(sai ? 1 : 1.5), 14, 120, 152, { f: sai ? 'sait' : 'st', c: 'none', o: sai ? 1 : .55 }); truc(b, N, 20, 308); moc(b, N, 1, '1'); moc(b, N, 2, '2', 1); b.duong(duong(N, xuong, 1, 2), { c: 'v', w: 3 }).duong(`M${N.X(1.5)} ${N.oy}V${N.Y(xuong(1.5))}`, { c: 'm', w: 2, da: '5 4' }); cham(b, N.X(1.5), N.Y(xuong(1.5)), 'm', 6.5); b.chu(N.X(1.5), 120, '*x*_{0}', { a: 'giua', c: 'm' }).chu(N.X(1) + 62, 24, '*f*(*x*)', { c: 'v' }); };
const D = he(1, 2, 90, 510, 96, 1), dut = { so: '1.7', chuThich: 'Đồ thị bị đứt nên không cắt trục.', khung: [0, 0, 600, 190], p0: {}, ve(b) { truc(b, D, 60, 550); moc(b, D, 1, '1', 1); moc(b, D, 2, '2'); b.duong(duong(D, x => -22 - 110 * (x - 1) ** 2, 1, 1.6), { c: 'v', w: 3 }).duong(duong(D, x => 74 - 90 * (x - 1.6), 1.6, 2), { c: 'v', w: 3 }).duong(`M${D.X(1.6)} 14V166`, { c: 'mut', w: 1.4, da: '5 4' }); } };
HK.bai['mt1009-c2-b1'] = { mon: 'mt1009', ten: 'Phương pháp chia đôi', phut: 9, khoi: [
  'Đổ cùng một lượng nước vào một cái thùng nhỏ thì nước tràn, đổ vào một cái thùng to thì còn dư chỗ.', { hinh: lon },
  { h: 'Tìm cỡ thùng vừa khít' }, 'Thùng có đáy vuông cạnh *x*, chiều cao hơn cạnh đáy 1 dm. Tìm *x* để thùng chứa vừa đúng 4 lít nước. 1 dm³ chứa được 1 lít.', { hinh: de },
  'Thùng chứa được *x* · *x* · (*x* + 1) = *x*³ + *x*² lít. Vừa đúng 4 lít thì *x*³ + *x*² = 4, tức là *x*³ + *x*² − 4 = 0.',
  'Công thức nghiệm quen thuộc chỉ dùng cho phương trình bậc hai, mà ở đây có *x*³. Công thức cho bậc ba thì rất dài, còn phương trình như cos *x* − 5*x* = 0 thì không có công thức nào. Vì vậy ta tìm một con số đủ gần.',
  { h: 'Nghiệm nằm ở đâu' }, 'Đặt {v:*f*(*x*)} = *x*³ + *x*² − 4, tức là số lít thùng chứa được trừ đi 4. {v:*f*(*x*)} âm là thùng thiếu chỗ, dương là thùng dư chỗ. Khi thùng to dần thì {v:*f*(*x*)} đổi ra sao?', { hinh: cat },
  'Giá trị *x* làm cho *f*(*x*) = 0 gọi là {s:nghiệm} của phương trình. Trên đồ thị, nghiệm là chỗ đường cong cắt trục *x*.',
  { ct: '*f*(*a*) · *f*(*b*) < 0', khi: ['*a*, *b*: hai đầu của đoạn đang xét, viết là [*a*, *b*]. Tích âm nghĩa là *f*(*a*) và *f*(*b*) trái dấu.', 'Khi đó trong đoạn [*a*, *b*] có nghiệm, với điều kiện *f* **liên tục** trên đoạn đó: đồ thị là một đường liền, không bị đứt.'] },
  'Thùng càng to thì chứa càng nhiều, nên đồ thị chỉ cắt trục một lần. Đoạn chứa đúng một nghiệm, như [1, 2] ở đây, gọi là **khoảng cách ly nghiệm**.',
  { h: 'Bỏ bớt một nửa đoạn' }, 'Nghiệm nằm trong [1, 2]. Thử điểm giữa thì biết nghiệm nằm ở nửa nào, rồi bỏ nửa kia.',
  'Gọi [*a*_{0}, *b*_{0}] là đoạn ban đầu [*a*, *b*], có điểm giữa {m:*x*_{0}}. Bỏ một nửa thì còn đoạn [*a*_{1}, *b*_{1}], có điểm giữa {m:*x*_{1}}. Cứ thế tiếp tục, số ở chân cho biết đã bỏ bao nhiêu lần.', { hinh: chia },
  'Cách làm này gọi là **phương pháp chia đôi**. Điểm giữa {m:*x*_{n}} của đoạn đang giữ gọi là **nghiệm gần đúng**.',
  { ct: '{m:*x*_{n}} = [[*a*_{n} + *b*_{n}|2]]', khi: ['*a*_{n}, *b*_{n}: hai đầu của đoạn đang giữ.', 'Tính dấu của *f*(*x*_{n}), rồi giữ nửa đoạn có *f* **trái dấu** ở hai đầu.', 'Nếu *f*(*x*_{n}) = 0 thì *x*_{n} chính là nghiệm, dừng lại.', 'Phương trình có sin *x*, cos *x* thì để máy tính ở chế độ **radian**, vì *x* là một con số, không phải số độ.'] }, { moc: 1 },
  { h: 'Nghiệm gần đúng lệch bao nhiêu' }, 'Xét đoạn đang giữ, từ 1.25 tới 1.375. Điểm giữa {m:*x*_{3}} = 1.3125 còn cách nghiệm bao xa?', { hinh: lech },
  'Mức lệch lớn nhất có thể có giữa {m:*x*_{n}} và nghiệm gọi là {e:sai số *Δ*_{n}}. Ở phương pháp chia đôi, sai số bằng nửa đoạn [*a*_{n}, *b*_{n}], tức là đoạn có *x*_{n} ở chính giữa. Chia càng nhiều lần thì sai số càng nhỏ.', { hinh: nua },
  'Đoạn ban đầu dài *b* − *a*. Bỏ một nửa *n* lần thì độ dài chia cho 2ⁿ, lấy nửa đoạn thì chia cho 2 thêm lần nữa.',
  { ct: '{e:*Δ*_{n}} = [[*b* − *a*|2ⁿ⁺¹]]', khi: ['*b* − *a*: độ dài của đoạn **ban đầu**.', '*n*: số ở chân của *x*_{n}. Điểm giữa đầu tiên là *x*_{0}, nên *x*_{3} là điểm giữa thứ tư.', 'Nghiệm gần đúng làm tròn như thường. Sai số luôn làm tròn lên, để con số ghi ra không nhỏ hơn mức lệch thật: 0.015625 ghi là 0.0157.'] },
  { h: 'Bài mẫu' }, 'Phương trình *x*³ + *x*² − 4 = 0 có một nghiệm trong [1, 2]. Dùng phương pháp chia đôi, tính *x*_{3} và sai số của *x*_{3}.',
  { mau: [['Xét dấu ở hai đầu', '*f*(1) = 1³ + 1² − 4 = −2, *f*(2) = 2³ + 2² − 4 = 8', 'Trái dấu, nên chia đôi được.'],
    ['Điểm giữa đầu tiên', '*x*_{0} = [[1 + 2|2]] = 1.5, *f*(1.5) = 1.5³ + 1.5² − 4 = 1.625', '*f*(1) âm và *f*(1.5) dương, nên giữ [1, 1.5].'],
    ['Điểm giữa của [1, 1.5]', '*x*_{1} = [[1 + 1.5|2]] = 1.25, *f*(1.25) ≈ −0.484', '*f*(1.25) âm và *f*(1.5) dương, nên giữ [1.25, 1.5].'],
    ['Làm tiếp hai lần như vậy', '*x*_{2} = 1.375, *x*_{3} = 1.3125', 'Xem bảng bên dưới. Đề hỏi *x*_{3} nên dừng ở đó.'],
    ['Sai số', '*Δ*_{3} = [[2 − 1|2⁴]] = 0.0625', 'Cạnh đáy thùng khoảng 1.3125 dm, lệch không quá 0.0625 dm.']] },
  'Lúc làm bài thì ghi gọn thành bảng. Chỉ cần dấu của *f*, và mỗi dòng dùng đoạn mà dòng trên giữ lại.',
  { bang: { cot: ['*n*', '*a*_{n}', '*b*_{n}', '*x*_{n}', 'Dấu *f*(*x*_{n})'], hang: [['0', '1', '2', '1.5', '+'], ['1', '1', '1.5', '1.25', '−'], ['2', '1.25', '1.5', '1.375', '+'], ['3', '1.25', '1.375', '1.3125', '']] } },
  { h: 'Chỗ dễ nhầm' }, 'Hàm *f* dưới đây có đồ thị đi xuống, và *f*(*x*_{0}) dương. Giữ nửa nào?', { doi: [{ khung: [0, 0, 340, 176], hinh: nham(0), t: '*f*(*x*_{0}) dương và *f*(2) âm, nên giữ nửa bên phải. Đồ thị cắt trục ở nửa này.' }, { khung: [0, 0, 340, 176], hinh: nham(1), t: 'Giữ nửa bên trái vì *f*(*x*_{0}) dương, như ở bài cái thùng. Nghiệm nằm ở nửa vừa bị bỏ.' }] },
  { them: 'Chia đôi chắc chắn được điều gì?', nd: ['Dãy điểm giữa tiến dần về một nghiệm, vì đoạn đang giữ luôn có nghiệm và cứ ngắn đi một nửa. Thường thì *x*_{n} chỉ tới gần nghiệm chứ không trúng nghiệm.', 'Nếu đoạn ban đầu chứa nhiều nghiệm thì nửa bị bỏ vẫn có thể có nghiệm, và nghiệm đó bị bỏ sót. Vì vậy nên bắt đầu từ một khoảng cách ly nghiệm.', '*f*(*x*_{n}) không chắc nhỏ dần. Trong Hình 1.4, thùng thiếu 0.484 lít ở *x*_{1} rồi lại dư 0.490 lít ở *x*_{2}. Chỉ độ dài đoạn là luôn giảm.'] },
  { them: 'Vì sao đồ thị phải là một đường liền?', nd: ['Đồ thị dưới đây nằm dưới trục tại 1, nằm trên trục tại 2, và bị đứt ở giữa.', { hinh: dut }, 'Đường cong nhảy qua trục mà không cắt trục, nên không có nghiệm. Chia đôi mãi thì chỉ tiến tới chỗ đứt.', 'Hàm đa thức, sin *x*, cos *x* và hàm mũ liên tục ở mọi chỗ. Hàm có *x* ở mẫu thì bị đứt ở chỗ mẫu bằng 0, như tan *x* = sin *x*/cos *x* bị đứt ở chỗ cos *x* = 0.'] },
  { h: 'Luyện tập' }, { cau: 'mt-c2-b1' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c2', ct: '*x*_{n} = [[*a*_{n} + *b*_{n}|2]], *Δ*_{n} = [[*b* − *a*|2ⁿ⁺¹]]', khi: ['Phương pháp chia đôi. [*a*_{n}, *b*_{n}]: đoạn đang giữ, có *f* trái dấu ở hai đầu. *b* − *a*: độ dài đoạn ban đầu.', '*x*_{n}: nghiệm gần đúng, điểm giữa đầu tiên là *x*_{0}. *Δ*_{n}: sai số của *x*_{n}, làm tròn lên.', 'Dùng khi *f* liên tục trên [*a*, *b*] và *f*(*a*) · *f*(*b*) < 0.'] });
})();
