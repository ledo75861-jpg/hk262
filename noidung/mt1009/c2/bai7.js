(() => {
const f = HK.f, Q = 2 ** -1.5, D = 1.5 - 2 / Math.sqrt(2.5), DN = n => Q ** n / (1 - Q) * D, E = 1e-4;
const cot = (b, n, x, w, oy, k, c, o = {}) => { const h = DN(n) * k; b.hcn(x - w / 2, oy - h, w, h, { f: c, c: 'ink', w: 1.6 }).chu(x, oy + 30, `*n* = ${n}`, { a: 'giua' }); if (!o.tron) b.chu(x, oy + 58, (Math.ceil(DN(n) * 1e6) / 1e6).toFixed(6), { a: 'giua', c: 'e' }); };
const muc = { so: '7.1', chuThich: 'Sai số tiên nghiệm sau mỗi lần lặp.', khung: [0, 20, 600, 320], p0: {}, ve(b) { [6, 7, 8].forEach((n, i) => cot(b, n, 90 + i * 145, 76, 274, 320000, 'et')); b.duong('M14 274H470', { c: 'ink', w: 2 }).duong(`M14 ${274 - 32}H470`, { c: 's', w: 2.5, da: '8 5' }).chu(478, 249, '0.0001', { c: 's' }); } };
const nham = sai => b => { const n0 = sai ? 7 : 8; [7, 8, 9].forEach((n, i) => cot(b, n, 52 + i * 80, 46, 150, 420000, n === n0 ? (sai ? 'sait' : 'st') : 'vat2', { tron: 1 })); b.duong('M10 150H250', { c: 'ink', w: 2 }).duong('M10 108H250', { c: 's', w: 2.5, da: '8 5' }).chu(254, 115, '0.0001', { c: 's' }); };
HK.bai['mt1009-c2-b7'] = { mon: 'mt1009', ten: 'Cần lặp đơn bao nhiêu lần', phut: 5, moi: [], khoi: [
  'Ta lặp đơn với *g*(*x*) = [[2|#{*x* + 1}]] từ *x*_{0} = 1.5, và muốn sai số không vượt quá 0.0001. Không cần lặp rồi kiểm tra từng lần, ta vẫn tính trước được số lần lặp.', { hinh: muc },
  { h: 'Dùng công thức tiên nghiệm' }, 'Sai số tiên nghiệm tính được khi mới biết *x*_{0} và *x*_{1}, nên dùng để tìm *n* được. Sai số hậu nghiệm thì cần *x*_{n}, mà lúc này chưa có.',
  'Mỗi lần lặp, sai số tiên nghiệm nhân thêm với *q* nên giảm dần. Ta tìm *n* nhỏ nhất thỏa điều kiện:',
  { ct: '[[*q*ⁿ|1 − *q*]] · |*x*_{1} − *x*_{0}| ≤ *ε*', khi: ['*ε*: sai số lớn nhất mà đề cho phép. *q*: hệ số co.', 'Muốn đưa *n* từ số mũ xuống thì lấy logarit hai vế: ln(*q*ⁿ) = *n* · ln *q*.', '*q* < 1 nên ln *q* là số âm. Chia hai vế cho ln *q* thì bất đẳng thức đổi chiều.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Trên đoạn [1, 1.5], hàm *g*(*x*) = [[2|#{*x* + 1}]] có hệ số co *q* = 0.3536. Với *x*_{0} = 1.5 thì |*x*_{1} − *x*_{0}| = 0.2351. Theo công thức tiên nghiệm, cần lặp ít nhất bao nhiêu lần để sai số không vượt quá 0.0001?',
  { mau: [['Viết điều kiện', '[[0.3536ⁿ|1 − 0.3536]] · 0.2351 ≤ 0.0001', 'Thế số vào công thức tiên nghiệm.'],
    ['Để riêng lũy thừa một vế', '0.3536ⁿ ≤ [[0.0001 · (1 − 0.3536)|0.2351]] ≈ 0.000275', 'Nhân hai vế với 1 − *q* rồi chia cho bước nhảy đầu tiên.'],
    ['Lấy logarit', '*n* · ln 0.3536 ≤ ln 0.000275, *n* ≥ [[ln 0.000275|ln 0.3536]] ≈ 7.89', 'ln 0.3536 ≈ −1.04 là số âm, nên bất đẳng thức đổi chiều khi chia.'],
    ['Chọn số nguyên', '*n* = 8', 'Số lần lặp là số nguyên, và số nguyên nhỏ nhất không bé hơn 7.89 là 8.']] },
  { h: 'Chỗ dễ nhầm' }, 'Lặp 7 lần hay 8 lần?', { doi: [{ khung: [0, 24, 340, 166], hinh: nham(0), t: 'Từ lần thứ 8, sai số tiên nghiệm mới xuống dưới mức 0.0001.' }, { khung: [0, 24, 340, 166], hinh: nham(1), t: 'Người làm quên đổi chiều nên viết *n* ≤ 7.89 rồi lấy 7. Sau 7 lần, sai số tiên nghiệm vẫn là 0.000252, chưa bảo đảm đạt 0.0001.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c2-b7' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c2', ct: '[[*q*ⁿ|1 − *q*]] · |*x*_{1} − *x*_{0}| ≤ *ε*', khi: ['Điều kiện để tìm số lần lặp đơn *n* nhỏ nhất. *ε*: sai số cho phép.', 'Lấy logarit để tìm *n*, nhớ đổi chiều bất đẳng thức khi chia cho ln *q*.'] });
})();
