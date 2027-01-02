(() => {
const sp = HK.sp, giua = { a: 'giua' };
/* Hình 1.1: nhìn cây rồi nhắm mắt. m: mắt mở, i: hình ảnh trong đầu */
const nhin = { so: '1.1', chuThich: 'Cây xoài trong sân và hình ảnh của cây trong đầu.', khung: [0, 0, 600, 300], p0: { m: 1, b: 0, i: 0, g: 0 },
  ve(b, p) {
    sp.dat(b, 30, 570, 262); sp.cay(b, 455, 262, 1.25); sp.nguoi(b, 110, 262, .9, p.m);
    if (p.b > .01) { sp.cham(b, 142, 124, 190, 106, p.b); sp.bong(b, 256, 72, 50, p.b, p.i); }
    b.chu(455, 290, 'Cây trong sân', { ...giua, c: 'c', o: p.g }).chu(262, 158, 'Hình ảnh trong đầu', { ...giua, c: 'n', o: p.g });
  },
  canh: [
    { ten: 'Nhìn cây', chu: 'Khi bạn nhìn cây xoài, trong đầu bạn có {n:hình ảnh của cây}.', buoc: [[900, { b: 1, i: 1 }], [500, { g: 1 }]] },
    { ten: 'Nhắm mắt và nghĩ sang chuyện khác', chu: '{n:Hình ảnh của cây} không còn trong đầu bạn nữa, còn {c:cây xoài} thì không thay đổi gì.', buoc: [[300, { m: 0 }], [900, { i: 0 }]] }] };
/* Hình 1.2: hai cách trả lời. Mỗi bên: v vật chất, y ý thức, m mũi tên; tv, ty: trái trên cây và trong ý thức */
const YB = 78, YC = 348, ben = (b, x, o) => {
  sp.bong(b, x, YB, 50, o.y, 1, o.ty); sp.cay(b, x, YC, .95, o.v, o.tv); sp.dat(b, x - 110, x + 110, YC);
  const [y1, y2] = o.len ? [206, 206 - 66 * o.m] : [140, 140 + 66 * o.m]; b.ten(x, y1, x, y2, 'ink', 5, 20, o.m > .02 ? 1 : 0);
  b.chu(x + 80, YB - 42, 'Ý thức', { c: 'n', o: o.y }).chu(x + 74, YC - 102, 'Vật chất', { c: 'c', o: o.v });
  const c = o.len ? [x + 74, YC - 76, o.v] : [x + 80, YB - 16, o.y]; b.chu(c[0], c[1], 'có trước', { o: c[2] });
};
const hai = { so: '1.2', chuThich: 'Hai cách trả lời cho cùng một câu hỏi.', khung: [0, 0, 620, 392], p0: { av: 1, ay: 0, am: 0, bv: 0, by: 1, bm: 0, a1: 0, a2: 0, b1: 0, b2: 0 },
  ve(b, p) {
    ben(b, 125, { len: 1, v: p.av, y: p.ay, m: p.am, tv: p.a1, ty: p.a2 }); ben(b, 435, { len: 0, v: p.bv, y: p.by, m: p.bm, ty: p.b1, tv: p.b2 });
    b.chu(125, 380, '(a)', giua).chu(435, 380, '(b)', giua);
  },
  canh: [
    { ten: '(a) Vật chất có trước', chu: 'Có {c:cây xoài} thì mới có {n:hình ảnh của cây} trong ý thức. Cây ra trái thì hình ảnh cũng có thêm trái.', buoc: [[800, { am: 1 }], [700, { ay: 1 }], [700, { a1: 1 }], [700, { a2: 1 }]] },
    { ten: '(b) Ý thức có trước', chu: 'Có {n:hình ảnh của cây} trong ý thức thì mới có {c:cây xoài}. Hình ảnh có thêm trái thì cây mới ra trái.', buoc: [[800, { bm: 1 }], [700, { bv: 1 }], [700, { b1: 1 }], [700, { b2: 1 }]] }] };
/* Chỗ dễ nhầm: ý tưởng về cái bàn có trước cái bàn, nhưng chưa phải nguyên nhân cuối cùng */
const nham = sai => b => {
  sp.dat(b, 14, 326, 206); sp.cay(b, 62, 206, .68, 1); sp.bong(b, 180, 62, 40, 1, 0); sp.ban(b, 180, 82, .8); sp.ban(b, 284, 206, 1);
  if (!sai) b.ten(98, 120, 126, 98, 'ink', 4, 17); b.ten(232, 98, 266, 142, 'ink', 4, 17);
  b.chu(180, 130, 'Ý tưởng', { ...giua, c: 'n' }); sai ? b.chu(180, 156, 'có trước', { ...giua, c: 'p' }) : b.chu(62, 100, 'có trước', giua);
};
const DV = 'Vật chất, giới tự nhiên có trước và quyết định ý thức.', DT = 'Ý thức, tinh thần có trước và quyết định giới tự nhiên.';
HK.bai['sp1031-c1-b3'] = { mon: 'sp1031', ten: 'Duy vật và duy tâm', phut: 6, moi: ['vật chất', 'vấn đề cơ bản của triết học', 'chủ nghĩa duy vật', 'chủ nghĩa duy tâm'], khoi: [
  'Nhắm mắt lại thì bạn không nhìn thấy cây xoài trong sân nữa, nhưng cây vẫn đứng trong sân.', { hinh: nhin },
  'Cây xoài thuộc về {c:vật chất}. **Vật chất** là những gì tồn tại bên ngoài ý thức của con người và độc lập với ý thức đó.',
  'Hình ảnh của cây trong đầu bạn thuộc về {n:ý thức}, cũng như mọi cảm giác, suy nghĩ khác của bạn. Giáo trình còn gọi chung những thứ này là tinh thần.',
  { h: 'Vật chất hay ý thức có trước?' },
  'Mọi hiện tượng trên thế giới đều thuộc về vật chất hoặc thuộc về ý thức. Vì vậy muốn giải thích thế giới thì trước hết phải biết quan hệ giữa vật chất với ý thức. Đây là **vấn đề cơ bản của triết học**.',
  'Mặt thứ nhất của vấn đề cơ bản là câu hỏi: giữa ý thức và vật chất, cái nào có trước, cái nào quyết định cái nào? Nói vật chất có trước ý thức nghĩa là dù không có ý thức, vật chất vẫn tồn tại. Nói vật chất quyết định ý thức nghĩa là vật chất sinh ra ý thức, và vật chất thay đổi thì ý thức thay đổi theo.', { hinh: hai },
  '**Chủ nghĩa duy vật** cho rằng {c:vật chất}, giới tự nhiên có trước và quyết định {n:ý thức}, như Hình 1.2 (a). Với nhà duy vật, hỏi ngược tới nguyên nhân cuối cùng của mọi hiện tượng thì luôn gặp vật chất.',
  '**Chủ nghĩa duy tâm** cho rằng {n:ý thức}, tinh thần có trước và quyết định {c:giới tự nhiên}, như Hình 1.2 (b). Với nhà duy tâm, nguyên nhân cuối cùng là tinh thần.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Một người nói: “Mọi thay đổi của cây xoài đều do tâm trạng của tôi sinh ra. Hôm nay tôi buồn nên cây rụng lá.” Người này theo chủ nghĩa duy vật hay chủ nghĩa duy tâm?',
  { mau: [['Nguyên nhân mà người này đưa ra', 'Nỗi buồn', 'Người này cho rằng có nỗi buồn trước, rồi cây mới rụng lá.'], ['Nguyên nhân đó thuộc về đâu?', 'Ý thức', 'Nỗi buồn là cảm xúc của con người, không tồn tại bên ngoài ý thức.'], ['Kết luận', 'Chủ nghĩa duy tâm', 'Người này coi ý thức có trước và quyết định cây xoài.']] },
  { h: 'Chỗ dễ nhầm' }, 'Bác thợ mộc nghĩ ra cái bàn rồi mới lấy gỗ xoài đóng bàn. Nhà duy vật giải thích việc này thế nào?',
  { doi: [{ khung: [0, 0, 340, 214], hinh: nham(0), t: 'Bác thợ nghĩ ra cái bàn vì đã biết gỗ cứng và xẻ phẳng được. Gỗ có trước ý tưởng, nên nguyên nhân cuối cùng vẫn là vật chất.' }, { khung: [0, 0, 340, 214], hinh: nham(1), t: 'Dừng lại ở ý tưởng rồi kết luận ý thức có trước vật chất. Ý tưởng chỉ có trước cái bàn này, còn mặt thứ nhất hỏi về nguyên nhân cuối cùng.' }] },
  sp.nguon('tr. 33, 34 (vấn đề cơ bản, vật chất và ý thức), tr. 35 (duy vật và duy tâm)'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b3' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Chủ nghĩa duy vật**', khi: [DV, 'Nguyên nhân cuối cùng của mọi hiện tượng là vật chất.'] }, { mon: 'sp1031', chuong: 'c1', ct: '**Chủ nghĩa duy tâm**', khi: [DT, 'Nguyên nhân cuối cùng của mọi hiện tượng là tinh thần.'] });
/* câu cuối bài */
HK.cau['sp-c1-b3'] = { id: 'sp-c1-b3', mon: 'sp1031', loai: 'chon', ten: 'Chiếc bánh mới của cô Lan',
  hoi: 'Cô Lan nghĩ ra một loại bánh mới rồi mới làm ra chiếc bánh. An nói: “Cô nghĩ ra được vì đã nếm nhiều loại bột và trái cây. Xét tới cùng thì bột và trái cây có trước.” Bình nói: “Cả bột và trái cây, xét tới cùng, cũng do một ý nghĩ sinh ra.” Mỗi bạn theo chủ nghĩa nào?', pa: [
  { t: 'An theo chủ nghĩa duy vật, Bình theo chủ nghĩa duy tâm.', dung: 1, vi: 'An coi nguyên nhân cuối cùng là bột và trái cây, tức là vật chất. Bình coi nguyên nhân cuối cùng là một ý nghĩ, tức là ý thức.' },
  { t: 'An theo chủ nghĩa duy tâm, Bình theo chủ nghĩa duy vật.', vi: 'Bạn xếp ngược hai bạn. An nói bột và trái cây có trước, còn Bình nói ý nghĩ có trước.' },
  { t: 'Cả hai bạn đều theo chủ nghĩa duy tâm.', vi: 'Bạn dừng lại ở việc cô Lan nghĩ ra bánh trước khi làm. An còn hỏi tiếp ý nghĩ đó do đâu mà có, và trả lời là do bột và trái cây.' },
  { t: 'Cả hai bạn đều theo chủ nghĩa duy vật.', vi: 'Bình có nhắc tới bột và trái cây, nhưng Bình cho rằng chúng do một ý nghĩ sinh ra. Như vậy Bình coi ý thức có trước vật chất.' },
  { t: 'Chưa xếp được, vì hai bạn chỉ nói về một chiếc bánh.', vi: 'Hai bạn đều trả lời nguyên nhân cuối cùng là vật chất hay ý thức. Chừng đó là đủ để biết mỗi bạn theo chủ nghĩa nào.' }] };
})();
