(() => {
const sp = HK.sp, giua = { a: 'giua' }, X = [104, 300, 496];
const BA = [['Tự nhiên', ['nước nóng dần', 'rồi sôi']], ['Xã hội', ['bất công dồn lại', 'rồi cách mạng']], ['Tư duy', ['học từng chút', 'rồi chợt hiểu']]];
const chung = { so: '18.1', chuThich: 'Ba sự biến đổi ở ba lĩnh vực và điều chung của chúng.', khung: [0, 0, 600, 318], p0: { k: 1, g: 0 },
  ve(b, p) {
    BA.forEach(([t, ds], i) => { const x = X[i], o = Math.max(0, Math.min(1, p.k - i)); sp.hop(b, x, 244, 186, 124, 'vat2', 'ink', o); b.chu(x, 214, t, { ...giua, dam: 1, o }); sp.dong(b, x, 250, ds, { o }); if (p.g > .1) b.ten(x, 172, x + (300 - x) * .34 * p.g, 172 - 60 * p.g, 'ink', 4, 16); });
    sp.hop(b, 300, 60, 430, 84, 'nt', 'n', p.g); sp.dong(b, 300, 54, ['thay đổi tích dần, tới một mức', 'thì chuyển sang trạng thái mới'], { c: 'n', o: p.g });
  },
  canh: [
    { ten: 'Ba khoa học, ba lĩnh vực', chu: 'Vật lý học xét nước sôi ở nhiệt độ nào. Khoa học về xã hội xét vì sao cách mạng nổ ra. Tâm lý học xét con người học và hiểu ra sao.', buoc: [[1500, { k: 3 }]] },
    { ten: 'Một điều chung', chu: 'Ba sự biến đổi đều diễn ra theo một cách: thay đổi tích dần, tới một mức thì sự vật chuyển sang trạng thái mới. Triết học nghiên cứu những quy luật chung như vậy. Chương 2 sẽ học kỹ quy luật này.', buoc: [[1100, { g: 1 }]] }] };
const nham = sai => b => {
  if (sai) { sp.hop(b, 170, 90, 316, 156, 'nt', 'n'); b.chu(170, 46, 'Triết học', { ...giua, c: 'n', dam: 1 }); [[96, 'vật lý'], [244, 'kinh tế']].forEach(([x, t]) => { sp.hop(b, x, 112, 120, 52, 'vat2', 'ink'); b.chu(x, 119, t, giua); }); } else {
    sp.hop(b, 170, 40, 180, 52, 'nt', 'n'); b.chu(170, 47, 'Triết học', { ...giua, c: 'n', dam: 1 }); [[84, 'vật lý', -1], [256, 'kinh tế', 1]].forEach(([x, t, u]) => { sp.hop(b, x, 142, 130, 52, 'vat2', 'ink'); b.chu(x, 149, t, giua); b.ten(170 + u * 34, 70, 170 + u * 56, 110, 'ink', 4, 14).ten(170 + u * 84, 110, 170 + u * 62, 70, 'ink', 4, 14); }); }
};
HK.bai['sp1031-c1-b18'] = { mon: 'sp1031', ten: 'Triết học khác các khoa học cụ thể ở đâu?', phut: 6, moi: ['khoa học cụ thể', 'đối tượng nghiên cứu'], khoi: [
  'Đun một ấm nước, nước nóng lên từ từ, tới 100°C thì sôi. Học một bài khó cũng vậy: nhiều buổi liền chưa hiểu, rồi một hôm bạn chợt hiểu ra.',
  'Vật lý học giải thích ấm nước, tâm lý học giải thích việc học. Khi mỗi lĩnh vực đã có một khoa học riêng thì triết học còn nghiên cứu điều gì?', { hinh: chung },
  'Mỗi **khoa học cụ thể** nghiên cứu quy luật trong một lĩnh vực riêng của tự nhiên, xã hội hoặc tư duy.',
  '**Đối tượng nghiên cứu** của triết học Mác - Lênin là giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng, và nghiên cứu những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy. Gọi là chung nhất vì các quy luật đó đúng trong cả ba lĩnh vực.', { moc: 1 },
  { h: 'Bài mẫu' }, 'Có hai câu hỏi. Câu 1: “Vì sao giá gạo tăng sau một mùa lũ?” Câu 2: “Nguồn gốc của mọi sự vận động nằm bên trong hay bên ngoài sự vật?” Câu nào thuộc triết học?',
  { mau: [['Câu 1 hỏi về phạm vi nào?', 'Một lĩnh vực riêng: giá cả', 'Kinh tế học nghiên cứu quy luật của giá cả.'], ['Câu 2 hỏi về phạm vi nào?', 'Mọi sự vận động', 'Câu hỏi đúng cho cả tự nhiên, xã hội và tư duy.'], ['Kết luận', 'Câu 2 thuộc triết học', 'Quy luật chung nhất là đối tượng của triết học, quy luật riêng là đối tượng của khoa học cụ thể.']] },
  { h: 'Chỗ dễ nhầm' }, 'Triết học nghiên cứu điều chung nhất. Vậy triết học có bao gồm luôn vật lý, kinh tế và các khoa học khác không?',
  { doi: [{ khung: [0, 0, 340, 180], hinh: nham(0), t: 'Không. Khoa học cụ thể cung cấp dữ liệu cho triết học. Triết học cung cấp thế giới quan và phương pháp luận cho khoa học cụ thể. Hai bên gắn bó nhưng không thay nhau.' }, { khung: [0, 0, 340, 180], hinh: nham(1), t: 'Coi triết học là “khoa học của mọi khoa học”. Nhiều nhà triết học trước Mác nghĩ như vậy.' }] },
  sp.nguon('tr. 76, 77, 97 tới 99'),
  { h: 'Luyện tập' }, { cau: 'sp-c1-b18' }
] };
HK.so.push({ mon: 'sp1031', chuong: 'c1', ct: '**Đối tượng nghiên cứu** của triết học Mác - Lênin', khi: ['Giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng.', 'Nghiên cứu những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy.'] });
HK.cau['sp-c1-b18'] = { id: 'sp-c1-b18', mon: 'sp1031', loai: 'chon', ten: 'Câu hỏi nào thuộc triết học', hoi: 'Câu hỏi nào dưới đây thuộc đối tượng nghiên cứu của triết học Mác - Lênin?', pa: [
  { t: 'Sự phát triển của mọi sự vật diễn ra theo những quy luật nào?', dung: 1, vi: 'Câu hỏi này nói về mọi sự vật, tức là cả tự nhiên, xã hội và tư duy. Quy luật chung nhất là đối tượng của triết học.' },
  { t: 'Vì sao dây dẫn nóng lên khi có dòng điện chạy qua?', vi: 'Đây là quy luật của một lĩnh vực riêng trong tự nhiên, do vật lý học nghiên cứu.' },
  { t: 'Vì sao giá nhà ở các thành phố lớn tăng nhanh?', vi: 'Đây là quy luật của một lĩnh vực riêng trong xã hội, do kinh tế học nghiên cứu.' },
  { t: 'Trẻ em học nói qua những giai đoạn nào?', vi: 'Câu hỏi này thuộc về tư duy và ngôn ngữ của trẻ em, tức là một lĩnh vực riêng.' },
  { t: 'Làm sao thay mọi khoa học bằng một khoa học duy nhất?', vi: 'Triết học Mác không có tham vọng làm “khoa học của mọi khoa học”. Các khoa học cụ thể vẫn có đối tượng riêng.' }] };
})();
