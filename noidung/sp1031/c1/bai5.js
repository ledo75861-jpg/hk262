(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 300;
/* mũi tên từ trái xoài tới đầu người: bề ngoài luôn tới được, bản chất tới được hay bị chặn. t: bản chất đi tới đâu, w: bức tường */
const hai = { so: '5.1', chuThich: 'Con người biết được gì về trái xoài?', khung: [0, 0, 600, 330], p0: { a: 0, b: 0, w: 0, h: 0 },
  ve(b, p) {
    sp.dat(b, 20, 190, Y); sp.nguoi(b, 84, Y, .9); sp.cham(b, 104, 158, 122, 134); sp.bong(b, 180, 78, 66, 1, 0);
    b.chu(180, 54, 'vỏ vàng', { ...giua, c: 'n', o: p.h }).chu(180, 82, 'mùi thơm', { ...giua, c: 'n', o: p.h }).chu(180, 110, 'vì sao chín', { ...giua, c: 'n', o: p.b > .96 ? 1 : 0 });
    sp.trai(b, 500, 170, 1.35); b.chu(500, 104, 'Vẻ bề ngoài', giua).chu(500, 252, 'Bản chất', giua);
    b.ten(418, 98, 418 - 124 * p.a, 98 - 10 * p.a, 'ink', 4, 18, p.a > .02 ? 1 : 0);
    b.ten(440, 244, 440 - (p.b > .46 ? 188 * p.b : 82 * p.b / .46), 244 - 92 * p.b, 'ink', 4, 18, p.b > .02 ? 1 : 0);
    b.duong('M344 158V282', { c: 'p', w: 5, o: p.w }).chu(344, 312, 'không thể vượt qua', { ...giua, c: 'p', o: p.w });
  },
  canh: [
    { ten: 'Chỉ biết vẻ bề ngoài', chu: 'Có người cho rằng mắt và mũi chỉ cho biết màu vỏ và mùi thơm, còn {c:bản chất} của trái xoài thì con người không bao giờ biết được.', buoc: [[700, { a: 1, h: 1 }], [500, { w: 1 }], [900, { b: .4 }]] },
    { ten: 'Biết được cả bản chất', chu: 'Người khác cho rằng con người bắt đầu từ vẻ bề ngoài, rồi đi sâu dần tới {c:bản chất}, chẳng hạn hiểu được vì sao xoài chín.', buoc: [[600, { w: 0 }], [1200, { b: 1 }]] }] };
/* thùng xoài: ch chuối, ong vòi khí, k khí, v xoài vàng */
const KHI = [[210, 120], [260, 92], [320, 112], [380, 88], [430, 122], [285, 140], [355, 142]];
const thung = { so: '5.2', chuThich: 'Làm cho xoài chín khi đã biết nguyên nhân.', khung: [0, 0, 600, 300], p0: { ch: 1, ong: 0, k: 0, v: 0 },
  ve(b, p) {
    b.duong('M110 60H490V250H110Z', { f: 'vat2', c: 'ink' }); sp.chuoi(b, 180, 220, 1, p.ch); sp.chuoi(b, 180, 200, 1, p.ch);
    b.duong('M20 92H132V104H20Z', { f: 'vat', c: 'ink', o: p.ong }); [[290, 212], [420, 212]].forEach(([x, y]) => sp.trai(b, x, y, .95, p.v));
    KHI.forEach(([x, y]) => b.tron(x, y, 7, { f: 'et', c: 'e', o: p.k })); b.chu(320, 44, 'Khí etylen', { ...giua, c: 'e', o: p.k }).chu(180, 280, 'Chuối chín', { ...giua, o: p.ch }).chu(355, 280, 'Xoài', giua);
  },
  canh: [
    { ten: 'Tìm ra nguyên nhân', chu: 'Chuối chín tỏa ra khí etylen, và khí này làm những trái xoài bên cạnh cũng chín.', buoc: [[1100, { k: 1 }], [1200, { v: 1 }]] },
    { ten: 'Tự làm cho xoài chín', chu: 'Biết nguyên nhân rồi, người bán bơm khí etylen vào kho xoài xanh thì xoài chín đúng ngày cần bán.', buoc: [[500, { ch: 0, k: 0, v: 0 }], [500, { ong: 1 }], [900, { k: 1 }], [1000, { v: 1 }]] }] };
const nham = sai => b => {
  sp.bong(b, 78, 76, 50, 1, 0); b.chu(78, 82, 'hiểu biết', { ...giua, c: 'n' }); sp.trai(b, 276, 130, .9); b.chu(276, 190, 'Bản chất', giua);
  b.ten(218, 124, sai ? 196 : 172, sai ? 116 : 108, 'ink', 4, 17); if (sai) b.duong('M182 66V166', { c: 'p', w: 5 }); else b.duong('M162 104L136 94', { c: 'ink', w: 2, da: '4 6' });
  b.chu(sai ? 210 : 150, sai ? 50 : 156, sai ? 'không thể biết' : 'chưa biết', { ...giua, c: sai ? 'p' : 'ink' });
};
HK.bai['sp1031-c1-b5'] = { mon: 'sp1031', ten: 'Khả tri và bất khả tri', phut: 6, moi: ['mặt thứ hai', 'thuyết bất khả tri', 'vật tự nó', 'thuyết khả tri'], khoi: [
  'Bỏ vài trái chuối chín vào thùng xoài xanh rồi đậy kín, vài hôm sau xoài cũng chín. Mở thùng ra, bạn thấy vỏ xoài đã vàng và ngửi thấy mùi thơm, nhưng chưa biết vì sao xoài chín.',
  'Màu vỏ và mùi thơm là vẻ bề ngoài. Nguyên nhân bên trong làm xoài chín thì thuộc về {c:bản chất}. Con người có thể hiểu được bản chất của sự vật, hay chỉ biết vẻ bề ngoài? Câu hỏi này là **mặt thứ hai** của vấn đề cơ bản của triết học: con người có khả năng nhận thức được thế giới hay không?', { hinh: hai },
  '**Thuyết bất khả tri** cho rằng về nguyên tắc, con người không thể hiểu được bản chất của sự vật. Theo Kant, một đại biểu của thuyết này, con người chỉ biết sự vật hiện ra với mình ra sao. Bản thân sự vật thì không biết được, và Kant gọi đó là **vật tự nó**.',
  '**Thuyết khả tri** khẳng định rằng về nguyên tắc, con người có thể hiểu được bản chất của sự vật. Hầu hết các nhà triết học, cả duy vật và duy tâm, đều theo thuyết này.',
  { h: 'Vì sao Ăngghen bác bỏ “vật tự nó”?' }, { hinh: thung },
  'Theo Ăngghen, khi con người tự làm ra được một hiện tượng từ những điều kiện của hiện tượng đó thì hiểu biết của con người là đúng. Khi đó không thể nói rằng bản chất của hiện tượng là “vật tự nó” nữa.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Một người nói: “Nghiên cứu bao lâu thì con người cũng chỉ biết màu, mùi và vị của trái xoài. Trái xoài thật sự là gì thì không ai biết được.” Người này theo thuyết khả tri hay bất khả tri?',
  { mau: [['Theo người này, con người biết được gì?', 'Vẻ bề ngoài của trái xoài', 'Màu, mùi và vị là những gì giác quan thu nhận được.'], ['Theo người này, con người có thể hiểu được bản chất không?', 'Không thể', 'Người này nói nghiên cứu bao lâu thì cũng không biết được.'], ['Kết luận', 'Thuyết bất khả tri', 'Câu nói này chưa cho biết người nói là nhà duy vật hay duy tâm, vì đó là mặt thứ nhất.']] },
  { h: 'Chỗ dễ nhầm' }, 'Người trồng xoài nói: “Tôi chưa biết vì sao năm nay cây ít trái.” Câu này có theo thuyết bất khả tri không?',
  { doi: [{ khung: [0, 0, 340, 204], hinh: nham(0), t: 'Không. Người này chưa biết, và có thể tìm hiểu tiếp để biết. Theo thuyết khả tri, nhận thức là quá trình không ngừng đi sâu vào bản chất của sự vật.' }, { khung: [0, 0, 340, 204], hinh: nham(1), t: 'Coi “chưa biết” cũng là “không thể biết”. Thuyết bất khả tri nói rằng dù tìm hiểu bao nhiêu, con người cũng không hiểu được bản chất.' }] },
  sp.nguon('tr. 35, 39 tới 43'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b5' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Thuyết khả tri**', khi: ['Về nguyên tắc, con người có thể hiểu được bản chất của sự vật.', 'Trả lời “có” cho mặt thứ hai: con người có khả năng nhận thức được thế giới hay không?'] }, { mon: 'sp1031', chuong: 'c1', ct: '**Thuyết bất khả tri**', khi: ['Về nguyên tắc, con người không thể hiểu được bản chất của sự vật, chỉ biết hình thức bề ngoài.', 'Kant gọi phần không thể biết là “vật tự nó”.'] });
HK.cau['sp-c1-b5'] = { id: 'sp-c1-b5', mon: 'sp1031', loai: 'chon', ten: 'Hai bạn nói về một căn bệnh lạ',
  hoi: 'Một căn bệnh mới xuất hiện, bác sĩ mới ghi được các triệu chứng. An nói: “Hôm nay chưa ai hiểu căn bệnh này, nhưng nghiên cứu tiếp thì sẽ tìm ra nguyên nhân.” Bình nói: “Nghiên cứu tới đâu thì chúng ta cũng chỉ thấy triệu chứng, bản chất của bệnh không ai nắm được.” Mỗi bạn theo thuyết nào?', pa: [
  { t: 'An: khả tri. Bình: bất khả tri.', dung: 1, vi: 'An cho rằng con người có thể hiểu được bản chất của bệnh, chỉ là hôm nay chưa biết. Bình cho rằng con người không thể hiểu được bản chất đó.' },
  { t: 'An: bất khả tri. Bình: khả tri.', vi: 'Bạn xếp ngược hai bạn. An tin rằng sẽ tìm ra nguyên nhân, còn Bình nói không ai nắm được bản chất của bệnh.' },
  { t: 'Cả hai bạn đều theo thuyết bất khả tri.', vi: 'Bạn coi “chưa biết” cũng là “không thể biết”. An chỉ nói hôm nay chưa ai hiểu căn bệnh, và tin rằng sau này sẽ hiểu.' },
  { t: 'Cả hai bạn đều theo thuyết khả tri.', vi: 'Bình thừa nhận con người thấy được triệu chứng, nhưng triệu chứng chỉ là bề ngoài. Bình phủ nhận khả năng hiểu được bản chất.' },
  { t: 'An: duy vật. Bình: duy tâm.', vi: 'Bạn nhầm mặt thứ hai với mặt thứ nhất. Hai bạn nói về khả năng nhận thức của con người, không nói vật chất hay ý thức có trước.' }] };
})();
