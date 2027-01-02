/* Hình dùng chung của môn Triết: cây xoài (vật chất, màu c), bong bóng ý thức (màu n), người */
(() => {
const f = HK.f, TRAI = [[-34, -74], [4, -62], [36, -78]];
HK.sp = {
  /* cây xoài, gốc ở (x, y), k: tỉ lệ, o: độ mờ, t: trái đã chín tới đâu (0 tới 1), ao: cây chỉ là cảm giác, vẽ nét đứt màu ý thức, heo: lá vàng tới đâu */
  cay(b, x, y, k = 1, o = 1, t = 0, ao = 0, heo = 0) {
    const q = (dx, dy) => `${f(x + dx * k)} ${f(y + dy * k)}`, w = Math.max(1.2, 2 * Math.min(1, k * 1.2));
    b.duong(ao ? `M${q(-9, 0)}C${q(-5, -18)} ${q(-5, -30)} ${q(-6, -40)}M${q(9, 0)}C${q(5, -18)} ${q(5, -30)} ${q(6, -40)}` : `M${q(-9, 0)}C${q(-5, -20)} ${q(-6, -35)} ${q(-8, -60)}L${q(8, -60)}C${q(6, -35)} ${q(5, -20)} ${q(9, 0)}Z`, { f: ao ? 'none' : 'vat', c: ao ? 'n' : 'ink', w, o, da: ao && '7 5' });
    const tan = `M${q(-30, -48)}C${q(-66, -46)} ${q(-72, -88)} ${q(-46, -96)}C${q(-48, -130)} ${q(-8, -142)} ${q(6, -124)}C${q(34, -138)} ${q(58, -116)} ${q(50, -94)}C${q(74, -84)} ${q(64, -46)} ${q(32, -48)}C${q(16, -38)} ${q(-14, -38)} ${q(-30, -48)}Z`;
    b.duong(tan, { f: ao ? 'none' : 'ct', c: ao ? 'n' : 'c', w, o, da: ao && '7 5' });
    if (heo > .01) b.duong(tan, { f: 'mt', c: 'm', w, o: o * heo });
    if (t > .01) TRAI.forEach(([dx, dy]) => b.duong(`M${q(dx, dy - 10)}V${f(y + (dy - 3) * k)}`, { c: 'ink', w: w * .7, o: o * t }).tron(x + dx * k, y + (dy + 5) * k, 8 * k * t, { f: ao ? 'none' : 'mt', c: ao ? 'n' : 'm', w, o: o * t }));
  },
  /* bong bóng ý thức, tâm (x, y), cao 2r; trong là hình ảnh của cây. i: hình ảnh hiện tới đâu, t: trái trong hình ảnh, vc: tô màu vật chất, dùng khi vẽ cách hiểu nhầm */
  bong(b, x, y, r, o = 1, i = 1, t = 0, vc = 0) {
    const q = (dx, dy) => `${f(x + dx * r)} ${f(y + dy * r)}`;
    b.duong(`M${q(-.9, .62)}C${q(-1.5, .6)} ${q(-1.55, -.2)} ${q(-1.1, -.3)}C${q(-1.15, -.95)} ${q(-.4, -1.12)} ${q(-.1, -.82)}C${q(.3, -1.2)} ${q(1.05, -.9)} ${q(1, -.35)}C${q(1.55, -.3)} ${q(1.5, .6)} ${q(.95, .62)}C${q(.7, 1.02)} ${q(.1, 1.02)} ${q(-.05, .8)}C${q(-.3, 1.04)} ${q(-.8, .98)} ${q(-.9, .62)}Z`, { f: vc ? 'ct' : 'nt', c: vc ? 'c' : 'n', o });
    if (i > .01) this.cay(b, x, y + r * .68, r / 100, o * i, t);
  },
  /* người nhìn sang phải, chân ở (x, y), cao 150·k. m: mắt mở (1) hay nhắm (0) */
  nguoi(b, x, y, k = 1, m = 1, o = 1) {
    const q = (dx, dy) => `${f(x + dx * k)} ${f(y + dy * k)}`;
    b.duong(`M${q(-22, 0)}V${f(y - 62 * k)}C${q(-22, -84)} ${q(-12, -92)} ${q(0, -92)}C${q(12, -92)} ${q(22, -84)} ${q(22, -62)}V${f(y)}Z`, { f: 'vat', c: 'ink', o });
    b.duong(`M${q(-20, -120)}C${q(-20, -146)} ${q(20, -148)} ${q(21, -122)}L${q(28, -112)}L${q(20, -109)}C${q(18, -92)} ${q(-18, -92)} ${q(-20, -120)}Z`, { f: 'vat2', c: 'ink', o });
    if (m > .5) b.tron(x + 11 * k, y - 121 * k, 2.8 * k, { f: 'ink', c: 'none', o }); else b.duong(`M${q(6, -121)}Q${q(11, -117)} ${q(16, -121)}`, { c: 'ink', w: 2, o });
  },
  /* ba chấm nối đầu người với bong bóng */
  cham(b, x1, y1, x2, y2, o = 1) { [[.12, 4], [.48, 6], [.9, 8]].forEach(([u, r]) => b.tron(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, r, { f: 'nt', c: 'n', o })); },
  /* cái bàn, chân ở y */
  ban(b, x, y, k = 1, o = 1) { b.duong(`M${f(x - 34 * k)} ${f(y - 46 * k)}H${f(x + 34 * k)}V${f(y - 38 * k)}H${f(x + 28 * k)}V${f(y)}H${f(x + 21 * k)}V${f(y - 38 * k)}H${f(x - 21 * k)}V${f(y)}H${f(x - 28 * k)}V${f(y - 38 * k)}H${f(x - 34 * k)}Z`, { f: 'vat', c: 'ink', w: Math.max(1.4, 2 * k), o }); },
  /* trái xoài nằm ngang, tâm (x, y), dài 2·52·k; v: đã vàng tới đâu */
  trai(b, x, y, k = 1, v = 1, o = 1) {
    const q = (dx, dy) => `${f(x + dx * k)} ${f(y + dy * k)}`, d = `M${q(-52, 4)}C${q(-50, -34)} ${q(-10, -40)} ${q(18, -30)}C${q(44, -24)} ${q(58, -4)} ${q(50, 10)}C${q(36, 34)} ${q(-10, 38)} ${q(-30, 30)}C${q(-44, 26)} ${q(-52, 18)} ${q(-52, 4)}Z`;
    b.duong(d, { f: 'ct', c: 'c', o }).duong(d, { f: 'mt', c: 'm', o: o * v }).duong(`M${q(-51, 2)}L${q(-62, -6)}`, { c: 'ink', w: 3, o });
  },
  /* trái chuối, tâm (x, y) */
  chuoi(b, x, y, k = 1, o = 1) { const q = (dx, dy) => `${f(x + dx * k)} ${f(y + dy * k)}`; b.duong(`M${q(-40, -14)}C${q(-26, 22)} ${q(22, 24)} ${q(42, -10)}L${q(36, -14)}C${q(18, 4)} ${q(-16, 4)} ${q(-34, -18)}Z`, { f: 'mt', c: 'm', o }); },
  /* mặt trời, tâm (x, y) */
  nang(b, x, y, r, o = 1) { let d = ''; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; d += `M${f(x + Math.cos(a) * r * 1.35)} ${f(y + Math.sin(a) * r * 1.35)}L${f(x + Math.cos(a) * r * 1.75)} ${f(y + Math.sin(a) * r * 1.75)}`; } b.duong(d, { c: 'm', w: 2.5, o }).tron(x, y, r, { f: 'mt', c: 'm', o }); },
  /* giọt nước, đỉnh ở (x, y − 1.6r) */
  giot(b, x, y, r, o = 1) { b.duong(`M${f(x)} ${f(y - 1.6 * r)}C${f(x + .5 * r)} ${f(y - .7 * r)} ${f(x + r)} ${f(y - .3 * r)} ${f(x + r)} ${f(y + .2 * r)}A${f(r)} ${f(r)} 0 1 1 ${f(x - r)} ${f(y + .2 * r)}C${f(x - r)} ${f(y - .3 * r)} ${f(x - .5 * r)} ${f(y - .7 * r)} ${f(x)} ${f(y - 1.6 * r)}Z`, { f: 'vt', c: 'v', o }); },
  /* đám mây có mưa */
  mua(b, x, y, k = 1, o = 1) { const q = (dx, dy) => `${f(x + dx * k)} ${f(y + dy * k)}`; b.duong(`M${q(-34, 12)}C${q(-54, 10)} ${q(-50, -16)} ${q(-30, -12)}C${q(-26, -36)} ${q(10, -38)} ${q(16, -18)}C${q(40, -24)} ${q(50, 10)} ${q(28, 12)}Z`, { f: 'vat2', c: 'ink', o }); [-22, 0, 22].forEach(i => this.giot(b, x + i * k, y + 32 * k, 5 * k, o)); },
  /* bánh răng n răng, tâm (x, y) */
  rang(b, x, y, r, n, o = 1, F = 'ct', c = 'c') { let d = ''; for (let i = 0; i < n * 4; i++) { const a = (i - .5) * Math.PI / (2 * n), R = i % 4 < 2 ? r : r * .84; d += `${i ? 'L' : 'M'}${f(x + Math.cos(a) * R)} ${f(y + Math.sin(a) * R)}`; } b.duong(d + 'Z', { f: F, c, o }).tron(x, y, r * .2, { f: 'bg', c, o }); },
  /* cây xoài như cỗ máy: tán, thân, rễ là ba bộ phận cách nhau một khoảng g */
  may(b, x, y, k = 1, o = 1, g = 10) { const z = v => v * k; this.rang(b, x, y - z(96) - 2 * g, z(46), 12, o); b.duong(`M${f(x - z(9))} ${f(y - z(46) - g)}h${f(z(18))}v${f(z(34))}h${f(-z(18))}Z`, { f: 'vat', c: 'ink', o }); [-20, 20].forEach(i => this.rang(b, x + z(i), y + z(8), z(17), 8, o, 'vat', 'ink')); },
  /* cuốn sách đứng, góc dưới trái (x, y) */
  sach(b, x, y, w, h, o = 1, F = 'vat2') { b.duong(`M${f(x)} ${f(y)}V${f(y - h)}H${f(x + w)}V${f(y)}ZM${f(x + 9)} ${f(y)}V${f(y - h)}`, { f: F, c: 'ink', o }); },
  /* khung chữ nhật, tâm (x, y) */
  hop(b, x, y, w, h, F = 'vat2', c = 'ink', o = 1) { b.duong(`M${f(x - w / 2)} ${f(y - h / 2)}h${f(w)}v${f(h)}h${f(-w)}Z`, { f: F, c, o }); },
  /* bìa sách đứng giữa (x, y), chữ trong ds mỗi phần tử một dòng */
  bia(b, x, y, w, h, ds, o = 1, F = 'nt', c = 'n') { this.hop(b, x, y, w, h, F, c, o); b.duong(`M${f(x - w / 2 + 9)} ${f(y - h / 2)}v${f(h)}`, { c, o }); ds.forEach((s, i) => b.chu(x + 5, y + 7 + (i - (ds.length - 1) / 2) * 26, s, { a: 'giua', c, o })); },
  /* chữ nhiều dòng, dòng đầu ở y */
  dong(b, x, y, ds, o = {}) { ds.forEach((s, i) => b.chu(x, y + i * 26, s, { a: 'giua', ...o })); },
  /* dòng ghi số trang giáo trình ở cuối bài */
  nguon: t => `<small style="color:var(--mut)">Giáo trình Triết học Mác - Lênin (2021): ${t}.</small>`,
  dat(b, x1, x2, y) { b.duong(`M${x1} ${y}H${x2}`, { c: 'ink', w: 2 }); }
};
})();
