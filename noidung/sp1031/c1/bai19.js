(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 300;
/* xe máy, hai bánh cách nhau 150k, chân ở y */
const xe = (b, x, y, k = 1) => {
  const q = (dx, dy) => `${x + dx * k} ${y + dy * k}`; [-62, 62].forEach(d => b.tron(x + d * k, y - 24 * k, 24 * k, { f: 'vat2', c: 'ink', w: 3 }).tron(x + d * k, y - 24 * k, 4 * k, { f: 'ink', c: 'none' }));
  b.duong(`M${q(-62, -24)}L${q(-20, -30)}H${x + 22 * k}L${q(44, -84)}L${q(62, -24)}M${q(44, -84)}L${q(40, -98)}H${x + 24 * k}`, { c: 'ink', w: 4 }).duong(`M${q(-66, -62)}C${q(-50, -74)} ${q(-20, -74)} ${q(0, -62)}L${q(-8, -40)}L${q(-50, -46)}Z`, { f: 'vat', c: 'ink' }).duong(`M${q(-20, -42)}h${34 * k}v${22 * k}h${-34 * k}Z`, { f: 'vat', c: 'ink' });
};
const TANG = [['có nguyên nhân,', 'tìm ra được', 'thế giới quan', 'n', 'nt'], ['xét mọi bộ phận', 'trong liên hệ', 'phương pháp luận', 'm', 'mt'], ['đo điện,', 'xem bugi', 'phương pháp', 'ink', 'vat2']];
const ba = { so: '19.1', chuThich: 'Ba tầng trong cách nghĩ của người thợ sửa xe.', khung: [0, 0, 600, 336], p0: { k: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, Y); sp.nguoi(b, 36, Y, .8); xe(b, 124, Y, .64);
    TANG.forEach(([s, t, n, c, F], i) => { const o = Math.max(0, Math.min(1, p.k - i)), y = 50 + i * 104; sp.hop(b, 462, y, 214, 72, F, c, o); sp.dong(b, 462, y - 6, [s, t], { c, o }); b.chu(340, y + 7, n.replace(/ (?=\S+$)/, ' '), { a: 'phai', c, dam: 1, o }); if (i && o > .3) b.ten(462, y - 64, 462, y - 40, 'ink', 4, 14); });
  },
  canh: [
    { ten: 'Cách nhìn', chu: 'Xe không nổ máy. Người thợ tin rằng việc gì cũng có nguyên nhân trong thế giới vật chất, và con người tìm ra được. Đó là một quan điểm về thế giới.', buoc: [[900, { k: 1 }]] },
    { ten: 'Nguyên tắc', chu: 'Từ cách nhìn đó, người thợ tự đặt ra nguyên tắc: xét các bộ phận trong mối liên hệ với nhau, không vội kết luận từ một dấu hiệu.', buoc: [[900, { k: 2 }]] },
    { ten: 'Việc làm cụ thể', chu: 'Theo nguyên tắc đó, người thợ chọn cách kiểm tra: đo điện, xem bugi, xem đường xăng.', buoc: [[900, { k: 3 }]] }] };
const nham = sai => b => { const o = (x, y, w, t, c, F) => { sp.hop(b, x, y, w, 50, F, c); b.chu(x, y + 7, t, { ...giua, c }); };
  if (sai) { o(170, 84, 320, 'đo điện = phương pháp luận', 'p', 'none'); } else { o(170, 36, 250, 'xét toàn diện', 'm', 'mt'); b.ten(108, 66, 92, 104, 'ink', 4, 15).ten(232, 66, 248, 104, 'ink', 4, 15); o(84, 134, 140, 'đo điện', 'ink', 'vat2'); o(256, 134, 140, 'xem bugi', 'ink', 'vat2'); } };
HK.bai['sp1031-c1-b19'] = { mon: 'sp1031', ten: 'Hai chức năng của triết học Mác - Lênin', phut: 6, moi: ['phương pháp luận', 'chức năng thế giới quan', 'chức năng phương pháp luận'], khoi: [
  'Xe máy không nổ. Một người đá cần khởi động mãi, một người thợ thì dừng lại nghĩ xem nên kiểm tra từ đâu.',
  'Trước khi cầm dụng cụ, người thợ đã có sẵn một cách nhìn và một nguyên tắc làm việc. Triết học giúp được gì ở hai phần đó?', { hinh: ba },
  'Phương pháp là cách làm cụ thể để đạt một mục đích, như đo điện hay xem bugi. **Phương pháp luận** là hệ thống những quan điểm, nguyên tắc chỉ đạo việc sử dụng các phương pháp, trong nhận thức và trong thực tiễn.',
  'Triết học Mác - Lênin có hai chức năng cơ bản. **Chức năng thế giới quan** là đem lại thế giới quan duy vật biện chứng. **Chức năng phương pháp luận** là đem lại những nguyên tắc chung nhất cho nhận thức và hành động.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Trước khi chữa bệnh, một bác sĩ nghĩ ba điều. (1) Bệnh nào cũng có nguyên nhân trong thế giới vật chất. (2) Cần xét bệnh trong mối liên hệ với ăn ngủ, công việc của người bệnh. (3) Cho người bệnh xét nghiệm máu. Mỗi điều thuộc phần nào?',
  { mau: [['Điều 1', 'Thế giới quan', 'Đây là quan điểm về thế giới: sự vật có nguyên nhân trong thế giới vật chất.'], ['Điều 2', 'Phương pháp luận', 'Đây là nguyên tắc dùng được cho mọi bệnh, và chỉ đạo việc chọn cách khám.'], ['Điều 3', 'Phương pháp', 'Xét nghiệm máu là một việc làm cụ thể.']] },
  { h: 'Chỗ dễ nhầm' }, 'Người thợ đo điện rất giỏi. Đo điện có phải là phương pháp luận không?',
  { doi: [{ khung: [0, 0, 340, 172], hinh: nham(0), t: 'Không. Đo điện là một phương pháp. Phương pháp luận là những nguyên tắc chỉ đạo việc chọn và dùng các phương pháp như đo điện, xem bugi.' }, { khung: [0, 0, 340, 172], hinh: nham(1), t: 'Coi phương pháp luận là một phương pháp tốt hơn các phương pháp khác.' }] },
  sp.nguon('tr. 99 tới 101'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b19' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Phương pháp luận**', khi: ['Hệ thống những quan điểm, nguyên tắc chỉ đạo việc sử dụng các phương pháp trong nhận thức và thực tiễn, nhằm đạt kết quả tối ưu.'] }, { mon: 'sp1031', chuong: 'c1', ct: '**Chức năng của triết học Mác - Lênin**', khi: ['Hai chức năng cơ bản: thế giới quan và phương pháp luận.', 'Các chức năng khác: nhận thức, giáo dục, dự báo, phê phán.'] });
HK.cau['sp-c1-b19'] = { id: 'sp-c1-b19', mon: 'sp1031', loai: 'chon', ten: 'Nhóm sinh viên tìm hiểu kẹt xe',
  hoi: 'Một nhóm tìm hiểu vì sao đường bị kẹt xe. Ý 1: xét con đường trong mối liên hệ với trường học, chợ và giờ tan tầm, rồi mới chọn cách khảo sát. Ý 2: đứng ở ngã tư đếm xe trong một giờ. Mỗi ý là gì?', pa: [
  { t: 'Ý 1: phương pháp luận. Ý 2: phương pháp.', dung: 1, vi: 'Ý 1 là nguyên tắc chỉ đạo việc chọn cách khảo sát. Ý 2 là một cách khảo sát cụ thể.' },
  { t: 'Ý 1: phương pháp. Ý 2: phương pháp luận.', vi: 'Bạn xếp ngược hai ý. Đếm xe là việc làm cụ thể, còn nguyên tắc xét trong mối liên hệ thì chỉ đạo việc chọn cách làm.' },
  { t: 'Cả hai ý: phương pháp.', vi: 'Ý 1 chưa nói nhóm sẽ làm việc gì cụ thể. Ý này chỉ nêu nguyên tắc để từ đó chọn cách khảo sát.' },
  { t: 'Cả hai ý: phương pháp luận.', vi: 'Đếm xe trong một giờ là một việc làm cụ thể, không phải nguyên tắc chỉ đạo các việc khác.' },
  { t: 'Ý 1: thế giới quan. Ý 2: phương pháp luận.', vi: 'Ý 1 dựa trên một cách nhìn thế giới, nhưng điều được nêu là nguyên tắc để chọn cách khảo sát. Đếm xe thì chỉ là một phương pháp.' }] };
})();
