/* Đáp án nhiễu của câu cuối bài giảng chương 2. Câu ở cau-moi.js đã khai báo ngay trong them() */
(() => {
const T = HK.tenLoi.mt1009, V = HK.nhacMt, d = (s, k, b) => s[k].dap(b), { doan, lap } = HK.mt, lay = (k, f) => [T[k], f, V[k]], itNhat = dk => { let k = 0; while (!dk(k)) k++; return k; };
HK.tn('mt-c2-b1', { sai: [[T.nhamNua, 0], [T.thieuBuoc, 1], [T.duBuoc, b => doan(b.f, b.a, b.b, 4).reduce((u, v) => u + v) / 2, 'Bạn chia thêm một lần so với đề hỏi. Điểm giữa đầu tiên là *x*_{0}, nên *x*_{3} là điểm giữa thứ tư.'], lay('dauDoan', (b, s) => doan(b.f, b.a, b.b, 3).find(x => Math.abs(x - d(s, 2, b)) > 1e-8))] });
HK.tn('mt-c2-b2', { sai: [[T.thieuMu, 0], [T.tronSai, 1], lay('log10', b => Math.floor(Math.log10((b.b - b.a) / b.e)))] });
HK.tn('mt-c2-b4', { sai: [[T.thieuBuoc, 0], [T.bamMu, 1], [T.duBuoc, 2]] });
HK.tn('mt-c2-b5', { b: 0, sai: [[T.qSaiDau, 0], [T.hamHop, 1], [T.muCan, 2]] });
HK.tn('mt-c2-b6', { sai: [[T.tienHau, 0], [T.muQ, 1], [T.quen1q, 2], lay('qSaiDau', (b, s) => { const q = s[0].nham[0].gt(b); return q * q / (1 - q) * Math.abs(d(s, 1, b) - b.b); })] });
HK.tn('mt-c2-b7', { sai: [[T.tronSai, 0], [T.duBuoc, 1], [T.quenNhay, b => itNhat(k => b.q ** k / (1 - b.q) <= b.e), 'Bạn bỏ mất thừa số |*x*_{1} − *x*_{0}| trong công thức tiên nghiệm. Sai số lúc đầu tỉ lệ với khoảng cách này.'], lay('lanLog', (b, s) => Math.ceil(Math.log10(d(s, 0, b)) / Math.log(b.q)))] });
HK.tn('mt-c2-b8', { sai: [[T.cong, 0], [T.thieuBuoc, 1], [T.giuDH, 2], [T.sotDH, b => lap(x => x - (x ** 3 + b.p * x * x - b.q) / (3 * x * x), b.x, 2), 'Bạn chỉ lấy đạo hàm của *x*³. Số hạng chứa *x*² cũng có đạo hàm.']] });
const dao = b => { const f = x => b.d * x / Math.hypot(b.w, x) - b.c; return [f, 0, b.L]; };
HK.tn('mt-c2-b10', { sai: [[T.nhamNua, 0], [T.thieuBuoc, 1], [T.duBuoc, b => doan(...dao(b), 4).reduce((u, v) => u + v) / 2, 'Bạn chia thêm một lần so với đề hỏi. Điểm giữa đầu tiên là *x*_{0}, nên *x*_{3} là điểm giữa thứ tư.'], lay('dauDoan', (b, s) => doan(...dao(b), 3).find(x => x > 0 && Math.abs(x - d(s, 3, b)) > 1e-8))] });
/* f(x_0) suy từ x_0, f′(x_0) và x_1 */
const f0 = (b, s) => (d(s, 0, b) - d(s, 2, b)) * d(s, 1, b), voi = D => (b, s) => { const x = d(s, 0, b); return x - f0(b, s) / D[b.k](x); };
HK.tn('mt-c2-b9', { sai: [[T.cong, 0], [T.nhamDau, 1], [T.sotDH, voi([x => 3 * x * x, x => -3 * x * x, x => -24 / x ** 3]), 'Bạn quên lấy đạo hàm của số hạng bậc nhất. Đạo hàm của số hạng này là một hằng số khác 0.'], [T.heSoDH, voi([x => x * x + 2, x => -4 - x * x, x => -12 / x ** 3 - 1]), 'Bạn quên nhân với số mũ khi lấy đạo hàm của lũy thừa. Chẳng hạn đạo hàm của *x*³ là 3*x*².']] });
})();
