(() => {
const thun = { so: '5.1', chuThich: 'Hai sợi thun dài 100 mm và 200 mm, cùng dài thêm 20 mm.', khung: [0, 0, 600, 230], p0: { d: 0, m: 0 },
  ve(b, p) {
    const k = 1.85, x0 = 70, soi = (y, L, t) => { const n = L / 20, w = (L + p.d) * k / n; b.duong(`M${x0} ${y - 30}v60`, { c: 'ink', w: 3 }); for (let i = 0; i < n; i++) b.hcn(x0 + i * w, y - 13, w, 26, { f: i === 0 && p.m > .5 ? 'e' : i % 2 ? 'et' : 'vat', w: 1.4, c: 'ink' }); b.duong(`M${x0 + L * k} ${y - 26}v52`, { c: 'mut', w: 1.4, da: '6 5' }); const X = x0 + (L + p.d) * k; b.ten(X + 1, y, X + 1 + 220 * p.d / L, y, 'p', 4.5, 18); b.chu(X + 28, y - 18, `+${Math.round(p.d)} mm`, { a: 'giua', c: 'e', o: Math.min(1, p.d / 4) }); b.chu(x0, y - 40, t); b.chu(x0 + 12, y + 40, `Mỗi 20 mm dài thêm ${HK.soViet(+(Math.round(p.d) * 20 / L).toFixed(1))} mm`, { c: 'e', o: p.m }); };
    soi(62, 100, 'Sợi ngắn, 100 mm'); soi(172, 200, 'Sợi dài, 200 mm');
  },
  canh: [{ ten: 'Hai sợi thun cùng dài thêm 20 mm', chu: 'Mỗi ô trên sợi thun lúc đầu dài 20 mm. Hai sợi cùng dài thêm 20 mm, nhưng sợi ngắn cần lực kéo lớn hơn, và các ô của sợi ngắn giãn nhiều hơn.', buoc: [[2000, { d: 20 }]], keo: { ten: 'Kéo để tăng, giảm độ giãn', k: 'd', min: 0, max: 40, buoc: 1, so: p => `<span>{e:Dài thêm ${Math.round(p.d)} mm}</span>` } },
    { ten: 'So từng ô 20 mm', chu: 'Sợi ngắn chia 20 mm dài thêm cho 5 ô, nên mỗi ô dài thêm 4 mm. Sợi dài chia 20 mm dài thêm cho 10 ô, nên mỗi ô chỉ dài thêm 2 mm.', buoc: [[700, { m: 1 }]], keo: { ten: 'Kéo để tăng, giảm độ giãn', k: 'd', min: 0, max: 40, buoc: 1, so: p => `<span>Sợi ngắn {e:${HK.soViet(Math.round(p.d) / 100)}}</span><span>Sợi dài {e:${HK.soViet(Math.round(p.d) / 200)}}</span>` } }] };
const day = { so: '5.2', chuThich: 'Thanh cứng *AB* quay quanh *A*, kéo dài dây *CD*.', khung: [0, 0, 600, 290], p0: { h: 0, t: 0 },
  ve(b, p) {
    const x = m => 80 + m * 137, y0 = 190, s = 60 * p.h, yy = m => y0 + s * m / 3; b.tuong(80, 150, 230); b.duong(`M${x(1.5)} 40h${x(2.5) - x(1.5)}`, { c: 'ink' }).hcn(x(1.5), 28, x(2.5) - x(1.5), 12, { c: 'none' });
    b.duong(`M80 ${y0}L${x(3)} ${y0}L${x(3)} ${HK.f(yy(3))}Z`, { f: 'et', o: p.t }).duong(`M80 ${y0}H${x(3)}`, { c: 'mut', w: 1.4, da: '7 5' });
    b.duong(`M${x(2)} 40V${HK.f(yy(2))}`, { c: 'e', w: 4 }); const a = Math.atan2(s, 411), q = (m, o) => `${HK.f(x(m) - o * Math.sin(a))} ${HK.f(yy(m) + o * Math.cos(a))}`; b.duong(`M${q(0, -8)}L${q(3, -8)}L${q(3, 8)}L${q(0, 8)}Z`, { f: 'vat', c: 'ink' }).tron(80, y0, 6, { f: 'bg' });
    b.chu(98, y0 - 18, '*A*').chu(x(2) - 14, y0 - 16, '*C*', { a: 'phai' }).chu(x(2) + 12, 66, '*D*').chu(x(3) + 10, yy(3) + 24, '*B*').chu(x(2) + 12, 120, 'Dây dài 1 m', { c: 'e' });
    if (p.h > .3) { b.ten(x(3) + 20, y0, x(3) + 20, yy(3), 'e', 2.5, 12, p.h).chu(x(3) + 28, y0 + 26, '6 mm', { c: 'e', o: p.h }); b.ten(x(2) + 16, y0, x(2) + 16, yy(2) - 9, 'e', 2.5, 12, p.t).chu(x(2) + 24, y0 + 24, '*δ*', { c: 'e', o: p.t }); }
    b.kt(80, x(2), 276, '2 m', { g: 28 }).kt(x(2), x(3), 276, '1 m', { g: 28 });
  },
  canh: [{ ten: 'Đầu *B* hạ xuống', chu: 'Đầu *B* hạ xuống 6 mm thì điểm *C* cũng hạ xuống, nên dây *CD* bị kéo dài.', buoc: [[1800, { h: 1 }]] },
    { ten: 'Hai tam giác cùng một góc ở *A*', chu: 'Đoạn hạ xuống tỉ lệ với khoảng cách tới *A*, vì cả thanh quay cùng một góc. *C* cách *A* 2 m, *B* cách *A* 3 m, nên *C* hạ xuống bằng 2/3 của *B*.', buoc: [[700, { t: 1 }]] }] };
const lech = { so: '5.3', chuThich: 'Dây *AB* trước và sau khi đầu *B* bị kéo sang ngang.', khung: [0, 0, 600, 306], p0: {}, ve(b) {
  const x = 220, y = 36, h = 200, s = 110; b.hcn(x - 60, y - 14, 120, 14, { c: 'none' }).duong(`M${x - 60} ${y}h120`, { c: 'ink' }).duong(`M${x} ${y}v${h}`, { c: 'mut', w: 2, da: '7 5' }).duong(`M${x} ${y + h}h${s}M${x} ${y + h - 16}h16v16`, { c: 'mut', w: 1.4 }).duong(`M${x} ${y}L${x + s} ${y + h}`, { c: 'e', w: 4 }).tron(x, y, 5, { f: 'bg' }).tron(x, y + h, 5, { f: 'bg' }).tron(x + s, y + h, 5, { f: 'bg' });
  b.chu(x - 74, y + 8, '*A*', { a: 'phai' }).chu(x - 14, y + h + 12, '*B*', { a: 'phai' }).ten(x + s + 10, y + h, x + s + 66, y + h, 'p', 4.5, 18).ktd(y, y + h, x - 40, '*L*_{0}').kt(x, x + s, y + h + 36, '*s*', { g: 14 }).chu(x + s / 2 + 22, y + h / 2, 'chiều dài mới *L*', { c: 'e' }); } };
/* dây dài 1000 mm vẽ dài 52, phần dài thêm tô màu, cùng một tỉ lệ ở hai khung */
const gian = sai => b => { const z = sai ? 208 : 1.5; b.tuong(36, 22, 78).hcn(36, 38, 52, 24).hcn(88, 38, z, 24, { f: sai ? 'et' : 'e', c: sai ? 'ink' : 'e' }).duong('M88 22v56', { c: 'mut', w: 1.4, da: '6 5' }).chu(36, 104, sai ? '1000 mm thành 5000 mm' : '1000 mm thành 1004 mm', { c: sai ? 'p' : 'ink' }); };
HK.bai['tr2005-c1-b5'] = { mon: 'tr2005', ten: 'Biến dạng dài', phut: 6, khoi: [
  'Kéo một sợi thun ngắn và một sợi thun dài cùng dài thêm 20 mm. Sợi ngắn căng hơn hẳn sợi dài.', { hinh: thun },
  'Phần dài thêm của cả thanh gọi là **độ giãn** {e:*δ*}. Phần dài thêm của mỗi đơn vị chiều dài ban đầu gọi là {e:biến dạng dài *ε*}.',
  'Hai sợi thun có cùng độ giãn 20 mm, nhưng biến dạng dài khác nhau: sợi ngắn là 20/100 = 0.2, sợi dài là 20/200 = 0.1. Độ giãn càng lớn hoặc thanh ban đầu càng ngắn thì biến dạng dài càng lớn.',
  { ct: '{e:*ε*} = [[{e:*δ*}|*L*_{0}]]', khi: ['{e:*δ*}: độ giãn của cả thanh.', '*L*_{0}: chiều dài thanh lúc chưa bị kéo, cùng đơn vị với *δ*.', '{e:*ε*} không có đơn vị. *ε* dương khi thanh dài ra, âm khi thanh ngắn lại.', 'Dùng khi thanh giãn đều từ đầu tới cuối.'] }, { moc: 1 },
  { h: 'Dây treo một thanh cứng' }, 'Thanh *AB* dài 3 m, quay được quanh *A*, chỗ nối như vậy gọi là **khớp**. Thanh này coi như **cứng**, nghĩa là không cong và không dài ra. Dây *CD* dài 1 m giữ thanh tại *C*, cách *A* 2 m. Đầu *B* hạ xuống 6 mm thì dây *CD* có biến dạng dài bao nhiêu?', { hinh: day },
  { h: 'Bài mẫu' }, 'Giải bài toán dây *CD* ở trên.',
  { mau: [['Độ giãn của dây bằng đoạn *C* hạ xuống', '*δ* = 6 · [[2|3]] = 4 mm', 'Cả thanh quay cùng một góc quanh *A*, nên đoạn hạ xuống tỉ lệ với khoảng cách tới *A*.'], ['Đổi chiều dài dây sang mm', '*L*_{0} = 1 m = 1000 mm', 'Độ giãn đang tính bằng mm, nên chiều dài ban đầu cũng tính bằng mm.'], ['Biến dạng dài của dây', '*ε* = [[4|1000]] = 0.004', 'Mỗi mm của dây dài thêm 0.004 mm.']] },
  { h: 'Dây bị kéo lệch sang ngang' }, 'Dây *AB* treo thẳng đứng, đầu *A* giữ chặt. Kéo đầu *B* sang ngang một đoạn *s* thì dây nằm chéo và dài ra.', { hinh: lech },
  'Chiều dài mới là cạnh huyền của tam giác vuông, nên tính bằng định lý Pythagore.',
  { ct: '*L* = #{*L*_{0}² + *s*²}; {e:*δ*} = *L* − *L*_{0}', khi: ['*L*: chiều dài mới của dây. *s*: đoạn bị kéo lệch, vuông góc với dây lúc đầu.', 'Ví dụ *L*_{0} = 300 mm, *s* = 80 mm: *L* = 310.48 mm, *δ* = 10.48 mm, *ε* = 0.035. Độ giãn nhỏ hơn đoạn lệch nhiều.', 'Giữ ít nhất hai chữ số sau dấu chấm khi tính *L*, vì *L* và *L*_{0} gần bằng nhau.', 'Dây nằm chéo sẵn thì tính cạnh huyền lúc trước và lúc sau, rồi trừ.'] },
  { h: 'Chỗ dễ nhầm' }, 'Dây dài 1 m, giãn 4 mm.', { doi: [{ khung: [0, 0, 340, 112], hinh: gian(0), t: '*ε* = [[4|1000]] = 0.004. Hai chiều dài cùng đơn vị thì đơn vị mới triệt tiêu.' }, { khung: [0, 0, 340, 112], hinh: gian(1), t: '*ε* = [[4|1]] = 4. Con số này nghĩa là dây dài gấp 5 lần lúc đầu. Kim loại chưa bị kéo quá mạnh thì *ε* thường nhỏ hơn 0.01, nên thấy *ε* = 4 thì xem lại đơn vị.' }] },
  { h: 'Luyện tập' }, { cau: 'c1-b5' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c1', ct: '{e:*ε*} = [[*δ*|*L*_{0}]]', khi: ['*ε*: biến dạng dài, không có đơn vị. *δ*: độ giãn. *L*_{0}: chiều dài lúc chưa bị kéo.', 'Dùng khi thanh giãn đều. Đổi *δ* và *L*_{0} về cùng đơn vị trước khi chia.'] },
  { mon: 'tr2005', chuong: 'c1', ct: '*L* = #{*L*_{0}² + *s*²}; *δ* = *L* − *L*_{0}', khi: ['*L*: chiều dài mới. *s*: đoạn đầu dây bị kéo lệch, vuông góc với dây lúc đầu.', 'Dùng khi dây bị kéo lệch sang ngang. Dây nằm chéo sẵn thì tính cạnh huyền trước và sau rồi trừ.'] });
})();
