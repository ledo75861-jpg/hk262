(() => {
const sp = HK.sp, giua = { a: 'giua' };
/* Hình 1: nhìn cây rồi nhắm mắt. m: mắt mở, i: hình ảnh trong đầu */
const nhin = { so: '1.1', chuThich: 'Cây xoài trong sân và hình ảnh của cây trong đầu.', khung: [0, 0, 600, 300], p0: { m: 1, b: 0, i: 0, g: 0 },
  ve(b, p) {
    sp.dat(b, 30, 570, 262); sp.cay(b, 455, 262, 1.25); sp.nguoi(b, 110, 262, .9, p.m);
    if (p.b > .01) { sp.cham(b, 142, 124, 190, 106, p.b); sp.bong(b, 256, 72, 50, p.b, p.i); }
    b.chu(455, 290, 'Cây trong sân', { ...giua, c: 'c', o: p.g }).chu(262, 158, 'Hình ảnh trong đầu', { ...giua, c: 'n', o: p.g });
  },
  canh: [
    { ten: 'Đang nhìn cây', chu: 'Lúc này có hai thứ khác nhau: {c:cây xoài} đứng trong sân và {n:hình ảnh của cây} trong đầu bạn.', buoc: [[900, { b: 1, i: 1 }], [500, { g: 1 }]] },
    { ten: 'Nhắm mắt lại', chu: 'Mắt không thấy gì nữa nên {n:hình ảnh trong đầu} tắt đi. {c:Cây xoài} vẫn đứng trong sân, mở mắt ra là lại thấy.', buoc: [[300, { m: 0 }], [900, { i: 0 }]] }] };
/* Hình 2: hai cách trả lời, chỉ khác chiều mũi tên. Mỗi bên: v vật chất, y ý thức, m mũi tên; tv, ty: trái trên cây và trong ý thức */
const YB = 78, YC = 348, ben = (b, x, o) => {
  sp.bong(b, x, YB, 50, o.y, 1, o.ty); sp.cay(b, x, YC, .95, o.v, o.tv); sp.dat(b, x - 110, x + 110, YC);
  const [y1, y2] = o.len ? [206, 206 - 66 * o.m] : [140, 140 + 66 * o.m]; b.ten(x, y1, x, y2, 'ink', 5, 20, o.m > .02 ? 1 : 0);
  b.chu(x + 80, YB - 42, 'Ý thức', { c: 'n', o: o.y }).chu(x + 74, YC - 102, 'Vật chất', { c: 'c', o: o.v });
  const c = o.len ? [x + 74, YC - 76, o.v] : [x + 80, YB - 16, o.y]; b.chu(c[0], c[1], 'có trước', { o: c[2] });
};
const hai = { so: '1.2', chuThich: 'Hai cách trả lời cho cùng một câu hỏi.', khung: [0, 0, 620, 392], p0: { av: 1, ay: 0, am: 0, bv: 0, by: 0, bm: 0, t1: 0, t2: 0 },
  ve(b, p) {
    ben(b, 125, { len: 1, v: p.av, y: p.ay, m: p.am, tv: p.t1, ty: p.t2 }); ben(b, 435, { len: 0, v: p.bv, y: p.by, m: p.bm, ty: p.t1, tv: p.t2 });
    b.chu(125, 380, '(a)', giua).chu(435, 380, '(b)', giua);
  },
  canh: [
    { ten: 'Cách trả lời (a)', chu: '{c:Cây} có trước. Có cây thì mới có {n:hình ảnh của cây} trong ý thức.', buoc: [[800, { am: 1 }], [700, { ay: 1 }]] },
    { ten: 'Cách trả lời (b)', chu: '{n:Hình ảnh của cây} trong ý thức có trước. Nhờ ý thức thì mới có {c:cây}.', buoc: [[600, { by: 1 }], [800, { bm: 1 }], [700, { bv: 1 }]] },
    { ten: 'Cái có trước thay đổi', chu: 'Ở (a), cây ra trái thì hình ảnh trong ý thức cũng có trái. Ở (b) thì ngược lại, ý thức có thêm trái rồi cây mới có trái.', buoc: [[900, { t1: 1 }], [900, { t2: 1 }]] }] };
/* Hình 3: ý thức của người, hay tinh thần ở ngoài người. Hai bên cùng nhắm mắt: bên (a) mất cây, bên (b) còn cây */
const YP = 300, haiPhai = { so: '1.3', chuThich: 'Hai phái của chủ nghĩa duy tâm.', khung: [0, 0, 620, 340], p0: { am: 0, a: 0, i: 1, mo: 1, y: 0, bm: 0, b: 0, ng: 0, mb: 1 },
  ve(b, p) {
    const ten = (x, m, o) => b.ten(x + 20, 124, x + 20 + 30 * m, 124 + 54 * m, 'ink', 5, 20, m > .02 ? o : 0);
    sp.dat(b, 20, 280, YP); sp.nguoi(b, 64, YP, .8, p.mo); sp.cham(b, 76, 180, 88, 128); sp.bong(b, 122, 70, 50, 1, p.i, 1); ten(150, p.am, p.i); sp.cay(b, 220, YP, .8, p.a * p.i, 0, 1);
    sp.dat(b, 340, 600, YP); sp.bong(b, 442, 70, 50, p.y, 1, 1); ten(470, p.bm, 1); sp.cay(b, 540, YP, .8, p.b, 1); sp.nguoi(b, 384, YP, .8, p.mb, p.ng);
    b.chu(150, 332, '(a)', giua).chu(470, 332, '(b)', giua);
  },
  canh: [
    { ten: '(a) Ý thức ở trong đầu con người', chu: 'Cây chỉ là màu xanh, vị ngọt, vỏ ráp mà người này {n:cảm thấy}, gộp lại. Không có cây nào đứng riêng ở ngoài, nên cây vẽ nét đứt.', buoc: [[800, { am: 1 }], [800, { a: 1 }]] },
    { ten: '(a) Khi không còn cảm giác', chu: 'Các cảm giác đó mất đi thì cũng không còn cây.', buoc: [[300, { mo: 0 }], [900, { i: 0 }]] },
    { ten: '(b) Tinh thần ở ngoài con người', chu: '{n:Thứ tinh thần này} có từ khi chưa có người nào, và sinh ra cây. Sau đó mới có người. Người này nhắm mắt thì cây vẫn còn.', buoc: [[600, { y: 1 }], [700, { bm: 1 }], [700, { b: 1 }], [700, { ng: 1 }], [300, { mb: 0 }]] }] };
/* Chỗ dễ nhầm: tinh thần ở ngoài người vẫn là tinh thần */
const nham = sai => b => {
  sp.dat(b, 20, 320, 206); sp.nguoi(b, 62, 206, .6); sp.cay(b, 268, 206, .62, 1, 1); b.ten(206, 92, 240, 122, 'ink', 4, 17);
  sp.bong(b, 150, 62, 42, 1, 1, 1, sai); b.chu(216, 34, sai ? 'Vật chất' : 'Tinh thần', { c: sai ? 'c' : 'n' }); if (sai) b.duong('M314 18L332 36M332 18L314 36', { c: 'p', w: 3 });
};
const CT = [
  { ct: '{c:Vật chất} có trước: **chủ nghĩa duy vật**', khi: ['Ý thức là cái có sau, do vật chất quyết định.'] },
  { ct: '{n:Ý thức} có trước: **chủ nghĩa duy tâm**', khi: ['Ý thức đó là cảm giác, suy nghĩ của con người: **duy tâm chủ quan**.', 'Ý thức đó là tinh thần ở ngoài, có trước con người: **duy tâm khách quan**.'] }];
HK.bai['sp1031-c1-b3'] = { mon: 'sp1031', ten: 'Duy vật và duy tâm', phut: 8, khoi: [
  'Nhìn một cây xoài trong sân rồi nhắm mắt lại thì bạn không thấy cây nữa, nhưng cây không vì thế mà biến mất.', { hinh: nhin },
  '{c:Cây xoài} thuộc về **vật chất**. Theo giáo trình (tr. 34), đó là thứ tồn tại ở bên ngoài ý thức và độc lập với ý thức. Không ai nghĩ tới cây thì cây vẫn có.',
  '{n:Hình ảnh của cây} thuộc về **ý thức**: những gì là cảm giác, suy nghĩ, ý niệm. Giáo trình còn gọi chung những thứ này là **tinh thần**.',
  { h: 'Cái nào có trước' },
  'Mọi hiện tượng trên thế giới đều thuộc về vật chất hoặc thuộc về ý thức (tr. 34). Vậy vật chất và ý thức có quan hệ với nhau thế nào? Đó là **vấn đề cơ bản của triết học** (tr. 33). Trả lời câu này trước thì mới giải quyết được các vấn đề khác, nên gọi là cơ bản.',
  'Vấn đề cơ bản có hai mặt. Mặt thứ hai hỏi con người có nhận thức được thế giới hay không (tr. 35), để bài sau. Bài này học **mặt thứ nhất**: giữa vật chất và ý thức, cái nào có trước, cái nào quyết định cái nào (tr. 34)? **Có trước** nghĩa là không cần cái kia mà vẫn có. **Quyết định** nghĩa là cái kia có hay không và ra sao đều do cái này.', { hinh: hai },
  'Hai hình có cùng một cây và cùng một ý thức, chỉ khác chiều mũi tên. Trả lời mặt thứ nhất theo chiều nào thì thuộc trường phái đó (tr. 35).',
  '**Chủ nghĩa duy vật** trả lời như Hình 1.2 (a): {c:vật chất}, tức là giới tự nhiên, có trước và quyết định {n:ý thức}. Truy ngược từng nguyên nhân tới tận gốc thì nguyên nhân cuối cùng là vật chất (tr. 35). Triết học Mác - Lênin theo chủ nghĩa duy vật (tr. 37).',
  '**Chủ nghĩa duy tâm** trả lời như Hình 1.2 (b): {n:ý thức} có trước và quyết định {c:vật chất}. Nguyên nhân cuối cùng là ý thức, tinh thần (tr. 35).', { moc: 1 },
  { h: 'Ý thức đó là của ai' },
  'Hình 1.2 (b) chưa nói ý thức có trước nằm ở đâu. Chủ nghĩa duy tâm có hai câu trả lời, nên chia thành hai phái (tr. 37).', { hinh: haiPhai },
  '**Chủ nghĩa duy tâm chủ quan**, Hình 1.3 (a), coi ý thức của con người là cái có trước. Mọi sự vật chỉ là “phức hợp của những cảm giác” (tr. 37). “Chủ quan” ở đây nghĩa là thuộc về người đang cảm nhận.',
  '**Chủ nghĩa duy tâm khách quan**, Hình 1.3 (b), coi cái có trước là một thứ tinh thần không của riêng ai, mỗi học thuyết gọi một tên: ý niệm, tinh thần tuyệt đối, lý tính thế giới (tr. 37). “Khách quan” ở đây nghĩa là ở ngoài con người, không phụ thuộc vào con người.',
  { h: 'Cách nhận ra' }, ...CT,
  { h: 'Bài mẫu' }, 'Hỏi **lập trường** là hỏi duy vật hay duy tâm, nếu là duy tâm thì thuộc phái nào. Một người nói: “Trước khi có cây cối và con người, đã có sẵn ý niệm về cây. Nhờ ý niệm đó mới có cây xoài trong sân.” Người này theo lập trường nào?',
  { mau: [['Theo câu nói, cái gì có trước?', 'Ý niệm về cây', 'Câu nói lấy ý niệm để giải thích vì sao có cây.'], ['Cái có trước là vật chất hay ý thức?', 'Ý thức, nên là duy tâm', 'Ý niệm là tinh thần, không phải một vật như cây hay đất.'], ['Ý thức đó có phải của con người không?', 'Không, nên là duy tâm khách quan', 'Ý niệm này có từ khi chưa có con người.']] },
  { h: 'Chỗ dễ nhầm' }, 'Người coi một “tinh thần khách quan” là cái có trước thế giới là nhà duy vật hay nhà duy tâm?',
  { doi: [{ khung: [0, 0, 340, 214], hinh: nham(0), t: 'Nhà duy tâm. Cái có trước ở đây là tinh thần. Chữ “khách quan” chỉ cho biết tinh thần đó ở đâu: ở ngoài con người.' }, { khung: [0, 0, 340, 214], hinh: nham(1), t: 'Thấy chữ “khách quan” thì xếp vào duy vật. Sai vì ý niệm, tinh thần ở đâu thì cũng không phải là vật chất.' }] },
  { them: 'Người thợ nghĩ ra cái bàn rồi mới đóng bàn, vậy ý thức có trước?', nd: ['Ý tưởng đúng là có trước cái bàn đó. Nhưng mặt thứ nhất hỏi nguyên nhân cuối cùng (tr. 34), nên cần truy ngược tiếp: ý tưởng ấy từ đâu ra?', 'Nhà duy vật trả lời: người thợ đã thấy gỗ cứng, đã thấy phiến đá phẳng để được đồ lên trên. Gỗ và đá có trước ý tưởng, nên nguyên nhân cuối cùng vẫn là vật chất.'] },
  { h: 'Luyện tập' }, { cau: 'sp-c1-b3' }
] };
CT.forEach(x => HK.so.push({ mon: 'sp1031', chuong: 'c1', ...x }));
/* câu cuối bài */
const CQ = 'duy tâm chủ quan', KQ = 'duy tâm khách quan';
HK.cau['sp-c1-b3'] = { id: 'sp-c1-b3', mon: 'sp1031', loai: 'chon', ten: 'Hai bạn nói về tiếng trống',
  hoi: 'An nói: “Mặt trống rung nên mới có tiếng trống, có tiếng trống rồi tai tôi mới nghe được.” Bình nói: “Tiếng trống chỉ là cảm giác trong tai tôi, không có cảm giác đó thì không có tiếng trống nào cả.” Mỗi bạn theo lập trường nào?', pa: [
  { t: `An: duy vật. Bình: ${CQ}.`, dung: 1, vi: 'An coi mặt trống rung là cái có trước, tai nghe được là cái có sau, nên An theo duy vật. Bình coi tiếng trống chỉ là cảm giác của chính mình, nên Bình theo duy tâm chủ quan (tr. 35, 37).' },
  { t: `An: duy vật. Bình: ${KQ}.`, vi: 'Bạn nhầm hai phái duy tâm. Duy tâm khách quan nói tới một tinh thần ở ngoài con người, còn Bình nói tới cảm giác của chính Bình (tr. 37).' },
  { t: `An: ${CQ}. Bình: duy vật.`, vi: 'Bạn xếp ngược hai bạn. An lấy vật là mặt trống để giải thích cảm giác, còn Bình lấy cảm giác để giải thích tiếng trống (tr. 35).' },
  { t: 'Cả hai: duy vật.', vi: 'Hai bạn cùng nói về tiếng trống, nhưng Bình cho rằng không có cảm giác thì không có tiếng trống. Như vậy Bình coi ý thức có trước (tr. 35).' },
  { t: `Cả hai: ${CQ}.`, vi: 'Hai bạn cùng nhắc tới tai nghe, nhưng An coi cảm giác là cái có sau. Nhắc tới cảm giác chưa phải là duy tâm, coi cảm giác có trước mới là duy tâm (tr. 35).' }] };
})();
