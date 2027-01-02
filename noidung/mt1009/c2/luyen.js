/* Luyện tập chương 2 MT1009. Đáp số được giải lại bằng cách khác trong kiem/kiem.py */
(() => {
const so = v => String(+v.toFixed(5)).replace('-', '−'), them = q => { HK.cau[q.id] = q; };
/* chia đôi: trả về các đoạn [a_n, b_n] với n từ 0 tới N */
const doan = (b, N) => { const ds = [[b.a, b.b]]; for (let n = 0; n < N; n++) { const [u, v] = ds[n], m = (u + v) / 2; ds.push(b.f(u) * b.f(m) < 0 ? [u, m] : [m, v]); } return ds.map(d => d.map(x => +x.toFixed(9))); };
const x = (b, n) => { const [u, v] = doan(b, n)[n]; return +((u + v) / 2).toFixed(9); };
const nuaKia = (b, n) => { const [u, v] = doan(b, n - 1)[n - 1], m = (u + v) / 2, [p] = doan(b, n)[n]; return p === u ? (m + v) / 2 : (u + m) / 2; };
const dauLa = v => v > 0 ? 'dương' : 'âm', CT = '*x*_{n} = [[*a*_{n} + *b*_{n}|2]]';
const diem = n => ({ hoi: n ? `Xét dấu *f*(*x*_{${n - 1}}) rồi giữ một nửa đoạn. Điểm giữa *x*_{${n}} bằng bao nhiêu?` : 'Điểm giữa *x*_{0} của đoạn ban đầu bằng bao nhiêu?', dv: '', ct: CT, dap: b => x(b, n),
  viSao: n ? 'Nghiệm nằm ở nửa đoạn có *f* trái dấu ở hai đầu, nên giữ nửa đó rồi lấy điểm giữa.' : 'Phương pháp chia đôi luôn bắt đầu từ điểm giữa của đoạn đề cho.',
  the: b => { const [u, v] = doan(b, n)[n]; return `*x*_{${n}} = [[${so(u)} + ${so(v)}|2]]`; },
  goi: n ? b => { const [u, v] = doan(b, n)[n]; return `*f*(${so(u)}) ${dauLa(b.f(u))}, *f*(${so(v)}) ${dauLa(b.f(v))}, trái dấu nhau, nên giữ đoạn [${so(u)}, ${so(v)}].`; } : () => 'Cộng hai đầu đoạn rồi chia 2.',
  nham: n ? [{ gt: b => nuaKia(b, n), vi: () => 'Bạn giữ nhầm nửa đoạn. Nửa đó có *f* cùng dấu ở hai đầu, nên đồ thị không cắt trục ở đó.' }, { gt: b => x(b, n - 1), vi: () => `Đây là *x*_{${n - 1}}. Bạn cần chia thêm một lần nữa.` }] : [{ gt: b => (b.b - b.a) / 2, vi: () => 'Đây là nửa độ dài đoạn. Điểm giữa thì cộng hai đầu rồi chia 2.' }] });
const ham = (p, q, xuong) => t => (xuong ? -1 : 1) * (t ** 3 + p * t - q);
const bo = (p, q, a, b, xuong) => ({ p, q, a, b, xuong, f: ham(p, q, xuong) });
them({ id: 'mt-c2-b1', loai: 'buoc', cuoi: [[3, '*x*_{3}'], [4, '*Δ*_{3}']], ten: 'Chia đôi tới *x*_{3}', duoi: 'Không làm tròn ở bước giữa. Đáp số ghi 4 chữ số sau dấu chấm. Sai số làm tròn lên.',
  bo: [bo(3, 5, 1, 1.8), bo(1, 6, 1, 2.6, true), bo(2, 20, 1.6, 2.8)],
  de: b => `Phương trình ${b.xuong ? `${b.q} − ${b.p > 1 ? b.p : ''}*x* − *x*³` : `*x*³ + ${b.p > 1 ? b.p : ''}*x* − ${b.q}`} = 0 có một nghiệm trong [${b.a}, ${b.b}]. Dùng phương pháp chia đôi với *x*_{0} là điểm giữa của đoạn này. Tính *x*_{3} và sai số của *x*_{3}.`,
  buoc: [diem(0), diem(1), diem(2), diem(3), { hoi: 'Sai số *Δ*_{3} của *x*_{3} bằng bao nhiêu?', dv: '', lam: 'len', ct: '*Δ*_{n} = [[*b* − *a*|2ⁿ⁺¹]]', viSao: 'Nghiệm nằm trong đoạn có *x*_{3} ở giữa, nên lệch không quá nửa đoạn đó.', dap: b => (b.b - b.a) / 16, the: b => `*Δ*_{3} = [[${b.b} − ${b.a}|2⁴]]`,
    nham: [{ gt: b => (b.b - b.a) / 8, vi: () => 'Bạn chia cho 2³. Đó là độ dài đoạn đang giữ, còn sai số là nửa đoạn đó.' }, { gt: b => (b.b - b.a) / 32, vi: () => 'Đây là sai số của *x*_{4}. Điểm giữa đầu tiên là *x*_{0}, nên với *x*_{3} thì chia cho 2⁴.' }, { gt: () => 1 / 16, vi: () => 'Bạn coi đoạn ban đầu dài 1. Tử số là độ dài thật của đoạn trong đề.' }, { gt: b => b.b / 16, vi: () => 'Bạn lấy đầu bên phải làm độ dài. Độ dài đoạn là *b* − *a*.' }] }],
  ket: b => { const q = HK.cau['mt-c2-b1'], [s, t] = [q.buoc[3], q.buoc[4]]; return `Nghiệm gần đúng là ${HK.soCau(q, s, s.dap(b))}, lệch không quá ${HK.soCau(q, t, t.dap(b))}.`; } });
})();
