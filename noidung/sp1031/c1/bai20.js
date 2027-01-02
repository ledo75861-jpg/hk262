(() => {
const sp = HK.sp, giua = { a: 'giua' };
/* k: đang ở tình huống nào (1, 2, 3). Sơ đồ: Nguyên tắc chung và Hiểu biết cụ thể cùng dẫn tới cách sửa */
const ba = { so: '20.1', chuThich: 'Ba cách sửa một mạch điện không chạy.', khung: [0, 0, 600, 250], p0: { a: 0, d: 1, c: 0 },
  ve(b, p) {
    const o = (y, ds, v, c, F) => { sp.hop(b, 132, y, 228, 78, v > .5 ? F : 'none', v > .5 ? c : 'mut'); sp.dong(b, 132, y - 6, ds, { c: v > .5 ? c : 'mut' }); b.ten(256, y, 256 + 92 * v, y + (125 - y) * .62 * v, 'ink', 4, 16, v > .3 ? 1 : 0); };
    o(62, ['triết học:', 'nguyên tắc chung'], p.a, 'n', 'nt'); o(188, ['hiểu biết về', 'chính mạch này'], p.d, 'ink', 'vat2');
    const k = p.a > .5 && p.d > .5; sp.hop(b, 470, 125, 222, 84, k ? 'ct' : 'none', k ? 'c' : 'p'); sp.dong(b, 470, 119, k ? ['tìm đúng chỗ,', 'sửa được'] : p.a > .5 ? ['áp dụng', 'máy móc'] : ['mò mẫm,', 'đổi lung tung'], { c: k ? 'c' : 'p' });
  },
  canh: [
    { ten: 'Xem thường triết học', chu: 'Nam biết từng linh kiện làm việc gì, nhưng cho rằng nguyên tắc chung là vô ích. Vì vậy Nam thay hết linh kiện này tới linh kiện khác mà không có hướng tìm.', buoc: [[300, { a: 0, d: 1 }]] },
    { ten: 'Tuyệt đối hóa triết học', chu: 'Hà nói: “Mọi vật liên hệ với nhau, vậy tháo hết ra làm lại.” Hà không xem mạch này hỏng ở đâu, chỉ lấy nguyên tắc chung áp vào.', buoc: [[700, { d: 0 }], [700, { a: 1 }]] },
    { ten: 'Kết hợp hai loại tri thức', chu: 'Lan dùng nguyên tắc chung để biết nên tìm mối liên hệ giữa các phần của mạch, rồi đo từng phần để biết chỗ hỏng.', buoc: [[900, { d: 1 }]] }] };
const nham = sai => b => { const o = (x, y, w, ds, c, F) => { sp.hop(b, x, y, w, 76, F, c); sp.dong(b, x, y - 6, ds, { c }); };
  o(84, 82, 148, ['triết học:', 'nguyên tắc'], 'n', 'nt'); b.ten(166, 82, 198, 82, sai ? 'p' : 'ink', 4, 16); o(268, 82, 128, sai ? ['lời giải', 'cho sẵn'] : ['hướng', 'cần tìm'], sai ? 'p' : 'ink', sai ? 'none' : 'vat2'); };
HK.bai['sp1031-c1-b20'] = { mon: 'sp1031', ten: 'Hai thái độ sai lầm với triết học', phut: 6, moi: ['xem thường triết học', 'tuyệt đối hóa triết học', 'giá trị định hướng'], khoi: [
  'Ba bạn cùng sửa một mạch điện không chạy. Nam thay thử từng linh kiện cả buổi, Hà tháo tung mạch ra làm lại, còn Lan đo từng phần rồi tìm ra mối nối bị hở.',
  'Cả ba đều đã học triết học. Dùng triết học thế nào thì mới giúp được công việc?', { hinh: ba },
  '**Xem thường triết học** là cho rằng triết học quá chung nên không giúp gì cho công việc. Người nghĩ như vậy dễ mò mẫm, tùy tiện và mất phương hướng.',
  '**Tuyệt đối hóa triết học** là cho rằng chỉ cần nắm được triết học thì giải quyết được mọi vấn đề. Người nghĩ như vậy sa vào chủ nghĩa giáo điều, tức là áp dụng máy móc nguyên lý chung mà không xét tình hình cụ thể.',
  'Triết học có **giá trị định hướng**: kết luận chung của triết học là cơ sở để tìm ra lời giải cho từng việc, chưa phải là lời giải đó. Muốn thành công thì cần kết hợp tri thức chung với tri thức thực tiễn.', 'Khoa học cũng vậy: dù khoa học tiến nhanh tới đâu, nhà nghiên cứu vẫn cần thế giới quan và phương pháp luận. Khoa học có vấn đề mới thì triết học cũng cần phát triển theo.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Những năm đầu đổi mới ở Việt Nam, nhiều chính sách cụ thể gặp vướng mắc vì những quan điểm lớn còn chưa rõ ràng, nhất quán. Một người nói: “Cứ sửa từng chính sách, bàn quan điểm lớn làm gì cho mất thời gian.” Người này mắc sai lầm nào?',
  { mau: [['Vướng mắc bắt nguồn từ đâu?', 'Từ những quan điểm lớn chưa rõ ràng, nhất quán', 'Các quan điểm lớn là cơ sở để giải quyết từng vấn đề cụ thể.'], ['Người này nghĩ gì về quan điểm lớn?', 'Cho là mất thời gian', 'Người này muốn sửa từng chính sách mà không có cơ sở chung.'], ['Kết luận', 'Xem thường triết học', 'Công cuộc đổi mới thực tế được mở đường bằng đổi mới tư duy lý luận.']] },
  { h: 'Chỗ dễ nhầm' }, 'Triết học nói rằng mọi vật liên hệ với nhau. Vậy triết học có cho biết mạch điện hỏng ở đâu không?',
  { doi: [{ khung: [0, 0, 340, 164], hinh: nham(0), t: 'Không. Triết học chỉ cho biết nên xét mối liên hệ giữa các phần của mạch. Muốn biết chỗ hỏng thì cần kiến thức về mạch điện và số đo.' }, { khung: [0, 0, 340, 164], hinh: nham(1), t: 'Coi nguyên lý triết học là “đơn thuốc vạn năng”, có sẵn lời giải cho từng việc.' }] },
  sp.nguon('tr. 101, 102, 106 tới 111, 113'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b20' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Hai thái cực sai lầm với triết học**', khi: ['Xem thường triết học: mò mẫm, tùy tiện, mất phương hướng.', 'Tuyệt đối hóa triết học: giáo điều, áp dụng máy móc nguyên lý chung.', 'Cần kết hợp tri thức chung với tri thức thực tiễn.'] });
HK.cau['sp-c1-b20'] = { id: 'sp-c1-b20', mon: 'sp1031', loai: 'chon', ten: 'Hai chủ quán nói về triết học',
  hoi: 'Hai quán ăn cùng vắng khách. Chủ quán A nói: “Triết học dạy rằng mọi vật đều phát triển, nên cứ chờ là quán sẽ đông, khỏi cần hỏi khách.” Chủ quán B nói: “Nguyên tắc chung chẳng ích gì”, rồi tuần nào cũng đổi món, đổi giá mà không biết vì sao khách ít. Mỗi người mắc sai lầm nào?', pa: [
  { t: 'A: tuyệt đối hóa triết học. B: xem thường triết học.', dung: 1, vi: 'Chủ quán A áp nguyên lý chung vào mà không xét tình hình của quán. Chủ quán B bỏ qua nguyên tắc chung nên mò mẫm, hết đổi món tới đổi giá.' },
  { t: 'A: xem thường triết học. B: tuyệt đối hóa triết học.', vi: 'Bạn xếp ngược hai người. Người coi triết học là đủ để giải quyết mọi việc là A, người coi triết học là vô ích là B.' },
  { t: 'Cả hai người: tuyệt đối hóa triết học.', vi: 'Chủ quán B không dựa vào nguyên lý nào cả. Người này cho rằng nguyên tắc chung chẳng ích gì, nên là xem thường triết học.' },
  { t: 'Cả hai người: xem thường triết học.', vi: 'Chủ quán A không coi nhẹ triết học mà tin rằng chỉ cần nguyên lý chung là đủ. Đó là tuyệt đối hóa triết học.' },
  { t: 'A dùng triết học đúng cách. Chỉ B mắc sai lầm.', vi: 'Nguyên lý về sự phát triển chỉ có giá trị định hướng. Chủ quán A vẫn cần tìm hiểu vì sao quán vắng, không thể chỉ chờ.' }] };
})();
