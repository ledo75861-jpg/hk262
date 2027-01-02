(() => {
const sp = HK.sp, giua = { a: 'giua' };
/* n: hai nguyên nhân còn nguyên hay đã giảm, t: tôn giáo, x: lệnh cấm */
const ba = { so: '22.1', chuThich: 'Nguyên nhân của tôn giáo và hai cách ứng xử.', khung: [0, 0, 600, 290], p0: { n: 1, t: 0, x: 0, h: 0 },
  ve(b, p) {
    [[74, 'lũ lụt', 'thiên nhiên'], [214, 'nghèo, bị áp bức', 'xã hội']].forEach(([y, t, s]) => { sp.hop(b, 130, y, 220, 84, 'ct', 'c', .35 + .65 * p.n); sp.dong(b, 130, y - 6, [s + ':', t], { c: 'c', o: .45 + .55 * p.n }); if (p.t > .1) b.ten(250, y, 250 + 112 * p.t, y + (144 - y) * .62 * p.t, 'ink', 4, 16, .3 + .7 * p.n); });
    sp.hop(b, 470, 144, 190, 84, 'nt', 'n', p.t * (.35 + .65 * p.n)); b.chu(470, 151, 'tôn giáo', { ...giua, c: 'n', o: p.t * (.45 + .55 * p.n) });
    b.chu(470, 62, 'lệnh cấm', { ...giua, c: 'p', o: p.x }); if (p.x > .1) b.ten(470, 72, 470, 72 + 26 * p.x, 'p', 5, 16); b.chu(130, 144 + 7, 'đắp đê, xóa áp bức', { ...giua, o: p.h });
  },
  canh: [
    { ten: 'Hai nguyên nhân', chu: 'Trước lũ lụt và áp bức mà mình chưa chống lại được, người dân tìm chỗ dựa ở thần linh.', buoc: [[1000, { t: 1 }]] },
    { ten: 'Chỉ cấm đoán', chu: 'Lệnh cấm nhắm vào niềm tin của người dân. Lũ lụt và áp bức vẫn còn, nên tôn giáo vẫn còn.', buoc: [[800, { x: 1 }]] },
    { ten: 'Tác động vào nguyên nhân', chu: 'Khi con người giảm được lũ lụt và xóa bỏ áp bức thì người dân bớt cần tới chỗ dựa đó.', buoc: [[500, { x: 0 }], [500, { h: 1 }], [1000, { n: .25 }]] }] };
const nham = sai => b => { sp.hop(b, 86, 78, 150, 76, 'ct', 'c'); sp.dong(b, 86, 72, ['nguyên nhân', 'vật chất'], { c: 'c' }); sp.hop(b, 268, 78, 124, 76, 'nt', 'n'); b.chu(268, 85, 'tôn giáo', { ...giua, c: 'n' }); b.ten(168, 78, 200, 78, 'ink', 4, 15); sai ? b.ten(268, 4, 268, 34, 'p', 5, 16) : b.ten(86, 4, 86, 34, 'ink', 5, 16); };
HK.bai['sp1031-c1-b22'] = { mon: 'sp1031', ten: 'Tôn giáo do đâu mà có?', phut: 5, moi: ['nguyên nhân vật chất'], khoi: [
  'Một làng ven sông năm nào cũng bị lũ. Cứ tới mùa nước, dân làng làm lễ cầu thần sông. Quan trên ra lệnh cấm, nhưng dân làng vẫn lén làm lễ.',
  'Vì sao lệnh cấm không có tác dụng?', { hinh: ba },
  'Tôn giáo là một hiện tượng xã hội, xuất hiện và tồn tại do những nguyên nhân khách quan. Thời kỳ đầu, đó là sức mạnh của thiên nhiên. Khi xã hội có giai cấp thì có thêm sức mạnh của xã hội, và áp bức xã hội là nguồn gốc chủ yếu của tôn giáo. Những điều này gọi là **nguyên nhân vật chất**, vì nằm trong đời sống thực của con người, không nằm trong ý nghĩ.',
  'Hai cách ứng xử trong hình xuất phát từ hai lập trường triết học. Người theo lập trường duy vật coi vật chất có trước, nên đi tìm nguyên nhân vật chất. Người chỉ cấm đoán thì tin rằng mình muốn và ra lệnh là đủ, dù lũ lụt và áp bức còn nguyên. Nghĩ như vậy là coi ý chí quyết định được thực tế, nên đó là lập trường duy tâm.',
  'Theo giáo trình, Việt Nam chủ trương tự do tín ngưỡng, xem đó là quyền riêng của mỗi người, đồng thời xây dựng một xã hội không còn áp bức.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Ở một vùng đồi, năm nào cũng hạn nặng, lúa chết, nên người dân hay lập lễ cầu mưa. Một người đề nghị phạt tiền ai cầu mưa. Đề nghị này xuất phát từ lập trường nào?',
  { mau: [['Nguyên nhân vật chất của việc cầu mưa là gì?', 'Hạn nặng làm lúa chết', 'Đây là khó khăn có thực trong đời sống của người dân.'], ['Việc phạt tiền có tác động vào nguyên nhân đó không?', 'Không', 'Phạt xong thì hạn vẫn còn và lúa vẫn chết.'], ['Kết luận', 'Lập trường duy tâm', 'Người đề nghị muốn đổi niềm tin bằng mệnh lệnh. Theo lập trường duy vật thì cần đào kênh, làm hồ chứa nước.']] },
  { h: 'Chỗ dễ nhầm' }, 'Người cấm đoán không tin vào thần linh. Vậy người đó có chắc là theo lập trường duy vật không?',
  { doi: [{ khung: [0, 0, 340, 132], hinh: nham(0), t: 'Không chắc. Muốn biết lập trường thì xem cách làm: người theo lập trường duy vật tác động vào nguyên nhân vật chất.' }, { khung: [0, 0, 340, 132], hinh: nham(1), t: 'Coi ai chống tôn giáo cũng là người duy vật, dù người đó chỉ cấm đoán. Cách làm đó lại coi ý chí quyết định được tất cả.' }] },
  sp.nguon('tr. 103 tới 105'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b22' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Nguồn gốc của tôn giáo**', khi: ['Sức mạnh của thiên nhiên, và sức mạnh của xã hội khi có giai cấp. Trong xã hội có giai cấp, áp bức xã hội là nguồn gốc chủ yếu.', 'Lập trường duy vật: tìm nguyên nhân vật chất. Lập trường duy tâm: chỉ cấm đoán bằng ý chí.'] });
HK.cau['sp-c1-b22'] = { id: 'sp-c1-b22', mon: 'sp1031', loai: 'chon', ten: 'Làng chài cúng biển',
  hoi: 'Một làng chài hay gặp bão, nên trước mỗi chuyến đi biển dân làng đều cúng biển. Cách làm nào xuất phát từ lập trường duy vật?', pa: [
  { t: 'Làm tốt việc báo bão, đóng tàu chắc hơn, và vẫn tôn trọng tín ngưỡng của dân.', dung: 1, vi: 'Cách này tác động vào nguyên nhân vật chất là những cơn bão làm chết người, và vẫn coi tín ngưỡng là quyền riêng của mỗi người.' },
  { t: 'Ra quy định không cúng biển nữa, vì bỏ lễ cúng thì niềm tin sẽ mất theo.', vi: 'Cách này dùng sức mạnh của ý chí để đổi niềm tin, còn bão vẫn gây hại như cũ. Giáo trình coi đây là lập trường duy tâm.' },
  { t: 'Mời chuyên gia giảng cho dân hiểu vì sao có bão, để dân tự bỏ lễ cúng.', vi: 'Cách này chỉ tác động vào ý thức. Nguyên nhân vật chất là nguy hiểm khi ra biển vẫn còn nguyên.' },
  { t: 'Để dân làng tự quyết, vì tín ngưỡng do ý muốn riêng của từng người mà có.', vi: 'Tôn giáo xuất hiện và tồn tại do những nguyên nhân khách quan, không phải do ý muốn riêng của ai.' },
  { t: 'Tổ chức lễ cúng lớn hơn, vì thần biển hài lòng thì bão sẽ tự giảm đi.', vi: 'Cách này coi thần linh quyết định tự nhiên. Người theo lập trường duy vật tìm nguyên nhân của bão trong tự nhiên.' }] };
})();
