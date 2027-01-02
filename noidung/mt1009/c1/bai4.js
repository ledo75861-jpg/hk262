(() => {
const f = HK.f, T = 13.46, S = 100, A = 2 / T, B = S / T ** 2 * .15, R = A + B, C = 340, W = 140, kv = 200 / R;
const mui = (b, x, y, u, t, c, o = 1) => { if (Math.abs(u) > 3) b.ten(x, y, x + u, y, c, 4, 13, o); if (t) b.chu(x + u / 2, y - 13, t, { a: 'giua', c, o }); };
const hang = (b, y, ten, n, k, o = 1) => { b.chu(6, y + 7, ten).duong(`M${C - W} ${y}H${C + W}`, { c: 'm', w: 8, o: .45 }); [-1, 0, 1].forEach(i => b.duong(`M${C + i * W} ${y - 9}v18`, { c: 'ink', w: 2 }).chu(C + i * W, y + 32, n[i + 1], { a: 'giua' })); b.tron(C + k * W, y, 7.5, { f: 'm', c: 'bg', w: 1.5, o }); };
/* hình 4.1: s và t cùng lệch, v dời theo */
const hai = { so: '4.1', chuThich: 'Quãng đường và thời gian cùng lệch thì vận tốc dời đi.', khung: [0, 0, 600, 344], p0: { s: 0, t: 0, o: 0 }, ve(b, p) { hang(b, 24, 'Quãng đường *s*', ['98', '100', '102'], p.s); hang(b, 106, 'Thời gian *t*', ['13.31', '13.46', '13.61'], p.t);
    const y = 264, u = A * kv * p.s, w = -B * kv * p.t; b.chu(6, y + 7, 'Vận tốc *v*').duong(`M160 ${y}H590`, { c: 'ink', w: 2 }).duong(`M${C} ${y - 74}V${y + 9}`, { c: 'v', w: 2.5 }).chu(C, y + 34, '7.4294', { a: 'giua', c: 'v' });
    mui(b, C, y - 20, u, p.s > .99 ? '0.1486' : '', 'e'); if (Math.abs(p.t) > .02) { const r = p.t > 0; if (r) b.duong(`M${f(C + u)} ${y - 66}V${y}`, { c: 'mut', w: 1.2 }); mui(b, C + u, r ? y - 66 : y - 20, w, Math.abs(p.t) > .99 ? '0.0828' : '', 'e'); } b.tron(C + u + w, y, 7.5, { f: 'v', c: 'bg', w: 1.5 });
    if (p.o > 0) b.duong(`M${C} ${y + 46}v18M${f(C + u + w)} ${y + 8}v56`, { c: 'mut', w: 1.2, o: p.o }).ten(C, y + 56, C + u + w, y + 56, 'e', 4, 13, p.o).chu(C - 12, y + 63, '0.2314', { a: 'phai', c: 'e', o: p.o }); },
  canh: [{ ten: 'Chỉ có quãng đường lệch', chu: 'Giữ *t* = 13.46. Nếu quãng đường thật là 102 m thì vận tốc lớn hơn số đã tính 0.1486 m/s.', buoc: [[1400, { s: 1 }]] },
    { ten: 'Thời gian thật dài hơn số đo', chu: 'Nếu thời gian thật là 13.61 giây thì vận tốc giảm bớt khoảng 0.0828 m/s. Hai độ lệch bù cho nhau một phần.', buoc: [[1400, { t: 1 }]] },
    { ten: 'Thời gian thật ngắn hơn số đo', chu: 'Nếu thời gian thật là 13.31 giây thì vận tốc tăng thêm khoảng 0.0828 m/s. Hai độ lệch cùng chiều nên cộng lại, và đây là trường hợp lệch nhiều nhất.', buoc: [[1800, { t: -1 }], [700, { o: 1 }]] }] };
/* chỗ dễ nhầm */
const nham = sai => b => { const k = 180 / R, x = 70, y = 100, c = sai ? 'sai' : 'e', u = A * k, w = (sai ? -B : B) * k; b.duong(`M10 ${y}H334`, { c: 'ink', w: 2 }).chu(334, y - 12, '*v*', { a: 'phai' }).duong(`M${x} ${y - 66}V${y + 9}`, { c: 'v', w: 2.5 }); mui(b, x, y - 20, u, '0.1486', 'e'); if (sai) b.duong(`M${f(x + u)} ${y - 56}V${y}`, { c: 'mut', w: 1.2 }); mui(b, x + u, sai ? y - 56 : y - 20, w, '0.0828', c); b.tron(x + u + w, y, 7, { f: c, c: 'bg', w: 1.5 }).chu(x, y + 34, '7.4294', { a: 'giua', c: 'v' }).chu(x + u + w, y + 62, sai ? 'lệch 0.0658' : 'lệch 0.2314', { a: 'giua', c }); };
HK.bai['mt1009-c1-b4'] = { mon: 'mt1009', ten: 'Nhiều số đo cùng lệch thì kết quả lệch bao nhiêu', phut: 7, moi: ['đạo hàm riêng'], khoi: [
  'Đường chạy không có vạch sẵn, nên người ta đếm bước chân và được quãng đường *s* = 100 m, lệch tới 2 m. Thời gian bấm được là *t* = 13.46 giây, lệch tới 0.15 giây. Vận tốc {v:*v*} = [[*s*|*t*]] ≈ 7.4294 m/s tính từ hai số này lệch nhiều nhất bao nhiêu?',
  { h: 'Cho từng số lệch một' }, 'Muốn biết riêng *s* làm *v* lệch bao nhiêu, ta giữ *t* cố định và lấy đạo hàm theo *s*. Đạo hàm đó gọi là **đạo hàm riêng** của *v* theo *s*, ký hiệu là {v:*v*_{s}}. Giữ *s* cố định và lấy đạo hàm theo *t* thì được {v:*v*_{t}}:',
  { ct: '{v:*v*_{s}} = [[1|*t*]] ≈ 0.0743, {v:*v*_{t}} = −[[*s*|*t*²]] ≈ −0.5520', khi: ['Số được giữ cố định thì coi như một hằng số khi lấy đạo hàm.'] },
  'Nhân độ lớn của đạo hàm riêng với sai số của số tương ứng thì được phần lệch do số đó gây ra. Quãng đường làm *v* lệch 0.0743 · 2 ≈ 0.1486, thời gian làm *v* lệch 0.5520 · 0.15 ≈ 0.0828.', { hinh: hai },
  'Ta không biết hai số lệch về phía nào, nên sai số lấy theo trường hợp các phần lệch cộng lại. Với kết quả *f* tính từ hai số gần đúng *x* và *y*:',
  { ct: '{e:*Δ*_{f}} = |{v:*f*_{x}}| · {m:*Δ*_{x}} + |{v:*f*_{y}}| · {m:*Δ*_{y}}', khi: ['*f*_{x}, *f*_{y}: đạo hàm riêng của *f* theo *x* và theo *y*, tính tại các số đo được.', 'Lấy giá trị tuyệt đối để các phần lệch luôn cộng lại, không trừ nhau.', 'Có thêm số gần đúng nào thì cộng thêm một phần như vậy, kể cả π khi đề cho sai số của π.', 'Dùng khi các sai số đều nhỏ.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Cho *s* = 100 ± 2 m và *t* = 13.46 ± 0.15 giây. Tính sai số tuyệt đối và sai số tương đối của *v* = [[*s*|*t*]].',
  { mau: [['Phần lệch do *s*', '|*v*_{s}| · *Δ*_{s} = [[1|13.46]] · 2 ≈ 0.1486', 'Giữ *t* cố định thì [[*s*|*t*]] có đạo hàm theo *s* là [[1|*t*]].'],
    ['Phần lệch do *t*', '|*v*_{t}| · *Δ*_{t} = [[100|13.46²]] · 0.15 ≈ 0.0828', 'Đạo hàm theo *t* mang dấu trừ, chỉ lấy độ lớn.'],
    ['Cộng hai phần', '*Δ*_{v} = 0.1486 + 0.0828 = 0.2314 m/s', 'Hai phần có thể lệch cùng chiều. Cộng bằng số chưa làm tròn trong máy tính.'],
    ['Tính sai số tương đối', '*δ*_{v} = [[0.2314|7.4294]] ≈ 0.031145 = 3.1145%', 'Chia cho vận tốc tính được. Sai số làm tròn lên.']] },
  { h: 'Chỗ dễ nhầm' }, 'Đạo hàm theo *t* là số âm, vậy cộng hay trừ phần lệch của *t*?', { doi: [{ khung: [0, 0, 340, 172], hinh: nham(0), t: 'Lấy giá trị tuyệt đối rồi cộng, vì thời gian có thể lệch về phía làm *v* tăng thêm.' }, { khung: [0, 0, 340, 172], hinh: nham(1), t: 'Giữ dấu trừ của đạo hàm thì hai phần trừ nhau. Con số 0.0658 chỉ đúng khi hai độ lệch tình cờ bù cho nhau.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c1-b4' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c1', ct: '*Δ*_{f} = |*f*_{x}| · *Δ*_{x} + |*f*_{y}| · *Δ*_{y}', khi: ['Sai số của kết quả *f* tính từ hai số gần đúng *x* và *y*. *f*_{x}, *f*_{y}: đạo hàm riêng.', 'Thêm số gần đúng nào thì cộng thêm một phần của số đó. Sai số làm tròn lên.'] });
})();
