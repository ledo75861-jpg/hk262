(() => {
const { he, duong, truc, moc, cham } = HK.dt, f = HK.f, ham = x => 1 / x;
/* đồ thị 1/x trên [1, 3]. c: 0 là chia 2 đoạn, 1 là chia 4 đoạn */
const G = he(1, 3, 90, 430, 290, 262), mien = (b, g) => b.duong(`${duong(g, ham, 1, 3)}L${g.X(3)} ${g.oy}L${g.X(1)} ${g.oy}Z`, { f: 'vat2' });
const gap = c => [0, 1, 2, 3, 4].map(k => { const x = 1 + k / 2; if (k % 2 === 0) return [x, ham(x)]; const d = (ham(x - .5) + ham(x + .5)) / 2; return [x, d + (ham(x) - d) * c]; });
const than = (b, g, d) => { const P = d.map(([x, y]) => `${f(g.X(x))} ${f(g.Y(y))}`); b.duong(`M${P.join('L')}L${f(g.X(3))} ${g.oy}L${f(g.X(1))} ${g.oy}Z`, { f: 'e' }).duong(`${duong(g, ham, 1, 3)}L${g.X(3)} ${g.oy}L${g.X(1)} ${g.oy}Z`, { f: 'vt' }); return P; };
const ve = (b, c, d, cot) => { const D = gap(c); mien(b, G); let P = D.map(([x, y]) => `${f(G.X(x))} ${f(G.Y(y))}`);
  if (d >= 1) than(b, G, D); D.forEach(([x, y], k) => b.duong(`M${f(G.X(x))} ${G.oy}V${f(G.Y(y))}`, { c: 'm', w: 3, o: k % 2 ? c : cot })); b.duong(duong(G, ham, 1, 3), { c: 'v', w: 3 });
  const m = d * 4, i = Math.floor(m); if (m > 0) { let s = `M${P.slice(0, i + 1).join('L')}`; if (i < 4) s += `L${f(G.X(D[i][0] + .5 * (m - i)))} ${f(G.Y(D[i][1] + (D[i + 1][1] - D[i][1]) * (m - i)))}`; b.duong(s, { c: 'ink', w: 2.5 }); }
  truc(b, G, 50, 470); [1, 2, 3].forEach(x => moc(b, G, x, String(x))); };
const cong = { so: '2.1', chuThich: 'Khe hở trên hai đoạn rộng bằng nhau.', khung: [0, 0, 600, 326], p0: { d: 0 }, ve(b, p) { ve(b, 0, p.d, 1); b.chu(G.X(2.75), G.Y(.47), '*f*(*x*)', { c: 'v' }); if (p.d >= 1) b.chi(300, 60, G.X(1.5), G.Y(.71), 'Khe hở'); },
  canh: [{ ten: 'Thay đồ thị bằng hai đoạn thẳng', chu: 'Hai đoạn [1, 2] và [2, 3] rộng bằng nhau, nhưng khe hở trên đoạn [1, 2] dày hơn nhiều, vì đồ thị ở đó cong hơn.', buoc: [[1900, { d: 1 }]] }] };
const LN3 = Math.log(3), nho = { so: '2.2', chuThich: 'Khe hở khi chia hai đoạn và khi chia bốn đoạn.', khung: [0, 0, 600, 326], p0: { c: 0 }, ve(b, p) { ve(b, p.c, 1, 1); b.hcn(440, 44, 20, 20, { f: 'e', c: 'none' }).chu(470, 61, 'Khe hở'); [[1, 2, 1], [.5, 4, p.c]].forEach(([h, n, o], i) => { let S = 0; for (let k = 0; k < n; k++) S += h * (ham(1 + k * h) + ham(1 + (k + 1) * h)) / 2; b.chu(440, 96 + i * 32, `*h* = ${h}:`, { o }).chu(590, 96 + i * 32, (S - LN3).toFixed(3), { a: 'phai', c: 'e', o }); }); },
  canh: [{ ten: 'Chia đôi mỗi đoạn', chu: 'Bước chia *h* còn một nửa thì mỗi khe hở ngắn đi một nửa và chỉ còn dày khoảng một phần tư. Số khe hở tăng gấp đôi, nên tổng diện tích các khe hở còn khoảng một phần tư.', buoc: [[2000, { c: 1 }]] }] };
/* chỗ dễ nhầm: lấy độ cong ở đầu nào */
const Q = he(1, 3, 46, 286, 196, 168), nham = sai => b => { const x = sai ? 3 : 1, c = sai ? 'sai' : 'e'; truc(b, Q, 20, 312); moc(b, Q, 1, '1'); moc(b, Q, 3, '3'); b.duong(duong(Q, ham, 1, 3), { c: 'v', w: 3 }).duong(duong(Q, ham, sai ? 2.5 : 1, sai ? 3 : 1.5), { c, w: 7 }); cham(b, Q.X(x), Q.Y(ham(x)), c, 6.5); b.chu(sai ? 262 : 92, sai ? 112 : 42, sai ? '|*f*″(3)| ≈ 0.07' : '|*f*″(1)| = 2', { a: sai ? 'giua' : 'start', c }); };
HK.bai['mt1009-c5-b3'] = { mon: 'mt1009', ten: 'Sai số của công thức hình thang', phut: 6, moi: ['sai số', 'M2'], khoi: [
  'Khi thay một đồ thị cong bằng các đoạn thẳng, giữa đồ thị và các đoạn thẳng luôn còn khe hở.', { hinh: cong },
  'Hình 2.1 là đồ thị của hàm số {v:*f*(*x*)} = [[1|*x*]] trên đoạn [1, 3]. Trong hình này, tổng diện tích các khe hở chính là độ lệch giữa kết quả *I*_{n} của công thức hình thang và tích phân. Nhiều tích phân không tính được chính xác, nên ta tìm xem độ lệch này lớn nhất là bao nhiêu.',
  { h: 'Đồ thị cong nhiều thì lệch nhiều' },
  'Độ dốc của đồ thị thay đổi càng nhanh thì đồ thị càng cong. Đạo hàm cấp hai *f*″ cho biết độ dốc thay đổi nhanh hay chậm, nên đồ thị cong nhiều ở nơi |*f*″(*x*)| lớn. Ta gọi {e:*M*_{2}} là giá trị lớn nhất của |*f*″(*x*)| trên đoạn [*a*, *b*] đang tính tích phân.',
  { h: 'Chia nhỏ hơn thì lệch ít hơn' }, { hinh: nho },
  'Độ lệch lớn nhất có thể có giữa *I*_{n} và tích phân gọi là {e:sai số *Δ*_{n}}. Sai số tỉ lệ với *M*_{2} và với bình phương của bước chia:',
  { ct: '{e:*Δ*_{n}} = [[(*b* − *a*) · *h*² · {e:*M*_{2}}|12]]', khi: ['*a*, *b*: hai đầu của đoạn tính tích phân. *h* = [[*b* − *a*|*n*]]: bước chia khi chia thành *n* đoạn bằng nhau.', 'Dùng khi *f*″ liên tục trên [*a*, *b*]. Sai số luôn làm tròn lên.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Tích phân của *f*(*x*) = [[1|*x*]] từ 1 tới 3 được tính bằng công thức hình thang mở rộng với *n* = 4. Tính sai số của kết quả.',
  { mau: [['Tính bước chia', '*h* = [[3 − 1|4]] = 0.5', 'Đoạn tính tích phân dài 3 − 1, chia thành bốn phần.'],
    ['Lấy đạo hàm lần thứ nhất', '*f*(*x*) = *x*⁻¹, *f*′(*x*) = −1 · *x*⁻² = −[[1|*x*²]]', 'Viết hàm số thành lũy thừa. Khi lấy đạo hàm, số mũ nhân ra phía trước rồi giảm đi 1.'],
    ['Lấy đạo hàm lần thứ hai', '*f*″(*x*) = (−1) · (−2) · *x*⁻³ = [[2|*x*³]]', 'Lấy đạo hàm của −1 · *x*⁻² theo cùng cách đó.'],
    ['Tìm giá trị lớn nhất *M*_{2}', '*M*_{2} = |*f*″(1)| = [[2|1³]] = 2', 'Khi *x* tăng từ 1 tới 3 thì [[2|*x*³]] giảm dần, nên giá trị lớn nhất nằm ở *x* = 1. Nếu |*f*″| không tăng đều hoặc giảm đều thì phải xét cả các điểm bên trong đoạn.'],
    ['Thế vào công thức', '*Δ*_{4} = [[(3 − 1) · 0.5² · 2|12]] ≈ 0.0834', 'Phép chia ra 0.08333…, làm tròn lên thành 0.0834.']] },
  'Ở Hình 2.2, độ lệch thật khi *h* = 0.5 là 0.018, còn 0.0834 là độ lệch lớn nhất có thể có. Con số 0.0834 lớn hơn vì công thức coi cả đoạn [1, 3] cong bằng nơi cong nhất là *x* = 1, trong khi đồ thị càng về phía *x* = 3 càng thẳng.',
  { h: 'Chỗ dễ nhầm' }, '|*f*″(*x*)| lớn nhất tại điểm nào của đoạn [1, 3]?', { doi: [{ khung: [0, 0, 340, 238], hinh: nham(0), t: 'Đồ thị cong nhất ở *x* = 1, nên *M*_{2} = 2.' }, { khung: [0, 0, 340, 238], hinh: nham(1), t: 'Lấy *x* = 3 vì 3 là số lớn nhất trong đoạn. Ở đó đồ thị gần như thẳng, nên sai số tính ra chỉ là 0.0031, nhỏ hơn cả độ lệch thật 0.018 ở Hình 2.2.' }] },
  { them: 'Vì sao trong công thức có số 12?', nd: ['Xét một đoạn rộng *h* mà |*f*″| bằng *M*_{2} ở mọi điểm. Khi đó đồ thị là một cung parabol.', 'Tại điểm cách đầu trái của đoạn một khoảng *t*, khe hở cao [[*M*_{2}|2]] · *t* · (*h* − *t*). Biểu thức này bằng 0 ở hai đầu đoạn, và đạo hàm cấp hai theo *t* có độ lớn bằng *M*_{2}.', 'Lấy tích phân theo *t* từ 0 tới *h* thì diện tích khe hở trên một đoạn bằng [[*M*_{2}|2]] · [[*h*³|6]] = [[*M*_{2} · *h*³|12]].', 'Có *n* đoạn, mà *n* · *h* = *b* − *a*, nên tổng diện tích khe hở là (*b* − *a*) · *h*² · *M*_{2}/12. Đoạn nào có |*f*″| nhỏ hơn *M*_{2} thì khe hở nhỏ hơn, nên đây là độ lệch lớn nhất.'] },
  { h: 'Luyện tập' }, { cau: 'mt-c5-b3' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c5', ct: '*Δ*_{n} = [[(*b* − *a*) · *h*² · *M*_{2}|12]]', khi: ['Sai số của công thức hình thang mở rộng trên đoạn [*a*, *b*], làm tròn lên. *h*: bước chia.', '*M*_{2}: giá trị lớn nhất của |*f*″(*x*)| trên [*a*, *b*].', 'Dùng khi *f*″ liên tục trên [*a*, *b*].'] });
})();
