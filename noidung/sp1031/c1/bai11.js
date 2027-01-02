(() => {
const sp = HK.sp, giua = { a: 'giua' }, Y = 270;
const o = (b, x, y, w, h, f, c, q = 1) => b.duong(`M${x} ${y}h${w}v${h}h${-w}Z`, { f, c, o: q });
/* xưởng dệt. v: số xấp vải đã ra (0 tới 6), ch: vải về tay chủ xưởng, d: thợ đứng lên */
const xuong = { so: '11.1', chuThich: 'Xưởng dệt ở châu Âu nửa đầu thế kỷ XIX.', khung: [0, 0, 600, 316], p0: { v: 1, ch: 0, d: 0 },
  ve(b, p) {
    sp.dat(b, 20, 580, Y); b.duong(`M190 ${Y}V120L240 90V120L290 90V120L340 90V${Y}Z`, { f: 'vat2', c: 'ink' }); o(b, 306, 54, 20, 50, 'vat2', 'ink'); sp.rang(b, 236, 196, 30, 10, 1, 'vat', 'ink'); sp.rang(b, 288, 216, 22, 8, 1, 'vat', 'ink');
    for (let i = 0; i < 6; i++) { const q = Math.max(0, Math.min(1, p.v - i)); o(b, 372 + 74 * p.ch, Y - 16 * (i + 1), 58, 16, 'mt', 'm', q); }
    sp.nguoi(b, 546, Y, .74); [44, 92, 140].forEach((x, i) => { sp.nguoi(b, x, Y, .74); if (p.d > .01) b.duong(`M${x + 12} ${Y - 52}L${x + 24} ${Y - 52 - 62 * p.d}`, { c: 'ink', w: 8, o: p.d }).duong(`M${x + 12} ${Y - 52}L${x + 24} ${Y - 52 - 62 * p.d}`, { c: 'vat', w: 5, o: p.d }); });
    b.chu(92, 300, 'thợ', giua).chu(265, 300, 'xưởng có máy', giua).chu(401 + 74 * p.ch, 300, 'vải', giua).chu(546, 300, 'chủ', giua).chu(96, 104, 'Lyon 1831, 1834', { ...giua, c: 'p', o: p.d });
  },
  canh: [
    { ten: 'Máy móc vào xưởng', chu: 'Cách mạng công nghiệp đưa máy vào sản xuất, nên hàng hóa làm ra nhiều hơn hẳn.', buoc: [[1600, { v: 6 }, 1]] },
    { ten: 'Người thợ đứng lên', chu: 'Của cải làm ra về tay người chủ, tức giai cấp tư sản. Thợ dệt ở Lyon (Pháp) khởi nghĩa năm 1831 và năm 1834.', buoc: [[900, { ch: 1 }], [900, { d: 1 }]] }] };
/* hai nguồn lý luận và ba phát minh. g: bỏ phần không giữ */
const hoc = (b, y, ten, giu, bo, g, q, t) => { o(b, 20, y, 236, 96, 'vat2', 'ink', q); b.chu(34, y + 28, ten, { dam: 1, o: q }).chu(34, y + 56, giu, { c: 'c', o: q }).chu(34, y + 82, bo, { c: 'mut', o: q }); if (g > .02) b.duong(`M30 ${y + 77}h${f((bo.length > 7 ? 88 : 80) * g)}`, { c: 'p', w: 2, o: q }); b.ten(270, y + 50, 270 + 84 * t, y + 50 + (190 - y - 50) * .62 * t, 'ink', 5, 19, t > .05 ? 1 : 0); };
const f = HK.f, nguon = { so: '11.2', chuThich: 'Những gì nhân loại đã có trước khi triết học Mác ra đời.', khung: [0, 0, 600, 372], p0: { a: 1, g: 0, t: 0, k: 0, m: 0 },
  ve(b, p) {
    hoc(b, 14, 'Hegel', 'phép biện chứng', 'duy tâm', p.g, 1, p.t); hoc(b, 126, 'Feuerbach', 'chủ nghĩa duy vật', 'siêu hình', p.g, 1, p.t);
    o(b, 20, 244, 236, 118, 'et', 'e', p.k); b.chu(34, 272, 'Ba phát minh', { dam: 1, c: 'e', o: p.k }).chu(34, 298, 'bảo toàn năng lượng', { o: p.k }).chu(34, 324, 'tế bào', { o: p.k }).chu(34, 350, 'tiến hóa', { o: p.k });
    b.ten(270, 302, 270 + 84 * p.m, 302 - 72 * p.m, 'ink', 5, 19, p.m > .05 ? 1 : 0);
    o(b, 368, 146, 216, 88, 'ct', 'c'); b.chu(476, 182, 'Triết học Mác', { ...giua, dam: 1, c: 'c' }).chu(476, 212, 'những năm 1840', giua);
  },
  canh: [
    { ten: 'Cải tạo triết học có trước', chu: 'Mác giữ phép biện chứng của Hegel và bỏ phần duy tâm. Mác giữ chủ nghĩa duy vật của Feuerbach và bỏ cách nhìn siêu hình trong đó.', buoc: [[900, { g: 1 }], [800, { t: 1 }]] },
    { ten: 'Dựa vào khoa học', chu: 'Ba phát minh của khoa học tự nhiên cho thấy các sự vật liên hệ với nhau và luôn biến đổi, chẳng hạn loài này tiến hóa thành loài khác. Vì vậy cách nhìn siêu hình không còn phù hợp.', buoc: [[800, { k: 1 }], [700, { m: 1 }]] }] };
const haiOng = { so: '11.3', chuThich: 'Mác và Ăngghen trong phong trào công nhân.', khung: [0, 0, 600, 262], p0: {},
  ve(b) {
    sp.dat(b, 20, 580, 226); [60, 112, 164, 216].forEach(x => sp.nguoi(b, x, 226, .74)); sp.nguoi(b, 320, 226, .9); sp.nguoi(b, 392, 226, .9); sp.cham(b, 412, 98, 430, 88); sp.bong(b, 502, 66, 52, 1, 0);
    b.chu(502, 62, 'lý luận', { ...giua, c: 'n' }).chu(502, 88, 'mới', { ...giua, c: 'n' }).chu(138, 254, 'công nhân', giua).chu(320, 254, 'Mác', giua).chu(404, 254, 'Ăngghen', giua);
  } };
const nham = sai => b => {
  o(b, 14, 22, 136, 56, sai ? 'none' : 'vat2', sai ? 'mut' : 'ink'); o(b, 14, 112, 136, 56, 'nt', 'n'); b.chu(82, 56, 'Khách quan', { ...giua, c: sai ? 'mut' : 'ink' }).chu(82, 146, 'Chủ quan', { ...giua, c: 'n' });
  if (sai) b.duong('M20 28L144 72M144 28L20 72', { c: 'p', w: 2.5 }); else b.ten(158, 56, 190, 76, 'ink', 4, 16); b.ten(158, 136, 190, 116, 'ink', 4, 16); o(b, 198, 66, 130, 60, 'ct', 'c'); b.chu(263, 90, 'Triết học', { ...giua, c: 'c' }).chu(263, 114, 'Mác', { ...giua, c: 'c' });
};
const KT = 'điều kiện kinh tế - xã hội', LL = 'nguồn gốc lý luận', KH = 'tiền đề khoa học tự nhiên', CQ = 'nhân tố chủ quan', hoa = s => s[0].toUpperCase() + s.slice(1);
HK.bai['sp1031-c1-b11'] = { mon: 'sp1031', ten: 'Vì sao triết học Mác ra đời?', phut: 7, moi: [KT, LL, KH, CQ], khoi: [
  'Đầu thế kỷ XIX, các xưởng ở châu Âu làm ra ngày càng nhiều vải, nhưng người thợ dệt vẫn nghèo.', { hinh: xuong },
  { h: 'Thời đại cần một lý luận mới' },
  'Những cuộc đấu tranh như ở Lyon cho thấy công nhân, tức giai cấp vô sản, đã thành một lực lượng chính trị - xã hội độc lập. Giai cấp vô sản cần một lý luận giải thích vì sao xã hội bất công và làm thế nào để thay đổi.',
  `Chủ nghĩa tư bản phát triển mạnh và giai cấp vô sản đứng lên đấu tranh là **${KT}** cho sự ra đời của triết học Mác. Trong đó, cuộc đấu tranh của giai cấp vô sản là cơ sở chủ yếu nhất.`,
  { h: 'Mác xây dựng lý luận mới từ đâu?' }, { hinh: nguon },
  `Triết học cổ điển Đức, tiêu biểu là Hegel và Feuerbach, là **${LL}** trực tiếp của triết học Mác. **${hoa(KH)}** là ba phát minh: định luật bảo toàn và chuyển hóa năng lượng, thuyết tế bào, thuyết tiến hóa.`,
  { h: 'Vì sao là Mác và Ăngghen?' }, { hinh: haiOng },
  `Hai ông là bạn, xuất thân từ tầng lớp trên nhưng tham gia phong trào công nhân và đứng về phía công nhân. Hoạt động, lập trường và tình bạn đó là **${CQ}**. Còn kinh tế - xã hội, lý luận và khoa học đều có sẵn bên ngoài hai ông, nên gọi chung là điều kiện khách quan.`, { moc: 1 },
  { h: 'Bài mẫu' }, 'Một bạn nói: “Thợ dệt Lyon khởi nghĩa, vậy là đủ để triết học Mác ra đời.” Cuộc khởi nghĩa thuộc điều kiện nào, và bạn đó nói đúng chưa?',
  { mau: [['Cuộc khởi nghĩa thuộc điều kiện nào?', hoa(KT), 'Đây là cuộc đấu tranh của giai cấp vô sản với giai cấp tư sản.'], ['Còn thiếu những gì?', `${hoa(LL)}, ${KH} và ${CQ}`, 'Cần có cơ sở để xây dựng lý luận, và cần người xây dựng.'], ['Kết luận', 'Bạn đó nói chưa đúng', 'Mới có một trong ba điều kiện khách quan.']] },
  { h: 'Chỗ dễ nhầm' }, 'Mác là thiên tài. Vậy nếu sống ở thế kỷ XV, Mác có viết ra được học thuyết này không?',
  { doi: [{ khung: [0, 0, 340, 186], hinh: nham(0), t: 'Không. Khi đó chưa có phong trào của giai cấp vô sản, chưa có triết học cổ điển Đức và ba phát minh. Triết học Mác cần cả điều kiện khách quan và nhân tố chủ quan.' }, { khung: [0, 0, 340, 186], hinh: nham(1), t: 'Cho rằng chỉ cần tài năng của Mác là đủ.' }] },
  sp.nguon('tr. 48 tới 58'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b11' }
] };
[[KT, ['Chủ nghĩa tư bản phát triển mạnh nhờ cách mạng công nghiệp, giai cấp vô sản thành lực lượng chính trị - xã hội độc lập.', 'Thực tiễn cách mạng của giai cấp vô sản là cơ sở chủ yếu nhất.']], [LL, ['Trực tiếp: triết học cổ điển Đức, tiêu biểu là Hegel và Feuerbach.']], [KH, ['Định luật bảo toàn và chuyển hóa năng lượng, thuyết tế bào, thuyết tiến hóa.']], [CQ, ['Hoạt động thực tiễn, lập trường giai cấp công nhân và tình bạn của Mác và Ăngghen.']]].forEach(([t, khi]) => HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: `**${hoa(t)}** của triết học Mác`, khi }));
HK.cau['sp-c1-b11'] = { id: 'sp-c1-b11', mon: 'sp1031', loai: 'chon', ten: 'Hai dữ kiện về sự ra đời của triết học Mác',
  hoi: 'Dữ kiện 1: thuyết tế bào cho thấy cây cỏ và động vật đều cấu tạo từ tế bào, nên có liên hệ với nhau. Dữ kiện 2: Ăngghen là con nhà giàu, nhưng đứng về phía công nhân. Mỗi dữ kiện thuộc điều kiện hay nhân tố nào?', pa: [
  { t: `Dữ kiện 1: ${KH}. Dữ kiện 2: ${CQ}.`, dung: 1, vi: 'Thuyết tế bào là một trong ba phát minh, nên là tiền đề khoa học tự nhiên. Lập trường của Ăngghen là phần của chính hai ông, nên là nhân tố chủ quan.' },
  { t: `Dữ kiện 1: ${LL}. Dữ kiện 2: ${CQ}.`, vi: 'Nguồn gốc lý luận là các học thuyết triết học như của Hegel và Feuerbach. Thuyết tế bào là một phát minh của khoa học tự nhiên.' },
  { t: `Dữ kiện 1: ${KH}. Dữ kiện 2: ${KT}.`, vi: 'Dữ kiện 2 có nhắc tới công nhân, nhưng nói về lập trường của riêng Ăngghen. Điều kiện kinh tế - xã hội nói về phong trào của cả giai cấp vô sản.' },
  { t: `Dữ kiện 1: ${CQ}. Dữ kiện 2: ${KT}.`, vi: 'Thuyết tế bào có sẵn bên ngoài Mác và Ăngghen, nên là điều kiện khách quan. Lập trường của Ăngghen mới là nhân tố chủ quan.' },
  { t: `Cả hai dữ kiện: ${KT}.`, vi: 'Điều kiện kinh tế - xã hội là sự phát triển của chủ nghĩa tư bản và cuộc đấu tranh của giai cấp vô sản. Hai dữ kiện này nói về khoa học và về một con người.' }] };
})();
