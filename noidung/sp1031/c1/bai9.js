(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 290, X = [200, 330, 490];
const hat = (b, x, y, k, o, ao) => b.duong(`M${x - 15 * k} ${y - 8 * k}C${x - 14 * k} ${y - 22 * k} ${x + 14 * k} ${y - 22 * k} ${x + 15 * k} ${y - 8 * k}C${x + 12 * k} ${y + 4 * k} ${x - 12 * k} ${y + 4 * k} ${x - 15 * k} ${y - 8 * k}Z`, { f: ao ? 'none' : 'vat', c: ao ? 'n' : 'ink', da: ao && '6 4', o });
/* n: người cổ đại, y: dãy ý niệm, x: chiều mũi tên (xuống 1, lên 0), a: cây chỉ là phản ánh, m: mũi tên giữa các cây */
const ba = { so: '9.1', chuThich: 'Ba cách giải thích sự biến đổi của cây xoài.', khung: [0, 0, 600, 330], p0: { n: 0, y: 0, d: 0, u: 0, a: 0, m: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, Y); [0, 1].forEach(ao => { const o = ao ? p.a : 1 - p.a; if (o > .02) { hat(b, X[0], Y - 2, 1, o, ao); sp.cay(b, X[1], Y, .45, o, 0, ao); sp.cay(b, X[2], Y, .85, o, 1, ao); } });
    const m = (x1, y1, x2, y2, q, w = 4) => q > .08 && b.ten(x1, y1, x1 + (x2 - x1) * q, y1 + (y2 - y1) * q, 'ink', w, 16); m(226, 270, 286, 270, p.m); m(374, 270, 424, 270, p.m);
    sp.nguoi(b, 70, Y, .9, 1, p.n); sp.cham(b, 88, 150, 100, 132, p.n); sp.bong(b, 130, 66, 56, p.n, 0); b.chu(130, 62, 'vật nào', { ...giua, c: 'n', o: p.n }).chu(130, 88, 'cũng đổi', { ...giua, c: 'n', o: p.n });
    if (p.y > .01) { X.forEach((x, i) => sp.bong(b, x, 56, 38, p.y, 0)); hat(b, X[0], 66, .9, p.y); sp.cay(b, X[1], 80, .28, p.y); sp.cay(b, X[2], 88, .44, p.y, 1); m(262, 56, 268, 56, 0); [[258, 272], [390, 430]].forEach(([s, t]) => m(s, 56, t, 56, p.y)); }
    X.forEach((x, i) => { const t = [262, 222, 168][i]; m(x, 104, x, t, p.d); m(x, t, x, 104, p.u); });
    b.chu(20, 50, 'Ý niệm', { c: 'n', o: p.d }).chu(20, 50, 'Tư duy', { c: 'n', o: p.u }).chu(20, 262, 'Hiện thực', { c: 'c', o: Math.max(p.d, p.u) });
  },
  canh: [
    { ten: 'Thời cổ đại', chu: 'Người xưa nhìn hạt thành cây, cây ra trái, và thấy vật nào cũng biến đổi. Nhưng chưa có khoa học để chứng minh điều đó.', buoc: [[800, { m: 1 }], [800, { n: 1 }]] },
    { ten: 'Triết học cổ điển Đức', chu: 'Theo Hegel, chính {n:ý niệm} tự vận động. Cây xoài lớn lên chỉ là phản ánh lại sự vận động của ý niệm.', buoc: [[500, { n: 0, m: 0 }], [800, { y: 1 }], [900, { d: 1, a: 1 }]] },
    { ten: 'Triết học Mác', chu: 'Chính {c:cây xoài} vận động và biến đổi. Nguồn gốc của sự biến đổi là đấu tranh giữa các mặt đối lập bên trong cây. Tư duy của con người phản ánh sự vận động đó.', buoc: [[600, { d: 0, a: 0, y: 0 }], [700, { m: 1 }], [1000, { y: 1, u: 1 }]] }] };
const nham = sai => b => {
  sp.bong(b, sai ? 170 : 78, 70, 46, 1, 0); if (sai) sp.cay(b, 170, 104, .48, 1, 1); else { hat(b, 78, 82, 1.1, 1); sp.bong(b, 256, 70, 46, 1, 0); sp.cay(b, 256, 104, .48, 1, 1); b.ten(152, 70, 184, 70, 'ink', 4, 16); }
  b.chu(170, 156, sai ? 'ý niệm đứng yên' : 'ý niệm vận động', { ...giua, c: sai ? 'p' : 'n' });
};
const TP = 'phép biện chứng tự phát', DT = 'phép biện chứng duy tâm', DV = 'phép biện chứng duy vật', hoa = s => s[0].toUpperCase() + s.slice(1);
HK.bai['sp1031-c1-b9'] = { mon: 'sp1031', ten: 'Ba hình thức của phép biện chứng', phut: 6, moi: [TP, DT, DV], khoi: [
  'Hạt xoài nảy mầm thành cây, cây ra trái, trái lại cho hạt. Từ rất lâu, người ta đã thấy không vật nào giữ nguyên mãi.',
  'Phép biện chứng xem xét thế giới trong mối liên hệ và sự vận động. Nhưng cái gì vận động, sự vật hay ý niệm, và lấy gì để chứng minh? Mỗi thời trả lời một cách khác nhau, nên phép biện chứng có ba hình thức.', { hinh: ba },
  `**${hoa(TP)}** có ở thời cổ đại. Các nhà biện chứng thời đó đã thấy vũ trụ luôn sinh thành và biến hóa, nhưng chỉ nhờ quan sát trực tiếp. Điều họ thấy chưa được nghiên cứu và thực nghiệm khoa học chứng minh.`,
  `**${hoa(DT)}** đạt đỉnh cao trong triết học cổ điển Đức, người khởi đầu là Kant, người hoàn thiện là Hegel. Hình thức này lần đầu tiên trình bày phương pháp biện chứng một cách có hệ thống. Nhưng theo các nhà triết học này, biện chứng bắt đầu và kết thúc đều ở tinh thần, tức là sự vận động là của tinh thần, còn sự vật chỉ phản ánh lại.`,
  `**${hoa(DV)}** do Mác và Ăngghen xây dựng, sau đó được Lênin phát triển. Mác và Ăngghen giữ lại những điểm hợp lý trong phép biện chứng của Hegel, nhưng cho rằng cái vận động là chính sự vật. Khác với thời cổ đại, hình thức này dựa vào thành tựu của khoa học tự nhiên.`, { moc: 1 },
  { h: 'Bài mẫu' }, 'Một người nói: “Hạt thành cây, cây ra trái. Mọi thay đổi đó có được là nhờ ý niệm về cây xoài không ngừng vận động, cây chỉ phản ánh lại.” Người này theo hình thức nào của phép biện chứng?',
  { mau: [['Người này có theo phép biện chứng không?', 'Có', 'Người này thấy sự vật không ngừng vận động, từ hạt thành cây là đổi cả về chất.'], ['Theo người này, cái gì vận động trước?', 'Ý niệm, tức là tinh thần', 'Cây xoài chỉ phản ánh sự vận động của ý niệm.'], ['Kết luận', hoa(DT), 'Theo phép biện chứng duy vật thì ngược lại: cây vận động, và tư duy của con người phản ánh sự vận động đó.']] },
  { h: 'Chỗ dễ nhầm' }, 'Hegel là nhà duy tâm. Vậy Hegel có xem xét sự vật theo phương pháp siêu hình không?',
  { doi: [{ khung: [0, 0, 340, 172], hinh: nham(0), t: 'Không. Hegel xem xét theo phương pháp biện chứng, vì thừa nhận sự vận động và phát triển. Chỗ duy tâm là Hegel cho rằng cái vận động là ý niệm.' }, { khung: [0, 0, 340, 172], hinh: nham(1), t: 'Coi nhà duy tâm nào cũng theo phương pháp siêu hình. Duy tâm nói về cái có trước, còn siêu hình nói về cách xem xét sự vật.' }] },
  sp.nguon('tr. 46, 47, 56, 74'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b9' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: `**${hoa(TP)}**`, khi: ['Thời cổ đại. Thấy sự vật vận động nhờ quan sát trực tiếp, chưa có khoa học chứng minh.'] }, { mon: 'sp1031', chuong: 'c1', ct: `**${hoa(DT)}**`, khi: ['Triết học cổ điển Đức, từ Kant tới Hegel. Biện chứng bắt đầu từ tinh thần và kết thúc cũng ở tinh thần.'] }, { mon: 'sp1031', chuong: 'c1', ct: `**${hoa(DV)}**`, khi: ['Do Mác và Ăngghen xây dựng, Lênin phát triển. Thống nhất phép biện chứng với chủ nghĩa duy vật.', 'Học thuyết về mối liên hệ phổ biến và về sự phát triển dưới hình thức hoàn bị nhất.'] });
HK.cau['sp-c1-b9'] = { id: 'sp-c1-b9', mon: 'sp1031', loai: 'chon', ten: 'Hai bạn nói về sự biến đổi',
  hoi: 'An nói: “Nhìn dòng sông, tôi thấy nước lúc nào cũng khác. Tôi nghĩ vật nào cũng vậy, dù chưa có nghiên cứu nào để chứng minh.” Bình nói: “Khoa học đã chứng minh các loài liên hệ với nhau và luôn biến đổi. Sự biến đổi đó là của chính giới tự nhiên.” Mỗi bạn theo hình thức nào của phép biện chứng?', pa: [
  { t: 'An: tự phát. Bình: duy vật.', dung: 1, vi: 'An chỉ dựa vào quan sát trực tiếp, chưa có khoa học chứng minh. Bình dựa vào khoa học và cho rằng cái biến đổi là chính giới tự nhiên.' },
  { t: 'An: tự phát. Bình: duy tâm.', vi: 'Nhà biện chứng duy tâm cho rằng cái vận động là tinh thần. Bình thì nói sự biến đổi là của chính giới tự nhiên.' },
  { t: 'An: duy tâm. Bình: duy vật.', vi: 'An nói “tôi thấy”, “tôi nghĩ”, nhưng An đang nói về dòng sông có thật, không nói dòng sông phản ánh một ý niệm.' },
  { t: 'An: duy vật. Bình: tự phát.', vi: 'Bạn xếp ngược hai bạn. Chỉ quan sát mà chưa có khoa học chứng minh là An, còn người dựa vào khoa học là Bình.' },
  { t: 'Cả hai bạn: duy vật.', vi: 'Hai bạn đều nói về sự vật có thật, nhưng An mới chỉ dựa vào quan sát trực tiếp. Phép biện chứng duy vật dựa trên thành tựu của khoa học.' }] };
})();
