(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 300;
/* m: Tư bản tập 1, e: hai cuốn của Ăngghen, t: tập 2 và 3 */
const chia = { so: '14.1', chuThich: 'Công việc của Mác và Ăngghen sau năm 1848.', khung: [0, 0, 600, 336], p0: { m: 0, e: 0, t: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, Y); sp.nguoi(b, 62, Y, .9, 1, 1 - .75 * p.t); b.chu(62, 328, 'Mác', giua); sp.nguoi(b, 340, Y, .9); b.chu(340, 328, 'Ăngghen', giua);
    sp.bia(b, 180, 242, 124, 96, ['Tư bản', 'tập 1'], p.m); b.chu(180, 328, '1867', { ...giua, o: p.m });
    sp.bia(b, 180, 54, 124, 90, ['Tư bản', 'tập 2, 3'], p.t); if (p.t > .1) b.ten(316, 146, 316 - 66 * p.t, 146 - 62 * p.t, 'ink', 4, 16);
    sp.bia(b, 486, 242, 148, 96, ['Chống', 'Đuyrinh'], p.e); sp.bia(b, 486, 118, 148, 120, ['Biện chứng', 'của', 'tự nhiên'], p.e);
  },
  canh: [
    { ten: 'Mác nghiên cứu xã hội tư bản', chu: 'Mác tập trung viết bộ Tư bản, tác phẩm khoa học chủ yếu của đời mình. Tập 1 in năm 1867.', buoc: [[1000, { m: 1 }]] },
    { ten: 'Ăngghen bảo vệ và mở rộng học thuyết', chu: 'Ăngghen viết sách tranh luận với những người chống chủ nghĩa Mác, và khái quát các thành tựu của khoa học.', buoc: [[1000, { e: 1 }]] },
    { ten: 'Sau khi Mác mất', chu: 'Mác mất năm 1883, khi bộ Tư bản còn hai tập chưa xuất bản. Ăngghen hoàn chỉnh và cho in hai tập đó.', buoc: [[1100, { t: 1 }]] }] };
const nham = sai => b => {
  sp.bia(b, 250, 82, 140, 116, ['Tư bản', 'tập 2, 3']); sp.dong(b, 74, 44, ['Mác', 'viết'], { c: sai ? 'mut' : 'ink' }); sp.dong(b, 74, 112, ['Ăngghen', sai ? 'viết' : 'hoàn chỉnh'], { c: sai ? 'p' : 'ink' });
  b.ten(138, 52, 170, 62, sai ? 'mut' : 'ink', 4, 16).ten(138, 118, 170, 106, sai ? 'p' : 'ink', 4, 16); if (sai) b.duong('M46 66L102 32', { c: 'p', w: 2.5 });
};
HK.bai['sp1031-c1-b14'] = { mon: 'sp1031', ten: 'Mác và Ăngghen sau năm 1848', phut: 5, moi: ['bộ Tư bản', 'Chống Đuyrinh', 'Biện chứng của tự nhiên'], khoi: [
  'Hai người bạn cùng làm một công trình lớn thường chia việc: mỗi người lo phần mình làm tốt nhất, và khi một người không làm được nữa thì người còn lại làm nốt.',
  'Năm 1848, nền tảng của chủ nghĩa Mác đã có. Từ đó tới khi Ăngghen mất năm 1895, mỗi ông làm tiếp phần nào?', { hinh: chia },
  '**Bộ Tư bản** của Mác phân tích nền sản xuất tư bản chủ nghĩa. Đây là công trình về kinh tế chính trị học, đồng thời bổ sung và phát triển triết học Mác, vì Mác dùng phép biện chứng duy vật để phân tích xã hội.',
  '**Chống Đuyrinh** và **Biện chứng của tự nhiên** là của Ăngghen. Qua các tác phẩm trong thời kỳ này, Ăngghen trình bày triết học Mác thành một hệ thống hoàn chỉnh hơn.',
  'Giáo trình gọi giai đoạn 1848 - 1895 là thời kỳ hai ông bổ sung và phát triển toàn diện lý luận triết học, gắn với phong trào công nhân.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Một bạn nói: “Bộ Tư bản bàn về hàng hóa và tiền, nên chỉ dân kinh tế mới cần, không liên quan gì tới triết học.” Bạn đó nói đúng không?',
  { mau: [['Bộ Tư bản phân tích điều gì?', 'Nền sản xuất tư bản chủ nghĩa', 'Đây là công trình lớn của Mác về kinh tế chính trị học.'], ['Mác phân tích bằng phương pháp nào?', 'Phép biện chứng duy vật', 'Dùng phép biện chứng cho một đối tượng mới thì phép biện chứng có thêm nội dung mới.'], ['Kết luận', 'Bạn đó nói sai', 'Bộ Tư bản vừa là công trình kinh tế, vừa bổ sung và phát triển triết học Mác.']] },
  { h: 'Chỗ dễ nhầm' }, 'Ăngghen cho in hai tập sau của bộ Tư bản. Vậy Ăngghen có phải là tác giả của hai tập đó không?',
  { doi: [{ khung: [0, 0, 340, 162], hinh: nham(0), t: 'Không. Bộ Tư bản là của Mác. Ăngghen hoàn chỉnh phần Mác để lại và xuất bản.' }, { khung: [0, 0, 340, 162], hinh: nham(1), t: 'Thấy Ăngghen xuất bản thì cho rằng Ăngghen viết. Các tác phẩm do Ăngghen viết là Chống Đuyrinh và Biện chứng của tự nhiên.' }] },
  sp.nguon('tr. 70, 71'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b14' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Tác phẩm thời kỳ 1848 - 1895**', khi: ['Mác: Đấu tranh giai cấp ở Pháp 1848 - 1850, Ngày 18 tháng Sương mù của Lui Bônapáctơ, bộ Tư bản (tập 1 in năm 1867), Nội chiến ở Pháp (1871), Phê phán Cương lĩnh Gôta (1875).', 'Ăngghen: Chống Đuyrinh, Biện chứng của tự nhiên, Nguồn gốc của gia đình, của chế độ tư hữu và của nhà nước (1884), Lútvích Phoiơbắc và sự cáo chung của triết học cổ điển Đức (1886).'] });
HK.cau['sp-c1-b14'] = { id: 'sp-c1-b14', mon: 'sp1031', loai: 'chon', ten: 'Ai làm việc nào',
  hoi: 'Hai việc thuộc thời kỳ 1848 - 1895. Việc 1: khái quát thành tựu của khoa học và tranh luận với những người chống chủ nghĩa Mác, qua Chống Đuyrinh. Việc 2: phân tích nền sản xuất tư bản chủ nghĩa trong một bộ sách, tập 1 in năm 1867. Mỗi việc chủ yếu do ai làm?', pa: [
  { t: 'Việc 1: Ăngghen. Việc 2: Mác.', dung: 1, vi: 'Chống Đuyrinh là của Ăngghen. Bộ sách phân tích nền sản xuất tư bản chủ nghĩa là bộ Tư bản của Mác.' },
  { t: 'Việc 1: Mác. Việc 2: Ăngghen.', vi: 'Bạn xếp ngược hai người. Ăngghen chỉ hoàn chỉnh và xuất bản hai tập sau của bộ Tư bản, còn tác giả là Mác.' },
  { t: 'Cả hai việc: Mác.', vi: 'Việc 2 đúng là của Mác. Còn Chống Đuyrinh do Ăngghen viết, trong lúc Mác tập trung cho bộ Tư bản.' },
  { t: 'Cả hai việc: Ăngghen.', vi: 'Việc 1 đúng là của Ăngghen. Tập 1 của bộ Tư bản in năm 1867, khi Mác còn sống, và do Mác viết.' },
  { t: 'Việc 1: Lênin. Việc 2: Mác.', vi: 'Lênin cũng bảo vệ chủ nghĩa Mác, nhưng ở giai đoạn sau. Trong thời kỳ 1848 - 1895, người viết Chống Đuyrinh là Ăngghen.' }] };
})();
