(() => {
const sp = HK.sp, giua = { a: 'giua' };
/* Trên: bàn tay, cây xoài và ý muốn. Dưới: bản nguyên. v, t: có bản nguyên vật chất, tinh thần; vv, vt, tv, tt: mũi tên từ bản nguyên nào tới đâu */
const o = (b, x, y, t, c, q, w = 134) => { b.duong(`M${x - w / 2} ${y - 24}h${w}v48h${-w}Z`, { f: c + 't', c, o: q }); b.chu(x, y + 7, t, { ...giua, c, o: q }); };
const ten = (b, x1, y1, x2, y2, p, w = 5, h = 20) => b.ten(x1, y1, x1 + (x2 - x1) * p, y1 + (y2 - y1) * p, 'ink', w, h, p > .05 ? 1 : 0);
const nguon = { so: '6.1', chuThich: 'Ba cách trả lời về nguồn gốc của bàn tay, cây xoài và ý muốn.', khung: [0, 0, 600, 346], p0: { v: 0, t: 0, vv: 0, vt: 0, tv: 0, tt: 0 },
  ve(b, p) {
    sp.dat(b, 50, 290, 168); sp.cay(b, 226, 168, 1, 1, 1); sp.nguoi(b, 104, 168, .78); b.duong('M118 110L164 84', { c: 'ink', w: 7 }).duong('M118 110L164 84', { c: 'vat', w: 4 });
    sp.bong(b, 450, 92, 58, 1, 0); b.chu(450, 90, 'muốn', { ...giua, c: 'n' }).chu(450, 116, 'ăn xoài', { ...giua, c: 'n' });
    o(b, 170, 314, 'Vật chất', 'c', p.v); o(b, 450, 314, 'Tinh thần', 'n', p.t);
    ten(b, 170, 280, 170, 188, p.vv); ten(b, 228, 282, 392, 168, p.vt); ten(b, 392, 282, 228, 188, p.tv); ten(b, 450, 280, 450, 166, p.tt);
  },
  canh: [
    { ten: 'Chỉ có vật chất là nguồn gốc', chu: 'Theo cách thứ nhất, {c:vật chất} sinh ra cây xoài và cơ thể bạn. {n:Ý muốn} ăn xoài do bộ não sinh ra, nên xét tới cùng cũng từ vật chất mà có.', buoc: [[500, { v: 1 }], [800, { vv: 1 }], [800, { vt: 1 }]] },
    { ten: 'Chỉ có tinh thần là nguồn gốc', chu: 'Theo cách thứ hai, {n:tinh thần} sinh ra ý muốn, và sinh ra cả {c:cơ thể} lẫn {c:cây xoài}.', buoc: [[500, { v: 0, vv: 0, vt: 0 }], [500, { t: 1 }], [800, { tt: 1 }], [800, { tv: 1 }]] },
    { ten: 'Có hai nguồn gốc', chu: 'Theo cách thứ ba, {c:vật chất} sinh ra cơ thể và cây xoài. {n:Tinh thần} sinh ra ý muốn. Không bên nào sinh ra bên nào.', buoc: [[500, { tv: 0 }], [500, { v: 1 }], [800, { vv: 1 }]] }] };
const nham = sai => b => {
  o(b, 82, 176, 'Não', 'c', 1, 110); sp.bong(b, 246, 60, 44, 1, 0); b.chu(246, 66, 'ý muốn', { ...giua, c: 'n' });
  if (sai) { o(b, 246, 176, 'Tinh thần', 'n', 1, 120); b.ten(246, 146, 246, 116, 'p', 5, 18); } else b.ten(124, 146, 186, 100, 'ink', 5, 18);
};
HK.bai['sp1031-c1-b6'] = { mon: 'sp1031', ten: 'Nhất nguyên và nhị nguyên', phut: 6, moi: ['bản nguyên', 'nhất nguyên luận', 'nhị nguyên luận'], khoi: [
  'Thấy trái xoài chín trên cây, bạn muốn ăn, rồi tay bạn với lên hái trái.',
  'Ý muốn ăn xoài thuộc về {n:ý thức, tinh thần}. Bàn tay và cây xoài thuộc về {c:vật chất}. Giữa vật chất và tinh thần, một bên sinh ra bên còn lại, hay mỗi bên đều có từ đầu?',
  'Nguồn gốc của thế giới, cái quyết định sự vận động của thế giới, gọi là **bản nguyên**. Câu hỏi trên trở thành: thế giới có một bản nguyên hay hai bản nguyên?', { hinh: nguon },
  '**Nhất nguyên luận** chỉ thừa nhận một trong hai, vật chất hoặc tinh thần, là bản nguyên của thế giới. Thuyết chỉ nhận vật chất là bản nguyên gọi là nhất nguyên luận duy vật. Thuyết chỉ nhận tinh thần là bản nguyên gọi là nhất nguyên luận duy tâm.',
  '**Nhị nguyên luận** xem vật chất và tinh thần là hai bản nguyên của thế giới, không bên nào sinh ra bên nào. Đại biểu điển hình là Descartes.',
  { h: 'Nhị nguyên luận đứng về phía nào?' },
  'Khi giải thích bàn tay, người theo nhị nguyên luận là người duy vật. Khi giải thích ý muốn, người đó lại là người duy tâm. Xét đến cùng, nhị nguyên luận thuộc về chủ nghĩa duy tâm, vì không thừa nhận rằng tinh thần do vật chất sinh ra.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Một người nói: “Bàn tay hái xoài do vật chất tạo thành. Ý muốn hái xoài là của linh hồn. Linh hồn và vật chất đều có từ đầu, không bên nào sinh ra bên nào.” Người này theo thuyết nào?',
  { mau: [['Bàn tay từ đâu mà có?', 'Từ vật chất', 'Người này nói bàn tay do vật chất tạo thành.'], ['Ý muốn từ đâu mà có?', 'Từ linh hồn, tức là tinh thần', 'Linh hồn không phải là một vật như bàn tay hay trái xoài.'], ['Có mấy bản nguyên?', 'Hai, nên là nhị nguyên luận', 'Linh hồn và vật chất không sinh ra nhau, nên mỗi bên là một bản nguyên.']] },
  { h: 'Chỗ dễ nhầm' }, 'Câu “Não sinh ra ý muốn hái xoài” nhắc tới cả não và ý muốn. Câu này theo nhất nguyên luận hay nhị nguyên luận?',
  { doi: [{ khung: [0, 0, 340, 214], hinh: nham(0), t: 'Nhất nguyên luận duy vật. Ý muốn do não sinh ra, nên nguồn gốc chỉ có một, là vật chất.' }, { khung: [0, 0, 340, 214], hinh: nham(1), t: 'Thấy câu nói nhắc tới cả vật chất và tinh thần thì cho là nhị nguyên luận. Cần đếm số bản nguyên, không đếm số thứ được nhắc tới.' }] },
  sp.nguon('tr. 38, 39'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b6' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Nhất nguyên luận**', khi: ['Chỉ thừa nhận vật chất hoặc tinh thần là bản nguyên của thế giới.', 'Gồm nhất nguyên luận duy vật và nhất nguyên luận duy tâm.'] }, { mon: 'sp1031', chuong: 'c1', ct: '**Nhị nguyên luận**', khi: ['Xem vật chất và tinh thần là hai bản nguyên, cùng quyết định nguồn gốc và sự vận động của thế giới. Điển hình là Descartes.', 'Xét đến cùng thuộc về chủ nghĩa duy tâm.'] });
HK.cau['sp-c1-b6'] = { id: 'sp-c1-b6', mon: 'sp1031', loai: 'chon', ten: 'Hai bạn nói về cơn đau răng',
  hoi: 'An nói: “Răng sâu làm tôi đau. Cảm giác đau do răng, dây thần kinh và não sinh ra.” Bình nói: “Răng sâu là chuyện của cơ thể, còn cảm giác đau là chuyện của tâm hồn. Cơ thể không sinh ra tâm hồn, tâm hồn cũng không sinh ra cơ thể.” Mỗi bạn theo thuyết nào?', pa: [
  { t: 'An: nhất nguyên luận duy vật. Bình: nhị nguyên luận.', dung: 1, vi: 'An cho rằng cảm giác đau do cơ thể sinh ra, nên chỉ có một bản nguyên là vật chất. Bình cho rằng cơ thể và tâm hồn không sinh ra nhau, nên có hai bản nguyên.' },
  { t: 'An: nhị nguyên luận. Bình: nhất nguyên luận duy tâm.', vi: 'Bạn đếm số thứ An nhắc tới. An nhắc tới cả răng và cảm giác đau, nhưng chỉ coi cơ thể là nguồn gốc. Bình thì cho rằng cơ thể và tâm hồn không sinh ra nhau, nên có hai nguồn gốc.' },
  { t: 'An: nhất nguyên luận duy vật. Bình: nhất nguyên luận duy tâm.', vi: 'Bình có nói tới tâm hồn, nhưng cho rằng tâm hồn không sinh ra cơ thể. Như vậy mỗi bên có một nguồn gốc riêng.' },
  { t: 'An: nhất nguyên luận duy tâm. Bình: nhị nguyên luận.', vi: 'An nói về cảm giác, nhưng cho rằng cảm giác do răng, dây thần kinh và não sinh ra. Nguồn gốc mà An nhận là vật chất.' },
  { t: 'Cả hai bạn: nhị nguyên luận.', vi: 'Hai bạn cùng nhắc tới cơ thể và cảm giác, nhưng An cho rằng cơ thể sinh ra cảm giác. Như vậy An chỉ thừa nhận một bản nguyên.' }] };
})();
