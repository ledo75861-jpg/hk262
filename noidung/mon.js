/* Năm môn, chương và thứ tự bài. Thêm bài mới: thêm mã bài vào đây và thêm thẻ script trong index.html.
   so: cách viết số và khoảng cách giữa các đáp án của riêng môn đó, xem js/luyen.js. Không ghi thì theo cách chung */
HK.mon = [
  { id: 'tr2005', ma: 'TR2005', ten: 'Cơ học vật rắn biến dạng', gioi: 'Thanh thép bị kéo thì dài ra, dầm bị ấn thì cong đi. Môn này tính xem một vật chịu được lực lớn tới đâu, và vật đó biến dạng bao nhiêu.', thi: 'Sách chính: Hibbeler, Mechanics of Materials, bản 10. Quá trình 20%, bài tập lớn 10%, giữa kỳ 20%, cuối kỳ 50%, thi viết.', chuong: [
    { id: 'c1', ten: 'Ứng suất và biến dạng', bai: [1, 2, 3, 4, 5, 6].map(i => `tr2005-c1-b${i}`), luyen: ['c1-do2', 'c1-thanh', 'c1-ts1', 'c1-chbd', 'c1-den', 'c1-don', 'c1-doi', 'c1-ts2', 'c1-chot', 'c1-dk', 'c1-ts3', 'c1-d5-1', 'c1-day', 'c1-goc', 'c1-ch1', 'c1-ch2', 'c1-ch3', 'c1-ch4', 'c1-ch5', 'c1-ch6', 'c1-d1-2', 'c1-d1-3', 'c1-d1-4', 'c1-d2-3', 'c1-d2-4', 'c1-d3-3', 'c1-d3-4', 'c1-d3-5', 'c1-d4-2', 'c1-d4-3', 'c1-d4-4', 'c1-d5-2', 'c1-d5-3', 'c1-d5-4', 'c1-d6-2', 'c1-d6-3', 'c1-d6-4', 'c1-d7-2', 'c1-d7-3'] },
    { id: 'c2', ten: 'Cơ tính vật liệu và định luật Hooke', bai: [1, 2, 3, 4, 5, 6].map(i => `tr2005-c2-b${i}`), luyen: ['c2-do2', 'c2-thanh', 'c2-E', 'c2-ts1', 'c2-du', 'c2-ts2', 'c2-cp', 'c2-poat', 'c2-ts3', 'c2-nu', 'c2-dem', 'c2-dk', 'c2-b2', 'c2-d1-3', 'c2-d1-4', 'c2-d2-3', 'c2-d2-4', 'c2-d3-2', 'c2-d3-3', 'c2-d4-3', 'c2-d4-4', 'c2-d5-2', 'c2-d5-3', 'c2-d5-4', 'c2-d6-2', 'c2-d6-3', 'c2-d6-4', 'c2-ch1', 'c2-ch2', 'c2-ch3', 'c2-ch4', 'c2-ch5', 'c2-ch6'] },
    { id: 'c3', ten: 'Kéo, nén dọc trục', bai: [1, 2, 3, 4, 5, 6].map(i => `tr2005-c3-b${i}`), luyen: ['c3-do2', 'c3-thanh', 'c3-ts1', 'c3-cap', 'c3-treo', 'c3-hai', 'c3-ts2', 'c3-cot', 'c3-tc', 'c3-nhiet', 'c3-ts3', 'c3-lo', 'c3-tai', 'c3-d1-4', 'c3-d1-3', 'c3-d1-2', 'c3-d2-4', 'c3-d2-3', 'c3-d2-2', 'c3-d3-2', 'c3-d3-4', 'c3-d3-3', 'c3-d4-4', 'c3-d4-3', 'c3-d4-2', 'c3-d5-4', 'c3-d5-3', 'c3-d5-5', 'c3-d6-2', 'c3-d6-3', 'c3-d6-4', 'c3-d7-3', 'c3-ch1', 'c3-ch2', 'c3-ch3', 'c3-ch4', 'c3-ch5', 'c3-ch6', 'c3-ch7'] },
    { id: 'c4', ten: 'Xoắn', bai: [1, 2, 3, 4, 5, 6, 7].map(i => `tr2005-c4-b${i}`), luyen: ['c4-do1', 'c4-do2', 'c4-truc', 'c4-bdt', 'c4-ts1', 'c4-dai', 'c4-ong', 'c4-bdu', 'c4-ts2', 'c4-cs', 'c4-rang', 'c4-goc', 'c4-ts3', 'c4-hai', 'c4-ban', 'c4-d1-5', 'c4-d1-6', 'c4-d2-3', 'c4-d2-5', 'c4-d2-4', 'c4-d3-4', 'c4-d3-3', 'c4-d4-3', 'c4-d4-4', 'c4-d4-2', 'c4-d5-4', 'c4-d5-3', 'c4-d5-2', 'c4-d5-5', 'c4-ch1', 'c4-ch2', 'c4-ch3', 'c4-ch4', 'c4-ch5'] },
    { id: 'c5', ten: 'Biểu đồ lực cắt và mô men uốn', bai: [1, 2, 3, 4, 5, 6, 7].map(i => `tr2005-c5-b${i}`), luyen: ['c5-do1', 'c5-do2', 'c5-hai', 'c5-bdv', 'c5-ts1', 'c5-phan', 'c5-bdm', 'c5-ts2', 'c5-gop', 'c5-tuong', 'c5-chia', 'c5-ts3', 'c5-mo', 'c5-ch1', 'c5-ch2', 'c5-ch3', 'c5-ch4', 'c5-ch5', 'c5-d1-3', 'c5-d1-4', 'c5-d3-3', 'c5-d3-4', 'c5-d4-2', 'c5-d4-3', 'c5-d4-4', 'c5-d4-5', 'c5-d5-2', 'c5-d5-3', 'c5-d5-4'] },
    { id: 'c6', ten: 'Ứng suất trong dầm', bai: [1, 2, 3, 4, 5, 6, 7, 8].map(i => `tr2005-c6-b${i}`), luyen: ['c6-do1', 'c6-tuong', 'c6-rai', 'c6-bds', 'c6-ts1', 'c6-do2', 'c6-hop', 'c6-chuT', 'c6-ts2', 'c6-bdt', 'c6-ts3', 'c6-dinh', 'c6-chon', 'c6-tai', 'c6-ch1', 'c6-ch2', 'c6-ch3', 'c6-ch4', 'c6-ch5', 'c6-d1-5', 'c6-d2-3', 'c6-d2-4', 'c6-d3-3', 'c6-d3-4', 'c6-d3-5', 'c6-d4-3', 'c6-d4-4', 'c6-d5-3', 'c6-d5-4', 'c6-d6-2', 'c6-d6-3', 'c6-d6-4'] },
    { id: 'c7', ten: 'Trạng thái ứng suất, vòng tròn Mohr và chuẩn bền', bai: [1, 2, 3, 4, 5, 6, 7, 8].map(i => `tr2005-c7-b${i}`), luyen: ['c7-do1', 'c7-tho', 'c7-nen', 'c7-ts2', 'c7-ch7', 'c7-ch1', 'c7-ts1', 'c7-xoan', 'c7-fs', 'c7-gang', 'c7-do2', 'c7-ts3', 'c7-tai', 'c7-ch8', 'c7-ch2', 'c7-ch3', 'c7-ch4', 'c7-ch5', 'c7-ch6', 'c7-d1-5', 'c7-d2-2', 'c7-d2-3', 'c7-d2-4', 'c7-d3-1', 'c7-d3-2', 'c7-d3-3', 'c7-d3-4', 'c7-d4-1', 'c7-d4-2', 'c7-d4-3', 'c7-d4-4', 'c7-d5-5', 'c7-d6-3', 'c7-d6-4'] },
    { id: 'c8', ten: 'Độ võng của dầm', bai: [1, 2, 3, 4, 5, 6, 7].map(i => `tr2005-c8-b${i}`), luyen: ['c8-do1', 'c8-do2', 'c8-ghep', 'c8-ts1', 'c8-tai', 'c8-duong', 'c8-ts2', 'c8-chong', 'c8-treo', 'c8-ts3', 'c8-giua', 'c8-ch1', 'c8-ch2', 'c8-ch3', 'c8-ch4', 'c8-ch5', 'c8-d1-2', 'c8-d1-3', 'c8-d2-2', 'c8-d2-3', 'c8-d2-4', 'c8-d3-4', 'c8-d4-1', 'c8-d4-2', 'c8-d4-3', 'c8-d4-4', 'c8-d4-5', 'c8-d5-5', 'c8-d6-3', 'c8-d6-4'] },
    { id: 'c9', ten: 'Năng lượng và nguyên lý Castigliano', bai: [1, 2, 3, 4, 5, 6, 7].map(i => `tr2005-c9-b${i}`), luyen: ['c9-do1', 'c9-ts1', 'c9-tuong', 'c9-dinh', 'c9-ts2', 'c9-ao', 'c9-chia', 'c9-rai', 'c9-ts3', 'c9-xa', 'c9-ch1', 'c9-ch2', 'c9-ch3', 'c9-ch4', 'c9-ch5', 'c9-ch6', 'c9-ch7', 'c9-d1-2', 'c9-d1-3', 'c9-d1-4', 'c9-d2-2', 'c9-d2-3', 'c9-d2-4', 'c9-d3-4', 'c9-d4-3', 'c9-d4-4', 'c9-d4-5', 'c9-d5-3', 'c9-d5-4', 'c9-d6-4', 'c9-d6-5', 'c9-d6-6'] }] },
  { id: 'sp1031', ma: 'SP1031', ten: 'Triết học Mác - Lênin', soTay: ['Sổ khái niệm', 'Mỗi dòng ghi một khái niệm và cách nhận ra.'], gioi: 'Ba chương: khái luận về triết học, duy vật biện chứng, duy vật lịch sử.', thi: 'Giáo trình của Bộ Giáo dục và Đào tạo, 2021. Quá trình 20%, bài tập lớn 30%, thi 50%, trắc nghiệm, không dùng tài liệu.', chuong: [
    { id: 'c1', ten: 'Khái luận về triết học', bai: ['sp1031-c1-b1', 'sp1031-c1-b2', 'sp1031-c1-b3', 'sp1031-c1-b4', 'sp1031-c1-b5', 'sp1031-c1-b6', 'sp1031-c1-b7', 'sp1031-c1-b8', 'sp1031-c1-b9', 'sp1031-c1-b10', 'sp1031-c1-b11', 'sp1031-c1-b12', 'sp1031-c1-b13', 'sp1031-c1-b14', 'sp1031-c1-b15', 'sp1031-c1-b16', 'sp1031-c1-b17', 'sp1031-c1-b18', 'sp1031-c1-b19', 'sp1031-c1-b20'] },
    { id: 'c2', ten: 'Chủ nghĩa duy vật biện chứng' },
    { id: 'c3', ten: 'Chủ nghĩa duy vật lịch sử' }] },
  { id: 'ee2011', ma: 'EE2011', ten: 'Kỹ thuật điện - điện tử', gioi: 'Ba phần: mạch điện, máy điện, linh kiện và mạch điện tử.', thi: 'Giữa kỳ và cuối kỳ đều trắc nghiệm. Chưa rõ tỉ lệ điểm.', chuong: [
    { id: 'c1', ten: 'Mạch một chiều', bai: ['ee2011-c1-b1'] },
    { id: 'c2', ten: 'Mạch xoay chiều một pha' },
    { id: 'c3', ten: 'Công suất và hệ số công suất' },
    { id: 'c4', ten: 'Mạch ba pha' },
    { id: 'c5', ten: 'Máy biến áp một pha' },
    { id: 'c6', ten: 'Động cơ không đồng bộ ba pha' },
    { id: 'c7', ten: 'Máy phát đồng bộ ba pha' },
    { id: 'c8', ten: 'Máy phát và động cơ một chiều' },
    { id: 'c9', ten: 'Diode, chỉnh lưu, ổn áp zener' },
    { id: 'c10', ten: 'Transistor' },
    { id: 'c11', ten: 'Opamp' }] },
  { id: 'mt1009', ma: 'MT1009', ten: 'Phương pháp tính', so: { le: 4, cach: 2 }, gioi: 'Tính gần đúng khi không giải được ra công thức gọn: phương trình, hệ phương trình, nội suy, tích phân, phương trình vi phân.', thi: 'Sách chính: Lê Thái Thanh, 2017. Có bài tập lớn, giữa kỳ, cuối kỳ. Chưa rõ tỉ lệ điểm.', chuong: [
    { id: 'c1', ten: 'Số gần đúng và sai số', bai: ['mt1009-c1-b1', 'mt1009-c1-b2', 'mt1009-c1-b3', 'mt1009-c1-b4'] },
    { id: 'c2', ten: 'Giải phương trình một ẩn', bai: ['mt1009-c2-b1', 'mt1009-c2-b2', 'mt1009-c2-b3', 'mt1009-c2-b4', 'mt1009-c2-b5', 'mt1009-c2-b6', 'mt1009-c2-b7', 'mt1009-c2-b8', 'mt1009-c2-b9'] },
    { id: 'c3', ten: 'Hệ phương trình tuyến tính' },
    { id: 'c4', ten: 'Nội suy và xấp xỉ hàm' },
    { id: 'c5', ten: 'Đạo hàm và tích phân số', bai: ['mt1009-c5-b2', 'mt1009-c5-b3'] },
    { id: 'c6', ten: 'Phương trình vi phân với điều kiện đầu' },
    { id: 'c7', ten: 'Bài toán biên của phương trình vi phân cấp hai' },
    { id: 'c8', ten: 'Phương trình đạo hàm riêng và truyền nhiệt' }] },
  { id: 'en1003', ma: 'EN1003', ten: 'Con người và môi trường', gioi: 'Con người và phát triển, sinh thái và tài nguyên, tác động qua lại, chính sách và công cụ quản lý.', thi: 'Báo cáo nhóm và thi cuối kỳ. Chưa rõ tỉ lệ điểm.', chuong: [{ id: 'c1', ten: 'Nội dung theo giáo trình' }] }
];
