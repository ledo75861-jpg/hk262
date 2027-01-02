(() => {
const sp = HK.sp, giua = { a: 'giua' };
/* nguyên tử tâm (x, y) bán kính r; m: vỏ cứng mở ra thành đám mây có hạt nhân và điện tử */
const nt = (b, x, y, r, m, o = 1) => {
  b.tron(x, y, r, { f: 'vat', c: 'ink', o: o * (1 - m) }).tron(x, y, r, { f: 'vat2', c: 'ink', o: o * m }); b.tron(x, y, r * .2, { f: 'vat', c: 'ink', o: o * m });
  [[-.55, -.4], [.6, -.25], [.1, .68]].forEach(([dx, dy]) => b.tron(x + dx * r, y + dy * r, r * .09, { f: 'et', c: 'e', o: o * m }));
};
const khung = { so: '15.1', chuThich: 'Nguyên tử, trước và sau khi tìm ra điện tử.', khung: [0, 0, 600, 300], p0: { m: 0, h: 0 },
  ve(b, p) {
    const x = 300 - 190 * p.h; nt(b, x, 128, 84, p.m); sp.dong(b, x, 246, ['không chia', 'được nữa'], { o: 1 - p.m }); b.chu(x, 246, 'có điện tử', { ...giua, c: 'e', o: p.m }).chu(x, 272, 'bên trong', { ...giua, c: 'e', o: p.m });
    b.ten(212, 104, 212 + 52 * p.h, 86, 'ink', 4, 16, p.h > .3 ? 1 : 0).ten(212, 152, 212 + 52 * p.h, 184, 'ink', 4, 16, p.h > .3 ? 1 : 0);
    sp.hop(b, 430, 78, 308, 84, 'nt', 'n', p.h); sp.dong(b, 430, 72, ['Makhơ:', 'vật chất không còn nữa'], { c: 'n', o: p.h }); sp.hop(b, 430, 200, 308, 84, 'ct', 'c', p.h); sp.dong(b, 430, 194, ['Lênin:', 'chỉ hiểu biết cũ bị bác bỏ'], { c: 'c', o: p.h });
  },
  canh: [
    { ten: 'Quan niệm cũ', chu: 'Các nhà duy vật siêu hình coi nguyên tử là hạt nhỏ nhất, không thể phân chia, và coi vật chất gồm những hạt như vậy.', buoc: [[300, { m: 0 }]] },
    { ten: 'Năm 1897, tìm ra điện tử', chu: 'Phát minh này bác bỏ quan niệm cũ: nguyên tử có các phần bên trong, nên có thể bị phân chia.', buoc: [[1200, { m: 1 }]] },
    { ten: 'Hai cách kết luận', chu: 'Makhơ và nhiều người theo chủ nghĩa duy tâm cho rằng nguyên tử bị phân chia thì vật chất không còn nữa, chỉ còn cảm giác của con người. Theo Lênin, điện tử vẫn tồn tại bên ngoài ý thức, nên vẫn là vật chất.', buoc: [[1200, { h: 1 }]] }] };
const nham = sai => b => { nt(b, 84, 78, 56, 1); b.ten(150, 78, 186, 78, sai ? 'p' : 'ink', 4, 16); sp.hop(b, 262, 78, 138, 84, sai ? 'nt' : 'ct', sai ? 'n' : 'c'); sp.dong(b, 262, 72, sai ? ['chỉ còn', 'cảm giác'] : ['vẫn là', 'vật chất'], { c: sai ? 'n' : 'c' }); };
HK.bai['sp1031-c1-b15'] = { mon: 'sp1031', ten: 'Lênin và cuộc khủng hoảng vật lý', phut: 6, moi: ['cuộc khủng hoảng vật lý', 'chủ nghĩa Makhơ'], khoi: [
  'Trong một thời gian dài, người ta tin rằng cứ chia nhỏ một vật mãi thì sẽ gặp nguyên tử, và không chia tiếp được nữa. Năm 1897, các nhà vật lý tìm ra điện tử, một hạt nằm bên trong nguyên tử.',
  'Nếu nguyên tử không phải là hạt cuối cùng thì chủ nghĩa duy vật có còn đúng không?', { hinh: khung },
  'Nhiều nhà khoa học lúc đó hoang mang, nghi ngờ chủ nghĩa duy vật, rồi ngả sang chủ nghĩa duy tâm. Đó là **cuộc khủng hoảng vật lý** cuối thế kỷ XIX, đầu thế kỷ XX. **Chủ nghĩa Makhơ**, còn gọi là chủ nghĩa kinh nghiệm phê phán, lợi dụng tình hình này để chống chủ nghĩa duy vật biện chứng.',
  'Năm 1908, Lênin viết tác phẩm Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán. Theo Lênin, muốn ra khỏi khủng hoảng thì cần thay chủ nghĩa duy vật siêu hình bằng chủ nghĩa duy vật biện chứng. Cũng trong tác phẩm này, Lênin đưa ra định nghĩa kinh điển về vật chất: vật chất là thực tại khách quan, tồn tại không lệ thuộc vào cảm giác. Định nghĩa này không gắn vật chất với một loại hạt nào, nên khi khoa học tìm ra hạt mới thì định nghĩa vẫn đúng.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Một người nói: “Khoa học tìm ra điều mới thì điều cũ sai, mà điều cũ là của chủ nghĩa duy vật, nên chủ nghĩa duy vật sai.” Người này nhầm ở đâu?',
  { mau: [['Phát minh bác bỏ điều gì?', 'Quan niệm coi nguyên tử là hạt nhỏ nhất', 'Điện tử nhỏ hơn và nằm trong nguyên tử.'], ['Quan niệm đó thuộc hình thức duy vật nào?', 'Chủ nghĩa duy vật siêu hình', 'Hình thức này coi vật chất gồm những hạt không biến đổi.'], ['Người này nhầm ở đâu?', 'Lấy một hình thức thay cho cả chủ nghĩa duy vật', 'Chủ nghĩa duy vật biện chứng không coi nguyên tử là hạt cuối cùng, nên không bị phát minh này bác bỏ.']] },
  { h: 'Chỗ dễ nhầm' }, 'Nguyên tử bị chia nhỏ thì vật chất có mất đi không?',
  { doi: [{ khung: [0, 0, 340, 156], hinh: nham(0), t: 'Không. Các hạt bên trong nguyên tử vẫn tồn tại, dù con người có cảm thấy hay không, nên vẫn là vật chất.' }, { khung: [0, 0, 340, 156], hinh: nham(1), t: 'Coi vật chất chính là nguyên tử, nên thấy nguyên tử bị phân chia thì cho rằng vật chất biến mất.' }] },
  sp.nguon('tr. 80, 84, 85, 122 tới 124, 128'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b15' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán** (Lênin, 1908)', khi: ['Phê phán chủ nghĩa Makhơ, đưa ra định nghĩa kinh điển về vật chất.', 'Lối thoát cho khủng hoảng vật lý: thay chủ nghĩa duy vật siêu hình bằng chủ nghĩa duy vật biện chứng.'] }, { mon: 'sp1031', chuong: 'c1', ct: '**Bút ký triết học** (Lênin, 1914 - 1916)', khi: ['Bổ sung và phát triển phép biện chứng duy vật.'] });
HK.cau['sp-c1-b15'] = { id: 'sp-c1-b15', mon: 'sp1031', loai: 'chon', ten: 'Hạt mới trong phòng thí nghiệm',
  hoi: 'Giả sử các nhà khoa học tìm ra những hạt nhỏ hơn cả điện tử. Kết luận nào theo đúng cách nghĩ của Lênin?', pa: [
  { t: 'Hạt mới vẫn là vật chất, còn hiểu biết cũ về điện tử thì cần sửa.', dung: 1, vi: 'Hạt mới tồn tại không lệ thuộc vào cảm giác của con người, nên vẫn là vật chất. Phát minh chỉ làm thay đổi hiểu biết của con người về vật chất.' },
  { t: 'Điện tử bị chia nhỏ thì vật chất mất đi, chỉ còn lại cảm giác của con người.', vi: 'Đây là cách kết luận của người theo chủ nghĩa Makhơ. Hạt nhỏ hơn vẫn tồn tại bên ngoài ý thức của con người.' },
  { t: 'Chủ nghĩa duy vật nào cũng sai, vì đều coi có một hạt nhỏ nhất.', vi: 'Coi có hạt nhỏ nhất không phân chia được là quan niệm của chủ nghĩa duy vật siêu hình. Chủ nghĩa duy vật biện chứng không cho là như vậy.' },
  { t: 'Hạt mới tìm ra chắc chắn là hạt nhỏ nhất, không thể phân chia tiếp.', vi: 'Đây lại là cách nghĩ siêu hình, chỉ thay nguyên tử bằng một hạt khác. Lênin cho rằng ngay cả điện tử cũng vô cùng tận.' },
  { t: 'Không thể biết hạt mới có thật hay không, vì mắt thường không thấy được.', vi: 'Đây là cách nghĩ của thuyết bất khả tri. Lênin cho rằng con người hiểu được sự vật bên ngoài ý thức, và hiểu biết đó ngày càng sâu hơn.' }] };
})();
