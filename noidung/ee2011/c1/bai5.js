(() => {
const ee = HK.ee, K = [0, 0, 600, 262];
const mo = { so: '5.1', chuThich: 'Hai nguồn và một bóng đèn ở nhánh giữa.', khung: K, p0: { ho: 1, s: 1 }, ve(b, p) { ee.haiO(b, { loai: ['den', 'E-'], ho: p.ho, sang: p.s, nhan: ['Nguồn 1', 'Đèn', 'Nguồn 2'], nut: [] }); }, canh: [
  { ten: 'Đóng công tắc của nguồn 2', chu: 'Lúc này cả hai nguồn cùng nối vào mạch.', buoc: [[600, { ho: 0 }], [900, { s: .4 }]] }] };
const N = ['*E*_{1}', '*R*_{2}', '*E*_{2}', '*R*_{1}', '*R*_{3}'], loai = ['R', 'E-'];
/* hai dòng mắt lưới: o1, o2 là độ hiện, g: từ 0 tới 1, hai mũi tên ở nhánh giữa hiện ra; h: gộp thành một */
const o = (b, x, t, q) => b.cung(x, 148, 34, -215, 35, 'm', 3.5, 15, q).chu(x, 155, t, { a: 'giua', c: 'm', o: q });
const luoi = { so: '5.2', chuThich: 'Dòng mắt lưới và dòng điện ở nhánh giữa.', khung: K, p0: { a: 0, c: 0, h: 0 }, ve(b, p) { ee.haiO(b, { loai, nhan: ['*E*_{1}', '', '*E*_{2}', '*R*_{1}', '*R*_{3}'], nut: [] }); b.chu(312, 104, '*R*_{2}', { o: 1 }); o(b, 210, '*I*_{1}', p.a); o(b, 392, '*I*_{2}', p.c);
  const k = 1 - p.h; b.ten(276, 148 - 38, 276, 148 + 38 - 0, 'm', 4, 16, p.a * k).ten(324, 148 + 24, 324, 148 - 24, 'm', 4, 16, p.c * k).ten(276, 180, 276, 210, 'm', 4, 16, p.h).chu(264, 202, '*I*_{1} − *I*_{2}', { a: 'phai', c: 'm', o: p.h }); }, canh: [
  { ten: 'Dòng mắt lưới bên trái', chu: 'Dòng *I*_{1} chạy quanh mắt lưới bên trái và đi xuống qua *R*_{2}.', buoc: [[900, { a: 1 }]] },
  { ten: 'Dòng mắt lưới bên phải', chu: 'Dòng *I*_{2} chạy quanh mắt lưới bên phải và đi lên qua *R*_{2}.', buoc: [[900, { c: 1 }]] },
  { ten: 'Dòng điện thật ở nhánh giữa', chu: 'Hai dòng mắt lưới ngược chiều nhau ở đây nên trừ nhau.', buoc: [[1100, { h: 1 }]] }] };
const nham = sai => b => { ee.haiO(b, { loai, nhan: ['21 V', '6 Ω', '11 V', '3 Ω', '8 Ω'], nut: [] }); ee.dong(b, 'g', sai ? 100 : 30, sai ? '6.5 A' : '1.5 A'); };
HK.bai['ee2011-c1-b5'] = { mon: 'ee2011', ten: 'Phương pháp dòng mắt lưới', phut: 7, moi: ['mắt lưới', 'dòng mắt lưới', 'nhánh chung'], khoi: [
  'Một bóng đèn đang sáng nhờ một nguồn. Nối thêm nguồn thứ hai vào mạch thì đèn lại tối đi.', { hinh: mo },
  'Từ đây ta vẽ đèn bằng ký hiệu điện trở *R*_{2}. Mạch có {v:*E*_{1}} = 21 V, {v:*E*_{2}} = 11 V, {p:*R*_{1}} = 3 Ω, {p:*R*_{2}} = 6 Ω, {p:*R*_{3}} = 8 Ω. Cực dương của *E*_{2} ở phía dưới. Khi cả hai nguồn cùng nối vào mạch thì dòng điện qua đèn là bao nhiêu?',
  'Mạch này giải được bằng phương pháp điện thế nút. Bài này học cách thứ hai, lấy luôn dòng điện làm ẩn, vì có đề thi yêu cầu dùng cách đó.',
  { h: 'Mỗi mắt lưới một dòng điện' },
  '**Mắt lưới** là vòng mà bên trong không có vòng nào khác. Mạch này có hai mắt lưới, vòng lớn bao ngoài không phải mắt lưới. Ta coi như mỗi mắt lưới có một dòng điện riêng chạy quanh, gọi là **dòng mắt lưới**. Ta chọn chiều kim đồng hồ cho mọi dòng mắt lưới. Kết quả âm nghĩa là dòng đó chạy ngược lại.', { hinh: luoi },
  'Nhánh thuộc cả hai mắt lưới, như nhánh có *R*_{2}, gọi là **nhánh chung**. Dòng điện đi xuống qua nhánh này là {m:*I*_{1}} − {m:*I*_{2}}. Nhánh có *R*_{1} chỉ thuộc mắt lưới bên trái nên có dòng điện {m:*I*_{1}}. Tương tự, dòng điện qua *R*_{3} là {m:*I*_{2}}.',
  { h: 'Viết ĐKA cho từng mắt lưới' },
  'Mỗi dòng mắt lưới đi vào một nút rồi đi ra khỏi chính nút đó, nên ĐKD luôn đúng. Ta chỉ cần viết ĐKA, đi theo chiều kim đồng hồ.',
  'Ở mắt lưới bên trái, điện thế tăng 21 V ở *E*_{1}, giảm 3{m:*I*_{1}} ở *R*_{1} và giảm 6({m:*I*_{1}} − {m:*I*_{2}}) ở *R*_{2}. Ở mắt lưới bên phải, ta đi lên qua *R*_{2}, cùng chiều với {m:*I*_{2}}, nên điện thế giảm 6({m:*I*_{2}} − {m:*I*_{1}}). Điện thế còn giảm 8{m:*I*_{2}} ở *R*_{3} và tăng 11 V ở *E*_{2}, vì ta qua *E*_{2} từ cực âm sang cực dương.',
  { ct: 'Điện thế giảm ở nhánh chung = {p:*R*}({m:*I*_{đang xét}} − {m:*I*_{bên cạnh}})', khi: ['{m:*I*_{đang xét}}: dòng của mắt lưới đang viết ĐKA. {m:*I*_{bên cạnh}}: dòng của mắt lưới còn lại đi qua {p:*R*}.', 'Dùng khi mọi dòng mắt lưới được chọn cùng chiều kim đồng hồ.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Tính dòng điện qua đèn khi cả hai nguồn cùng nối vào mạch.',
  { mau: [['ĐKA cho mắt lưới bên trái', '21 = 3*I*_{1} + 6(*I*_{1} − *I*_{2}), 9*I*_{1} − 6*I*_{2} = 21', 'Gom lại theo từng ẩn.'], ['ĐKA cho mắt lưới bên phải', '11 = 8*I*_{2} + 6(*I*_{2} − *I*_{1}), −6*I*_{1} + 14*I*_{2} = 11', 'Gom lại như trên.'], ['Giải hệ hai phương trình', '*I*_{1} = 4 A, *I*_{2} = 2.5 A', 'Bấm máy tính, phần giải hệ hai ẩn.'], ['Dòng điện qua đèn', '*I*_{1} − *I*_{2} = 4 − 2.5 = 1.5 A, chạy xuống', 'Khi chưa nối nguồn 2, dòng điện qua *R*_{1} là 21 / (3 + 6) = 2.33 A và đi hết qua đèn. Nối nguồn 2 thì dòng điện đó tăng lên 4 A, nhưng 2.5 A rẽ sang nhánh của nguồn 2, nên đèn tối đi.']] },
  { h: 'Chỗ dễ nhầm' }, 'Dòng điện qua {p:*R*_{2}} bằng bao nhiêu?', { doi: [{ khung: [40, 20, 540, 236], hinh: nham(0), t: 'Hai dòng ngược chiều nhau: 4 − 2.5 = 1.5 A.' }, { khung: [40, 20, 540, 236], hinh: nham(1), t: 'Cộng hai dòng mắt lưới ra 6.5 A. Cách này quên rằng ở nhánh chung, *I*_{2} đi lên còn *I*_{1} đi xuống.' }] },
  { h: 'Luyện tập' }, { cau: 'ee-c1-b5' }
] };
HK.so.push({ mon: 'ee2011', chuong: 'c1', ct: 'Điện thế giảm ở nhánh chung = {p:*R*}({m:*I*_{đang xét}} − {m:*I*_{bên cạnh}})', khi: ['Phương pháp dòng mắt lưới: mỗi mắt lưới một dòng chạy theo chiều kim đồng hồ, viết ĐKA cho từng mắt lưới, rồi giải hệ.', 'Dùng khi đề yêu cầu, hoặc khi số dòng mắt lưới chưa biết ít hơn số điện thế nút chưa biết.'] });
})();
