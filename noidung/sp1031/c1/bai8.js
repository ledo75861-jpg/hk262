(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 270;
const ba = { so: '8.1', chuThich: 'Ba nhà duy vật nói về cùng một cây xoài.', khung: [0, 0, 600, 330], p0: { c: 1, n: 0, m: 0, l: 0, t: 0 },
  ve(b, p) {
    b.duong(`M30 ${Y}H570V310H30Z`, { f: 'vat2', c: 'none', o: p.l }); sp.dat(b, 30, 570, Y); sp.cay(b, 330, Y, 1.25, p.c, 1); if (p.m > .01) sp.may(b, 330, Y - 24, 1.12, p.m, 9);
    sp.giot(b, 120, 190, 40, p.n); b.chu(120, 264, 'Nước', { ...giua, c: 'v', o: p.n }).ten(178, 186, 178 + 54 * p.t, 186, 'ink', 5, 20, p.t > .05 ? p.n : 0);
    b.chu(412, 114, 'tán lá', { o: p.m }).chu(412, 198, 'thân', { o: p.m }).chu(412, 256, 'rễ', { o: p.m });
    sp.mua(b, 110, 76, 1.05, p.l); sp.nang(b, 520, 76, 24, p.l); b.chu(300, 300, 'đất', { ...giua, o: p.l });
    if (p.l > .5) b.ten(168, 110, 238, 142, 'ink', 4, 17).ten(466, 104, 414, 132, 'ink', 4, 17); sp.cay(b, 128, Y, .5, p.l); if (p.l > .5) b.ten(172, 246, 236, 246, 'ink', 4, 17);
  },
  canh: [
    { ten: 'Thời cổ đại', chu: 'Thales cho rằng mọi vật đều bắt nguồn từ nước, cây xoài cũng vậy. Có người lại chọn lửa hoặc không khí.', buoc: [[700, { n: 1 }], [800, { t: 1 }]] },
    { ten: 'Thế kỷ XVII và XVIII', chu: 'Nhà duy vật thời này xem cây xoài như một cỗ máy: tách rời rễ, thân và tán lá, xem riêng từng bộ phận là hiểu được cả cây.', buoc: [[500, { n: 0, t: 0 }], [900, { c: 0, m: 1 }]] },
    { ten: 'Từ những năm 40 của thế kỷ XIX', chu: 'Mác và Ăngghen xem cây xoài là vật chất, luôn liên hệ với nắng, mưa, đất, và luôn biến đổi từ cây non thành cây lớn.', buoc: [[700, { m: 0, c: 1 }], [900, { l: 1 }]] }] };
const nham = sai => b => { sp.may(b, 170, 176, .95, 1, 8); b.chu(238, 84, sai ? 'Thần bí' : 'Vật chất', { c: sai ? 'p' : 'c' }); };
const CP = 'Chủ nghĩa duy vật chất phác', SH = 'Chủ nghĩa duy vật siêu hình', BC = 'Chủ nghĩa duy vật biện chứng', cp = 'duy vật chất phác', sh = 'duy vật siêu hình', bc = 'duy vật biện chứng';
HK.bai['sp1031-c1-b8'] = { mon: 'sp1031', ten: 'Ba hình thức của chủ nghĩa duy vật', phut: 6, moi: [CP.toLowerCase(), SH.toLowerCase(), BC.toLowerCase()], khoi: [
  'Tưới nước đều thì cây xoài xanh tốt, để khô vài tuần thì cây héo. Thấy những chuyện như vậy, người xưa dễ nghĩ rằng cây cối do nước mà thành.',
  'Nhà duy vật nào cũng cho rằng {c:vật chất} có trước ý thức. Nhưng mỗi thời hiểu vật chất và xem xét sự vật một cách khác nhau, nên chủ nghĩa duy vật có ba hình thức.', { hinh: ba },
  `**${CP}**, ở thời cổ đại, đồng nhất vật chất với một hay một số chất cụ thể, tức là coi vật chất chính là nước, lửa hay không khí. Kết luận này còn ngây thơ, vì dựa vào những gì quan sát được trực tiếp. Chỗ đúng của hình thức này là lấy giới tự nhiên để giải thích thế giới, không nhờ tới thần linh.`,
  `**${SH}**, điển hình ở thế kỷ XVII và XVIII, nhìn thế giới như một cỗ máy khổng lồ, mỗi bộ phận về cơ bản ở trạng thái biệt lập và đứng yên, nếu chuyển động thì cũng chỉ lặp lại như máy. Thời đó cơ học cổ điển đạt nhiều thành tựu, nên các nhà duy vật xem xét mọi sự vật theo cách của cơ học.`,
  `**${BC}** do Mác và Ăngghen xây dựng, sau đó được Lênin phát triển. Hình thức này cho rằng vật chất có trước, đồng thời xem xét sự vật trong các mối liên hệ và trong sự vận động, phát triển.`, { moc: 1 },
  { h: 'Bài mẫu' }, 'Một người nói: “Không có thần linh nào tạo ra cây xoài. Cây chỉ gồm rễ, thân, lá ghép lại, xem riêng từng bộ phận là hiểu hết, không cần xem cây lớn lên thế nào.” Người này theo hình thức nào của chủ nghĩa duy vật?',
  { mau: [['Người này có coi vật chất là một chất cụ thể không?', 'Không', 'Người này không nói cây sinh ra từ nước hay từ lửa, nên không phải duy vật chất phác.'], ['Người này xem xét cây theo cách nào?', 'Tách rời và đứng yên', 'Người này xem riêng từng bộ phận, và không xét việc cây lớn lên.'], ['Kết luận', SH, 'Nhà duy vật biện chứng sẽ xét cả mối liên hệ và sự lớn lên của cây.']] },
  { h: 'Chỗ dễ nhầm' }, 'Người ta hay dùng chữ “siêu hình” để nói về chuyện thần bí. Vậy chủ nghĩa duy vật siêu hình có tin vào chuyện thần bí không?',
  { doi: [{ khung: [0, 0, 340, 210], hinh: nham(0), t: 'Không. “Siêu hình” ở đây là cách xem xét sự vật tách rời và đứng yên. Các nhà duy vật này vẫn cho rằng vật chất có trước.' }, { khung: [0, 0, 340, 210], hinh: nham(1), t: 'Hiểu “siêu hình” là thần bí, rồi xếp chủ nghĩa duy vật siêu hình vào chủ nghĩa duy tâm.' }] },
  sp.nguon('tr. 35 tới 37, 119 (Thales)'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b8' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: `**${CP}**`, khi: ['Thời cổ đại. Đồng nhất vật chất với một hay một số chất cụ thể, như nước, lửa, không khí.'] }, { mon: 'sp1031', chuong: 'c1', ct: `**${SH}**`, khi: ['Điển hình ở thế kỷ XVII, XVIII. Nhìn thế giới như một cỗ máy gồm các bộ phận biệt lập, đứng yên.'] }, { mon: 'sp1031', chuong: 'c1', ct: `**${BC}**`, khi: ['Do Mác và Ăngghen xây dựng từ những năm 40 của thế kỷ XIX, Lênin phát triển.', 'Vật chất có trước, sự vật luôn liên hệ, vận động và phát triển.'] });
HK.cau['sp-c1-b8'] = { id: 'sp-c1-b8', mon: 'sp1031', loai: 'chon', ten: 'Hai bạn nói về các ngôi sao',
  hoi: 'An nói: “Mọi vật trên đời, kể cả các ngôi sao, đều sinh ra từ lửa.” Bình nói: “Các ngôi sao là những khối vật chất, ảnh hưởng lẫn nhau, được hình thành, biến đổi rồi tắt.” Mỗi bạn theo hình thức nào của chủ nghĩa duy vật?', pa: [
  { t: `An: ${cp}. Bình: ${bc}.`, dung: 1, vi: 'An đồng nhất vật chất với một chất cụ thể là lửa. Bình xét các ngôi sao trong mối liên hệ với nhau và trong sự biến đổi.' },
  { t: `An: ${bc}. Bình: ${cp}.`, vi: 'Bạn xếp ngược hai bạn. Quy mọi vật về một chất cụ thể là cách của An, còn xét mối liên hệ và sự biến đổi là cách của Bình.' },
  { t: `An: ${cp}. Bình: ${sh}.`, vi: 'Nhà duy vật siêu hình xem các bộ phận tách rời và đứng yên. Bình thì nói các ngôi sao ảnh hưởng lẫn nhau và luôn biến đổi.' },
  { t: `An: ${sh}. Bình: ${bc}.`, vi: 'An không nói tới các bộ phận tách rời như trong cỗ máy. An nói mọi vật sinh ra từ lửa, tức là quy vật chất về một chất cụ thể.' },
  { t: `Cả hai bạn đều theo hình thức ${bc}.`, vi: 'Hai bạn đều coi vật chất có trước, nhưng như vậy mới chỉ là duy vật. An quy mọi vật về lửa, chưa xét mối liên hệ và sự phát triển.' }] };
})();
