(() => {
const c3 = HK.c3, DO = '\u00a0°C';
const ray = { so: '5.1', chuThich: 'Khe hở giữa hai thanh ray khi trời nóng lên.', khung: [0, 0, 600, 200], p0: { T: 0 },
  ve(b, p) {
    const y = 100, e = Math.min(16, p.T * .4), l = Math.max(0, p.T - 40) * 2.6; for (let i = 0; i < 9; i++) if (i !== 4) b.hcn(52 + i * 59, y + 18, 26, 16, { f: 'vat2' }); b.tuong(30, y - 34, y + 34); HK.c3.tuong2(b, 570, y - 34, y + 34); b.hcn(30, y - 18, 254 + e, 36).hcn(316 - e, y - 18, 254 + e, 36);
    b.duong(`M284 ${y - 34}v68M316 ${y - 34}v68`, { c: 'mut', w: 1.4, da: '6 5' }).chu(300, y - 46, l > 1 ? 'Hết khe hở' : 'Khe hở', { a: 'giua' }).ten(296, y, 296 - l, y, 'p', 4.5, 18).ten(304, y, 304 + l, y, 'p', 4.5, 18).chu(300, 178, `Nóng thêm ${Math.round(p.T)}${DO}`, { a: 'giua' });
  },
  canh: [{ ten: 'Ray nóng lên', chu: 'Đầu ngoài của mỗi thanh ray được giữ chặt. Hai thanh ray dài ra về phía khe hở và chưa bị ép.', buoc: [[2200, { T: 30 }]] },
    { ten: 'Ray vẫn nóng thêm khi đã hết khe hở', chu: 'Hai thanh ray còn muốn dài ra nữa nhưng hết chỗ, nên đẩy vào nhau. Mỗi mũi tên là lực mà một thanh ray nhận từ thanh ray kia. Càng nóng thêm thì lực này càng lớn.', buoc: [[1800, { T: 62 }]], keo: { ten: 'Kéo để tăng, giảm nhiệt độ', k: 'T', min: 0, max: 70, buoc: 1, so: p => `<span>Nóng thêm ${Math.round(p.T)}${DO}</span>` } }] };
const haiKL = { so: '5.2', chuThich: 'Thanh thép và thanh nhôm dài 1000 mm, cùng nóng thêm 50 °C.', khung: [0, 0, 600, 200], p0: {}, ve(b) { const t = (y, d, ten, s) => b.tuong(60, y - 32, y + 32).hcn(60, y - 18, 380 + d, 36).hcn(440, y - 18, d, 36, { f: 'et' }).duong(`M440 ${y - 32}v64`, { c: 'mut', w: 1.4, da: '6 5' }).chu(240, y + 8, ten, { a: 'giua' }).chu(450 + d, y + 8, s, { c: 'e' }); t(50, 21, 'Thép', '0.6 mm'); t(144, 42, 'Nhôm', '1.2 mm'); } };
/* 150 px cho mỗi mm: khe hở 0.2 mm = 30 px, tự do dài thêm 0.012 mm mỗi độ */
const dai = T => .012 * T, sig = T => Math.max(0, dai(T) - .2) * 200;
const chan = { so: '5.3', chuThich: 'Thanh thép nóng lên khi chỉ có một khe hở nhỏ.', khung: [0, 0, 600, 226], p0: { T: 0, k: 0, h: 0 },
  ve(b, p) {
    const y = 90, W = 484, tu = 454 + dai(p.T) * 150, z = tu - p.k * Math.max(0, tu - W), l = Math.max(0, dai(p.T) - .2) * p.k * 130; b.tuong(70, 44, 136); if (p.h > .5) c3.tuong2(b, W, 44, 136); else b.duong(`M${W} 44V136M${W + 16} 44V136M${W} 44h16M${W} 136h16`, { c: 'mut', w: 1.6, da: '6 5' });
    b.hcn(70, y - 20, z - 70, 40).hcn(454, y - 20, z - 454, 40, { f: 'et' }).duong(`M454 ${y - 46}v92`, { c: 'mut', w: 1.4, da: '6 5' }); if (p.k > .01 && tu > W + 1) b.hcn(W, y - 20, tu - W, 40, { f: 'none', c: 'e', w: 1.8, da: '6 5', o: p.k });
    b.ten(z + 4 + l, y, z + 2, y, 'p', 4.5, 18, Math.min(1, l / 12)).chu(z + 14 + l, y + 7, '*F*', { c: 'p', o: Math.min(1, l / 12) }).chu(84, y - 32, '*A*').chu(z - 8, y + 48, '*C*', { a: 'phai' }).chu(470, 30, 'Khe hở 0.2 mm', { a: 'giua' }).kt(70, 454, 168, '1000 mm', { g: 50, doc: 10 });
    if (tu > 470) b.kt(454, tu, 204, '', { g: 0, doc: 10 }).chu(446, 211, '*δ*_{T}', { a: 'phai', c: 'e' });
  },
  canh: [{ ten: 'Tưởng tượng không có tường bên phải', chu: 'Khung nét đứt là chỗ của bức tường. Thanh dài thêm {e:*δ*_{T}} nên đầu *C* vượt qua chỗ đó.', buoc: [[2000, { T: 50 }]] },
    { ten: 'Bức tường chặn thanh lại', chu: 'Bức tường thật đẩy đầu *C* bằng lực {p:*F*}, ép thanh ngắn lại cho vừa với chỗ có được. Khung nét đứt bây giờ là đoạn thanh đã bị ép lại. Vì vậy thanh bị nén.', buoc: [[1500, { k: 1, h: 1 }]], keo: { ten: 'Kéo để tăng, giảm nhiệt độ', k: 'T', min: 0, max: 60, buoc: 1, so: p => `<span>Nóng thêm ${Math.round(p.T)}${DO}</span><span>{s:Nén ${Math.round(sig(p.T))} MPa}</span>` } }] };
const td = ok => b => { b.tuong(40, 26, 86).hcn(40, 42, 220, 28).hcn(240, 42, 20, 28, { f: 'et' }).duong('M240 26v60', { c: 'mut', w: 1.4, da: '6 5' }); if (ok) b.chu(150, 118, '*σ* = 0', { a: 'giua', c: 's' }); else b.ten(318, 56, 264, 56, 'p', 4.5, 18).chu(290, 40, '?', { a: 'giua', c: 'p' }).chu(150, 118, '*σ* = 120 MPa', { a: 'giua', c: 'p' }); };
HK.bai['tr2005-c3-b5'] = { mon: 'tr2005', ten: 'Ứng suất nhiệt', phut: 7, khoi: [
  'Giữa hai thanh ray xe lửa thường có một khe hở nhỏ. Trời nóng thì ray dài ra và khe hở hẹp lại.', { hinh: ray },
  { h: 'Thanh dài thêm bao nhiêu khi nóng lên' },
  'Mỗi mm của thanh nóng thêm 1 °C thì dài thêm một đoạn rất nhỏ. Đoạn đó gọi là **hệ số giãn nở nhiệt** *α*. Vật liệu càng dễ dài ra khi nóng thì *α* càng lớn. Thép có *α* = 0.000012 mỗi °C, nhôm có *α* = 0.000024 mỗi °C.'.replace(/ °C/g, DO), { hinh: { ...haiKL, chuThich: haiKL.chuThich.replace(' °C', DO) } },
  'Thanh càng dài và càng nóng thêm thì dài ra càng nhiều:',
  { ct: '{e:*δ*_{T}} = *α* · Δ*T* · *L*', khi: ['{e:*δ*_{T}}: độ giãn vì nhiệt khi không có gì chặn thanh (mm).', `Δ*T*: số độ tăng thêm (${DO.trim()}). Thanh nguội đi thì Δ*T* âm, *δ*_{T} âm và thanh ngắn lại.`, '*L*: chiều dài thanh lúc đầu (mm).'] }, { moc: 1 },
  { h: 'Thanh nóng lên mà bị chặn' },
  `Thanh thép *AC* dài 1000 mm, diện tích mặt cắt 500 mm², *E* = 200 GPa, *σ*_{Y} = 240 MPa. Đầu *A* gắn vào tường, đầu *C* cách bức tường kia 0.2 mm. Cả thanh nóng thêm 50${DO}. Lực nén trong thanh là bao nhiêu?`, { hinh: chan },
  'Ứng suất có trong thanh vì thanh muốn đổi chiều dài theo nhiệt độ mà bị giữ lại gọi là {s:ứng suất nhiệt}. Thanh nóng thêm càng nhiều, khe hở càng nhỏ thì ứng suất nhiệt càng lớn. Thanh gắn chặt cả hai đầu mà nguội đi thì muốn ngắn lại nhưng bị hai tường giữ, nên thanh bị kéo.',
  'Lực {p:*F*} của tường ép thanh ngắn lại một đoạn *FL*/(*AE*). Lấy đoạn dài thêm vì nhiệt trừ đoạn bị ép lại thì còn đúng bằng khe hở:',
  { ct: '{e:*δ*_{T}} − [[{p:*F*}*L*|*AE*]] = khe hở', khi: ['{p:*F*}: độ lớn lực mà tường ép vào thanh, cũng là lực nén trong thanh.', 'Chỉ dùng khi *δ*_{T} lớn hơn khe hở. Nếu *δ*_{T} nhỏ hơn thì thanh chưa chạm tường, *F* = 0.', 'Hai tường không xê dịch, *σ* chưa tới *σ*_{Y}.'] },
  { h: 'Bài mẫu' }, 'Tính lực nén và ứng suất trong thanh *AC* ở trên.',
  { mau: [['Độ giãn vì nhiệt nếu không bị chặn', '*δ*_{T} = 0.000012 · 50 · 1000 = 0.6 mm', 'Lớn hơn khe hở 0.2 mm, nên thanh có chạm tường.'], ['Đoạn bị tường ép lại', '0.6 − 0.2 = 0.4 mm', 'Thanh chỉ có 0.2 mm để dài ra, phần còn lại bị ép ngắn lại.'], ['Lực nén', '*F* = [[0.4 · 500 · 200 000|1000]] = 40 000 N = 40 kN', 'Từ *FL*/(*AE*) = 0.4 suy ra *F*.'], ['Ứng suất trong thanh', '*σ* = [[40 000|500]] = 80 MPa', 'Đây là ứng suất nén, nhỏ hơn 240 MPa nên thép chưa chảy.']] },
  { h: 'Chỗ dễ nhầm' }, `Thanh thép chỉ gắn một đầu vào tường, đầu kia không chạm vào đâu. Thanh nóng thêm 50${DO} thì ứng suất trong thanh là bao nhiêu?`, { doi: [{ khung: [0, 10, 340, 122], hinh: td(1), t: 'Thanh dài ra tự do, không có gì ép lại. Cắt thanh ở đâu cũng thấy *N* = 0, nên *σ* = 0.' }, { khung: [0, 10, 340, 122], hinh: td(0), t: `Thấy thanh dài thêm 0.6 mm thì lấy *σ* = *Eε* = 200 000 · 0.0006 = 120 MPa. Định luật Hooke chỉ tính cho phần biến dạng do lực gây ra, mà ở đây không có lực nào.` }] },
  { h: 'Luyện tập' }, { cau: 'c3-b5' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c3', ct: '{e:*δ*_{T}} = *α* · Δ*T* · *L*', khi: [`*α*: hệ số giãn nở nhiệt (mỗi${DO}). Δ*T*: số độ tăng thêm. *L*: chiều dài lúc đầu.`, 'Dùng khi không có gì chặn thanh. Khi đó thanh dài ra mà không có ứng suất.'] },
  { mon: 'tr2005', chuong: 'c3', ct: '{e:*δ*_{T}} − [[{p:*F*}*L*|*AE*]] = khe hở', khi: ['*F*: độ lớn lực nén trong thanh bị hai tường chặn.', 'Dùng khi *δ*_{T} lớn hơn khe hở. Nhỏ hơn thì *F* = 0.', 'Không có khe hở thì vế phải bằng 0, suy ra *σ* = *E* · *α* · Δ*T*.'] });
})();
