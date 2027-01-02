(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 250, X = [84, 228, 372, 516];
const NGHI = [['duy tâm'], ['nghi ngờ', 'Hegel'], ['phê phán', 'Hegel'], ['duy vật']];
/* k: Mác đang ở mốc nào (0 tới 3) */
const duong = { so: '12.1', chuThich: 'Mác từ năm 1841 tới năm 1844.', khung: [0, 0, 600, 312], p0: { k: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, Y); const x = X[0] + 144 * p.k; sp.nguoi(b, x, Y, .86); sp.bong(b, x, 58, 52, 1, 0);
    NGHI.forEach((ds, i) => sp.dong(b, x, ds.length > 1 ? 54 : 66, ds, { c: i < 3 ? 'n' : 'c', o: Math.max(0, 1 - 2.2 * Math.abs(p.k - i)), dam: i === 3 }));
    [['1841', 'đại học'], ['1842', 'tòa báo'], ['1843', 'viết sách'], ['1844', 'Pari']].forEach(([n, t], i) => { b.duong(`M${X[i]} ${Y}v8`, { c: 'ink' }); sp.dong(b, X[i], 276, [n, t], { c: p.k > i - .3 ? 'ink' : 'mut' }); });
  },
  canh: [
    { ten: 'Năm 1841, theo Hegel', chu: 'Mác nhận bằng tiến sĩ triết học. Mác muốn đấu tranh cho tự do, dân chủ, nhưng thế giới quan vẫn là duy tâm.', buoc: [[300, { k: 0 }]] },
    { ten: 'Năm 1842, làm báo', chu: 'Viết báo bênh vực người nghèo, Mác thấy nhà nước Phổ chỉ bảo vệ lợi ích của một số người. Từ đó Mác nghi ngờ học thuyết của Hegel về nhà nước, điều mà trước đây Mác coi là đúng.', buoc: [[1400, { k: 1 }]] },
    { ten: 'Năm 1843, viết sách phê phán Hegel', chu: 'Tờ báo bị cấm. Mác nghiên cứu lại học thuyết của Hegel về nhà nước, và tiếp nhận quan niệm duy vật của Feuerbach.', buoc: [[1400, { k: 2 }]] },
    { ten: 'Năm 1844, ở Pari', chu: 'Mác tiếp xúc với những người vô sản đang đấu tranh. Các bài báo in tháng 2/1844 cho thấy Mác đã đứng hẳn về chủ nghĩa duy vật và chủ nghĩa cộng sản.', buoc: [[1400, { k: 3 }]] }] };
const gap = { so: '12.2', chuThich: 'Mác và Ăngghen gặp nhau ở Pari.', khung: [0, 0, 600, 262], p0: { g: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, 200); const x1 = 70 + 180 * p.g, x2 = 530 - 180 * p.g; sp.nguoi(b, x1, 200, .8); sp.nguoi(b, x2, 200, .8); b.chu(x1, 60, 'Mác', giua).chu(x2, 60, 'Ăngghen', giua);
    sp.dong(b, 90, 226, ['triết học', 'và làm báo'], { o: 1 - p.g }); sp.dong(b, 510, 226, ['phong trào', 'công nhân Anh'], { o: 1 - p.g }); sp.dong(b, 300, 226, ['Pari', 'tháng 8/1844'], { o: p.g });
  },
  canh: [{ ten: 'Hai con đường, một kết luận', chu: 'Ăngghen là con một chủ xưởng sợi. Sống gần hai năm ở Manchester và tham gia phong trào công nhân Anh, Ăngghen cũng tự đi tới chủ nghĩa duy vật và chủ nghĩa cộng sản. Hai ông thống nhất về tư tưởng nên trở thành bạn.', buoc: [[1800, { g: 1 }]] }] };
const nham = sai => b => {
  sp.hop(b, 84, 82, 150, 128, 'vat2', 'ink'); b.chu(84, 46, 'Hegel', { ...giua, dam: 1 }).chu(84, 84, 'biện chứng', { ...giua, c: sai ? 'mut' : 'c' }).chu(84, 122, 'duy tâm', { ...giua, c: 'mut' });
  b.duong('M36 117H132', { c: 'p', w: 2.5 }); if (sai) b.duong('M22 79H146', { c: 'p', w: 2.5 }); b.ten(168, 82, 200, 82, 'ink', 4, 16);
  sp.hop(b, 268, 82, 124, 88, 'ct', 'c'); sp.dong(b, 268, 76, ['Mác', sai ? 'duy vật' : 'biện chứng'], { c: 'c' });
};
HK.bai['sp1031-c1-b12'] = { mon: 'sp1031', ten: 'Mác từ nhà duy tâm thành nhà duy vật', phut: 6, moi: ['dân chủ cách mạng'], khoi: [
  'Đi làm vài năm, nhiều người nghĩ khác hẳn hồi còn đi học, vì đã gặp những chuyện mà sách không nói. Với Mác, ba năm sau khi rời đại học đã làm thay đổi cả thế giới quan.',
  'Lúc nhận bằng tiến sĩ, Mác theo triết học Hegel, tức là theo chủ nghĩa duy tâm. Điều gì đã đưa Mác sang chủ nghĩa duy vật?', { hinh: duong },
  'Lập trường ban đầu của Mác là **dân chủ cách mạng**: đấu tranh bằng cách mạng để giành tự do, dân chủ, chống chế độ chuyên chế. Năm 1842, Mác vẫn chưa có tư tưởng cộng sản, tức là chưa chủ trương xóa bỏ chế độ tư hữu tư bản chủ nghĩa.',
  'Trong thời kỳ 1841 - 1844, Mác chuyển từ chủ nghĩa duy tâm và dân chủ cách mạng sang chủ nghĩa duy vật và chủ nghĩa cộng sản. Mác chuyển được như vậy vì vừa nghiên cứu lý luận, vừa tham gia đấu tranh thực tế.',
  { h: 'Ăngghen đi con đường nào?' }, { hinh: gap }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Một bạn nói: “Mác bỏ chủ nghĩa duy tâm chỉ vì đọc sách của Feuerbach.” Bạn đó nói đúng chưa?',
  { mau: [['Mác bắt đầu nghi ngờ Hegel từ khi nào?', 'Từ năm 1842, khi làm báo', 'Mác thấy nhà nước Phổ trong thực tế chỉ bảo vệ lợi ích của một số người.'], ['Feuerbach có ảnh hưởng tới Mác không?', 'Có, rõ nhất là năm 1843', 'Khi phê phán Hegel, Mác tiếp nhận quan niệm duy vật của Feuerbach.'], ['Kết luận', 'Bạn đó nói chưa đủ', 'Cùng với việc đọc sách còn có thực tế làm báo và sự tiếp xúc với giai cấp vô sản ở Pari.']] },
  { h: 'Chỗ dễ nhầm' }, 'Khi chuyển sang chủ nghĩa duy vật, Mác có bỏ toàn bộ triết học Hegel không?',
  { doi: [{ khung: [0, 0, 340, 162], hinh: nham(0), t: 'Không. Mác chỉ bỏ phần duy tâm, và cải tạo phép biện chứng của Hegel để dùng cho triết học của mình.' }, { khung: [0, 0, 340, 162], hinh: nham(1), t: 'Cho rằng Mác bỏ cả phép biện chứng. Nếu bỏ phép biện chứng thì triết học của Mác chỉ còn là chủ nghĩa duy vật cũ.' }] },
  sp.nguon('tr. 53, 59 tới 65'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b12' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Thời kỳ 1841 - 1844**', khi: ['Mác và Ăngghen chuyển từ chủ nghĩa duy tâm và dân chủ cách mạng sang chủ nghĩa duy vật và chủ nghĩa cộng sản.', 'Các bài báo của Mác in tháng 2/1844 đánh dấu việc hoàn thành bước chuyển. Hai ông gặp nhau ở Pari tháng 8/1844.'] });
HK.cau['sp-c1-b12'] = { id: 'sp-c1-b12', mon: 'sp1031', loai: 'chon', ten: 'Hai việc trong đời Mác',
  hoi: 'Việc 1: làm báo, Mác nhận ra nhà nước Phổ bảo vệ lợi ích của một số người. Việc 2: tới Pari, Mác tiếp xúc với giai cấp vô sản và viết các bài báo in tháng 2/1844. Mỗi việc đánh dấu bước nào trong tư tưởng của Mác?', pa: [
  { t: 'Việc 1: bắt đầu nghi ngờ Hegel. Việc 2: chuyển hẳn sang duy vật.', dung: 1, vi: 'Khi làm báo, Mác thấy thực tế không giống điều Hegel nói, nhưng thế giới quan nhìn chung vẫn là duy tâm. Tới Pari, Mác mới đứng hẳn về chủ nghĩa duy vật.' },
  { t: 'Việc 1: chuyển hẳn sang duy vật. Việc 2: bắt đầu nghi ngờ Hegel.', vi: 'Bạn xếp ngược hai việc. Mác làm báo năm 1842, lúc đó mới bắt đầu nghi ngờ Hegel. Bước chuyển hoàn thành đầu năm 1844, khi Mác ở Pari.' },
  { t: 'Cả hai việc: Mác vẫn giữ nguyên chủ nghĩa duy tâm của Hegel.', vi: 'Việc 1 đã làm Mác nghi ngờ Hegel. Việc 2 là lúc Mác đứng hẳn về chủ nghĩa duy vật và chủ nghĩa cộng sản.' },
  { t: 'Việc 1: theo chủ nghĩa cộng sản. Việc 2: theo dân chủ cách mạng.', vi: 'Dân chủ cách mạng là lập trường ban đầu của Mác. Khi làm báo, Mác chưa có tư tưởng cộng sản.' },
  { t: 'Việc 1: bỏ phép biện chứng của Hegel. Việc 2: chuyển hẳn sang duy vật.', vi: 'Điều Mác nghi ngờ là học thuyết của Hegel về nhà nước. Mác không bỏ phép biện chứng mà cải tạo để dùng tiếp.' }] };
})();
