/* Các bộ phận hình dùng chung cho câu luyện tập chương 1: nền gạch chéo, thanh xiên, kích thước có chữ dài, khối 3D */
(() => {
const f = HK.f, R = Math.PI / 180, net = ds => 'M' + ds.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z';
/* bề rộng của chữ trong hình ở cỡ chữ điện thoại */
const rong = t => t.replace(/[*{}_]/g, '').length * 11.8 + 6, KX = .46, KY = .34;
const H = HK.h1 = { net, rong,
  /* nền gạch chéo, canh: cạnh nào chạm vật ('duoi', 'tren', 'phai', 'trai') */
  nen(k, x, y, w, h, canh) {
    let d = ''; for (let c = 12; c < w + h; c += 13) { const x1 = Math.max(0, c - h), x2 = Math.min(w, c); d += `M${f(x + x1)} ${f(y + c - x1)}L${f(x + x2)} ${f(y + c - x2)}`; }
    const [X, Y] = [x + w, y + h]; return k.hcn(x, y, w, h, { f: 'vat2', c: 'none' }).duong(d, { c: 'mut', w: 1.2 }).duong({ duoi: `M${f(x)} ${f(Y)}H${f(X)}`, tren: `M${f(x)} ${f(y)}H${f(X)}`, phai: `M${f(X)} ${f(y)}V${f(Y)}`, trai: `M${f(x)} ${f(y)}V${f(Y)}` }[canh], { c: 'ink' });
  },
  /* thanh thẳng nối hai điểm, r: nửa bề rộng */
  thanh(k, x1, y1, x2, y2, r, o = {}) { const l = Math.hypot(x2 - x1, y2 - y1), a = (y1 - y2) / l * r, b = (x2 - x1) / l * r; return k.duong(net([[x1 + a, y1 + b], [x2 + a, y2 + b], [x2 - a, y2 - b], [x1 - a, y1 - b]]), { f: 'vat', c: 'ink', ...o }); },
  khop: (k, x, y, r = 6) => k.tron(x, y, r, { f: 'bg' }),
  /* kích thước ngang; chữ không vừa giữa hai đầu thì đặt phía trên ('tren'), phía dưới ('duoi') hoặc bên phải ('phai') */
  kt(k, x1, x2, y, t, noi = 'duoi', o = {}) {
    const w = rong(t); if (x2 - x1 > w + 44) return k.kt(x1, x2, y, t, { g: w / 2 + 5, ...o });
    const m = (x1 + x2) / 2; k.duong(`M${f(x1)} ${y - (o.doc ?? 14)}V${y + 8}M${f(x2)} ${y - (o.doc ?? 14)}V${y + 8}`, { c: 'mut', w: 1.2 }).ten(m, y, x1, y, 'mut', 1.4, 9).ten(m, y, x2, y, 'mut', 1.4, 9);
    return noi === 'phai' ? k.chu(x2 + 9, y + 7, t) : noi === 'trai' ? k.chu(x1 - 9, y + 7, t, { a: 'phai' }) : k.chu(m, noi === 'tren' ? y - 13 : y + 29, t, { a: 'giua' });
  },
  /* kích thước đứng; ben: đặt chữ bên phải đường kích thước */
  ktd(k, y1, y2, x, t, ben) { if (!ben && Math.abs(y2 - y1) > 52) return k.ktd(y1, y2, x, t); const m = (y1 + y2) / 2; return k.duong(`M${x - 8} ${f(y1)}H${x + 8}M${x - 8} ${f(y2)}H${x + 8}`, { c: 'mut', w: 1.2 }).ten(x, m, x, y1, 'mut', 1.4, 9).ten(x, m, x, y2, 'mut', 1.4, 9).chu(x + 12, m + 7, t); },
  /* góc giữa phương ngang và một thanh, a0 tới a1 tính bằng độ, trục đứng hướng xuống */
  goc: (k, x, y, r, a0, a1) => k.cung(x, y, r, a0, a1, 'mut', 1.8, 0),
  dut: (k, d, o = {}) => k.duong(d, { c: 'mut', w: 1.8, da: '7 5', ...o }),
  /* chốt nhìn dọc theo thanh ngang: hai má của thanh treo ở ngoài, thanh ngang ở giữa */
  chot(k, U, e, treo, ngang, chot) { return k.hcn(U - 44, 66 + e, 88, 22, { f: 'vat2' }).hcn(U - 9, 36 + e, 18, 30, { f: 'vat2' }).hcn(U - 44, 66 + e, 22, 118, { f: 'vat2' }).hcn(U + 22, 66 + e, 22, 118, { f: 'vat2' }).hcn(U - 19, 106 + e, 38, 88).hcn(U - 54, 140 + e, 108, 20, { f: 'panel' }).chu(U, 22 + e, treo, { a: 'giua' }).chu(U, 222 + e, ngang, { a: 'giua' }).ten(U - 66, 150 + e, U - 55, 150 + e, 'mut', 1.4, 7).chu(U - 70, 157 + e, chot, { a: 'phai' }); },
  /* dầm hoặc thanh ngang tách riêng. luc: [x, góc của mũi tên (độ, 90 là lên), tên, màu, dịch chữ x, y, 1 nếu mũi tên đẩy vào điểm đặt] */
  tach(k, x1, x2, y, luc, l = 62) {
    k.hcn(x1 - 8, y - 8, x2 - x1 + 16, 16);
    for (const [x, g, t, c, dx, dy, day] of luc) { const ux = Math.cos(g * R), uy = -Math.sin(g * R), r = 11, a = [x + ux * r, y + uy * r], b = [x + ux * (r + l), y + uy * (r + l)], d = [x - ux * (r + l), y - uy * (r + l)], e = [x - ux * r, y - uy * r]; if (day) k.ten(...d, ...e, c, 4.5, 18); else k.ten(...a, ...b, c, 4.5, 18); const m = day ? d : b; k.chu(m[0] + dx, m[1] + dy, t, { c, a: dx < 0 ? 'phai' : dx > 0 ? '' : 'giua' }); }
    return k;
  },
  /* hình chiếu xiên: x sang phải, y là chiều sâu chạy chếch lên về bên phải, z là chiều đứng */
  P3: (X, Y) => (x, y, z) => [X + x + y * KX, Y - z - y * KY],
  hop: (k, P, x0, x1, w, z0, z1, m = 'vat', m2 = 'vat2') => k.duong(net([P(x0, 0, z0), P(x1, 0, z0), P(x1, 0, z1), P(x0, 0, z1)]), { f: m, c: 'ink' }).duong(net([P(x0, 0, z1), P(x1, 0, z1), P(x1, w, z1), P(x0, w, z1)]), { f: m2, c: 'ink' }).duong(net([P(x1, 0, z0), P(x1, w, z0), P(x1, w, z1), P(x1, 0, z1)]), { f: m, c: 'ink' }),
  /* đầu bu lông: hình trụ đứng, tâm đáy ở (x, y, z) */
  tru(k, P, x, y, z, r, h) { const g = Math.atan2(KX, 1), vong = (a, b, zz) => Array.from({ length: 25 }, (_, i) => { const t = a + (b - a) * i / 24; return P(x + r * Math.cos(t), y + r * Math.sin(t), zz); }); return k.duong(net([...vong(g + Math.PI, g + 2 * Math.PI, z), ...vong(g, g + Math.PI, z + h)]), { f: 'panel', c: 'ink' }).duong(net(vong(0, 2 * Math.PI, z + h)), { f: 'panel', c: 'ink' }); },
  /* kích thước dọc theo chiều sâu, dời sang phải và xuống dưới cạnh đó */
  ktsau(k, P, x, w, z, t, d = 14) { const a = P(x, 0, z), b = P(x, w, z), q = [[a[0] + d, a[1] + d * .55], [b[0] + d, b[1] + d * .55]], m = [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2]; return k.duong(`M${f(a[0] + 3)} ${f(a[1] + 2)}L${f(q[0][0] + 5)} ${f(q[0][1] + 3)}M${f(b[0] + 3)} ${f(b[1] + 2)}L${f(q[1][0] + 5)} ${f(q[1][1] + 3)}`, { c: 'mut', w: 1.2 }).ten(...m, ...q[0], 'mut', 1.4, 9).ten(...m, ...q[1], 'mut', 1.4, 9).chu(m[0] + 17, m[1] + 16, t); },
  keo(k, P, x, w, z, d, t) { const p = P(x, w / 2, z); k.ten(p[0], p[1], p[0] + d, p[1], 'p', 4.5, 18); return k.chu(p[0] + d + (d > 0 ? 9 : -9), p[1] + 7, t, { c: 'p', a: d > 0 ? '' : 'phai' }); } };
})();
