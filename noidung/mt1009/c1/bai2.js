(() => {
const f = HK.f, DO = .07;
/* hai thanh cùng tâm ở số đo: sai số của số đo và nửa đơn vị của hàng đang xét */
const thanh = (b, cx, y, r, c, t, o = 1) => b.hcn(cx - r, y, 2 * r, 22, { f: c, c: 'ink', w: 1.6, o }).chu(cx, y - 10, t, { a: 'giua', o });
const O = [['1', 190], ['3', 240], ['.', 278], ['4', 316], ['6', 366], ['2', 416]], HANG = { 1: 'hàng đơn vị', 3: 'hàng phần mười' };
const so = { so: '2.1', chuThich: 'Sai số của số đo và nửa đơn vị của từng hàng.', khung: [0, 0, 600, 312], p0: { h: .5, a: 0, b: 0 }, ve(b, p) { const s = 480; O.forEach(([t, x], i) => { const q = i === 1 ? p.a : i === 3 ? p.b : 0; if (i !== 2) b.hcn(x - 21, 12, 42, 50, { f: 'panel', c: 'ink', w: 1.6 }); if (q > 0) b.hcn(x - 21, 12, 42, 50, { f: i === 1 ? 'st' : 'sait', c: 'ink', w: 1.6, o: q }); b.chu(x, 47, t, { a: 'giua', co: 1.3 }); if (q > 0 && (i === 3 || p.b < .01)) b.chu(x, 92, HANG[i], { a: 'giua', o: q }); });
    thanh(b, 300, 148, DO * s, 'et', 'sai số: 0.07 về mỗi bên'); if (p.a > 0) thanh(b, 300, 218, p.h * s, p.h < .051 ? 'sait' : 'st', `nửa đơn vị: ${p.h > .49 ? '0.5' : p.h < .051 ? '0.05' : '…'} về mỗi bên`, p.a); b.duong(`M300 148v22${p.a > 0 ? 'M300 218v22' : ''}M300 250v14`, { c: 'm', w: 2.5 }).chu(300, 290, '13.462', { a: 'giua', c: 'm' }); },
  canh: [{ ten: 'Chữ số 3 ở hàng đơn vị', chu: 'Một số đã làm tròn tới hàng đơn vị thì lệch nhiều nhất nửa đơn vị, tức là 0.5. Số đo này chỉ lệch 0.07, chưa tới mức đó, nên chữ số 3 tin được.', buoc: [[900, { a: 1 }]] },
    { ten: 'Chữ số 4 ở hàng phần mười', chu: 'Nửa đơn vị của hàng phần mười là 0.05. Số đo lệch tới 0.07, vượt mức này, nên chữ số 4 chưa chắc đúng. Các chữ số phía sau càng không chắc.', buoc: [[700, { b: 1 }], [1500, { h: .05 }]] }] };
/* chỗ dễ nhầm */
const nham = sai => b => { const s = 1500; thanh(b, 170, 34, DO * s, 'et', 'sai số: 0.07'); thanh(b, 170, 102, (sai ? .1 : .05) * s, sai ? 'st' : 'sait', sai ? 'cả đơn vị: 0.1' : 'nửa đơn vị: 0.05'); b.duong('M170 34v22M170 102v22M170 132v12', { c: 'm', w: 2.5 }).chu(170, 168, '13.462', { a: 'giua', c: 'm' }); };
HK.bai['mt1009-c1-b2'] = { mon: 'mt1009', ten: 'Một số gần đúng có bao nhiêu chữ số đáng tin', phut: 5, moi: ['chữ số đáng tin'], khoi: [
  'Đồng hồ điện tử hiện 13.462 giây, tới tận hàng phần nghìn, nhưng người bấm dù quen tay vẫn có thể lệch tới 0.07 giây. Trong năm chữ số của 13.462, những chữ số nào tin được?', { hinh: so },
  'Chữ số ở một hàng của *a* gọi là **chữ số đáng tin** khi sai số tuyệt đối của *a* không vượt quá nửa đơn vị của hàng đó. Với sai số 0.07, số 13.462 có hai chữ số đáng tin là 1 và 3.',
  { ct: '{e:*Δ*_{a}} ≤ 0.5 · 10<sup>*k*</sup>', khi: ['*k* cho biết hàng đang xét: hàng chục có *k* = 1, hàng đơn vị có *k* = 0, hàng phần mười có *k* = −1, hàng phần trăm có *k* = −2, cứ thế giảm dần.', 'Nửa đơn vị nhỏ dần khi đi sang phải. Vì vậy chữ số ở một hàng đáng tin thì mọi chữ số bên trái cũng đáng tin.', 'Đếm cả các chữ số trước dấu chấm.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Một lần chạy bấm giờ được *a* = 13.462 giây với sai số tương đối 0.5%. Số *a* có bao nhiêu chữ số đáng tin?',
  { mau: [['Đổi ra sai số tuyệt đối', '*Δ*_{a} = 0.005 · 13.462 ≈ 0.0674', 'Nửa đơn vị của một hàng tính bằng giây, nên cần sai số tính bằng giây.'],
    ['Tìm hàng cuối cùng còn đáng tin', '0.5 · 10⁰ = 0.5, 0.5 · 10⁻¹ = 0.05', 'Số 0.0674 không vượt quá 0.5 nhưng vượt quá 0.05, nên dừng ở hàng đơn vị.'],
    ['Đếm chữ số', '2 chữ số', 'Từ chữ số đầu tiên tới hàng đơn vị có 1 và 3.']] },
  { h: 'Chỗ dễ nhầm' }, 'Chữ số 4 ở hàng phần mười có đáng tin không?', { doi: [{ khung: [0, 0, 340, 178], hinh: nham(0), t: 'So với nửa đơn vị của hàng phần mười thì 0.07 lớn hơn 0.05, nên chữ số 4 không đáng tin.' }, { khung: [0, 0, 340, 178], hinh: nham(1), t: 'So với cả một đơn vị của hàng phần mười là 0.1 thì 0.07 vẫn nhỏ hơn, nên đếm thừa chữ số 4.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c1-b2' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c1', ct: '*Δ*_{a} ≤ 0.5 · 10<sup>*k*</sup>', khi: ['Điều kiện để chữ số ở hàng 10<sup>*k*</sup> của *a* là chữ số đáng tin.', 'Tìm hàng nhỏ nhất còn thỏa, rồi đếm từ chữ số đầu tiên tới hàng đó.'] });
})();
