/* Dạng bài tính, để hẹn ôn theo dạng. Chương nào có ở đây thì ôn theo dạng, chưa có thì ôn theo từng câu.
   cau: các câu theo thứ tự gặp, câu cỡ đề thi để sau cùng. Câu cùng đề (chung) tự đi theo câu gốc, không ghi ở đây.
   kieu: các nhóm câu mà nhóm nào cũng cần tự giải đúng ít nhất một câu thì mới coi là vững.
   nhan: dòng “Nhận ra khi”, chỉ hiện sau khi làm xong. Câu luyện một bước (c1-b1, c1-b2) và bài làm dở không thuộc dạng nào */
HK.dang = {
  'c1-d1': { cau: ['c1-thanh', 'c1-d1-3', 'c1-d1-4', 'c1-d1-2'], nhan: 'mọi lực nằm dọc trục thanh, đã cho số hết hoặc chỉ thiếu một lực. Thanh có nhiều đoạn to nhỏ khác nhau, hoặc lực đặt ở nhiều chỗ.' },
  'c1-d2': { cau: ['c1-den', 'c1-chot', 'c1-d2-3', 'c1-d2-4'], nhan: 'đề cho tải đặt lên một vật được giữ (đèn, dầm, thanh cứng), không cho lực trong thanh, dây hay chốt.' },
  'c1-d3': { cau: ['c1-don', 'c1-doi', 'c1-d3-3', 'c1-d3-4', 'c1-d3-5'], nhan: 'hai vật bị kéo trượt lên nhau, giữa chúng có bu lông, chốt, then hoặc lớp keo giữ lại.' },
  'c1-d4': { cau: ['c1-dk', 'c1-d4-2', 'c1-d4-3', 'c1-d4-4'], kieu: [['c1-dk', 'c1-d4-3', 'c1-d4-4'], ['c1-d4-2', 'c1-d4-4']], nhan: 'cho mức hỏng và F.S., hoặc cho sẵn *σ*_{allow}, *τ*_{allow}. Hỏi đường kính, chiều dài, bề rộng nhỏ nhất, hoặc cỡ bán sẵn.' },
  'c1-d5': { cau: ['c1-d5-1', 'c1-d5-3', 'c1-d5-4', 'c1-d5-2'], nhan: 'đã biết kích thước và mức cho phép, hỏi tải lớn nhất. Có từ hai chỗ có thể hỏng, như hai dây, hoặc thanh và chốt.' },
  'c1-d6': { cau: ['c1-day', 'c1-d6-2', 'c1-d6-3', 'c1-d6-4'], kieu: [['c1-day', 'c1-d6-2'], ['c1-d6-3', 'c1-d6-4']], nhan: 'đề cho một vật quay, hạ xuống hoặc bị kéo lệch bao nhiêu, hỏi biến dạng dài của dây hoặc khối gắn vào vật đó. Không có lực nào.' },
  'c1-d7': { cau: ['c1-goc', 'c1-d7-2', 'c1-d7-3'], nhan: 'đề cho một góc vuông bị xô lệch, hỏi *γ* hoặc góc còn lại.' }
};
