(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 280;
const lienHe = { so: '7.1', chuThich: 'Cây xoài khi xét riêng và khi xét trong mối liên hệ.', khung: [0, 0, 600, 346], p0: { k: 0, l: 0, t: 0 },
  ve(b, p) {
    b.duong(`M30 ${Y}H570V320H30Z`, { f: 'vat2', c: 'none', o: p.l }); sp.dat(b, 30, 570, Y); sp.cay(b, 300, Y, 1.3, 1, 1);
    b.duong('M190 74H410V296H190Z', { c: 'ink', w: 2, da: '8 6', o: p.k }); sp.mua(b, 96, 74, 1.1, p.l); sp.nang(b, 512, 76, 24, p.l);
    b.chu(96, 160, 'mưa', { ...giua, o: p.l }).chu(512, 148, 'nắng', { ...giua, o: p.l }).chu(480, 308, 'đất', { ...giua, o: p.l });
    const m = (x1, y1, x2, y2) => b.ten(x1, y1, x1 + (x2 - x1) * p.t, y1 + (y2 - y1) * p.t, 'ink', 4, 17, p.t > .05 ? 1 : 0); m(152, 108, 206, 142); m(458, 104, 398, 138); m(270, 320, 292, 290); m(312, 290, 336, 318);
  },
  canh: [
    { ten: 'Xét riêng cây xoài', chu: 'Người xem chỉ nhìn thân, lá và trái của cây, không xét tới nắng, mưa và đất.', buoc: [[700, { k: 1 }]] },
    { ten: 'Xét cây xoài trong các mối liên hệ', chu: 'Nắng, mưa và đất ảnh hưởng tới cây. Cây cũng ảnh hưởng trở lại đất: rễ giữ đất, lá rụng làm đất tốt hơn.', buoc: [[500, { k: 0 }], [700, { l: 1 }], [900, { t: 1 }]] }] };
const XX = [70, 190, 352, 520], vanDong = { so: '7.2', chuThich: 'Cây xoài ở một thời điểm và trong cả quá trình.', khung: [0, 0, 600, 300], p0: { a: 0, b: 0, c: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, 244); sp.cay(b, XX[2], 244, 1.2, 1, 1); b.chu(XX[2], 276, 'hôm nay', giua);
    b.duong(`M${XX[0] - 15} 236C${XX[0] - 14} 222 ${XX[0] + 14} 222 ${XX[0] + 15} 236C${XX[0] + 12} 248 ${XX[0] - 12} 248 ${XX[0] - 15} 236Z`, { f: 'vat', c: 'ink', o: p.a }); sp.cay(b, XX[1], 244, .45, p.a); b.chu(XX[0], 276, 'hạt', { ...giua, o: p.a }).chu(XX[1], 276, 'cây non', { ...giua, o: p.a });
    b.duong(`M${XX[3] - 9} 244L${XX[3] - 6} 170L${XX[3] - 38} 120L${XX[3] - 3} 156L${XX[3] + 2} 104L${XX[3] + 7} 152L${XX[3] + 36} 126L${XX[3] + 7} 172L${XX[3] + 9} 244Z`, { f: 'vat', c: 'ink', o: p.c }).chu(XX[3], 276, 'cây chết', { ...giua, o: p.c });
    const m = (x1, x2, q) => b.ten(x1, 214, x1 + (x2 - x1) * q, 214, 'ink', 4, 16, q > .1 ? 1 : 0); m(96, 146, p.a); m(228, 288, p.b); m(428, 488, p.c);
  },
  canh: [
    { ten: 'Xét cây ở một thời điểm', chu: 'Người xem ghi chiều cao và số trái hôm nay, rồi coi cây lúc nào cũng như vậy.', buoc: [[400, { a: 0 }]] },
    { ten: 'Xét cả quá trình', chu: 'Cây từ hạt mọc lên, lớn dần, ra trái, rồi có ngày già và chết.', buoc: [[800, { a: 1 }], [700, { b: 1 }], [900, { c: 1 }]] }] };
const nham = sai => b => {
  sp.dat(b, 16, 324, 186); sp.cay(b, 76, 186, .9, 1, 0); b.duong('M134 66H154M134 186H154', { c: 'mut', w: 1.5 }).ten(144, 120, 144, 66, 'mut', 1.5, 9).ten(144, 120, 144, 186, 'mut', 1.5, 9).chu(154, 140, '3 m', {}); b.chu(76, 212, 'hôm nay', giua);
  if (sai) { sp.cay(b, 262, 186, .9, .5, 0); b.chu(262, 212, 'mãi mãi 3 m', { ...giua, c: 'p' }); }
};
HK.bai['sp1031-c1-b7'] = { mon: 'sp1031', ten: 'Siêu hình và biện chứng', phut: 6, moi: ['phương pháp siêu hình', 'phương pháp biện chứng'], khoi: [
  'Nhìn cây xoài trong sân lúc này, bạn thấy một cây có thân, có lá, có trái, đứng yên một chỗ. Nhưng cây đó từng là một hạt xoài, và ngày nào cũng cần nắng, mưa và đất.',
  'Muốn hiểu cây xoài thì nên xét cây như đang thấy, hay xét cả những điều không thấy ngay? Có hai phương pháp xem xét trái ngược nhau.',
  { h: 'Xét riêng hay xét trong mối liên hệ?' }, { hinh: lienHe },
  { h: 'Xét lúc đứng yên hay lúc vận động?' }, { hinh: vanDong },
  '**Phương pháp siêu hình** nhận thức sự vật ở trạng thái cô lập và đứng yên. Nếu sự vật có biến đổi thì phương pháp này cho rằng đó chỉ là biến đổi về số lượng, về bề ngoài, do nguyên nhân ở bên ngoài sự vật.',
  '**Phương pháp biện chứng** nhận thức sự vật trong các mối liên hệ, và trong trạng thái luôn vận động, biến đổi, có khuynh hướng phát triển. Sự vật biến đổi cả về lượng, như cây cao thêm, và về chất, như hạt thành cây. Phương pháp này vẫn xét nắng và mưa, nhưng tìm nguồn gốc của sự biến đổi ở ngay bên trong cây.',
  'Siêu hình và biện chứng là hai cách xem xét sự vật. Hai phương pháp này không trả lời câu hỏi vật chất hay ý thức có trước.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Cây xoài năm nay ít trái. Bác Ba nói: “Cây này vốn ít trái, năm nào cũng vậy thôi, không cần xem đất hay nước làm gì.” Bác Ba xem xét cây theo phương pháp nào?',
  { mau: [['Bác Ba có xét các mối liên hệ của cây không?', 'Không', 'Bác không xem đất và nước ảnh hưởng tới cây ra sao.'], ['Bác Ba có xét sự thay đổi của cây không?', 'Không', 'Bác lấy tình trạng năm nay làm tình trạng của mọi năm.'], ['Kết luận', 'Phương pháp siêu hình', 'Người theo phương pháp biện chứng sẽ xem đất, nước, và số trái các năm trước thay đổi thế nào.']] },
  { h: 'Chỗ dễ nhầm' }, 'Lúc đo chiều cao cây xoài, bạn coi cây đứng yên và không xét tới nắng mưa. Vậy lúc nào cũng xét cây như thế được không?',
  { doi: [{ khung: [0, 0, 340, 224], hinh: nham(0), t: 'Không. Muốn nhận thức sự vật thì trước hết cần tách riêng sự vật và xét ở một thời điểm, nên phương pháp siêu hình có ích, nhưng chỉ trong một phạm vi nhất định, như lúc đo.' }, { khung: [0, 0, 340, 224], hinh: nham(1), t: 'Dùng cách xét đó cho mọi vấn đề, rồi kết luận cây mãi mãi cao 3 m. Hiện thực luôn liên hệ và vận động, nên phương pháp siêu hình không đủ.' }] },
  sp.nguon('tr. 43 tới 46'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b7' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Phương pháp siêu hình**', khi: ['Nhận thức sự vật ở trạng thái cô lập, đứng yên.', 'Coi biến đổi chỉ là biến đổi về số lượng, về bề ngoài, do nguyên nhân bên ngoài.', 'Có tác dụng trong một phạm vi nhất định.'] }, { mon: 'sp1031', chuong: 'c1', ct: '**Phương pháp biện chứng**', khi: ['Nhận thức sự vật trong các mối liên hệ, luôn vận động, biến đổi và có khuynh hướng phát triển.', 'Biến đổi cả về lượng và chất, nguồn gốc của sự biến đổi nằm bên trong sự vật.'] });
HK.cau['sp-c1-b7'] = { id: 'sp-c1-b7', mon: 'sp1031', loai: 'chon', ten: 'Quán cà phê vắng khách',
  hoi: 'Một quán cà phê tháng này vắng khách. Nhận xét nào theo phương pháp biện chứng?', pa: [
  { t: 'Cần xem cách phục vụ của quán, con đường đang sửa và lượng khách đã thay đổi ra sao.', dung: 1, vi: 'Nhận xét này xét chính quán, xét mối liên hệ giữa quán với con đường, và xét cả sự thay đổi của lượng khách.' },
  { t: 'Quán vắng tháng này nghĩa là quán không hợp với khu này, các tháng sau cũng sẽ vắng như vậy.', vi: 'Nhận xét này lấy tình trạng của một tháng làm tình trạng mãi mãi. Đó là xét sự vật ở trạng thái đứng yên, theo phương pháp siêu hình.' },
  { t: 'Chỉ cần xem đồ uống trong quán, con đường đang sửa bên ngoài không liên quan.', vi: 'Nhận xét này tách quán ra khỏi các mối liên hệ. Đó là xét sự vật ở trạng thái cô lập, theo phương pháp siêu hình.' },
  { t: 'Chỉ cần đếm số khách tăng hay giảm, không cần xem cách phục vụ có thay đổi không.', vi: 'Nhận xét này chỉ thấy biến đổi về số lượng. Phương pháp biện chứng xét sự biến đổi cả về lượng và về chất.' },
  { t: 'Quán vắng chỉ do con đường đang sửa, không cần xem lại cách phục vụ của quán.', vi: 'Nhận xét này coi nguyên nhân của sự biến đổi chỉ nằm ở bên ngoài. Phương pháp biện chứng tìm nguồn gốc của sự biến đổi ở ngay bên trong sự vật.' }] };
})();
