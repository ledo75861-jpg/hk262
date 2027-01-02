(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 274;
const hop = (b, x, y, w, h, f, c, o = 1) => b.duong(`M${x - w / 2} ${y - h / 2}h${w}v${h}h${-w}Z`, { f, c, o });
const ngam = { so: '10.1', chuThich: 'Điều nằm sau việc đo độ ẩm của đất.', khung: [0, 0, 600, 312], p0: { s: 0, q: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, Y); sp.cay(b, 490, Y, 1.1, 1, 0, 0, 1); sp.nguoi(b, 72, Y, .95); b.chu(72, 302, 'kỹ sư', giua); sp.cham(b, 92, 118, 112, 104); sp.bong(b, 210, 66, 58, 1, 0); b.chu(210, 62, 'đo độ ẩm', { ...giua, c: 'n' }).chu(210, 88, 'của đất', { ...giua, c: 'n' });
    b.duong(`M366 ${Y - 44}v66`, { c: 'ink', w: 4, o: p.s }).duong(`M338 ${Y - 82}h56v38h-56Z`, { f: 'bg', c: 'ink', o: p.s }).chu(366, Y - 56, '12%', { ...giua, o: p.s });
    hop(b, 222, 208, 190, 70, 'nt', 'n', p.q); b.chu(222, 202, 'có nguyên nhân,', { ...giua, c: 'n', o: p.q }).chu(222, 228, 'tìm ra được', { ...giua, c: 'n', o: p.q }); if (p.q > .1) b.ten(222, 168, 222, 168 - 36 * p.q, 'ink', 4, 16);
  },
  canh: [
    { ten: 'Việc đang làm', chu: 'Cây xoài héo. Kỹ sư cắm máy đo độ ẩm của đất rồi ghi số liệu.', buoc: [[900, { s: 1 }]] },
    { ten: 'Điều ngầm tin', chu: 'Kỹ sư đi đo vì tin rằng cây héo có nguyên nhân trong tự nhiên, và con người tìm ra được nguyên nhân đó.', buoc: [[1100, { q: 1 }]] }] };
const loi = { so: '10.2', chuThich: 'Triết học trong các loại thế giới quan.', khung: [0, 0, 600, 290], p0: {},
  ve(b) {
    hop(b, 136, 145, 216, 210, 'vat2', 'ink'); b.chu(136, 78, 'Khoa học', giua); hop(b, 136, 160, 150, 64, 'nt', 'n'); b.chu(136, 167, 'Triết học', { ...giua, c: 'n', dam: 1 });
    [[92, 'Tôn giáo'], [228, 'Thông thường']].forEach(([y, t]) => { hop(b, 484, y, 176, 56, 'vat2', 'ink'); b.chu(484, y + 7, t, giua); b.ten(256, 160 + (y - 160) * .25, 384, 160 + (y - 160) * .9, 'ink', 4, 16); });
  } };
const nham = sai => b => {
  sp.dat(b, 180, 326, 182); sp.cay(b, 262, 182, .9); hop(b, 76, 40, 130, 48, 'nt', 'n'); b.chu(76, 47, 'Triết học', { ...giua, c: 'n' }); hop(b, 76, 146, 130, 48, sai ? 'none' : 'vat2', sai ? 'mut' : 'ink'); b.chu(76, 153, 'Số liệu', { ...giua, c: sai ? 'mut' : 'ink' });
  if (sai) b.duong('M18 126L134 166M134 126L18 166', { c: 'p', w: 2.5 }).ten(150, 48, 196, 84, 'p', 4, 16); else b.ten(76, 72, 76, 114, 'ink', 4, 16).ten(150, 142, 190, 124, 'ink', 4, 16);
};
HK.bai['sp1031-c1-b10'] = { mon: 'sp1031', ten: 'Triết học, hạt nhân lý luận của thế giới quan', phut: 6, moi: ['hạt nhân lý luận', 'thế giới quan duy vật biện chứng'], khoi: [
  'Một kỹ sư nông nghiệp được nhờ cứu cây xoài héo. Người này nói: “Tôi chỉ làm việc với số liệu, không cần triết học.”',
  'Một người không để ý tới triết học thì có bị triết học chi phối không?', { hinh: ngam },
  'Sự vật có nguyên nhân hay không, con người có hiểu được thế giới hay không, đó là những câu hỏi của triết học. Kỹ sư đã trả lời hai câu hỏi đó ngay trong việc làm của mình mà không để ý. Vì vậy, dù yêu thích hay ghét bỏ triết học, con người vẫn bị triết học chi phối. Vấn đề chỉ là thứ triết học nào chi phối.',
  { h: 'Vì sao gọi triết học là hạt nhân?' }, { hinh: loi },
  'Thế giới quan nào cũng trả lời những câu hỏi chung như trên, và triết học trả lời các câu hỏi đó bằng lý luận. Vì vậy triết học là **hạt nhân lý luận** của thế giới quan. Triết học là phần cốt lõi trong thế giới quan của các khoa học. Triết học cũng chi phối thế giới quan tôn giáo và thế giới quan thông thường, tức là cách nghĩ hằng ngày, dù con người có thể không nhận ra.',
  'Nên để thứ triết học nào chi phối? Giáo trình coi **thế giới quan duy vật biện chứng** là đỉnh cao của các loại thế giới quan, vì đòi hỏi xem xét thế giới trong các mối liên hệ và trong sự phát triển.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Bác Ba chưa từng đọc sách triết học. Thấy cây xoài héo, bác nói: “Số cây tới đây là hết, người có làm gì cũng vậy.” Bác Ba có bị triết học chi phối không?',
  { mau: [['Câu nói cho thấy bác Ba tin điều gì?', 'Mọi việc đã định sẵn, con người không thay đổi được', 'Bác nói “số cây tới đây là hết” và “có làm gì cũng vậy”.'], ['Điều đó có phải là quan điểm triết học không?', 'Có', 'Đó là quan điểm về thế giới và về vị trí của con người trong thế giới, không phải chuyện riêng của một cây xoài.'], ['Kết luận', 'Bác Ba bị triết học chi phối mà không để ý', 'Vì tin như vậy nên bác không tìm cách cứu cây.']] },
  { h: 'Chỗ dễ nhầm' }, 'Triết học chi phối cách làm của kỹ sư. Vậy chỉ cần hiểu triết học là cứu được cây xoài không?',
  { doi: [{ khung: [0, 0, 340, 204], hinh: nham(0), t: 'Không. Triết học định hướng cho kỹ sư đi tìm nguyên nhân. Muốn biết nguyên nhân là gì thì vẫn cần số liệu, khoa học cụ thể và kinh nghiệm.' }, { khung: [0, 0, 340, 204], hinh: nham(1), t: 'Coi triết học có sẵn lời giải cho từng việc, nên bỏ qua số liệu.' }] },
  sp.nguon('tr. 30 tới 32, 101'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b10' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: 'Triết học là **hạt nhân lý luận** của thế giới quan', khi: ['Bản thân triết học là thế giới quan, là phần cốt lõi của các thế giới quan khác.', 'Triết học chi phối cả thế giới quan tôn giáo, kinh nghiệm, thông thường, dù con người có thể không tự giác.'] });
HK.cau['sp-c1-b10'] = { id: 'sp-c1-b10', mon: 'sp1031', loai: 'chon', ten: 'Bác sĩ chỉ tin kết quả xét nghiệm',
  hoi: 'Một bác sĩ nói: “Tôi chỉ dựa vào kết quả xét nghiệm để tìm ra bệnh, không theo triết học nào.” Theo bài học, nhận xét nào đúng?', pa: [
  { t: 'Bác sĩ vẫn bị triết học chi phối mà không để ý.', dung: 1, vi: 'Bác sĩ tin rằng bệnh có nguyên nhân và con người tìm ra được nguyên nhân đó. Đây là quan điểm triết học, dù bác sĩ không để ý.' },
  { t: 'Bác sĩ nói đúng, vì người làm khoa học không chịu ảnh hưởng của triết học.', vi: 'Bạn coi không để ý tới triết học cũng là không bị triết học chi phối. Triết học là phần cốt lõi trong thế giới quan của các khoa học.' },
  { t: 'Bác sĩ nên bỏ xét nghiệm và dùng triết học để tìm ra bệnh.', vi: 'Triết học định hướng cho việc đi tìm nguyên nhân, không thay cho xét nghiệm. Con người vẫn cần khoa học cụ thể và kinh nghiệm.' },
  { t: 'Chỉ khi nào đọc sách triết học thì bác sĩ mới bị triết học chi phối.', vi: 'Triết học có mặt trong thế giới quan của mỗi người. Người chưa đọc sách triết học vẫn có quan điểm về thế giới, và hành động theo quan điểm đó.' },
  { t: 'Bác sĩ không có thế giới quan, vì chỉ làm việc với số liệu.', vi: 'Ai cũng có quan điểm về thế giới. Việc bác sĩ tin rằng bệnh có nguyên nhân đã là một phần của thế giới quan.' }] };
})();
