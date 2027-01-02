(() => {
const sp = HK.sp, giua = { a: 'giua' }, X = [104, 300, 496];
const VIEC = [[['Làm gì với', 'nhà nước', 'tư sản?'], ['Nhà nước', 'và', 'cách mạng']], [['Phân biệt', 'giai cấp', 'ra sao?'], ['Sáng kiến', 'vĩ đại']], [['Làm kinh tế', 'thế nào?'], ['Chính sách', 'kinh tế', 'mới']]];
const ba = { so: '16.1', chuThich: 'Ba câu hỏi của thực tiễn và ba tác phẩm của Lênin.', khung: [0, 0, 600, 322], p0: { k: 0 },
  ve(b, p) { VIEC.forEach(([hoi, ds], i) => { const o = Math.max(0, Math.min(1, p.k - i)), x = X[i]; sp.hop(b, x, 62, 172, 104, 'vat2', 'ink', o); sp.dong(b, x, hoi.length > 2 ? 43 : 56, hoi, { o }); b.ten(x, 124, x, 124 + 46 * o, 'ink', 4, 16, o > .3 ? 1 : 0); sp.bia(b, x, 244, 148, 132, ds, o); }); },
  canh: [
    { ten: 'Trước cách mạng, năm 1917', chu: 'Giai cấp vô sản sắp giành chính quyền. Lênin viết rằng cần thay nhà nước tư sản bằng nhà nước của giai cấp vô sản.', buoc: [[1000, { k: 1 }]] },
    { ten: 'Sau Cách mạng Tháng Mười', chu: 'Mác và Ăngghen đã viết nhiều về giai cấp. Muốn xây dựng xã hội mới thì cần phân biệt rõ từng giai cấp, nên trong Sáng kiến vĩ đại, Lênin lần đầu đưa ra một định nghĩa hoàn chỉnh về giai cấp.', buoc: [[1000, { k: 2 }]] },
    { ten: 'Khi xây dựng nền kinh tế', chu: 'Lênin chủ trương phát triển kinh tế nhiều thành phần, tức là bên cạnh nhà nước, nông dân và tư nhân cũng được sản xuất, buôn bán.', buoc: [[1000, { k: 3 }]] }] };
const gach = (b, x, y, t, f, c, o = 1) => { sp.hop(b, x, y, 190, 50, f, c, o); b.chu(x, y + 7, t, { ...giua, c, o }); };
const nham = sai => b => { sp.dat(b, 40, 300, 150); if (sai) { gach(b, 170, 124, 'Lênin', 'ct', 'c'); gach(b, 170, 46, 'Mác', 'none', 'mut'); b.duong('M84 66L256 26M84 26L256 66', { c: 'p', w: 2.5 }); } else { gach(b, 170, 124, 'Mác', 'vat2', 'ink'); gach(b, 170, 74, 'Lênin', 'ct', 'c'); } };
HK.bai['sp1031-c1-b16'] = { mon: 'sp1031', ten: 'Lênin phát triển triết học Mác', phut: 6, moi: ['Nhà nước và cách mạng', 'Sáng kiến vĩ đại', 'Chính sách kinh tế mới', 'triết học Mác - Lênin'], khoi: [
  'Học lái xe trên sân tập rồi ra đường, bạn vẫn dùng những gì đã học, nhưng gặp nhiều tình huống mà sân tập không có.',
  'Khi Mác còn sống, chưa nước nào bước vào xây dựng chủ nghĩa xã hội. Sau Cách mạng Tháng Mười năm 1917, nước Nga bắt đầu làm việc đó, và gặp những câu hỏi mới. Lênin chỉ giải thích lại học thuyết Mác, hay còn phát triển thêm?', { hinh: ba },
  'Ba tác phẩm trong hình là **Nhà nước và cách mạng**, **Sáng kiến vĩ đại** và **Chính sách kinh tế mới**. Trong mỗi tác phẩm, Lênin dùng nguyên lý của Mác để xét tình hình mới, rồi rút ra những kết luận mới.',
  'Vì vậy giáo trình viết rằng chủ nghĩa Lênin không phải là “sự giải thích” chủ nghĩa Mác, mà là sự phát triển chủ nghĩa Mác trong thời đại mới. **Triết học Mác - Lênin** là tên gọi chung cho cả hai giai đoạn, giai đoạn Mác và Ăngghen, và giai đoạn Lênin.',
  'Sau khi Lênin mất năm 1924, các đảng cộng sản và công nhân tiếp tục bổ sung triết học Mác - Lênin.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Sau năm 1954, Đảng Cộng sản Việt Nam có đường lối làm đồng thời hai nhiệm vụ: xây dựng chủ nghĩa xã hội ở miền Bắc, đấu tranh thống nhất Tổ quốc ở miền Nam. Đây là lặp lại hay phát triển học thuyết Mác - Lênin?',
  { mau: [['Tình hình có gì mới?', 'Đất nước tạm thời bị chia làm hai miền', 'Hai miền ở hai hoàn cảnh khác nhau, nên cần hai nhiệm vụ khác nhau.'], ['Kết luận rút ra có mới không?', 'Có', 'Một đảng lãnh đạo hai nhiệm vụ chiến lược cùng một lúc.'], ['Kết luận', 'Phát triển', 'Đảng dùng nguyên lý của chủ nghĩa Mác - Lênin để xét tình hình mới, rồi rút ra kết luận mới.']] },
  { h: 'Chỗ dễ nhầm' }, 'Lênin viết rằng lý luận của Mác không phải là cái gì đã xong xuôi hẳn. Như vậy Lênin có bỏ lý luận của Mác không?',
  { doi: [{ khung: [0, 0, 340, 168], hinh: nham(0), t: 'Không. Theo Lênin, lý luận của Mác đặt nền móng, và người sau cần phát triển thêm trên nền móng đó.' }, { khung: [0, 0, 340, 168], hinh: nham(1), t: 'Coi phát triển là bỏ học thuyết cũ để lập một học thuyết khác.' }] },
  sp.nguon('tr. 78, 79, 86 tới 93'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b16' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Các thời kỳ của giai đoạn Lênin**', khi: ['1893 - 1907: bảo vệ và phát triển triết học Mác, chuẩn bị thành lập đảng. Tác phẩm: Những người bạn dân là thế nào..., Làm gì?, Hai sách lược của Đảng dân chủ - xã hội trong cách mạng dân chủ.', '1907 - 1917: phát triển toàn diện triết học Mác. Tác phẩm: Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán, Bút ký triết học, Nhà nước và cách mạng.', '1917 - 1924: gắn với xây dựng chủ nghĩa xã hội. Tác phẩm: Những nhiệm vụ trước mắt của chính quyền Xôviết, Sáng kiến vĩ đại (định nghĩa giai cấp), Chính sách kinh tế mới.'] });
HK.cau['sp-c1-b16'] = { id: 'sp-c1-b16', mon: 'sp1031', loai: 'chon', ten: 'Hai ý kiến về Lênin',
  hoi: 'An nói: “Lênin chỉ giải thích lại Mác cho người Nga dễ hiểu.” Bình nói: “Lênin thấy tình hình đã khác nên bỏ Mác, lập học thuyết mới.” Nhận xét nào đúng?', pa: [
  { t: 'Cả hai bạn đều sai: Lênin giữ nền móng của Mác và phát triển thêm từ thực tiễn mới.', dung: 1, vi: 'Lênin dùng nguyên lý của Mác để xét tình hình mới và rút ra kết luận mới. Như vậy không phải chỉ giải thích lại, cũng không phải bỏ đi.' },
  { t: 'An đúng, vì học thuyết của Mác đã hoàn chỉnh, người sau chỉ cần giải thích lại cho đúng.', vi: 'Chính Lênin viết rằng không coi lý luận của Mác là cái gì đã xong xuôi hẳn. Người sau cần phát triển lý luận đó.' },
  { t: 'Bình đúng, vì tình hình đã thay đổi thì nguyên lý của Mác không dùng được nữa.', vi: 'Tình hình mới đòi hỏi kết luận mới, nhưng Lênin rút ra các kết luận đó bằng chính nguyên lý của Mác.' },
  { t: 'An đúng về triết học, Bình đúng về kinh tế, vì Chính sách kinh tế mới trái với Mác.', vi: 'Giáo trình coi Chính sách kinh tế mới là làm phong phú và phát triển tư tưởng của Mác và Ăngghen về thời kỳ quá độ.' },
  { t: 'Cả hai bạn đều sai: Lênin chỉ truyền bá chủ nghĩa Mác, không viết thêm lý luận nào.', vi: 'Lênin có truyền bá chủ nghĩa Mác vào phong trào công nhân Nga, nhưng còn viết nhiều tác phẩm lý luận, như Nhà nước và cách mạng.' }] };
})();
