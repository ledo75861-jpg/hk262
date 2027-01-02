(() => {
const sp = HK.sp, giua = { a: 'giua' }, X = [104, 300, 496];
const SACH = [[['Luận cương', 'về', 'Phoiơbắc'], '1845', 'mầm mống'], [['Hệ tư tưởng', 'Đức'], '1845 - 1846', 'hệ thống'], [['Tuyên ngôn', 'của Đảng', 'Cộng sản'], '1848', 'cương lĩnh']];
/* k: số cuốn đã hiện */
const ba = { so: '13.1', chuThich: 'Ba tác phẩm đặt nền cho triết học Mác.', khung: [0, 0, 600, 262], p0: { k: 0 },
  ve(b, p) { SACH.forEach(([ds, nam, vai], i) => { const o = Math.max(0, Math.min(1, p.k - i)), x = X[i]; b.chu(x, 30, vai, { ...giua, dam: 1, o }); sp.bia(b, x, 124, 148, 148, ds, o); b.chu(x, 236, nam, { ...giua, o }); if (i) b.ten(x - 116, 124, x - 116 + 34 * o, 124, 'ink', 4, 16, o > .2 ? 1 : 0); }); },
  canh: [
    { ten: 'Luận cương về Phoiơbắc', chu: 'Mác viết năm 1845. Phoiơbắc là cách viết tên Feuerbach trong tiếng Việt. Ý chính của tác phẩm là triết học cần góp phần cải tạo thế giới. Ăngghen gọi đây là văn kiện đầu tiên chứa mầm mống của một thế giới quan mới.', buoc: [[1000, { k: 1 }]] },
    { ten: 'Hệ tư tưởng Đức', chu: 'Mác và Ăngghen viết chung, cuối năm 1845 đầu năm 1846. Hai ông giải thích lịch sử từ con người đang sống thật và việc sản xuất ra của cải, không từ ý nghĩ của vĩ nhân.', buoc: [[1000, { k: 2 }]] },
    { ten: 'Tuyên ngôn của Đảng Cộng sản', chu: 'Mác và Ăngghen viết chung năm 1848. Tác phẩm nêu mục tiêu và đường lối cho phong trào của giai cấp vô sản.', buoc: [[1000, { k: 3 }]] }] };
const nham = sai => b => [[88, ['Luận cương', 'về', 'Phoiơbắc'], sai ? 'Mác, Ăngghen' : 'Mác'], [252, ['Hệ tư tưởng', 'Đức'], 'Mác, Ăngghen']].forEach(([x, ds, t], i) => { sp.bia(b, x, 74, 138, 116, ds); b.chu(x, 162, t, { ...giua, c: sai && !i ? 'p' : 'ink' }); });
HK.bai['sp1031-c1-b13'] = { mon: 'sp1031', ten: 'Ba tác phẩm đặt nền cho triết học Mác', phut: 6, moi: ['Luận cương về Phoiơbắc', 'Hệ tư tưởng Đức', 'Tuyên ngôn của Đảng Cộng sản'], khoi: [
  'Khi làm một bài thuyết trình, bạn thường ghi ra vài ý chính trước, rồi mới viết thành bài có hệ thống.',
  'Từ năm 1844 tới năm 1848, Mác và Ăngghen cũng xây dựng triết học mới qua nhiều bước như vậy. Mỗi bước để lại tác phẩm nào?', { hinh: ba },
  '**Luận cương về Phoiơbắc** có câu nổi tiếng: “Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới”. Muốn cải tạo thế giới thì cần thực tiễn, tức là hoạt động của con người làm biến đổi thế giới.',
  '**Hệ tư tưởng Đức** lần đầu trình bày quan điểm duy vật lịch sử một cách hệ thống. Theo quan điểm này, sản xuất vật chất là cơ sở của đời sống xã hội.',
  '**Tuyên ngôn của Đảng Cộng sản** là văn kiện có tính chất cương lĩnh đầu tiên của chủ nghĩa Mác. Cương lĩnh là văn kiện nêu mục tiêu và đường lối của một phong trào hay một đảng.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Đọc câu “vấn đề là cải tạo thế giới”, một bạn nói: “Vậy theo Mác, giải thích thế giới là việc vô ích.” Bạn đó hiểu đúng không?',
  { mau: [['Mác chê các nhà triết học trước ở chữ nào?', 'Chữ “chỉ”', 'Các nhà triết học trước chỉ giải thích thế giới rồi dừng lại.'], ['Muốn cải tạo thế giới thì có cần giải thích không?', 'Có', 'Chưa hiểu một sự vật vận động ra sao thì không biết cần thay đổi ở đâu.'], ['Kết luận', 'Bạn đó hiểu sai', 'Câu của Mác đòi hỏi lý luận gắn với việc biến đổi thực tế, không đòi bỏ lý luận.']] },
  { h: 'Chỗ dễ nhầm' }, 'Mác và Ăngghen thường viết chung. Vậy Luận cương về Phoiơbắc có phải của cả hai ông không?',
  { doi: [{ khung: [0, 0, 340, 178], hinh: nham(0), t: 'Không. Luận cương là của riêng Mác. Hai ông viết chung Hệ tư tưởng Đức và Tuyên ngôn của Đảng Cộng sản.' }, { khung: [0, 0, 340, 178], hinh: nham(1), t: 'Ghi cả hai tên cho mọi tác phẩm. Ăngghen chỉ là người đánh giá Luận cương, không phải tác giả.' }] },
  sp.nguon('tr. 65 tới 69, 75'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b13' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Tác phẩm thời kỳ 1844 - 1848**', khi: ['Bản thảo kinh tế - triết học năm 1844 (Mác): trình bày khái lược quan điểm kinh tế và triết học.', 'Gia đình thần thánh (viết chung, 1845): vai trò cách mạng của giai cấp vô sản.', 'Luận cương về Phoiơbắc (Mác, 1845): mầm mống của thế giới quan mới, vai trò của thực tiễn.', 'Hệ tư tưởng Đức (viết chung, 1845 - 1846): duy vật lịch sử một cách hệ thống.', 'Sự khốn cùng của triết học (Mác, 1847): tiếp tục đề xuất các nguyên lý triết học.', 'Tuyên ngôn của Đảng Cộng sản (viết chung, 1848): cương lĩnh đầu tiên.'] });
HK.cau['sp-c1-b13'] = { id: 'sp-c1-b13', mon: 'sp1031', loai: 'chon', ten: 'Nhận ra hai tác phẩm',
  hoi: 'Tác phẩm 1 trình bày một cách hệ thống rằng muốn hiểu lịch sử thì bắt đầu từ việc con người sản xuất ra của cải. Tác phẩm 2 nêu mục tiêu và đường lối đấu tranh cho phong trào vô sản. Đó là hai tác phẩm nào?', pa: [
  { t: 'Tác phẩm 1: Hệ tư tưởng Đức. Tác phẩm 2: Tuyên ngôn của Đảng Cộng sản.', dung: 1, vi: 'Trình bày có hệ thống quan điểm duy vật lịch sử là nội dung của Hệ tư tưởng Đức. Nêu mục tiêu và đường lối là tính chất cương lĩnh của Tuyên ngôn.' },
  { t: 'Tác phẩm 1: Tuyên ngôn của Đảng Cộng sản. Tác phẩm 2: Hệ tư tưởng Đức.', vi: 'Bạn xếp ngược hai tác phẩm. Văn kiện có tính chất cương lĩnh là Tuyên ngôn, còn phần trình bày hệ thống về lịch sử nằm ở Hệ tư tưởng Đức.' },
  { t: 'Tác phẩm 1: Luận cương về Phoiơbắc. Tác phẩm 2: Tuyên ngôn của Đảng Cộng sản.', vi: 'Luận cương mới chứa mầm mống của thế giới quan mới, và nhấn mạnh vai trò của thực tiễn. Trình bày một cách hệ thống là việc của tác phẩm sau đó.' },
  { t: 'Tác phẩm 1: Hệ tư tưởng Đức. Tác phẩm 2: Luận cương về Phoiơbắc.', vi: 'Luận cương nói triết học cần góp phần cải tạo thế giới, nhưng không phải văn kiện nêu mục tiêu và đường lối cho cả phong trào.' },
  { t: 'Tác phẩm 1: Tuyên ngôn của Đảng Cộng sản. Tác phẩm 2: Luận cương về Phoiơbắc.', vi: 'Tuyên ngôn mới là văn kiện nêu mục tiêu và đường lối. Luận cương là của riêng Mác và mới chứa mầm mống của thế giới quan mới.' }] };
})();
