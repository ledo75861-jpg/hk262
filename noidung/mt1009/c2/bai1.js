(() => {
const { he, duong, truc, moc, cham } = HK.dt, f = HK.f, so = v => String(+v.toFixed(4)).replace('-', '−');
const ham = x => x ** 3 + x * x - 4, nghiem = 1.31459621227;
/* hình 1.1: đồ thị đi từ dưới lên trên trục */
const G1 = he(1, 2, 120, 470, 196, 21), cat = { so: '1.1', chuThich: 'Đồ thị cắt trục *x* ở một điểm giữa 1 và 2.', khung: [0, 0, 600, 260], p0: { x: 1, ng: 0 },
  ve(b, p) { truc(b, G1, 80, 510); moc(b, G1, 1, '1', 1); moc(b, G1, 2, '2'); b.duong(duong(G1, ham, 1, Math.max(1.001, p.x)), { c: 'v', w: 3 }); cham(b, G1.X(p.x), G1.Y(ham(p.x)), 'v', 7);
    if (p.ng > .01) { cham(b, G1.X(nghiem), G1.oy, 's', 7, p.ng); b.chi(G1.X(nghiem) - 16, 124, G1.X(nghiem), G1.oy - 9, 'Nghiệm', { a: 'phai', dx: 20, dy: -8, o: p.ng }); } },
  canh: [{ ten: 'Đi dọc theo đồ thị', chu: 'Đồ thị là một đường liền, nên muốn đi từ phía dưới lên phía trên trục *x* thì phải cắt trục. Ta chưa biết điểm cắt nằm ở vị trí nào.', buoc: [[3000, { x: 2 }], [500, { ng: 1 }]] }] };
/* hình 1.2: đoạn chứa nghiệm ngắn dần */
const DOAN = [[1, 2], [1, 1.5], [1.25, 1.5], [1.25, 1.375]], giua = ([u, v]) => (u + v) / 2, G = he(1, 2, 190, 540, 204, 22.5), HY = 274, HC = 31;
const chia = { so: '1.2', chuThich: 'Đoạn chứa nghiệm ngắn đi một nửa sau mỗi lần chia.', khung: [0, 0, 600, 380], p0: { a: 1, b: 2, x: 1.5, d: 0, r0: 1, r1: 0, r2: 0, r3: 0, t0: 0, t1: 0, t2: 0, t3: 0 },
  ve(b, p) {
    b.hcn(G.X(p.a), 16, G.X(p.b) - G.X(p.a), 226, { f: 'st', c: 'none', o: .55 }); truc(b, G, 150, 560); moc(b, G, 1, '1', 1); moc(b, G, 2, '2');
    b.duong(duong(G, ham, 1, 2), { c: 'v', w: 3 }).chu(G.X(1.72), G.Y(6.4), '*f*(*x*)', { a: 'phai', c: 'v' });
    if (p.d > .01) { b.duong(`M${f(G.X(p.x))} ${G.oy}V${f(G.Y(ham(p.x)))}`, { c: 'm', w: 2, da: '5 4', o: p.d }); cham(b, G.X(p.x), G.Y(ham(p.x)), 'm', 6.5, p.d); }
    DOAN.forEach((d, n) => { const o = p['r' + n], y = HY + n * HC; if (o < .01) return; const u = G.X(d[0]), v = G.X(d[1]);
      b.hcn(u, y - 6, v - u, 12, { f: 's', c: 'none', o }).chu(u - 8, y + 7, so(d[0]), { a: 'phai', o }).chu(v + 8, y + 7, so(d[1]), { o });
      b.chu(0, y + 7, `*x*_{${n}} = ${so(giua(d))}`, { c: 'm', o: p['t' + n] }); cham(b, G.X(giua(d)), y, 'm', 6, p['t' + n]); });
  },
  canh: [['Điểm giữa của đoạn [1, 2]', '*f*(1) âm và *f*(1.5) dương, nên nghiệm nằm giữa 1 và 1.5. Ta giữ đoạn [1, 1.5] và bỏ đoạn [1.5, 2].'],
    ['Điểm giữa của đoạn [1, 1.5]', '*f*(1.25) âm và *f*(1.5) dương, nên nghiệm nằm giữa 1.25 và 1.5. Lần này ta giữ nửa bên phải, là đoạn [1.25, 1.5].'],
    ['Điểm giữa của đoạn [1.25, 1.5]', '*f*(1.25) âm và *f*(1.375) dương, nên ta giữ đoạn [1.25, 1.375].'],
    ['Điểm giữa của đoạn [1.25, 1.375]', 'Đoạn chứa nghiệm chỉ còn dài 0.125, nên điểm giữa *x*_{3} = 1.3125 đã nằm gần nghiệm. Muốn gần hơn nữa thì ta chia tiếp.']].map(([ten, chu], n) => ({ ten, chu,
      buoc: [[n ? 300 : 10, { d: 0 }], [n ? 700 : 10, { x: giua(DOAN[n]) }], [500, { d: 1, ['t' + n]: 1 }], ...(n < 3 ? [[500, {}], [1000, { a: DOAN[n + 1][0], b: DOAN[n + 1][1], ['r' + (n + 1)]: 1 }]] : [])] })) };
/* chỗ dễ nhầm: hàm đi xuống */
const N = he(1, 2, 50, 290, 92, 1), xuong = x => 62 - 104 * (x - 1) ** 1.35, nham = sai => b => { b.hcn(N.X(sai ? 1 : 1.5), 14, 120, 152, { f: sai ? 'sait' : 'st', c: 'none', o: sai ? 1 : .55 }); truc(b, N, 20, 308); moc(b, N, 1, '1'); moc(b, N, 2, '2', 1); b.duong(duong(N, xuong, 1, 2), { c: 'v', w: 3 }).duong(`M${N.X(1.5)} ${N.oy}V${N.Y(xuong(1.5))}`, { c: 'm', w: 2, da: '5 4' }); cham(b, N.X(1.5), N.Y(xuong(1.5)), 'm', 6.5); b.chu(N.X(1.5), 120, '*x*_{0}', { a: 'giua', c: 'm' }).chu(N.X(1) + 62, 24, '*f*(*x*)', { c: 'v' }); };
HK.bai['mt1009-c2-b1'] = { mon: 'mt1009', ten: 'Tìm nghiệm bằng phương pháp chia đôi', phut: 6, moi: ['nghiệm gần đúng', 'phương pháp chia đôi'], khoi: [
  'Đồ thị của một hàm số nằm dưới trục *x* tại *x* = 1 và nằm trên trục *x* tại *x* = 2.', { hinh: cat },
  'Đồ thị ở Hình 1.1 là của hàm số {v:*f*(*x*)} = *x*³ + *x*² − 4. Hoành độ của điểm cắt là {s:nghiệm} của phương trình *x*³ + *x*² − 4 = 0.',
  'Phương trình này không có công thức nghiệm gọn như phương trình bậc hai. Vì vậy ta đi tìm một số đủ gần nghiệm, gọi là **nghiệm gần đúng**.',
  { h: 'Đoạn nào chắc chắn chứa nghiệm?' },
  'Khi chưa có đồ thị, ta tính giá trị của *f* ở hai đầu đoạn. Ở đây *f*(1) = −2 và *f*(2) = 8. Hai giá trị trái dấu cho biết đồ thị nằm ở hai phía của trục *x*, nên đoạn [1, 2] chứa nghiệm.',
  { ct: '*f*(*a*) · *f*(*b*) < 0', khi: ['*a*, *b*: hai đầu của đoạn [*a*, *b*]. Tích âm nghĩa là *f*(*a*) và *f*(*b*) trái dấu.', 'Dùng khi *f* **liên tục** trên đoạn [*a*, *b*], tức là đồ thị không bị đứt.'] },
  { h: 'Chia đôi đoạn chứa nghiệm' },
  'Ta lấy điểm giữa của đoạn rồi tính giá trị của *f* tại đó. Dấu của giá trị này cho biết nghiệm nằm ở nửa nào, nên ta bỏ được nửa còn lại.', { hinh: chia }, { moc: 1 },
  'Cách làm này gọi là **phương pháp chia đôi**. Các điểm giữa được viết chung là {m:*x*_{n}}. Chỉ số dưới *n* cho biết đoạn đã được chia đôi bao nhiêu lần.',
  { ct: '{m:*x*_{n}} = [[*a*_{n} + *b*_{n}|2]]', khi: ['*a*_{n}, *b*_{n}: hai đầu của đoạn được giữ lại sau *n* lần chia. Đoạn ban đầu là [*a*_{0}, *b*_{0}].', '{m:*x*_{n}}: điểm giữa của đoạn đó, cũng là nghiệm gần đúng.', 'Sau khi tính *f*(*x*_{n}), ta giữ nửa đoạn có *f* trái dấu ở hai đầu. Nếu *f*(*x*_{n}) = 0 thì *x*_{n} chính là nghiệm.'] },
  { h: 'Bài mẫu' }, 'Dùng phương pháp chia đôi trên đoạn [1, 2], tính nghiệm gần đúng *x*_{3} của phương trình *x*³ + *x*² − 4 = 0.',
  'Ta ghi bài làm thành bảng. Mỗi dòng bắt đầu bằng đoạn vừa được giữ lại ở dòng trên. Cột cuối chỉ cần ghi dấu, vì dấu của *f*(*x*_{n}) đã đủ để chọn nửa đoạn.',
  { bang: { cot: ['*n*', '*a*_{n}', '*b*_{n}', '*x*_{n}', 'Dấu của *f*(*x*_{n})'], hang: [['0', '1', '2', '1.5', '+'], ['1', '1', '1.5', '1.25', '−'], ['2', '1.25', '1.5', '1.375', '+'], ['3', '1.25', '1.375', '**1.3125**', '']] } },
  { h: 'Chỗ dễ nhầm' }, 'Hàm số dưới đây có *f*(1) dương, *f*(*x*_{0}) dương và *f*(2) âm. Ta giữ nửa đoạn nào?', { doi: [{ khung: [0, 0, 340, 176], hinh: nham(0), t: '*f*(*x*_{0}) và *f*(2) trái dấu, nên ta giữ nửa bên phải.' }, { khung: [0, 0, 340, 176], hinh: nham(1), t: 'Thấy *f*(*x*_{0}) dương thì giữ nửa bên trái, giống lần chia đầu tiên ở bài mẫu. Ở nửa này *f* dương cả hai đầu, nên nghiệm đã bị bỏ đi.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c2-b1' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c2', ct: '*x*_{n} = [[*a*_{n} + *b*_{n}|2]]', khi: ['Phương pháp chia đôi. [*a*_{n}, *b*_{n}]: đoạn được giữ lại sau *n* lần chia, có *f* trái dấu ở hai đầu.', '*x*_{n}: nghiệm gần đúng. *x*_{0} là điểm giữa của đoạn ban đầu.', 'Dùng khi *f* liên tục trên [*a*, *b*] và *f*(*a*) · *f*(*b*) < 0.'] });
})();
