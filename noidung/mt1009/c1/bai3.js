(() => {
const f = HK.f, V = t => 100 / t, T = 13.46, VT = V(T), DT = .15, K = 100 / T ** 2, DV = K * DT;
/* máy quay phóng từ cả đồ thị vào gần t = 13.46. Hai trục cùng tỉ lệ nên độ dốc trên hình là độ dốc thật */
const may = z => { const s = 14 * (760 / 14) ** z, px = 240 + 80 * z, py = 190 - 66 * z; return { X: t => px + (t - T) * s, Y: v => py - (v - VT) * s, s }; };
const nen = (b, G, tr, du, ph, tren) => { const t0 = Math.max(4.9, T + (tr + 6 - G.X(T)) / G.s), t1 = Math.min(27, T + (ph - G.X(T)) / G.s); let d = ''; for (let i = 0; i <= 90; i++) { const t = t0 + (t1 - t0) * i / 90; if (G.Y(V(t)) < tren || G.Y(V(t)) > du) continue; d += `${d ? 'L' : 'M'}${f(G.X(t))} ${f(G.Y(V(t)))}`; } b.duong(d, { c: 'v', w: 3 }).ten(tr, du, ph + 14, du, 'ink', 2, 12).ten(tr, du, tr, tren - 6, 'ink', 2, 12); };
/* dải lệch trên trục t và trên trục v. dt: độ lệch của t, dv: độ lệch của v */
const dai = (b, G, tr, du, o, dt, dv, c = 'e') => { const q = [G.X(T - dt), G.X(T + dt), G.Y(VT + dv), G.Y(VT - dv)]; b.duong(`M${f(q[0])} ${du}V${f(q[2])}H${tr}M${f(q[1])} ${du}V${f(q[3])}H${tr}`, { c: 'mut', w: 1.4, da: '5 4', o }).duong(`M${f(q[0])} ${du}H${f(q[1])}`, { c: 'm', w: 8, o }).duong(`M${tr} ${f(q[2])}V${f(q[3])}`, { c, w: 8, o }); };
const do_ = { so: '3.1', chuThich: 'Độ lệch của *t* chuyển thành độ lệch của *v*.', khung: [0, 0, 600, 300], p0: { z: 0, o: 0 }, ve(b, p) { const G = may(p.z); nen(b, G, 110, 244, 520, 20); if (p.o > 0) dai(b, G, 110, 244, p.o, DT, DV); b.tron(G.X(T), G.Y(VT), 6.5, { f: 'm', c: 'bg', w: 1.5 }); b.chu(540, 251, '*t*').chu(100, 22, '*v*', { a: 'phai' }).chu(G.X(T), 284, '13.46', { a: 'giua', c: 'm' }).duong(`M${f(G.X(T))} 238v12`, { c: 'ink', w: 2 }).chu(98, G.Y(VT) + 7, '7.4294', { a: 'phai', c: 'm' });
    const e = Math.max(0, (p.z - .8) * 5); b.chu(G.X(T) + 22, G.Y(VT) - 20, 'độ dốc 0.5520', { c: 'v', o: e }); if (p.o > 0) [-1, 1].forEach(k => b.chu(G.X(T + k * DT / 2), 230, '0.15', { a: 'giua', c: 'm', o: p.o }).chu(122, G.Y(VT + k * DV / 2) + 7, '0.0828', { c: 'e', o: p.o })); },
  canh: [{ ten: 'Nhìn gần vào *t* = 13.46', chu: 'Nhìn gần thì đồ thị gần như một đoạn thẳng. Độ dốc của đoạn thẳng đó là độ lớn của đạo hàm, bằng 0.5520.', buoc: [[2800, { z: 1 }]] },
    { ten: 'Từ độ lệch của *t* ra độ lệch của *v*', chu: 'Độ dốc 0.5520 nghĩa là *t* thay đổi bao nhiêu thì *v* thay đổi khoảng 0.5520 lần chừng đó. Vậy *t* lệch tới 0.15 thì *v* lệch tới khoảng 0.5520 · 0.15 ≈ 0.0828.', buoc: [[900, { o: 1 }]] }] };
/* chỗ dễ nhầm */
const N = { X: t => 206 + (t - T) * 560, Y: v => 104 - (v - VT) * 560, s: 560 }, nham = sai => b => { nen(b, N, 76, 200, 306, 14); dai(b, N, 76, 200, 1, DT, sai ? .15 : DV, sai ? 'sai' : 'e'); b.tron(N.X(T), N.Y(VT), 6, { f: 'm', c: 'bg', w: 1.5 }); [-1, 1].forEach(k => b.chu(64, 104 + k * (sai ? 42 : 24) + 7, sai ? '0.15' : '0.0828', { a: 'phai', c: sai ? 'sai' : 'e' }).chu(N.X(T) + k * 42, 232, '0.15', { a: 'giua', c: 'm' })); b.chu(64, 20, '*v*', { a: 'phai' }).chu(326, 206, '*t*'); };
HK.bai['mt1009-c1-b3'] = { mon: 'mt1009', ten: 'Số đo lệch thì kết quả tính ra lệch bao nhiêu', phut: 6, moi: ['sai số của hàm số'], khoi: [
  'Một bạn chạy 100 m hết 13.46 giây, nên vận tốc trung bình là 100 : 13.46 ≈ 7.4294 m/s. Nhưng người bấm giờ lần này chưa quen tay, có thể lệch tới 0.15 giây. Vận tốc tính ra khi đó lệch bao nhiêu?',
  'Vận tốc là hàm số của thời gian, {v:*v*(*t*)} = [[100|*t*]]. Đạo hàm của hàm số này là {v:*v*′(*t*)} = −[[100|*t*²]], và tại *t* = 13.46 thì bằng −0.5520.', { hinh: do_ },
  'Thay số gần đúng {m:*x*} vào một hàm số *f* thì sai số của kết quả gọi là **sai số của hàm số**, tính bằng độ lớn của đạo hàm nhân với sai số của *x*:',
  { ct: '{e:*Δ*_{f}} = |{v:*f*′(*x*)}| · {m:*Δ*_{x}}', khi: ['*Δ*_{x}: sai số tuyệt đối của *x*. *Δ*_{f}: sai số tuyệt đối của *f*(*x*).', 'Dùng khi *Δ*_{x} nhỏ, vì chỉ ở gần *x* thì đồ thị mới gần như đoạn thẳng.', 'Sai số tương đối của kết quả là *δ*_{f} = [[*Δ*_{f}|∣*f*(*x*)∣]].'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Vận tốc trung bình trên đoạn đường 100 m là *v* = [[100|*t*]] với *t* = 13.46 ± 0.15 giây. Tính sai số tuyệt đối và sai số tương đối của *v*.',
  { mau: [['Lấy đạo hàm', '*v*′(*t*) = −[[100|*t*²]]', 'Chỉ *t* là số gần đúng, nên lấy đạo hàm theo *t*.'],
    ['Thế số', '|*v*′(13.46)| = [[100|13.46²]] ≈ 0.5520', 'Bỏ dấu trừ vì chỉ cần độ lớn.'],
    ['Tính sai số tuyệt đối', '*Δ*_{v} = 0.5520 · 0.15 ≈ 0.0828 m/s', 'Giữ đủ chữ số của đạo hàm trong máy tính rồi mới nhân.'],
    ['Tính sai số tương đối', '*δ*_{v} = [[0.0828|7.4294]] ≈ 0.011145 = 1.1145%', 'Mẫu số là vận tốc đã tính được. Sai số làm tròn lên.']] },
  { h: 'Chỗ dễ nhầm' }, '*t* lệch 0.15 thì *v* có lệch 0.15 không?', { doi: [{ khung: [-12, 0, 352, 244], hinh: nham(0), t: 'Nhân 0.15 với độ dốc 0.5520 thì *v* lệch tới 0.0828.' }, { khung: [-12, 0, 352, 244], hinh: nham(1), t: 'Lấy luôn sai số của *t* làm sai số của *v*. Chỉ khi độ dốc bằng 1 thì hai độ lệch mới bằng nhau, còn ở đây độ dốc là 0.5520.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c1-b3' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c1', ct: '*Δ*_{f} = |*f*′(*x*)| · *Δ*_{x}', khi: ['Sai số của kết quả khi thay một số gần đúng *x* vào hàm số *f*.', 'Dùng khi *Δ*_{x} nhỏ. Sai số làm tròn lên.'] });
})();
