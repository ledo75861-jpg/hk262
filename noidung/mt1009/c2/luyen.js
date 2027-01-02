/* Luyện tập chương 2 MT1009. Đáp số được giải lại bằng cách khác trong kiem/mt1009.py */
(() => {
const so = v => String(+v.toFixed(5)).replace('-', '−'), them = q => { HK.cau[q.id] = q; };
/* chia đôi: trả về các đoạn [a_n, b_n] với n từ 0 tới N */
const doan = (b, N) => { const ds = [[b.a, b.b]]; for (let n = 0; n < N; n++) { const [u, v] = ds[n], m = (u + v) / 2; ds.push(b.f(u) * b.f(m) < 0 ? [u, m] : [m, v]); } return ds.map(d => d.map(x => +x.toFixed(9))); };
const x = (b, n) => { const [u, v] = doan(b, n)[n]; return +((u + v) / 2).toFixed(9); };
const nuaKia = (b, n) => { const [u, v] = doan(b, n - 1)[n - 1], m = (u + v) / 2, [p] = doan(b, n)[n]; return p === u ? (m + v) / 2 : (u + m) / 2; };
const dauLa = v => v > 0 ? 'dương' : 'âm', CT = '*x*_{n} = [[*a*_{n} + *b*_{n}|2]]';
const diem = n => ({ hoi: n ? `Xét dấu *f*(*x*_{${n - 1}}) rồi giữ một nửa đoạn. Điểm giữa *x*_{${n}} bằng bao nhiêu?` : 'Điểm giữa *x*_{0} của đoạn ban đầu bằng bao nhiêu?', dv: '', ct: CT, dap: b => x(b, n),
  viSao: n ? 'Nghiệm nằm ở nửa đoạn có *f* trái dấu ở hai đầu, nên giữ nửa đó rồi lấy điểm giữa.' : '*x*_{0} là điểm giữa của đoạn đề cho.',
  the: b => { const [u, v] = doan(b, n)[n]; return `*x*_{${n}} = [[${so(u)} + ${so(v)}|2]]`; },
  goi: n ? b => { const [u, v] = doan(b, n)[n]; return `*f*(${so(u)}) ${dauLa(b.f(u))}, *f*(${so(v)}) ${dauLa(b.f(v))}, trái dấu nhau, nên giữ đoạn [${so(u)}, ${so(v)}].`; } : () => 'Cộng hai đầu đoạn rồi chia 2.',
  nham: n ? [{ gt: b => nuaKia(b, n), vi: () => 'Bạn giữ nhầm nửa đoạn. Nửa đoạn đó có *f* cùng dấu ở hai đầu, nên nghiệm không nằm ở đó.' }, { gt: b => x(b, n - 1), vi: () => `Đây là *x*_{${n - 1}}. Bạn cần chia thêm một lần nữa.` }] : [{ gt: b => (b.b - b.a) / 2, vi: () => 'Đây là nửa độ dài đoạn. Điểm giữa thì cộng hai đầu rồi chia 2.' }] });
const ham = (p, q, xuong) => t => (xuong ? -1 : 1) * (t ** 3 + p * t - q);
const bo = (p, q, a, b, xuong) => ({ p, q, a, b, xuong, f: ham(p, q, xuong) });
const PT = [bo(3, 5, 1, 1.8), bo(1, 6, 1, 2.6, true), bo(2, 20, 1.6, 2.8)], viet = b => `${b.xuong ? `${b.q} − ${b.p > 1 ? b.p : ''}*x* − *x*³` : `*x*³ + ${b.p > 1 ? b.p : ''}*x* − ${b.q}`} = 0`;
them({ id: 'mt-c2-b1', loai: 'buoc', cuoi: [[3, '*x*_{3}']], ten: 'Chia đôi tới *x*_{3}', duoi: 'Không làm tròn ở bước giữa. Đáp số ghi 4 chữ số sau dấu chấm.', bo: PT,
  de: b => `Phương trình ${viet(b)} có một nghiệm trong đoạn [${b.a}, ${b.b}]. Dùng phương pháp chia đôi với *x*_{0} là điểm giữa của đoạn này. Tính *x*_{3}.`,
  buoc: [diem(0), diem(1), diem(2), diem(3)],
  ket: b => { const q = HK.cau['mt-c2-b1'], s = q.buoc[3]; return `Nghiệm gần đúng sau ba lần chia đôi là ${HK.soCau(q, s, s.dap(b))}.`; } });
const mu = b => Math.ceil(Math.log2((b.b - b.a) / b.e) - 1e-9);
them({ id: 'mt-c2-b2', loai: 'buoc', cuoi: [[0, 'Sai số'], [2, '*n*']], ten: 'Sai số và số lần chia đôi', duoi: 'Không làm tròn ở bước giữa. Đáp số ghi 4 chữ số sau dấu chấm. Sai số làm tròn lên.',
  bo: [{ ...PT[2], k: 4, e: .01 }, { ...PT[0], k: 3, e: .001 }, { ...PT[1], k: 5, e: .005 }],
  de: b => `Phương trình ${viet(b)} có một nghiệm trong đoạn [${b.a}, ${b.b}]. Dùng phương pháp chia đôi với *x*_{0} là điểm giữa của đoạn này. Tính sai số của *x*_{${b.k}}, và tính số lần chia đôi ít nhất để sai số không vượt quá ${b.e}.`,
  buoc: [{ hoi: 'Sai số *Δ*_{n} của nghiệm gần đúng trong đề bằng bao nhiêu?', dv: '', lam: 'len', ct: '*Δ*_{n} = [[*b* − *a*|2ⁿ⁺¹]]', viSao: 'Sai số bằng nửa độ dài của đoạn được giữ lại.', dap: b => (b.b - b.a) / 2 ** (b.k + 1), the: b => `*Δ*_{${b.k}} = [[${b.b} − ${b.a}|2${'⁰¹²³⁴⁵⁶⁷⁸⁹'[b.k + 1]}]]`, goi: () => 'Lấy độ dài đoạn ban đầu chia cho lũy thừa của 2.',
      nham: [{ gt: b => (b.b - b.a) / 2 ** b.k, vi: () => 'Đây là độ dài đoạn được giữ lại. Sai số chỉ bằng nửa đoạn đó.' }, { gt: b => 1 / 2 ** (b.k + 1), vi: () => 'Bạn coi đoạn ban đầu dài 1. Tử số là độ dài đoạn trong đề, bằng *b* − *a*.' }, { gt: b => b.b / 2 ** (b.k + 1), vi: () => 'Bạn lấy đầu bên phải làm độ dài đoạn. Độ dài đoạn bằng *b* − *a*.' }] },
    { hoi: 'Để sai số không vượt quá mức đề cho thì 2ⁿ⁺¹ không được nhỏ hơn số nào?', dv: '', ct: '2ⁿ⁺¹ ≥ [[*b* − *a*|sai số cho phép]]', viSao: 'Sai số bằng độ dài đoạn ban đầu chia cho 2ⁿ⁺¹, nên 2ⁿ⁺¹ cần đủ lớn.', dap: b => (b.b - b.a) / b.e, the: b => `[[${b.b} − ${b.a}|${b.e}]]`, goi: () => 'Lấy độ dài đoạn ban đầu chia cho sai số cho phép.',
      nham: [{ gt: b => 1 / b.e, vi: () => 'Bạn coi đoạn ban đầu dài 1. Tử số là độ dài đoạn trong đề, bằng *b* − *a*.' }, { gt: b => (b.b - b.a) / b.e / 2, vi: () => 'Đây là giá trị của 2ⁿ. Câu hỏi cần 2ⁿ⁺¹, lớn gấp đôi.' }] },
    { hoi: 'Cần chia đôi ít nhất bao nhiêu lần?', dv: 'lần', lam: 'nguyen', ct: '*n* = số mũ nhỏ nhất − 1', viSao: 'Số mũ của 2 là *n* + 1, nên tìm được số mũ thì trừ đi 1.', dap: b => mu(b) - 1, the: b => `*n* = ${mu(b)} − 1`, goi: b => `2${[...String(mu(b) - 1)].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')} = ${2 ** (mu(b) - 1)} chưa đủ, 2${[...String(mu(b))].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')} = ${2 ** mu(b)} thì đủ.`,
      nham: [{ gt: b => mu(b), vi: () => 'Đây là số mũ *n* + 1. Số lần chia đôi là *n*, nên trừ đi 1.' }, { gt: b => mu(b) - 2, vi: () => 'Với số lần này thì sai số vẫn còn lớn hơn mức cho phép. Cần chia thêm một lần nữa.' }] }],
  ket: b => `Chia đôi ${mu(b) - 1} lần thì sai số không vượt quá ${b.e}.` });
})();
