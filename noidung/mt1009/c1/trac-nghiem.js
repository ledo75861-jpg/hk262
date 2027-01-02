/* Đáp án nhiễu của câu cuối bài giảng chương 1. Câu ở cau-moi.js đã khai báo ngay trong them() */
(() => {
const T = HK.tenLoi.mt1009, V = HK.nhacMt, d = (s, k, b) => s[k].dap(b), lay = (k, f) => [T[k], f, V[k]];
HK.tn('mt-c1-b1', { sai: [[T.chua100, 0], [T.boTron, 1], [T.boCo, 2], lay('hieuSS', (b, s) => Math.abs(d(s, 0, b) - d(s, 1, b)) / d(s, 2, b) * d(s, 3, b)), lay('quenChia', (b, s) => 100 * d(s, 2, b))] });
HK.tn('mt-c1-b2', { sai: [[T.caDonVi, 0], [T.sauCham, 1], [T.demHet, 2], [T.phanTram, (b, s) => d(s, 2, { ...b, d: 100 * b.d }), 'Bạn nhân thẳng số phần trăm với *a*. Phải chia số phần trăm cho 100 trước khi nhân.']] });
HK.tn('mt-c1-b3', { sai: [[T.chua100, 0], [T.quenDH, 1], lay('quenChia', (b, s) => 100 * d(s, 1, b)), [T.giaTriHam, b => 100 * b.e, 'Bạn nhân sai số của cạnh với thể tích rồi chia lại cho thể tích. Sai số của cạnh phải nhân với đạo hàm của *V*.']] });
HK.tn('mt-c1-b4', { sai: [[T.chua100, 0], [T.heSoDH, 1], [T.sotDo, (b, s) => d(s, 3, b) * d(s, 0, b) / d(s, 2, b), 'Bạn chỉ tính phần lệch do *U*. Điện trở *R* cũng là số gần đúng nên phải cộng thêm phần của *R*.'], [T.tuyetDoi, (b, s) => d(s, 3, b) * Math.abs(d(s, 0, b) - d(s, 1, b)) / d(s, 2, b), 'Bạn để hai phần lệch trừ bớt nhau. Phải lấy giá trị tuyệt đối từng phần rồi mới cộng.'], lay('quenChia', (b, s) => 100 * d(s, 2, b))] });
})();
