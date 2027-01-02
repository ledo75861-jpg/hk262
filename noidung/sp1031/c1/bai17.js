(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 300;
/* h: hơi nước làm máy chạy, y: cách giải thích bằng ý nghĩ, s: cách giải thích bằng quan hệ sở hữu */
const xuong = { so: '17.1', chuThich: 'Hai câu hỏi trong một xưởng dệt.', khung: [0, 0, 600, 336], p0: { h: 0, y: 0, s: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, Y); b.duong(`M30 ${Y}V150L90 120V150L150 120V150L210 120V${Y}Z`, { f: 'vat2', c: 'ink' }); sp.rang(b, 92, 226, 34, 10, 1, 'vat', 'ink'); sp.rang(b, 152, 246, 26, 8, 1, 'vat', 'ink');
    b.chu(120, 328, 'Vì sao máy chạy?', giua).chu(430, 328, 'Vì sao thợ nghèo?', giua); sp.nguoi(b, 330, Y, .74); sp.nguoi(b, 540, Y, .74); b.chu(330, 176, 'thợ', giua).chu(540, 176, 'chủ', giua);
    sp.hop(b, 120, 66, 190, 48, 'ct', 'c', p.h); b.chu(120, 73, 'nhờ hơi nước', { ...giua, c: 'c', o: p.h }); if (p.h > .1) b.ten(120, 94, 120, 94 + 22 * p.h, 'ink', 4, 14);
    sp.bong(b, 440, 74, 62, p.y, 0); sp.dong(b, 440, 70, ['do thợ', 'nghĩ sai'], { c: 'n', o: p.y });
    sp.hop(b, 435, 66, 250, 76, 'ct', 'c', p.s); sp.dong(b, 435, 60, ['xưởng và máy', 'là của người chủ'], { c: 'c', o: p.s }); if (p.s > .1) b.ten(506, 250, 506 - 132 * p.s, 250, 'ink', 4, 16); sp.dong(b, 435, 210, ['trả', 'tiền công'], { o: p.s });
  },
  canh: [
    { ten: 'Chủ nghĩa duy vật cũ giải thích tự nhiên', chu: 'Hỏi vì sao máy chạy, nhà duy vật trước Mác tìm nguyên nhân ở vật chất: hơi nước đẩy máy quay.', buoc: [[900, { h: 1 }]] },
    { ten: 'Chủ nghĩa duy vật cũ giải thích xã hội', chu: 'Hỏi vì sao thợ nghèo, cũng nhà duy vật đó lại tìm nguyên nhân ở {n:ý nghĩ}, chẳng hạn do thợ nghĩ sai. Cách giải thích này là duy tâm.', buoc: [[900, { y: 1 }]] },
    { ten: 'Mác và Ăngghen giải thích xã hội', chu: 'Hai ông tìm nguyên nhân ở việc {c:sản xuất}. Xưởng và máy thuộc về người chủ, nên người thợ chỉ nhận tiền công, còn phần lớn của cải về tay chủ.', buoc: [[500, { y: 0 }], [1000, { s: 1 }]] }] };
const nham = sai => b => {
  [[sai ? 52 : 62, 'Feuerbach', 'duy vật'], [sai ? 150 : 140, 'Hegel', 'biện chứng']].forEach(([y, n, t], i) => { sp.hop(b, 78, y, 140, 66, 'vat2', 'ink'); b.chu(78, y - 5, n, { ...giua, dam: 1 }).chu(78, y + 21, t, { ...giua, c: 'c' }); if (!sai) b.ten(154, y, 184, y + (i ? -18 : 18), 'ink', 4, 15); });
  if (sai) { b.chu(78, 109, '+', { ...giua, c: 'p', dam: 1 }); b.chu(178, 109, '=', { ...giua, c: 'p', dam: 1 }); } else b.chu(212, 32, 'cải tạo', giua);
  sp.hop(b, 268, 101, 124, 84, 'ct', 'c'); sp.dong(b, 268, 95, ['Triết học', 'Mác'], { c: 'c' });
};
HK.bai['sp1031-c1-b17'] = { mon: 'sp1031', ten: 'Triết học Mác mới ở chỗ nào?', phut: 6, moi: ['chủ nghĩa duy vật lịch sử'], khoi: [
  'Trong một xưởng dệt thế kỷ XIX, máy chạy suốt ngày. Người thợ đứng máy cũng làm suốt ngày mà vẫn nghèo.',
  'Trước Mác đã có chủ nghĩa duy vật và đã có phép biện chứng. Vậy triết học Mác có gì mới?', { hinh: xuong },
  'Trước Mác, chủ nghĩa duy vật mới chỉ duy vật về tự nhiên, còn về lịch sử xã hội thì vẫn duy tâm. Mác và Ăngghen dùng quan điểm duy vật biện chứng để giải thích cả lịch sử xã hội, và sáng tạo ra **chủ nghĩa duy vật lịch sử**. Sự ra đời của triết học Mác được gọi là một bước ngoặt cách mạng trong triết học, và chủ nghĩa duy vật lịch sử là nội dung chủ yếu của bước ngoặt đó.',
  'Triết học Mác - Lênin là sự thống nhất giữa chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử.',
  'Triết học Mác còn mới ở chỗ gắn lý luận với thực tiễn. Biết nguyên nhân của cái nghèo nằm ở quan hệ sở hữu thì giai cấp vô sản biết cần thay đổi điều gì, nên triết học trở thành công cụ để cải tạo thế giới.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Một người nói: “Mưa là do hơi nước tụ lại. Còn chiến tranh là do các ông vua thích đánh nhau.” Người này giải thích theo kiểu chủ nghĩa duy vật cũ hay theo triết học Mác?',
  { mau: [['Người này giải thích mưa bằng gì?', 'Bằng vật chất', 'Hơi nước tụ lại là một quá trình của tự nhiên.'], ['Người này giải thích chiến tranh bằng gì?', 'Bằng ý thức', 'Nguyên nhân được nêu là ý thích của các ông vua.'], ['Kết luận', 'Kiểu chủ nghĩa duy vật cũ', 'Duy vật về tự nhiên mà duy tâm về xã hội. Triết học Mác tìm nguyên nhân của chiến tranh ở sản xuất và sở hữu, không ở ý thích của vua.']] },
  { h: 'Chỗ dễ nhầm' }, 'Lấy chủ nghĩa duy vật của Feuerbach ghép với phép biện chứng của Hegel thì có thành triết học Mác không?',
  { doi: [{ khung: [0, 0, 340, 190], hinh: nham(0), t: 'Không. Mác và Ăngghen đã cải tạo cả hai: bỏ tính siêu hình của chủ nghĩa duy vật cũ, bỏ tính duy tâm của phép biện chứng Hegel.' }, { khung: [0, 0, 340, 190], hinh: nham(1), t: 'Ghép hai học thuyết còn nguyên như cũ. Khi đó tính siêu hình và tính duy tâm vẫn còn.' }] },
  sp.nguon('tr. 53, 71 tới 76, 95'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b17' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Cái mới của triết học Mác**', khi: ['Khắc phục tính siêu hình của chủ nghĩa duy vật cũ và tính duy tâm của phép biện chứng Hegel, sáng tạo ra chủ nghĩa duy vật biện chứng.', 'Sáng tạo ra chủ nghĩa duy vật lịch sử: nội dung chủ yếu của bước ngoặt cách mạng.', 'Thống nhất lý luận với thực tiễn, không chỉ giải thích mà còn cải tạo thế giới.'] });
HK.cau['sp-c1-b17'] = { id: 'sp-c1-b17', mon: 'sp1031', loai: 'chon', ten: 'Vì sao chế độ phong kiến mất đi',
  hoi: 'Nói về nguyên nhân chế độ phong kiến mất đi, lời giải thích nào theo chủ nghĩa duy vật lịch sử?', pa: [
  { t: 'Cách sản xuất bằng máy phát triển, không còn hợp với quan hệ giữa địa chủ và nông dân.', dung: 1, vi: 'Lời giải thích này tìm nguyên nhân ở sản xuất vật chất và quan hệ giữa các giai cấp trong sản xuất.' },
  { t: 'Các nhà tư tưởng nghĩ ra ý niệm tự do, và ý niệm đó tự làm xã hội thay đổi.', vi: 'Lời giải thích này coi ý nghĩ là nguyên nhân quyết định. Đó là quan điểm duy tâm về lịch sử xã hội.' },
  { t: 'Các ông vua cuối cùng kém tài, nên triều đại nào cũng suy yếu dần.', vi: 'Lời giải thích này dựa vào tài năng và ý muốn của vài cá nhân, không xét tới việc sản xuất của xã hội.' },
  { t: 'Khí hậu và đất đai thay đổi, nên con người đổi sang một chế độ khác.', vi: 'Lời giải thích này dùng nguyên nhân của tự nhiên để trả lời một câu hỏi về xã hội. Chủ nghĩa duy vật lịch sử xét sản xuất và quan hệ giữa các giai cấp.' },
  { t: 'Xã hội vốn đã được sắp đặt để mỗi chế độ chỉ tồn tại một thời gian.', vi: 'Lời giải thích này cho rằng có một sự sắp đặt từ trước, đứng ngoài con người. Đó là quan điểm duy tâm.' }] };
})();
