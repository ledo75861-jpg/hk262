(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 262;
/* th: câu chuyện thần mưa, r: ba hiểu biết riêng lẻ, g: rút ra cái chung */
const nhanThuc = { so: '1.1', chuThich: 'Con người giải thích thế giới, từ huyền thoại tới triết học.', khung: [0, 0, 600, 328], p0: { th: 0, r: 0, g: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, Y); sp.nguoi(b, 62, Y, .9); sp.mua(b, 240, 186, 1.05);
    sp.cham(b, 80, 120, 100, 104, p.th); sp.bong(b, 110, 52, 46, p.th, 0); b.chu(110, 48, 'thần', { ...giua, c: 'n', o: p.th }).chu(110, 74, 'mưa', { ...giua, c: 'n', o: p.th });
    sp.cay(b, 376, Y, .78, p.r); sp.nang(b, 512, 186, 24, p.r);
    [[240, 'mây đen', 'thì mưa'], [376, 'có nước', 'thì xanh'], [512, 'nắng lâu', 'thì hạn']].forEach(([x, s, t]) => b.chu(x, 290, s, { ...giua, o: p.r }).chu(x, 316, t, { ...giua, o: p.r }));
    sp.bong(b, 376, 62, 54, p.g, 0); b.chu(376, 58, 'quy luật', { ...giua, c: 'n', o: p.g }).chu(376, 84, 'chung', { ...giua, c: 'n', o: p.g });
    if (p.r > .9 && p.g > .05) [[246, 142, 300, 98], [376, 152, 376, 122], [500, 138, 454, 98]].forEach(([a, c, d, e]) => b.ten(a, c, a + (d - a) * p.g, c + (e - c) * p.g, 'ink', 4, 15));
  },
  canh: [
    { ten: 'Huyền thoại', chu: 'Người nguyên thủy tưởng tượng ra một vị thần làm mưa.', buoc: [[900, { th: 1 }]] },
    { ten: 'Hiểu biết riêng lẻ', chu: 'Qua lao động, con người biết thêm nhiều điều cụ thể, mỗi điều nói về một việc.', buoc: [[500, { th: 0 }], [900, { r: 1 }]] },
    { ten: 'Rút ra cái chung', chu: 'Khi đã có nhiều hiểu biết riêng lẻ, con người tìm trong đó những quy luật đúng cho cả thế giới.', buoc: [[1100, { g: 1 }]] }] };
/* cuốc: cán và lưỡi, trong tay người đứng ở x */
const cuoc = (b, x, o = 1) => b.duong(`M${x + 8} ${Y - 30}L${x + 34} ${Y - 92}M${x + 24} ${Y - 98}L${x + 48} ${Y - 88}`, { c: 'ink', w: 4, o });
const xaHoi = { so: '1.2', chuThich: 'Xã hội khi mọi người cùng kiếm ăn và khi đã có phân công lao động.', khung: [0, 0, 600, 328], p0: { d: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, Y); [44, 112, 180].forEach(x => { sp.nguoi(b, x, Y, .74); cuoc(b, x); });
    sp.nguoi(b, 430, Y, .74); cuoc(b, 430, 1 - p.d);
    for (let i = 0; i < 5; i++) b.duong(`M268 ${Y - 18 * (i + 1)}h62v18h-62Z`, { f: 'mt', c: 'm', o: Math.max(0, Math.min(1, p.d * 5 - i)) });
    b.chu(299, 290, 'của cải dư', { ...giua, o: p.d }); sp.cham(b, 446, 158, 466, 140, p.d); sp.bong(b, 500, 76, 54, p.d, 0); b.chu(500, 72, 'nghiên', { ...giua, c: 'n', o: p.d }).chu(500, 98, 'cứu', { ...giua, c: 'n', o: p.d });
    b.chu(112, 290, 'lao động', giua).chu(112, 316, 'chân tay', giua).chu(430, 290, 'lao động', giua).chu(430, 316, 'chân tay', { ...giua, o: 1 - p.d }).chu(430, 316, 'trí óc', { ...giua, o: p.d });
  },
  canh: [
    { ten: 'Xã hội nguyên thủy', chu: 'Làm cả ngày mới đủ ăn, nên không ai có thời gian chỉ để học và nghiên cứu.', buoc: [[300, { d: 0 }]] },
    { ten: 'Xã hội đã có giai cấp', chu: 'Sản xuất phát triển nên có của cải dư. Lao động trí óc tách khỏi lao động chân tay, và một số người được học hành, nghiên cứu.', buoc: [[1500, { d: 1 }]] }] };
const nham = sai => b => {
  sp.bong(b, 80, 68, 46, 1, 0); b.chu(80, 64, 'thần', { ...giua, c: 'n' }).chu(80, 90, 'mưa', { ...giua, c: 'n' }); sp.bong(b, 260, 68, 50, 1, 0); b.chu(260, 64, 'quy luật', { ...giua, c: 'n' }).chu(260, 90, 'chung', { ...giua, c: 'n' });
  b.duong(`M156 62h26M156 76h26${sai ? '' : 'M176 52L162 86'}`, { c: sai ? 'p' : 'ink', w: 3 }); b.chu(80, 156, 'huyền thoại', giua).chu(260, 156, 'triết học', giua);
};
HK.bai['sp1031-c1-b1'] = { mon: 'sp1031', ten: 'Triết học ra đời từ đâu?', phut: 6, moi: ['triết học', 'nguồn gốc nhận thức', 'nguồn gốc xã hội'], khoi: [
  'Thấy trời mưa, người nguyên thủy kể rằng có một vị thần làm ra mưa. Về sau lại có những người hỏi một câu rộng hơn nhiều: mọi vật trên đời từ đâu mà có, và con người đứng ở đâu trong thế giới đó?',
  'Hệ thống quan điểm lý luận chung nhất về thế giới và vị trí của con người trong thế giới đó gọi là **triết học**. Lý luận ở đây là lập luận chặt chẽ từ những gì con người đã biết. Triết học ra đời khoảng thế kỷ VIII tới thế kỷ VI trước Công nguyên, gần như cùng lúc ở phương Đông và phương Tây. Vì sao tới lúc đó mới có triết học?',
  { h: 'Con người cần biết suy nghĩ tới mức nào?' }, { hinh: nhanThuc },
  'Triết học chỉ ra đời khi con người đã có một vốn hiểu biết, và tư duy đã đủ sức rút ra từ nhiều điều riêng lẻ những quy luật chung cho cả thế giới. Đó là **nguồn gốc nhận thức** của triết học.',
  { h: 'Xã hội cần phát triển tới mức nào?' }, { hinh: xaHoi },
  'Triết học ra đời khi chế độ chiếm hữu nô lệ đã hình thành. Lúc đó xã hội có giai cấp và có phân công lao động: nô lệ lao động chân tay, còn tầng lớp trí thức có thời gian nghiên cứu. Đó là **nguồn gốc xã hội** của triết học.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Một bộ lạc nguyên thủy biết nhìn mây đoán mưa, biết mùa nào trồng cây gì. Cả bộ lạc ngày nào cũng đi kiếm ăn. Một bạn nói: “Biết nhiều như vậy thì bộ lạc đã có triết học.” Bạn đó nói đúng không?',
  { mau: [['Bộ lạc đã rút ra cái chung chưa?', 'Chưa, nên thiếu nguồn gốc nhận thức', 'Nhìn mây đoán mưa chỉ nói về mưa, biết mùa trồng cây chỉ nói về cây. Chưa có điều nào đúng cho mọi sự vật.'], ['Bộ lạc đã có người chuyên nghiên cứu chưa?', 'Chưa, nên thiếu nguồn gốc xã hội', 'Ai cũng đi kiếm ăn, tức là lao động trí óc chưa tách khỏi lao động chân tay.'], ['Kết luận', 'Bạn đó nói chưa đúng', 'Triết học cần cả hai nguồn gốc, bộ lạc này chưa có nguồn gốc nào.']] },
  { h: 'Chỗ dễ nhầm' }, 'Câu chuyện thần mưa cũng giải thích thế giới. Vậy câu chuyện đó có phải là triết học không?',
  { doi: [{ khung: [0, 0, 340, 172], hinh: nham(0), t: 'Không. Huyền thoại dựa vào niềm tin và tưởng tượng. Triết học giải thích thế giới bằng lý luận.' }, { khung: [0, 0, 340, 172], hinh: nham(1), t: 'Coi mọi cách giải thích thế giới đều là triết học. Cách nghĩ này bỏ qua chỗ khác nhau giữa tưởng tượng và lý luận.' }] },
  sp.nguon('tr. 12 tới 17, 20, 22'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b1' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Triết học**', khi: ['Hệ thống quan điểm lý luận chung nhất về thế giới và vị trí của con người trong thế giới đó.'] }, { mon: 'sp1031', chuong: 'c1', ct: '**Nguồn gốc nhận thức** của triết học', khi: ['Con người đã có vốn hiểu biết, tư duy đã đủ sức trừu tượng hóa, khái quát hóa.'] }, { mon: 'sp1031', chuong: 'c1', ct: '**Nguồn gốc xã hội** của triết học', khi: ['Xã hội đã có phân công lao động và có giai cấp, lao động trí óc tách khỏi lao động chân tay, có tầng lớp trí thức.'] });
HK.cau['sp-c1-b1'] = { id: 'sp-c1-b1', mon: 'sp1031', loai: 'chon', ten: 'Hai dữ kiện về Hy Lạp cổ đại',
  hoi: 'Dữ kiện 1: từ hiểu biết về sao trời, đo đạc và chữa bệnh, người Hy Lạp cổ đại rút ra những khái niệm đúng cho mọi sự vật. Dữ kiện 2: nô lệ làm việc chân tay, còn một số người chuyên dạy học và nghiên cứu. Mỗi dữ kiện thuộc nguồn gốc nào của triết học?', pa: [
  { t: 'Dữ kiện 1: nguồn gốc nhận thức. Dữ kiện 2: nguồn gốc xã hội.', dung: 1, vi: 'Dữ kiện 1 nói về khả năng rút ra cái chung từ nhiều hiểu biết riêng lẻ. Dữ kiện 2 nói về giai cấp và về lao động trí óc đã tách khỏi lao động chân tay.' },
  { t: 'Dữ kiện 1: nguồn gốc xã hội. Dữ kiện 2: nguồn gốc nhận thức.', vi: 'Bạn xếp ngược hai dữ kiện. Khả năng rút ra cái chung là trình độ của tư duy, còn phân công lao động là trình độ của xã hội.' },
  { t: 'Cả hai dữ kiện đều thuộc nguồn gốc nhận thức.', vi: 'Dữ kiện 2 có nhắc tới dạy học và nghiên cứu, nhưng nói về việc xã hội phân công ai làm việc gì. Đó là nguồn gốc xã hội.' },
  { t: 'Cả hai dữ kiện đều thuộc nguồn gốc xã hội.', vi: 'Dữ kiện 1 nói về người Hy Lạp, nhưng điều được nêu là tư duy của họ đã rút ra được cái chung. Đó là nguồn gốc nhận thức.' },
  { t: 'Dữ kiện 1: không thuộc nguồn gốc nào. Dữ kiện 2: nguồn gốc xã hội.', vi: 'Bạn cho rằng hiểu biết về sao trời và chữa bệnh chỉ liên quan tới khoa học. Triết học dựa vào chính những hiểu biết đó để rút ra cái chung.' }] };
})();
