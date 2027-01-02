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
  hinhTru(b) {
    const s = Math.min(26, 400 / b.h, 62 / b.r), R = b.r * s, L = b.h * s, x = 350 - L / 2, y = 96, e = R * .34, g = HK.f;
    return { so: 'của đề', chuThich: 'Trục thép hình trụ.', khung: [0, 0, 700, 236], to: true, p0: {}, ve: k => k.duong(`M${g(x)} ${g(y - R)}H${g(x + L)}A${g(e)} ${g(R)} 0 0 1 ${g(x + L)} ${g(y + R)}H${g(x)}Z`, { f: 'vat', c: 'ink' }).duong(`M${g(x - e)} ${y}A${g(e)} ${g(R)} 0 1 1 ${g(x + e)} ${y}A${g(e)} ${g(R)} 0 1 1 ${g(x - e)} ${y}Z`, { f: 'vat2', c: 'ink' })
      .ten(x, y, x, y - R, 'ink', 1.6, 9).tron(x, y, 3, { f: 'ink', c: 'none' }).duong(`M${g(x - e - 22)} ${y - R / 2}H${g(x - 3)}`, { c: 'mut', w: 1.2 }).chu(x - e - 28, y - R / 2 + 7, `*r* = ${b.r} cm`, { a: 'phai' }).kt(x, x + L, 196, `*h* = ${b.h} cm`, { g: 56, doc: 36 }) };
  }
};
})();
