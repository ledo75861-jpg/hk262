(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 300;
/* Hình 2.1: cây chỉ là cảm giác của người đang cảm nhận. c: cảm giác, a: cây */
const chuQuan = { so: '2.1', chuThich: 'Cây xoài theo chủ nghĩa duy tâm chủ quan.', khung: [0, 0, 600, 340], p0: { m: 1, c: 1, t: 0, a: 0 },
  ve(b, p) {
    sp.dat(b, 30, 570, Y); sp.nguoi(b, 100, Y, .9, p.m); sp.cham(b, 126, 160, 158, 138, p.c); sp.bong(b, 232, 82, 68, p.c, 0);
    ['màu xanh', 'vị ngọt', 'vỏ ráp'].forEach((t, i) => b.chu(232, 62 + i * 28, t, { ...giua, c: 'n', o: p.c }));
    b.ten(340, 110, 340 + 52 * p.t, 110 + 32 * p.t, 'ink', 5, 20, p.t > .02 ? p.c : 0); sp.cay(b, 470, Y, 1.15, p.a * p.c, 0, 1);
    b.chu(470, 330, 'cây chỉ là các cảm giác', { ...giua, c: 'n', o: p.a * p.c });
  },
  canh: [
    { ten: 'Khi có cảm giác', chu: 'Mắt thấy màu xanh, lưỡi nếm vị ngọt, tay sờ vỏ ráp. Nhà duy tâm chủ quan nói cây xoài chỉ là {n:các cảm giác} đó gộp lại.', buoc: [[700, { t: 1 }], [800, { a: 1 }]] },
    { ten: 'Khi không còn cảm giác', chu: 'Không còn ai cảm thấy gì thì cây xoài cũng không còn.', buoc: [[300, { m: 0 }], [1000, { c: 0 }]] }] };
/* Hình 2.2: tinh thần khách quan sinh ra cây, không cần có người */
const khachQuan = { so: '2.2', chuThich: 'Cây xoài theo chủ nghĩa duy tâm khách quan.', khung: [0, 0, 600, 340], p0: { t: 0, a: 0, ng: 0, m: 1 },
  ve(b, p) {
    sp.dat(b, 30, 570, Y); sp.bong(b, 280, 70, 54, 1, 1, 1); b.chu(280, 156, 'Ý niệm về cây', { ...giua, c: 'n' });
    b.ten(362, 106, 362 + 42 * p.t, 106 + 34 * p.t, 'ink', 5, 20, p.t > .02 ? 1 : 0); sp.cay(b, 470, Y, 1.15, p.a, 1); sp.nguoi(b, 100, Y, .9, p.m, p.ng);
  },
  canh: [
    { ten: 'Khi chưa có con người', chu: 'Nhà duy tâm khách quan nói đã có sẵn một {n:ý niệm về cây}, không nằm trong đầu ai. Ý niệm đó sinh ra {c:cây xoài}.', buoc: [[700, { t: 1 }], [800, { a: 1 }]] },
    { ten: 'Khi có người rồi nhắm mắt lại', chu: '{c:Cây xoài} vẫn còn, vì cây do ý niệm sinh ra chứ không do cảm giác của người này.', buoc: [[700, { ng: 1 }], [400, { m: 0 }]] }] };
/* Chỗ dễ nhầm: tinh thần khách quan vẫn là tinh thần */
const nham = sai => b => {
  sp.dat(b, 20, 320, 206); sp.nguoi(b, 62, 206, .6); sp.cay(b, 268, 206, .62, 1, 1); b.ten(206, 92, 240, 122, 'ink', 4, 17);
  sp.bong(b, 150, 62, 42, 1, 1, 1, sai); b.chu(216, 34, sai ? 'Vật chất' : 'Tinh thần', { c: sai ? 'p' : 'n' });
};
const CQ = 'duy tâm chủ quan', KQ = 'duy tâm khách quan';
HK.bai['sp1031-c1-b4'] = { mon: 'sp1031', ten: 'Hai phái của chủ nghĩa duy tâm', phut: 6, moi: ['chủ nghĩa ' + CQ, 'chủ nghĩa ' + KQ, 'tinh thần khách quan'], khoi: [
  'Khi cả xóm đã ngủ say, không còn ai nhìn thấy hay nghĩ tới cây xoài trong sân. Lúc đó cây xoài có còn không?',
  'Nhà duy vật trả lời là còn, vì cây là vật chất, tồn tại độc lập với ý thức của con người. Nhà duy tâm cho rằng ý thức, tinh thần có trước và quyết định vật chất, nên còn phải nói rõ đó là ý thức của ai. Có hai cách trả lời, ứng với hai phái của chủ nghĩa duy tâm.',
  { h: 'Ý thức của con người có trước' }, { hinh: chuQuan },
  '**Chủ nghĩa duy tâm chủ quan** cho rằng {n:ý thức của con người} có trước. Phái này coi mọi sự vật, hiện tượng chỉ là phức hợp của những cảm giác, và không thừa nhận sự vật tồn tại khách quan. Một sự vật tồn tại **khách quan** nghĩa là sự vật đó tồn tại dù con người có biết tới hay không.',
  { h: 'Một tinh thần ở ngoài con người có trước' }, { hinh: khachQuan },
  'Một tinh thần có trước con người và tồn tại độc lập với con người gọi là {n:tinh thần khách quan}. **Chủ nghĩa duy tâm khách quan** cho rằng tinh thần khách quan có trước và sinh ra thế giới. Mỗi học thuyết gọi tinh thần đó bằng một tên, như ý niệm, tinh thần tuyệt đối, lý tính thế giới.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Ông Tư nói: “Cả xóm ngủ say thì cây xoài vẫn đứng trong sân, vì cây do lý tính thế giới sinh ra chứ không do ai trong xóm nghĩ ra.” Ông Tư theo chủ nghĩa duy vật, duy tâm chủ quan hay duy tâm khách quan?',
  { mau: [['Theo ông Tư, cái gì có trước cây xoài?', 'Lý tính thế giới', 'Ông Tư nói cây do lý tính thế giới sinh ra.'], ['Lý tính thế giới thuộc về vật chất hay tinh thần?', 'Tinh thần, nên ông Tư theo chủ nghĩa duy tâm', 'Nhà duy vật cũng nói cây vẫn còn khi cả xóm ngủ, nhưng không cho rằng cây do một tinh thần sinh ra.'], ['Tinh thần đó có phải là ý thức của con người không?', 'Không, nên ông Tư theo chủ nghĩa duy tâm khách quan', 'Cả xóm ngủ say mà cây vẫn còn, nên cây không phụ thuộc vào ý thức của người nào.']] },
  { h: 'Chỗ dễ nhầm' }, 'Người cho rằng tinh thần khách quan sinh ra cây xoài là nhà duy vật hay nhà duy tâm?',
  { doi: [{ khung: [0, 0, 340, 214], hinh: nham(0), t: 'Nhà duy tâm, vì cái có trước là tinh thần. Chữ “khách quan” chỉ cho biết tinh thần đó ở ngoài con người.' }, { khung: [0, 0, 340, 214], hinh: nham(1), t: 'Thấy chữ “khách quan” thì coi tinh thần đó là vật chất, rồi xếp vào duy vật. Tinh thần ở ngoài con người vẫn là tinh thần.' }] },
  sp.nguon('tr. 37'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b4' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Chủ nghĩa duy tâm chủ quan**', khi: ['Ý thức của con người có trước.', 'Mọi sự vật, hiện tượng chỉ là phức hợp của những cảm giác.'] }, { mon: 'sp1031', chuong: 'c1', ct: '**Chủ nghĩa duy tâm khách quan**', khi: ['Tinh thần khách quan có trước và tồn tại độc lập với con người.', 'Các tên hay gặp của tinh thần đó: ý niệm, tinh thần tuyệt đối, lý tính thế giới.'] });
/* câu cuối bài */
HK.cau['sp-c1-b4'] = { id: 'sp-c1-b4', mon: 'sp1031', loai: 'chon', ten: 'Hai bạn nói về tiếng trống',
  hoi: 'An nói: “Tiếng trống chỉ là cảm giác trong tai tôi, không có cảm giác đó thì không có tiếng trống nào cả.” Bình nói: “Ý niệm về tiếng trống có từ trước khi có con người. Nhờ ý niệm đó mới có tiếng trống, dù có ai nghe hay không.” Mỗi bạn theo lập trường nào?', pa: [
  { t: `An: ${CQ}. Bình: ${KQ}.`, dung: 1, vi: 'An coi tiếng trống chỉ là cảm giác của con người. Bình coi cái có trước là một ý niệm không phụ thuộc vào con người, tức là một tinh thần khách quan.' },
  { t: `An: ${KQ}. Bình: ${CQ}.`, vi: 'Bạn nhầm hai phái với nhau. An nói tới cảm giác của chính An, còn Bình nói tới một ý niệm có trước con người.' },
  { t: `An: ${CQ}. Bình: duy vật.`, vi: 'Bình nói tiếng trống vẫn có dù không ai nghe, giống nhà duy vật. Nhưng Bình cho rằng tiếng trống do một ý niệm sinh ra, mà ý niệm là tinh thần.' },
  { t: `Cả hai bạn: ${CQ}.`, vi: 'Hai bạn đều coi ý thức, tinh thần có trước. Nhưng ý niệm mà Bình nói tới có từ trước khi có con người, nên không phải là cảm giác của con người.' },
  { t: `An: duy vật. Bình: ${KQ}.`, vi: 'An có nhắc tới tai, nhưng An cho rằng không có cảm giác thì không có tiếng trống. Nhà duy vật thì cho rằng tiếng trống có trước cảm giác của người nghe.' }] };
})();
