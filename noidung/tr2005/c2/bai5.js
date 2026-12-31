(() => {
const thun = { so: '5.1', chuThich: 'Dải cao su bị kéo dài thì hẹp lại.', khung: [0, 0, 600, 226], p0: { e: 0, h: 0 },
  ve(b, p) {
    const L = 270 * (1 + p.e), H = 130 / Math.sqrt(1 + p.e), a = 300 - L / 2, y = 104, q = Math.min(1, p.e / .06), l = 140 * p.e; b.hcn(a, y - H / 2, L, H).hcn(165, y - 65, 270, 130, { f: 'none', c: 'mut', w: 1.4, da: '7 5' });
    b.ten(a - 2, y, a - 2 - l, y, 'p', 4.5, 18).ten(a + L + 2, y, a + L + 2 + l, y, 'p', 4.5, 18).chu(a - 34, y - 16, '*F*', { a: 'giua', c: 'p', o: q }).chu(a + L + 34, y - 16, '*F*', { a: 'giua', c: 'p', o: q });
    if (p.h > .01 && p.e > .01) { b.hcn(165, y - 65, 270, 65 - H / 2, { f: 'et', c: 'none', o: p.h }).hcn(165, y + H / 2, 270, 65 - H / 2, { f: 'et', c: 'none', o: p.h }).chu(300, y + 65 + 40, 'Phần tô màu là phần đã hẹp lại', { a: 'giua', c: 'e', o: p.h }); }
  },
  canh: [{ ten: 'Kéo hai đầu', chu: 'Hai lực {p:*F*} chỉ kéo theo chiều dài. Đường nét đứt là hình dạng lúc chưa kéo.', buoc: [[2000, { e: .4 }]] },
    { ten: 'Nhìn bề ngang', chu: 'Bề ngang hẹp lại, dù không có lực nào ép vào hai cạnh trên và dưới.', buoc: [[700, { h: 1 }]], keo: { ten: 'Kéo để tăng, giảm độ giãn', k: 'e', min: 0, max: .5, buoc: .01, so: p => `<span>{e:Dài thêm ${Math.round(p.e * 100)}%}</span>` } }] };
const chieu = { so: '5.2', chuThich: 'Độ dài thêm và phần hẹp lại của thanh bị kéo.', khung: [0, 0, 600, 246], p0: {}, ve(b) { b.tuong(130, 34, 170).hcn(130, 48, 270, 16, { f: 'et', c: 'none' }).hcn(130, 140, 270, 16, { f: 'et', c: 'none' }).hcn(130, 64, 320, 76).hcn(400, 64, 50, 76, { f: 'et' }).hcn(130, 48, 270, 108, { f: 'none', c: 'mut', w: 1.4, da: '7 5' }).ten(452, 102, 510, 102, 'p', 4.5, 18).chu(518, 109, '*F*', { c: 'p' }); b.chu(425, 50, '*δ*', { a: 'giua', c: 'e' }).chu(265, 36, 'Δ*d*/2', { a: 'giua', c: 'e' }).chu(265, 184, 'Δ*d*/2', { a: 'giua', c: 'e' }).ktd(48, 156, 68, '*d*_{0}').kt(130, 400, 214, '*L*_{0}', { g: 26, doc: 46 }); } };
const deBC = { so: '5.3', chuThich: 'Đoạn *BC* của thanh bậc, mặt cắt cao 20 mm.', khung: [0, 0, 600, 180], p0: {}, ve(b) { b.hcn(130, 44, 320, 64).ten(451, 76, 512, 76, 'p', 4.5, 18).ten(129, 76, 68, 76, 'p', 4.5, 18).chu(482, 60, '30 kN', { a: 'giua', c: 'p' }).chu(98, 60, '30 kN', { a: 'giua', c: 'p' }).ktd(44, 108, 552, '20 mm').chu(290, 83, '*σ*_{BC} = 100 MPa', { a: 'giua', c: 's' }).kt(130, 450, 146, '300 mm', { g: 46 }); } };
const sosanh = ok => b => { const h = ok ? 58 : 22; b.hcn(60, 60 - h / 2, 220, h).hcn(66, 30, 208, 60, { f: 'none', c: 'mut', w: 1.4, da: '7 5' }).chu(170, 118, ok ? 'Hẹp lại 0.003 mm' : 'Hẹp lại 0.045 mm', { a: 'giua', c: ok ? 'e' : 'p' }); };
HK.bai['tr2005-c2-b5'] = { mon: 'tr2005', ten: 'Hệ số Poisson', phut: 6, khoi: [
  'Kéo hai đầu một dải cao su bản rộng. Dải cao su dài ra, và bề ngang hẹp lại.', { hinh: thun },
  'Thanh thép bị kéo cũng hẹp lại, chỉ là ít tới mức mắt không thấy.',
  { h: 'Đo riêng từng chiều' },
  '{e:Biến dạng dọc} {e:*ε*_{long}} = *δ*/*L*_{0} chính là biến dạng dài đã học, đo theo chiều kéo.',
  '{e:Biến dạng ngang} {e:*ε*_{lat}} = Δ*d*/*d*_{0} đo theo bề ngang, tức là kích thước vuông góc với chiều kéo như chiều cao, bề dày, đường kính. *d*_{0} là bề ngang lúc đầu, Δ*d* là phần thay đổi, hẹp lại thì âm.', { hinh: chieu },
  { h: 'So bề ngang với chiều dài' }, 'Khi vật liệu còn đàn hồi, tức là bỏ lực ra thì về như cũ, thanh dài thêm gấp mấy lần thì cũng hẹp lại gấp bấy nhiêu lần, nên tỉ số giữa hai biến dạng không đổi. Độ lớn của tỉ số đó gọi là **hệ số Poisson** *ν*. Vật liệu càng hẹp lại nhiều thì *ν* càng lớn: thép 0.3, nhôm 0.33, cao su gần 0.5.',
  { ct: '*ν* = − [[{e:*ε*_{lat}}|{e:*ε*_{long}}]]', khi: ['Dấu trừ có vì hai biến dạng luôn ngược dấu: kéo thì dài ra và hẹp lại, nén thì ngắn lại và phình ra.', 'Đề hỏi bề ngang thì dùng *ε*_{lat} = −*ν* · *ε*_{long}.', '*ν* không có đơn vị. Dùng khi vật liệu còn đàn hồi.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Đoạn *BC* của thanh bậc *ABC* dài 300 mm, mặt cắt cao 20 mm, làm bằng thép có *E* = 200 GPa, *ν* = 0.3. Ứng suất trong đoạn này là 100 MPa. Chiều cao mặt cắt thay đổi bao nhiêu?', { hinh: deBC },
  { mau: [['Biến dạng dọc', '*ε*_{long} = [[100|200 000]] = 0.0005', 'Định luật Hooke cho biến dạng theo chiều kéo.'], ['Biến dạng ngang', '*ε*_{lat} = −0.3 · 0.0005 = −0.00015', 'Chiều cao mặt cắt vuông góc với chiều kéo, nên cũng là bề ngang. Dấu trừ cho biết kích thước này nhỏ đi.'], ['Chiều cao mặt cắt thay đổi', 'Δ*d* = −0.00015 · 20 = −0.003 mm', 'Từ *ε*_{lat} = Δ*d*/*d*_{0} suy ra. Mặt cắt thấp đi 0.003 mm.']] },
  { h: 'Chỗ dễ nhầm' }, 'Có *ε*_{lat} = −0.00015 rồi thì nhân với chiều dài nào?', { doi: [{ khung: [0, 16, 340, 112], hinh: sosanh(1), t: 'Nhân với bề ngang 20 mm, vì biến dạng ngang là phần thay đổi của bề ngang.' }, { khung: [0, 16, 340, 112], hinh: sosanh(0), t: 'Nhân với chiều dài 300 mm, ra 0.045 mm. Chiều dài 300 mm chỉ đi với *ε*_{long}.' }] },
  { h: 'Luyện tập' }, { cau: 'c2-b5' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c2', ct: '*ν* = − [[{e:*ε*_{lat}}|{e:*ε*_{long}}]]', khi: ['*ε*_{long}: biến dạng dọc, theo chiều lực. *ε*_{lat} = Δ*d*/*d*_{0}: biến dạng ngang.', 'Kéo thì bề ngang hẹp lại, nén thì bề ngang rộng ra.', 'Dùng khi vật liệu còn đàn hồi. Thép *ν* = 0.3.'] });
})();
