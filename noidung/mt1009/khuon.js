/* Khuôn câu luyện tập theo dạng của MT1009, dùng ở c1/cau-moi.js, c2/cau-moi.js. Nạp sau ten-loi.js.
   them(mã, { ten, bo, cuoi: tên đáp số, de, buoc, hinh }): câu tính, chỉ hỏi đáp số của bước cuối. Cách sai ghi ở nham của bước đó, mỗi cách sai là n(mã lỗi, con số sai, lời nhắc riêng).
   Không ghi lời nhắc riêng thì lấy lời dùng chung trong ten-loi.js. Từ nham, them() tự khai báo luôn đáp án nhiễu (HK.tn) */
(() => {
const T = HK.tenLoi.mt1009, V = HK.nhacMt, tron = (v, k) => +(Math.sign(v) * Math.round(Math.abs(v) * 10 ** k + 1e-7) / 10 ** k).toFixed(k);
/* số ở phép thế: bỏ số 0 thừa, giữ tới 6 chữ số sau dấu chấm */
const so = v => { const a = Math.abs(v); return (a > 0 && a < .001 ? (+a.toPrecision(4)).toFixed(9).replace(/0+$/, '') : String(+a.toFixed(6))).replace(/^/, v < 0 ? '−' : ''); };
const D = 'Không làm tròn ở bước giữa. Đáp số ghi 4 chữ số sau dấu chấm. Sai số làm tròn lên.', X = ' Giá trị lớn nhất được phép thì làm tròn xuống.';
HK.mt = {
  tron, so, lech: (a, k) => Math.abs(tron(a, k) - a),
  n: (k, gt, vi = V[k]) => ({ k, gt, vi: typeof vi === 'function' ? vi : () => vi }),
  buoc: (hoi, ct, viSao, dap, the, o) => ({ hoi, dv: '', ct, viSao, dap, the, ...o }),
  them(ma, q) {
    const id = 'mt-' + ma, c = q.buoc.at(-1); HK.cau[id] = { id, loai: 'buoc', duoi: D + (c.lam === 'xuong' ? X : ''), ...q, cuoi: [[q.buoc.length - 1, q.cuoi]] };
    HK.tn(id, { hoi: '', sai: c.nham.map((x, i) => [T[x.k], i]) });
  },
  /* câu hiểu: phương án đầu là phương án đúng, mỗi phương án sai gồm chữ, lời giải thích, mã lỗi */
  hieu(ma, ten, hoi, ...pa) { const id = 'mt-' + ma; HK.cau[id] = { id, mon: 'mt1009', loai: 'chon', ten, hoi, pa: pa.map(([t, vi], i) => ({ t, vi, ...(!i && { dung: 1 }) })) }; HK.tn(id, { ten: pa.map((p, i) => i ? T[p[2]] : '') }); },
  /* lặp n lần từ x */
  lap: (g, x, n) => { while (n-- > 0) x = g(x); return x; },
  /* chia đôi: đoạn [u, v] sau n lần chia */
  doan: (f, u, v, n) => { while (n-- > 0) { const m = (u + v) / 2; if (f(u) * f(m) < 0) v = m; else u = m; } return [+u.toFixed(9), +v.toFixed(9)]; },
  /* y = x³ và y = M sin x, giao điểm và đoạn [a, b] trên trục x */
  haiDoThi(b) {
    const xm = b.b * 1.12, ym = xm ** 3, { he, duong, truc, moc, cham } = HK.dt, g = he(0, xm, 90, 600, 300, 250 / ym), h1 = x => x ** 3, h2 = x => b.M * Math.sin(x), [u] = HK.mt.doan(b.f, b.a, b.b, 30), y = g.Y(h1(u)), c = HK.f(g.X(u));
    return { so: 'của đề', chuThich: 'Hai đồ thị cắt nhau trong đoạn đề cho.', khung: [0, 0, 700, 346], to: true, p0: {}, ve: k => { k.duong(`M${g.X(b.a)} 300H${g.X(b.b)}`, { c: 's', w: 7, o: .45 }).ten(90, 316, 90, 24, 'ink', 2, 12).chu(76, 34, '*y*', { a: 'phai' }); truc(k, g, 74, 640); moc(k, g, b.a, String(b.a)); moc(k, g, b.b, String(b.b)); k.chu(76, 322, '0', { a: 'phai' })
      .duong(duong(g, h1, 0, xm), { c: 'v', w: 3 }).duong(duong(g, h2, 0, xm), { c: 'm', w: 3 }).duong(`M${c} ${HK.f(y)}V300`, { c: 'mut', w: 1.4, net: 1 }).chu(g.X(xm) + 8, g.Y(ym) + 6, '*y* = *x*³', { c: 'v' }).chu(g.X(xm) + 8, g.Y(h2(xm)) + 7, `${b.M} sin *x*`, { c: 'm' }); cham(k, g.X(u), y, 's', 7); } };
  },
  /* bể hình cầu có nước cao h */
  beCau(b, h) {
    const s = 120 / b.R, x = 330, y = 140, R = 120, yn = y + R - h * s, r = Math.sqrt(R * R - (yn - y) ** 2), g = HK.f;
    return { so: 'của đề', chuThich: 'Bể hình cầu chứa nước.', khung: [0, 0, 700, 280], to: true, p0: {}, ve: k => k.tron(x, y, R, { f: 'vat2', c: 'none' }).duong(`M${g(x - r)} ${g(yn)}A${R} ${R} 0 0 0 ${g(x + r)} ${g(yn)}Z`, { f: 'tt', c: 't', w: 1.6 }).tron(x, y, R, { f: 'none', c: 'ink' })
      .ten(x, y, x - R * .8, y - R * .6, 'ink', 1.6, 9).tron(x, y, 3, { f: 'ink', c: 'none' }).chu(x - R * .8 - 8, y - R * .6 - 6, `*R* = ${b.R} m`, { a: 'phai' })
      .duong(`M${g(x + r)} ${g(yn)}H${x + R + 50}M${x} ${y + R}H${x + R + 50}`, { c: 'mut', w: 1.2 }).ktd(yn, y + R, x + R + 40, '*h*') };
  },
  /* đảo B, bờ biển nằm ngang, D bên trái và trạm A bên phải như bài giảng */
  banDoDao(b) {
    const s = Math.min(400 / b.L, 150 / b.w), xD = 160, xA = xD + b.L * s, bo = 74, yB = bo + b.w * s, P = xD + 2.4 * s, H = yB + 34, c = HK.dt.cham;
    return { so: 'của đề', chuThich: 'Tuyến cáp từ trạm điện *A* ra đảo *B*.', khung: [0, 0, 700, Math.round(H)], to: true, p0: {}, ve: k => { k.hcn(0, 0, 700, bo, { f: 'vat2', c: 'none' }).hcn(0, bo, 700, H - bo, { f: 'tt', c: 'none', o: .6 }).duong(`M0 ${bo}H700`, { c: 'mut', w: 1.6 }).duong(`M${xD} ${bo}V${yB - 13}`, { c: 'mut', w: 1.4, da: '5 4' }).duong(`M${P} ${bo}H${xA}`, { c: 'c', w: 6 }).duong(`M${P} ${bo}L${xD} ${yB}`, { c: 't', w: 6 })
      .hcn(xA - 10, bo - 10, 20, 20).tron(xD, yB, 13).kt(xD, xA, 24, `${b.L} km`, { g: 44, doc: -8 }).chu(xD - 14, bo - 10, '*D*', { a: 'phai' }).chu(P, bo - 14, '*P*', { a: 'giua' }).chu((xD + P) / 2, bo - 12, '*x*', { a: 'giua' }).chu(xA + 18, bo - 12, '*A*').chu(xD - 22, yB + 7, '*B*', { a: 'phai' }).chu(xD - 12, (bo + yB) / 2 + 7, `${b.w} km`, { a: 'phai' }); c(k, xD, bo, 'ink', 4.5); c(k, P, bo, 'm', 8); } };
  },
  /* nhà máy A phía trên, sông nằm ngang, kho B ở bờ dưới đối diện D */
  banDoSong(b) {
    const s = Math.min(420 / b.L, 190 / (b.p + b.w)), xC = 150, xD = xC + b.L * s, yA = 40, y1 = yA + b.p * s, y2 = y1 + b.w * s, P = xC + b.L * .6 * s, H = y2 + 84, c = HK.dt.cham;
    return { so: 'của đề', chuThich: 'Tuyến ống từ nhà máy *A* tới kho *B*.', khung: [0, 0, 700, Math.round(H)], to: true, p0: {}, ve: k => { k.hcn(0, 0, 700, H, { f: 'vat2', c: 'none' }).hcn(0, y1, 700, y2 - y1, { f: 'tt', c: 'none' }).duong(`M0 ${HK.f(y1)}H700M0 ${HK.f(y2)}H700`, { c: 'mut', w: 1.6 }).duong(`M${xC} ${yA}V${HK.f(y1)}M${HK.f(xD)} ${HK.f(y1)}V${HK.f(y2)}`, { c: 'mut', w: 1.4, da: '5 4' }).duong(`M${xC} ${yA}L${HK.f(P)} ${HK.f(y1)}`, { c: 'c', w: 6 }).duong(`M${HK.f(P)} ${HK.f(y1)}L${HK.f(xD)} ${HK.f(y2)}`, { c: 't', w: 6 })
      .hcn(xC - 10, yA - 10, 20, 20).hcn(xD - 10, y2 - 10, 20, 20).chu(xC - 18, yA + 7, '*A*', { a: 'phai' }).chu(xC - 12, y1 + 22, '*C*', { a: 'phai' }).chu(xC - 12, (yA + y1) / 2 + 9, `${b.p} km`, { a: 'phai' }).chu(P + 4, y1 - 14, '*P*').chu((xC + P) / 2, y1 + 24, '*x*', { a: 'giua' }).chu(xD + 12, y1 - 8, '*D*').chu(xD + 18, y2 + 20, '*B*').chu(xD + 12, (y1 + y2) / 2 + 7, `${b.w} km`).kt(xC, xD, H - 24, `${b.L} km`, { g: 44 }); c(k, xC, y1, 'ink', 4.5); c(k, xD, y1, 'ink', 4.5); c(k, P, y1, 'm', 8); } };
  },
  hinhTru(b) {
    const s = Math.min(26, 400 / b.h, 62 / b.r), R = b.r * s, L = b.h * s, x = 350 - L / 2, y = 96, e = R * .34, g = HK.f;
    return { so: 'của đề', chuThich: 'Trục thép hình trụ.', khung: [0, 0, 700, 236], to: true, p0: {}, ve: k => k.duong(`M${g(x)} ${g(y - R)}H${g(x + L)}A${g(e)} ${g(R)} 0 0 1 ${g(x + L)} ${g(y + R)}H${g(x)}Z`, { f: 'vat', c: 'ink' }).duong(`M${g(x - e)} ${y}A${g(e)} ${g(R)} 0 1 1 ${g(x + e)} ${y}A${g(e)} ${g(R)} 0 1 1 ${g(x - e)} ${y}Z`, { f: 'vat2', c: 'ink' })
      .ten(x, y, x, y - R, 'ink', 1.6, 9).tron(x, y, 3, { f: 'ink', c: 'none' }).duong(`M${g(x - e - 22)} ${y - R / 2}H${g(x - 3)}`, { c: 'mut', w: 1.2 }).chu(x - e - 28, y - R / 2 + 7, `*r* = ${b.r} cm`, { a: 'phai' }).kt(x, x + L, 196, `*h* = ${b.h} cm`, { g: 56, doc: 36 }) };
  }
};
})();
