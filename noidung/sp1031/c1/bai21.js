(() => {
const sp = HK.sp, giua = { a: 'giua' };
const hai = { so: '21.1', chuThich: 'Hai cách trả lời cho câu hỏi “vì sao cây con giống cây mẹ?”.', khung: [0, 0, 600, 300], p0: { a: 0, b: 0, g: 0 },
  ve(b, p) {
    const o = (x, y, ds, F, c, v) => { sp.hop(b, x, y, 200, 76, F, c, v); sp.dong(b, x, ds.length > 1 ? y - 6 : y + 7, ds, { c, o: v }); };
    b.chu(130, 32, 'Tôn giáo', { ...giua, dam: 1, o: p.a }).chu(470, 32, 'Khoa học, triết học', { ...giua, dam: 1, o: p.b });
    o(130, 92, ['tín điều'], 'nt', 'n', p.a); o(130, 226, ['“Chúa tạo ra', 'như vậy”'], 'nt', 'n', p.a); if (p.a > .2) b.ten(130, 136, 130, 136 + 44 * p.a, 'ink', 4, 16);
    o(470, 92, ['quan sát,', 'đếm, tính'], 'ct', 'c', p.b); o(470, 226, ['quy luật', 'di truyền'], 'ct', 'c', p.b); if (p.b > .2) b.ten(470, 136, 470, 136 + 44 * p.b, 'ink', 4, 16);
    if (p.g > .1) b.ten(238, 159, 238 + 124 * p.g, 159, 'p', 5, 18); b.chu(300, 146, 'chi phối', { ...giua, c: 'p', o: p.g });
  },
  canh: [
    { ten: 'Dựa vào tín điều', chu: 'Người trả lời tin câu này là đúng, không đòi chứng minh. Thế giới quan tôn giáo coi tín ngưỡng cao hơn lý trí.', buoc: [[900, { a: 1 }]] },
    { ten: 'Dựa vào lý trí', chu: 'Người khác trồng đậu và đếm lại thì kiểm tra được kết quả. Triết học cũng dùng lý trí: lập luận chặt chẽ từ những gì con người đã biết.', buoc: [[900, { b: 1 }]] },
    { ten: 'Tây Âu thời trung cổ', chu: 'Có thời quyền lực của Giáo hội bao trùm đời sống xã hội. Khi đó triết học cũng chỉ được bàn theo tín điều.', buoc: [[900, { g: 1 }]] }] };
const nham = sai => b => { sp.hop(b, 84, 44, 148, 52, 'nt', 'n'); b.chu(84, 51, 'tín điều', { ...giua, c: 'n' }); sp.hop(b, 84, 124, 148, 52, 'ct', 'c'); b.chu(84, 131, 'số đo', { ...giua, c: 'c' }); sp.hop(b, 268, 84, 128, 62, 'vat2', 'ink'); b.chu(268, 91, 'phát minh', giua); sai ? b.ten(164, 52, 198, 68, 'p', 4, 16) : b.ten(164, 116, 198, 100, 'ink', 4, 16); };
HK.bai['sp1031-c1-b21'] = { mon: 'sp1031', ten: 'Triết học và tôn giáo', phut: 5, moi: ['tín điều', 'triết học kinh viện', 'nữ tì của thần học'], khoi: [
  'Mendel là một tu sĩ. Trong vườn tu viện, Mendel trồng hàng nghìn cây đậu, đếm số hạt từng loại, rồi tìm ra quy luật di truyền.',
  'Quy luật di truyền có được nhờ niềm tin tôn giáo của Mendel, hay nhờ việc trồng và đếm đậu?', { hinh: hai },
  '**Tín điều** là điều mà người theo một tôn giáo tin là đúng, không đòi chứng minh. Khoa học thì chỉ nhận những điều kiểm tra lại được, nên không lấy tín điều làm căn cứ.',
  'Ở Hy Lạp cổ đại, triết học tự nhiên từng phát triển rực rỡ. Tới thời trung cổ, ở Tây Âu, **triết học kinh viện** thay cho triết học tự nhiên, và chỉ bàn về những chủ đề như niềm tin tôn giáo, thiên đường. Thần học là môn bàn về Chúa và các tín điều. Triết học thời đó chỉ làm việc bảo vệ thần học, nên bị gọi là **nữ tì của thần học**, tức là người hầu của thần học.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Một người nói: “Mendel là tu sĩ, vậy quy luật di truyền có được là nhờ niềm tin tôn giáo.” Người này nói đúng không?',
  { mau: [['Mendel rút ra quy luật từ đâu?', 'Từ số hạt đậu đã đếm', 'Người khác trồng đậu và đếm lại thì cũng ra quy luật đó.'], ['Trong các bước đó có bước nào dựa vào tín điều không?', 'Không', 'Mendel không lấy câu nào trong sách kinh làm căn cứ.'], ['Kết luận', 'Người này nói sai', 'Muốn giải thích một phát minh thì cần tìm nguyên nhân ở ngoài các tín điều.']] },
  { h: 'Chỗ dễ nhầm' }, 'Khoa học không lấy tín điều làm căn cứ. Vậy người theo đạo có làm khoa học được không?',
  { doi: [{ khung: [0, 0, 340, 168], hinh: nham(0), t: 'Được. Có không ít nhà khoa học theo đạo mà vẫn có phát minh, vì khi nghiên cứu, họ dựa vào số đo và lập luận.' }, { khung: [0, 0, 340, 168], hinh: nham(1), t: 'Cho rằng người theo đạo thì nghiên cứu bằng tín điều, nên không thể có phát minh thật.' }] },
  sp.nguon('tr. 20, 24, 25, 31, 32'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b21' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Triết học kinh viện**', khi: ['Triết học ở Tây Âu thời trung cổ, chịu sự chi phối của hệ tư tưởng Kitô giáo, được gọi là “nữ tì của thần học”.'] });
HK.cau['sp-c1-b21'] = { id: 'sp-c1-b21', mon: 'sp1031', loai: 'chon', ten: 'Bác sĩ hay đi lễ',
  hoi: 'Một bác sĩ hay đi lễ vừa tìm ra thuốc chữa một bệnh khó. An nói: “Nhờ thành tâm nên mới tìm ra thuốc.” Bình nói: “Người hay đi lễ thì không thể làm khoa học, chắc thuốc này là giả.” Nhận xét nào đúng?', pa: [
  { t: 'Cả hai bạn đều sai: cần xem bác sĩ đã thí nghiệm và lập luận thế nào.', dung: 1, vi: 'Có những nhà khoa học theo đạo mà vẫn có phát minh, nên Bình sai. Phát minh cần được giải thích bằng nguyên nhân ở ngoài các tín điều, nên An cũng sai.' },
  { t: 'An đúng, vì niềm tin tôn giáo cũng là một cách tìm ra tri thức khoa học.', vi: 'Thế giới quan tôn giáo đặt niềm tin vào tín điều, không đòi kiểm tra, nên không được ứng dụng trong khoa học.' },
  { t: 'Bình đúng, vì thế giới quan tôn giáo không được ứng dụng trong khoa học.', vi: 'Lý do này đúng, nhưng không dẫn tới kết luận của Bình. Người theo đạo vẫn dựa vào thí nghiệm và lập luận khi làm khoa học.' },
  { t: 'An đúng, vì khoa học chưa giải thích được vì sao bác sĩ này tìm ra thuốc.', vi: 'Giáo trình cho rằng với phát minh khoa học, mọi cách giải thích bằng nguyên nhân tôn giáo đều không thuyết phục.' },
  { t: 'Cả hai bạn đều sai: tôn giáo và khoa học thật ra cùng dựa vào tín điều.', vi: 'Khoa học dựa vào quan sát và lập luận mà người khác kiểm tra lại được. Tín điều thì được tin mà không đòi chứng minh.' }] };
})();
