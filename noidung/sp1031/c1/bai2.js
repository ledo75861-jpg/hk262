(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 274;
const hop = (b, x, y, w, h, f, c, o = 1) => b.duong(`M${x - w / 2} ${y - h / 2}h${w}v${h}h${-w}Z`, { f, c, o });
/* tu, nam: bác Tư, chị Năm đang ở trên hình */
const han = { so: '2.1', chuThich: 'Hai người đứng trước cùng một cây xoài bị hạn.', khung: [0, 0, 600, 312], p0: { tu: 0, nam: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, Y); sp.cay(b, 490, Y, 1.1, 1, 0, 0, 1);
    sp.nguoi(b, 72, Y, .95); sp.cham(b, 92, 118, 112, 104, Math.max(p.tu, p.nam)); sp.bong(b, 196, 70, 60, Math.max(p.tu, p.nam), 0);
    [['trời ban', 'mới có mưa', 'bác Tư', p.tu], ['người tự', 'tìm ra nước', 'chị Năm', p.nam]].forEach(([s, t, n, o]) => b.chu(196, 66, s, { ...giua, c: 'n', o }).chu(196, 92, t, { ...giua, c: 'n', o }).chu(72, 302, n, { ...giua, o }));
    sp.ban(b, 300, Y, 1.1, p.tu); [-14, 0, 14].forEach(i => b.duong(`M${300 + i} ${Y - 51}V${Y - 74}`, { c: 'ink', w: 2.5, o: p.tu }).duong(`M${300 + i} ${Y - 80}q5 -8 0 -16`, { c: 'mut', w: 2, o: p.tu })); b.chu(300, 302, 'cầu mưa', { ...giua, o: p.tu });
    b.duong(`M270 ${Y}v-34h60v34Z`, { f: 'vat2', c: 'ink', o: p.nam }).duong(`M276 ${Y - 34}v-46h48v46M300 ${Y - 80}v24`, { c: 'ink', w: 3, o: p.nam }).duong(`M290 ${Y - 56}h20l-3 16h-14Z`, { f: 'vt', c: 'v', o: p.nam }); b.chu(300, 302, 'đào giếng', { ...giua, o: p.nam });
  },
  canh: [
    { ten: 'Bác Tư', chu: 'Bác Tư cho rằng mưa nắng do trời quyết định, nên bác bày lễ cầu mưa.', buoc: [[1000, { tu: 1 }]] },
    { ten: 'Chị Năm', chu: 'Chị Năm cho rằng mưa nắng là chuyện của tự nhiên, và con người tự tìm được cách chống hạn, nên chị đào giếng.', buoc: [[500, { tu: 0 }], [900, { nam: 1 }]] }] };
/* h: cây héo tới đâu, n: nước tưới, k: tri thức đi vào thế giới quan */
const vao = { so: '2.2', chuThich: 'Từ điều mới biết tới thế giới quan của chị Năm.', khung: [0, 0, 600, 312], p0: { h: 1, n: 0, k: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, Y); sp.cay(b, 490, Y, .95, 1, 0, 0, p.h); sp.nguoi(b, 72, Y, .8); sp.cham(b, 92, 142, 120, 126); sp.bong(b, 222, 92, 82, 1, 0); b.chu(222, 54, 'thế giới quan', { ...giua, c: 'n', dam: 1 });
    [-34, 0, 34].forEach((d, i) => sp.giot(b, 490 + d, 250 + (i % 2) * 10 - 8, 7, p.n));
    const x = 478 - 256 * p.k, y = 62 + 48 * p.k; hop(b, x, y, 172, 62, 'bg', 'ink'); b.chu(x, y - 5, 'việc gì cũng có', giua).chu(x, y + 21, 'nguyên nhân', giua); b.chu(72, 302, 'chị Năm', giua);
  },
  canh: [
    { ten: 'Mới biết', chu: 'Chị Năm đọc được câu “việc gì cũng có nguyên nhân”. Lúc này chị biết câu đó, nhưng chưa chắc đã tin.', buoc: [[300, { h: 1 }]] },
    { ten: 'Kiểm nghiệm', chu: 'Thấy cây héo, chị tìm nguyên nhân là đất khô, tưới nước thì lá xanh trở lại.', buoc: [[600, { n: 1 }], [1300, { h: 0 }]] },
    { ten: 'Trở thành niềm tin', chu: 'Qua nhiều lần như vậy, chị tin hẳn câu đó. Từ nay gặp chuyện gì chị cũng đi tìm nguyên nhân.', buoc: [[400, { n: 0 }], [1100, { k: 1 }]] }] };
const nham = sai => b => {
  sp.dat(b, 14, 326, 170); [[46, 'bác Tư', sai], [204, 'chị Năm', 0]].forEach(([x, n, mat]) => {
    sp.nguoi(b, x, 170, .66); b.chu(x + 4, 196, n, giua);
    if (mat) b.chu(x + 62, 66, 'không có', { ...giua, c: 'p' }); else { sp.cham(b, x + 16, 74, x + 24, 68); sp.bong(b, x + 64, 48, 44, 1, 0); b.chu(x + 64, 44, 'thế giới', { ...giua, c: 'n' }).chu(x + 64, 68, 'quan', { ...giua, c: 'n' }); } });
};
HK.bai['sp1031-c1-b2'] = { mon: 'sp1031', ten: 'Thế giới quan', phut: 6, moi: ['thế giới quan', 'niềm tin', 'lý tưởng'], khoi: [
  'Hạn kéo dài, cây xoài nhà nào cũng héo. Có người bày lễ cầu mưa, có người đào giếng lấy nước tưới.',
  'Hai người gặp cùng một chuyện mà làm khác nhau. Điều gì trong suy nghĩ của mỗi người dẫn tới hai cách làm đó?', { hinh: han },
  'Đằng sau mỗi cách làm là cả một hệ thống tri thức, quan điểm, tình cảm, niềm tin, lý tưởng về thế giới và về vị trí của con người trong thế giới đó. Hệ thống này gọi là **thế giới quan**. Thế giới quan định hướng cho nhận thức và hành động của con người. Phần quan niệm về đời sống con người trong đó gọi là nhân sinh quan.',
  { h: 'Biết một điều thì đã có trong thế giới quan chưa?' }, { hinh: vao },
  'Ba thành phần chủ yếu của thế giới quan là tri thức, niềm tin và lý tưởng. Tri thức là điều con người đã biết, và là cơ sở trực tiếp để hình thành thế giới quan. Nhưng tri thức chỉ trở thành một phần của thế giới quan khi đã được kiểm nghiệm ít nhiều trong thực tiễn và trở thành **niềm tin**, tức là điều con người tin chắc và làm theo.',
  '**Lý tưởng** là mục đích mà một người tin là đúng và theo đuổi lâu dài, chẳng hạn chị Năm dành cả đời để phủ xanh vùng đất khô. Đó là trình độ phát triển cao nhất của thế giới quan.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Tâm học thuộc câu “mọi sự vật đều biến đổi” để đi thi. Thấy cây xoài héo, Tâm nói: “Cây này sẽ héo mãi như vậy thôi.” Câu Tâm đã học có thuộc thế giới quan của Tâm không?',
  { mau: [['Tâm có tri thức đó không?', 'Có', 'Tâm đã học thuộc câu “mọi sự vật đều biến đổi”.'], ['Tri thức đó đã thành niềm tin chưa?', 'Chưa', 'Gặp cây héo, Tâm lại nói cây sẽ héo mãi, tức là không nghĩ theo câu đã học.'], ['Kết luận', 'Chưa thuộc thế giới quan của Tâm', 'Câu đó mới là điều Tâm biết, chưa định hướng cho cách nghĩ của Tâm.']] },
  { h: 'Chỗ dễ nhầm' }, 'Bác Tư cầu mưa, không dựa vào khoa học. Vậy bác Tư có thế giới quan không?',
  { doi: [{ khung: [0, 0, 340, 208], hinh: nham(0), t: 'Có. Bác Tư tin rằng trời quyết định mưa nắng, nên đó là thế giới quan tôn giáo. Ba hình thức chủ yếu của thế giới quan là tôn giáo, khoa học và triết học.' }, { khung: [0, 0, 340, 208], hinh: nham(1), t: 'Coi chỉ người hiểu khoa học mới có thế giới quan. Ai cũng có quan điểm về thế giới, và hành động theo quan điểm đó.' }] },
  sp.nguon('tr. 27 tới 31'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b2' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Thế giới quan**', khi: ['Hệ thống các tri thức, quan điểm, tình cảm, niềm tin, lý tưởng xác định về thế giới và về vị trí của con người trong thế giới đó.', 'Thành phần chủ yếu: tri thức, niềm tin, lý tưởng.', 'Hình thức chủ yếu: tôn giáo, khoa học, triết học.'] });
HK.cau['sp-c1-b2'] = { id: 'sp-c1-b2', mon: 'sp1031', loai: 'chon', ten: 'Ba điều về bạn Minh',
  hoi: 'Điều 1: Minh đọc trong sách rằng khói xe có hại cho phổi, nhưng vẫn nghĩ chắc không sao. Điều 2: đo không khí trước nhà nhiều tháng, Minh không còn nghi ngờ rằng con người làm không khí tốt lên hay xấu đi. Điều 3: Minh quyết dành cả đời để thành phố có không khí sạch. Mỗi điều là tri thức, niềm tin hay lý tưởng?', pa: [
  { t: 'Điều 1: tri thức. Điều 2: niềm tin. Điều 3: lý tưởng.', dung: 1, vi: 'Điều 1 mới là điều Minh biết. Điều 2 đã được kiểm nghiệm và Minh tin hẳn. Điều 3 là mục đích Minh theo đuổi lâu dài.' },
  { t: 'Điều 1: niềm tin. Điều 2: tri thức. Điều 3: lý tưởng.', vi: 'Minh vẫn nghĩ khói xe chắc không sao, nên điều 1 chưa phải niềm tin. Điều 2 đã được kiểm nghiệm và Minh không còn nghi ngờ, nên đã là niềm tin.' },
  { t: 'Điều 1: tri thức. Điều 2: lý tưởng. Điều 3: niềm tin.', vi: 'Điều 2 nói điều Minh tin là đúng, chưa nói mục đích nào. Mục đích mà Minh theo đuổi cả đời nằm ở điều 3.' },
  { t: 'Cả ba điều đều là niềm tin.', vi: 'Bạn coi biết cũng là tin. Ở điều 1, Minh đã đọc nhưng vẫn chưa tin.' },
  { t: 'Cả ba điều đều là tri thức, vì Minh đều biết rõ.', vi: 'Tri thức chỉ là cơ sở. Điều 2 đã thành niềm tin nhờ kiểm nghiệm, còn điều 3 là mục đích sống của Minh.' }] };
})();
