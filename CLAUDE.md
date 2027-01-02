# Web học kỳ 2 (HK262)

Web tự học 5 môn suốt học kỳ, không chỉ để ôn thi. Đọc web là đủ hiểu bài và làm được bài, không cần hỏi thêm trong chat mới hiểu. Trả lời và viết nội dung bằng tiếng Việt, gọi người học là "bạn".

## Môn học và nguồn

Nội dung bám theo sổ tay môn học: `https://hcmut.edu.vn/study/handbook/subject/<MÃ MÔN>` (trang dựng bằng JavaScript, cần mở bằng trình duyệt).

| Môn | Sách chính | Nội dung | Thi |
| --- | --- | --- | --- |
| TR2005 Cơ học vật rắn biến dạng | Hibbeler, Mechanics of Materials, bản 10, 2018 | Xem danh sách chương bên dưới | Quá trình 20%, bài tập lớn 10%, giữa kỳ 20%, cuối kỳ 50%. Bài viết |
| SP1031 Triết học Mác - Lênin | Giáo trình của Bộ GD&ĐT, 2021 | 3 chương: khái luận, duy vật biện chứng, duy vật lịch sử | Quá trình 20%, bài tập lớn 30%, thi 50%. Trắc nghiệm, không dùng tài liệu |
| EE2011 Kỹ thuật điện - điện tử | Sổ tay ghi Robertson 2008, bài giảng Nguyễn Thế Kiệt 2009. Sách đang có: Nguyễn Kim Đính, Nilsson, Boylestad, Nasar | 11 chương: mạch điện (1–4), máy điện (5–8), linh kiện và mạch điện tử (9–11) | Giữa kỳ và cuối kỳ trắc nghiệm. Chưa rõ tỉ lệ điểm |
| MT1009 Phương pháp tính | Lê Thái Thanh, 2017 (chưa có). Ký hiệu, cách chọn điểm đầu, cách làm tròn theo slide và đề cũ | 8 chương: sai số, phương trình phi tuyến, hệ tuyến tính, nội suy và xấp xỉ, đạo hàm và tích phân, phương trình vi phân, bài toán biên, phương trình đạo hàm riêng | Có bài tập lớn, giữa kỳ, cuối kỳ. Chưa rõ tỉ lệ và hình thức |
| EN1003 Con người và môi trường | Lê Thị Thanh Mai, 2009 | Con người và phát triển, sinh thái và tài nguyên, tác động qua lại, chính sách và công cụ quản lý | Báo cáo nhóm và cuối kỳ. Chưa rõ tỉ lệ |

Chỗ nào ghi "chưa rõ" thì hỏi, không tự đoán.

Tài liệu từng môn nằm trong `D:\HK262` trên máy người dùng, chỉ để đọc. Thiếu tài liệu, hoặc trang không đọc được, thì báo người dùng, không viết theo trí nhớ. Mục "Bài giảng cần dạy trước" trong ngân hàng đề là danh sách ý mà bài giảng cần có.

Chương của EE2011, MT1009, SP1031 chia theo danh sách dạng của môn, tên chương ghi trong `noidung/mon.js`.

### Mã của từng môn

| Môn | Bài giảng | Câu và dạng |
| --- | --- | --- |
| TR2005 | `tr2005-c1-b1` | `c1-d1-2`, `c1-d1` |
| EE2011 | `ee2011-c1-b1` | `ee-c1-d1-1`, `ee-c1-d1` |
| MT1009 | `mt1009-c1-b1` | `mt-c1-d1-1`, `mt-c1-d1` |
| SP1031 | `sp1031-c1-b1` | `sp-c1-d1-1`, `sp-c1-d1` |

Câu cuối bài giảng của môn mới là `ee-c1-b1`. Mã của TR2005 giữ nguyên.

### Chương của TR2005 (tạm, chờ slide)

1. Ứng suất và biến dạng (Hibbeler chương 1, 2)
2. Cơ tính vật liệu và định luật Hooke (3)
3. Kéo, nén dọc trục (4)
4. Xoắn (5)
5. Biểu đồ lực cắt và mô men uốn (6)
6. Ứng suất pháp và ứng suất cắt trong dầm (6, 7)
7. Trạng thái ứng suất, vòng tròn Mohr và chuẩn bền (9, 10)
8. Độ võng của dầm (12)
9. Năng lượng và nguyên lý Castigliano, gồm chuyển vị giàn (14)

Tải trọng kết hợp (8) và ổn định cột (13) chờ slide mới quyết định.

Đề cuối kỳ 2022-2023 để đối chiếu: tự luận, 90 phút, được mang 2 tờ A4. Uốn dầm 4 điểm, xoắn 3 điểm, chuyển vị giàn 3 điểm.

## Mỗi bài giảng

1. **Mở bài bằng hiện tượng (phần đọc trước, 5–10 phút):** xem mục "Cách mở bài".
2. **Đề bài dùng chung:** một vật, một bộ số liệu dùng xuyên suốt cả bài, có hình riêng.
3. **Giảng từng ý:** hình nằm ngay cạnh ý nó giải thích.
4. **Công thức dạng chữ:** giống slide, kèm điều kiện để dùng được.
5. **Một bài mẫu** giải trọn tới đáp số.
6. **Chỗ dễ nhầm:** cách đúng và cách nhầm thành hai hình cùng kích thước, cạnh nhau, đánh dấu chỗ lệch.
7. **Chứng minh dài:** để gần cuối bài, bấm mới mở.
8. **Một câu luyện tập** của đúng bài đó ở cuối bài, dùng bộ số khác với trang luyện tập.

Mỗi chương có một sổ công thức: công thức dạng chữ, nghĩa từng ký hiệu, dùng khi nào. Không có phần thẻ.

## Cách làm một chương

1. Lập dàn ý.
2. Soạn bài giảng và luyện tập.
3. Giải lại mọi đáp số bằng cách khác.
4. Xem từng bước của từng hình ở cỡ laptop và cỡ điện thoại.
5. Nhờ một Claude khác chưa biết gì về bài đọc thử theo ba việc ở mục "Cách giảng riêng của từng môn", rồi sửa.

Kiểu bài giống chương trước thì làm luôn. Kiểu mới thì dừng hỏi trước khi làm.

Để không sót ý, mỗi chương qua thêm bốn bước:

- **A. Trước khi soạn:** lập bảng gồm ba cột: ý cần dạy | lấy từ đâu (đề cương, ngân hàng đề, mục lục sách) | bài nào dạy. Ý nào chưa có bài thì thêm bài, hoặc ghi lý do bỏ. Gửi người dùng xem bảng này rồi mới soạn.
- **B. Sau khi soạn:** nhờ một Claude khác chưa soạn chương này lấy mỗi dạng trong ngân hàng đề một câu, giải chỉ bằng bài giảng. Báo lại dạng nào không giải được và thiếu ý gì.
- **C. Chương chưa qua bước B** thì trang chương ghi "đang soạn". Khai báo `soan` ở chương đó trong `noidung/mon.js`, giá trị là một câu ngắn nói chương còn thiếu phần nào. Qua bước B thì bỏ khai báo này.
- **D. Xong cả môn:** kiểm ký hiệu, quy ước dấu và thứ tự kiến thức giữa các chương. Khi có slide của lớp thì làm lại bước A với slide.

## Cách giảng riêng của từng môn

Các quy tắc viết bài áp dụng cho mọi môn. Mỗi môn có thêm phần riêng:

- **Mọi môn:** cả bài theo một vật để nhìn, như cây dầm của TR2005.
- **EE2011:** số phức, đạo hàm hay tích phân thì giải thích ngay chỗ dùng, vừa đủ để làm bài.
- **MT1009:** mở bài bằng một bài toán mà cách giải quen thuộc không ra được. Mỗi lần lặp nói trên đồ thị thấy gì trước, rồi mới thế số. Bài nào cũng có điều kiện dùng được và sai số.
- **SP1031:** thuật ngữ đúng như giáo trình và ghi số trang, lời giảng viết bằng lời của mình, không chép đoạn sách. Khái niệm hay bị lẫn với nhau thì dạy thành cặp, chỉ ra đúng chỗ khác.

Kiểu bài nào được duyệt thì ghi cách giảng vào `cach-giang/<môn>.md`, cùng với ký hiệu, quy ước dấu và màu của môn đó. Bài sau cùng kiểu thì viết tiếp, không cần hỏi lại. Kiểu bài mới thì dừng hỏi.

Trước khi gửi một bài, nhờ một Claude khác chưa biết gì về bài làm ba việc:

1. Chỉ dùng bài giảng, giải câu luyện tập của bài, mỗi bước chỉ ra dựa vào câu nào. Bước nào không chỉ ra được là bài còn thiếu.
2. Liệt kê câu, hình, ký hiệu nào không dùng tới khi giải, và câu nào nói điều hiển nhiên. Xét bỏ theo mục "Bố cục và câu chữ của các môn mới".
3. Đọc riêng từng câu như đang nghe giảng. Câu nào nghe lạ, thiếu chủ ngữ hoặc đọc lại mới hiểu thì viết lại.

Làm xong ba việc, Claude đọc thử viết thêm một câu: học xong bài này làm được việc gì mà trước đó chưa làm được. Không viết được câu đó thì sửa bài rồi mới gửi.

Chương mà ngân hàng đề chưa kiểm xong thì viết bài giảng trước, trang luyện tập thêm sau: chưa khai báo `luyen` thì chương đó không có mục luyện tập.

## Bố cục và câu chữ của các môn mới

Áp dụng cho EE2011, MT1009, SP1031, EN1003. Chỗ nào khác với các mục bên dưới thì theo mục này. Giọng văn chuẩn: bài 1 và bài 2 chương 1 của TR2005.

**Trước khi viết bài**, trả lời ba câu. Thiếu một câu thì chưa viết:

1. Trước bài này, người đọc chưa làm được việc gì?
2. Học xong thì làm được câu nào trong ngân hàng đề?
3. Điều nêu ở câu mở bài được giải thích ở đâu trong bài?

**Bố cục**

1. Mỗi bài trả lời đúng một câu hỏi. Có câu hỏi thứ hai thì tách thành bài mới.
2. Mỗi bài tối đa 600 từ kể cả lời của hình (không tính phần bấm mới mở), 4 tên gọi hoặc đại lượng mới, 4 hình, 5 bước bấm. Vượt thì tách bài, không nén câu cho ngắn. `kiem.py` báo bài vượt mức. Tên gọi mới khai báo ở `moi` của bài. Một cặp hình "Chỗ dễ nhầm" tính là một hình. Hình và chữ của câu luyện tập không tính.
3. Cả bài dùng một vật, từ câu mở đầu tới bài mẫu. Số liệu của đề đưa ra ngay sau hình mở đầu, các hình sau dùng luôn số đó.
4. Mỗi ý chỉ nói một lần. Lời của hình đã nói thì đoạn chữ dưới hình chỉ gọi tên và đưa công thức.
5. Câu nào mà bài mẫu và câu luyện tập không dùng tới thì bỏ, hoặc chuyển sang bài dùng tới nó. Trừ câu mở đầu, định nghĩa, lời giải thích vì sao, và điều kiện dùng của công thức.
6. MT1009 không cần vẽ vật thật bên cạnh trục số hay đồ thị, vì đồ thị chính là vật đang xét.
7. Kiến thức phổ thông thì nhắc một câu ở bài cần dùng. Nhiều ý cần ôn thì gom vào một bài, không tách mỗi ý một bài.
8. Tính xong một lần bằng số rồi mới đưa công thức tổng quát.
9. Các số trong bài mẫu khác nhau, bước chia khác 1, để bỏ sót bước nào cũng ra đáp số khác.
10. Hình "Chỗ dễ nhầm" dùng lại cách vẽ của bài, không đổi sang hình khác.

**Câu chữ**

1. Người đọc chưa biết kiến thức mới của bài, nhưng đã biết kiến thức phổ thông và chuyện thường ngày. Không viết điều hiển nhiên hoặc điều nhìn hình là thấy, như "Đèn tắt", "Hai hình chỉ khác chiều mũi tên".
2. Chữ dùng để nói điều người đọc không tự thấy được: vì sao, và từ đó tính được gì. Giữ lý do chọn công thức và lý do của từng bước tính.
3. Viết câu đầy đủ, có chủ ngữ, như đang giảng trên lớp. Không viết một chuỗi câu cụt.
4. Từ đã học ở phổ thông (dòng điện, mạch kín, đồ thị, chỉ số dưới) thì dùng thẳng. "Chưa có thuật ngữ" ở mục "Cách mở bài" chỉ nói về thuật ngữ mới của bài. Sách có từ thì dùng từ của sách.
5. Cách vẽ không phải sự thật. Điện thế vẽ thành độ cao, nhưng điện tích không lên cao hay tụt xuống, chỉ có điện thế tăng hay giảm.
6. Lời của hình không tả nét vẽ ("được vẽ đậm", "vẽ nét đứt"). Cần thì ghi chú thẳng lên hình.
7. Không dùng "cái này", "cái kia", "thứ đó" khi gọi tên được. Với mạch điện thì dùng "điểm", "vị trí" thay cho "chỗ".
8. Câu hỏi dẫn dắt nói rõ đang hỏi về vật nào, đọc một lần là hiểu.

| Không viết | Viết |
| --- | --- |
| Hở một chỗ. Hai bóng tắt cùng lúc. Vậy có một thứ chạy qua cả hai bóng, và chỉ chạy khi vòng kín. | Ngắt dây ở bất kỳ điểm nào thì cả hai đèn cùng tắt, vì dòng điện chỉ chạy khi mạch kín. |
| Ắc quy nâng điện tích lên cao, rồi điện tích tụt xuống qua hai đèn và làm đèn sáng. | Ắc quy giữ cho điện thế ở cực dương cao hơn ở cực âm, nên có dòng điện chạy qua hai đèn. Qua mỗi đèn, điện thế giảm đi một phần. |
| Đèn tắt, cả điện áp của pin nằm trên diode. | Diode không cho dòng điện đi qua nên đèn tắt. Lúc này điện áp giữa hai đầu diode bằng điện áp của pin. |
| Từ thông lớn đã đủ làm đèn sáng chưa? | Giữ khung đứng yên ở vị trí có từ thông lớn nhất thì đèn có sáng không? |
| Ít đường sức xuyên qua khung hơn. | Nhìn dọc theo đường sức thì khung nghiêng trông hẹp hơn, nên ít đường sức xuyên qua khung hơn. |

## Cách mở bài

Bài nào cũng đi theo thứ tự này. Mẫu: bài "Biểu đồ lực cắt và mô men uốn" (Mẫu 4).

1. Một câu tả điều nhìn thấy được, chưa có thuật ngữ và ký hiệu: "Ấn xuống một cây dầm thì nó cong đi, nhưng không phải chỗ nào cũng cong như nhau."
2. Hình đầu tiên chứng minh đúng câu đó. Hình vẽ hiện tượng, không vẽ đề bài, không ghi số liệu.
3. Lời đọc hình: chỉ vào chỗ đáng chú ý nhất và nói nó dẫn tới hậu quả gì ("dễ gãy nhất ở đó").
4. Hình có hai thứ dễ bị gộp làm một thì tách ra ngay: ghi tên cả hai lên hình, rồi nói mỗi thứ là gì ("chỗ cong gắt nhất" và "chỗ võng thấp nhất").
5. Giới thiệu các đại lượng của bài, từng cái một, theo mục "Giới thiệu đại lượng mới".
6. Sau đó mới tới đề bài với số liệu và ký hiệu.

Câu mở đầu nên tránh: "Mỗi chỗ trên dầm chịu một mức khác nhau", vì người đọc không biết "mức" gì và hình bên dưới chỉ có số liệu của đề.

Công cụ tính như vòng tròn Mohr, đồ thị hay một phương pháp mới thì chỉ đưa ra sau khi bài đã nêu một câu hỏi mà cách cũ không trả lời được. Mẫu: bài 2 chương 7 mở bằng thanh gang đứt ngang và thanh thép chảy xiên, rồi mới cần xem hết mọi mặt cắt.

Các chi tiết vẽ khác nhau trong hình (gối cố định, gối di động) thì chữ nói khác nhau ở đâu. Thứ nhìn vào là biết thì không ghi nhãn.

## Giới thiệu đại lượng mới

Áp dụng cho mọi đại lượng và khái niệm, ở mọi môn. Mỗi cái đi đủ bốn bước rồi mới sang cái tiếp theo:

1. **Hiện tượng:** chuyện gì xảy ra, do cái gì gây ra ("gối đẩy phần bên trái lên, lực ấn đẩy phần bên phải xuống").
2. **Hình riêng** cho hiện tượng đó, không dùng chung hình của đại lượng trước.
3. **Định nghĩa:** một câu nói nó là gì ("lực kéo ngược chiều trượt gọi là lực cắt"). Câu "cho biết... mạnh tới đâu" chỉ nói công dụng, chưa phải định nghĩa. Đại lượng vẽ được thì có hình vẽ chính nó. Hai đại lượng đi thành cặp thì vẽ hai hình cùng kiểu, chỉ khác đúng đại lượng đang nói.
4. **Khi nào nó lớn, khi nào nó nhỏ:** một câu.

Định nghĩa nằm ở phần chữ hiện sẵn trên trang, không chỉ nằm trong lời của bước. Lời của bước chỉ tả hiện tượng.

Có từ hai đại lượng trở lên thì:

- Không giới thiệu hai đại lượng mới trong cùng một đoạn.
- Đại lượng thứ hai do một hiện tượng khác gây ra thì mở một mục mới, có tiêu đề riêng.
- Xong hết mới có một đoạn tách bạch: mỗi đại lượng làm việc gì.

Mẫu: hai mục "Cái gì giữ cho dầm không gập lại" và "Cái gì giữ cho hai phần dầm không trượt lệch nhau" (Mẫu 4, Hình 5.2 và 5.3).

Nối chữ với hình, để hai phần không rời nhau:

- Đoạn trước hình nêu mốc (đang xét chỗ nào, gồm những phần nào) và câu hỏi mà hình sẽ trả lời.
- Có nhiều bước thì làm một hình chạy từng bước (xem mục "Hoạt họa"). Lời của bước nào chỉ hiện khi hình đang ở bước đó.
- Bước đầu cho thấy chuyện xảy ra nếu không có đại lượng này. Bước sau là vật thật, và đại lượng này chống lại chuyện đó ra sao.
- Vật được giữ bởi nhiều lực thì bỏ hết lực giữ rồi thêm từng lực, mỗi bước cho thấy còn chuyển động nào chưa giữ được. Các lực là thành phần của một lực thì bước cuối gộp lại. Mẫu: Hình 2.1 chương 5 và Hình 1.2 chương 7.
- Chiều của lực giữ suy từ chiều sắp xảy ra: sắp trượt lên thì bị kéo xuống, sắp gập xuống thì bị quay ngược lại.
- Chuyển từ cả vật sang nhìn gần thì khoanh chỗ đó và có mũi tên dẫn.
- Chữ "nên", "vậy" nào trong lời giảng cũng phải nhìn thấy được trên hình. Thiếu chỗ nối ở giữa thì thêm một bước. Ví dụ: "giữ lấy nhau nên thành tác dụng quay" thiếu cặp lực đẩy ở mép trên, kéo ở mép dưới.
- Đổi vật đang xét, như từ cả thanh sang một ô vuông nhỏ, thì có một hình chứa cả hai. Mẫu: Hình 4.1 chương 7.
- Hình chỉ có trục số hay đường tròn thì vẽ vật thật bên cạnh và cho cả hai cùng đổi. Không để cả bài chỉ có trục số.
- Không gọi mũi tên là "đen" hay "trắng", vì nền tối làm đổi màu. Gọi theo tên hoặc vị trí.

Soát lại trước khi xong bài: liệt kê mọi thuật ngữ và ký hiệu mới, cái nào thiếu hình hoặc thiếu câu định nghĩa trước lần dùng đầu tiên thì sửa.

## Cách viết bài giảng

- Giải thích ngắn gọn, vừa đủ để hiểu hiện tượng. Không đi vào nguyên tử hay cấu tạo vật liệu.
- Mỗi khái niệm chỉ định nghĩa một lần. Lời của hình đã nói thì đoạn chữ dưới hình không nói lại.
- Mỗi bài của TR2005 dài cỡ các bài của chương 1, khoảng 450 tới 800 từ kể cả lời của hình, không tính phần bấm mới mở. Câu nào bỏ đi mà vẫn hiểu thì bỏ. Dài hơn thì tách thành hai bài.
- Hình đã cho thấy thì chữ chỉ nói một câu, không giảng lại bằng lời.
- Rút gọn thì vẫn giữ điều kiện dùng của công thức.
- Đọc từ trên xuống như đọc sách. Thứ gì chưa giải thích thì chưa nhắc tới, ký hiệu nào cũng nói nghĩa trước khi dùng.
- Con số, phép nhân, khẳng định nào cũng kèm lý do. Lý do dừng ở mức đủ để chọn đúng công thức và thế đúng số.
- Đừng liệt kê số đã tính rồi rút ra quy luật. Nói đại lượng nào tỉ lệ với đại lượng nào và vì sao, rồi mới tới phép nhân.
- Đại lượng vẽ được (lực, độ dài, ứng suất) thì vẽ chính nó, không bọc thêm câu chuyện.
- Dùng lại kết quả của phần trước thì ghi lại ngay tại đó: tên, công thức, giá trị.
- Bước biến đổi không hiển nhiên thì giải thích vì sao vế trái bằng vế phải.
- Công thức phức tạp nằm riêng một dòng.
- Câu nào cũng nêu rõ đang nói về vật nào, nhất là câu "Nếu... thì..." đứng sau một câu có nhắc nhiều vật. Không bỏ chủ ngữ, không dùng "nó", "chúng", "hai phần" khi có thể hiểu sang vật khác.
  - Dễ nhầm: "Gối đẩy phần bên trái lên, lực ấn đẩy phần bên phải xuống. Nếu không dính vào nhau, hai phần sẽ trượt lệch." Đọc nhanh thì tưởng gối và lực ấn dính vào nhau.
  - Rõ: "Gối đẩy phần bên trái lên, lực ấn đẩy phần bên phải xuống. Nếu hai phần của dầm không dính vào nhau thì chúng sẽ trượt lệch."
  - Cách soát: đọc riêng từng câu, che câu trước đi, vẫn biết ngay câu đó nói về vật nào.
- Cả chương dùng một quy ước dấu, nói bằng điều nhìn thấy được (quay xuôi chiều kim đồng hồ thì chấm nằm phía trên). Số trong đề theo quy ước khác thì nói rõ và có hình so hai bên. Mẫu: Hình 5.2 chương 7.
- Một chữ cái mang hai nghĩa ở hai chương (như *q*, *ρ*, *Q*) thì công thức dùng sau có một dòng nhắc trong phần nghĩa ký hiệu.
- Nói về lực dọc và ứng suất thì dùng chữ "nén" như sách và đề thi, không dùng chữ "ép".
- Số nguyên từ 10 000 trở lên mới có khoảng trắng ngăn hàng nghìn: 2000, 12 619. Trong code dùng `HK.ng` cho số nguyên và `HK.soViet` cho số khác, `kiem.py` báo chỗ viết khác.
- Tránh chữ dễ hiểu lầm về vị trí như "sát", và chữ "phải" theo nghĩa bắt buộc khi đang nói về trái, phải.

## Hình

Nội dung:

- Mỗi khái niệm mới có ít nhất một hình. Tên, số và ký hiệu trong hình giống hệt trong chữ.
- Hình chỉ ghi thứ đã cho hoặc đã nói ở phần chữ phía trên.
- Hình đứng yên có nhiều phần thì lời đọc hình theo số 1, 2, 3, mỗi dòng chỉ vào một phần của hình, nói vì sao ra như vậy.
- Mỗi khung hay mỗi bước một nguyên nhân.
- Quá trình thay đổi theo thời gian hay theo tải thì dùng hình chạy từng bước, xem mục "Hoạt họa".

Cách vẽ (theo lối vẽ của sách Munson 7E, chỉ học lối vẽ, không chép hình trong sách):

- Vật rắn: tô nhạt, viền mảnh màu đậm. Gối đỡ vẽ tam giác hoặc con lăn trên một khối nền.
- Lực tập trung: một mũi tên đậm. Đại lượng phân bố hoặc biểu đồ: vùng tô nhạt, bên trong là các mũi tên mảnh cách đều, dài đúng bằng giá trị tại chỗ đó.
- Ký hiệu in nghiêng, có chân. Chữ thường trong hình không chân.
- Kích thước: đường mảnh, mũi tên hai đầu, số nằm giữa đường.
- Tên bộ phận đặt ngoài vật, có đường chỉ mảnh dẫn tới đúng chỗ.
- Hình nhiều khung đánh (a), (b), các khung thẳng hàng theo cùng trục x.
- Chú thích nằm dưới hình, thẳng lề trái với chữ: "Hình 5.1" rồi tới một câu tả ngắn. Không ghi chú trong ngoặc như "đã phóng to", "không theo tỉ lệ". Ký hiệu khung (a), (b) thì giữ. Số hình theo chương.
- Mũi tên: đầu nằm đúng theo hướng của thân tại điểm cuối. Với cung cong thì tính theo tiếp tuyến của cung, không đặt đầu bằng mắt.
- Mũi tên trong biểu đồ chạm đúng đường biểu đồ, và luôn có một mũi tên ở chỗ giá trị lớn nhất. Viền biểu đồ không vẽ chồng lên trục.
- Phóng to 3 lần để soát từng hình trước khi đưa lên.
- Hình 3D vẽ theo phép chiếu xiên, dùng chung các khối trong `noidung/tr2005/c1/hinh.js` (`P3`, `hop`, `tru`, `ktsau`). Lúc giải từng bước thì có hình 3D kèm hình phẳng, ở trang luyện tập (`gon`) thì chỉ còn hình 3D. Mẫu: `c1-d3-3`.
- Hình của câu luyện tập vẽ từ số của đề, nên xem ở mọi bộ số.
- Vẽ bằng SVG, rộng tối đa 700 px. Trên laptop, mỗi hình kèm chú thích nằm trọn trong một màn hình cao 830 px. Chữ trong hình to hơn khi ở điện thoại, dùng biến màu để đổi theo nền sáng và nền tối.
- Ở điện thoại rộng 390 px, chữ trong hình từ 13 px trở lên. Hình của câu luyện tập rộng hơn 650 thì khai báo `to` để cỡ chữ tăng theo bề rộng khung (mẫu: hàm `hinh` trong `c1/cau-moi.js`), rồi soát lại chữ có chạm nét vẽ hay tràn khung không.

## Hoạt họa

Mẫu: các hình chạy từng bước trong chương 1 của TR2005 (`HK.hinh` trong `js/ve.js`).

Dùng khi có thứ thay đổi: lực tăng dần, vật biến dạng, mặt cắt di chuyển, chuyển từ cả vật sang nhìn gần. Thứ đứng yên (đề bài, vị trí mặt cắt) thì chỉ dùng hình tĩnh.

- Hình mở thẳng ở đầu bước 1, chỉ có một hình trên trang. Không xếp các bước thành nhiều hình tĩnh từ trên xuống, vì vừa khó hình dung vừa rối mắt. Bấm nút mới chạy, không tự chạy khi cuộn tới.
- Cả bài dùng một vật duy nhất, đi qua từng cảnh. Vật không đổi hình dạng, vị trí hay màu một cách đột ngột giữa hai cảnh.
- Chia thành bước. Mỗi bước chạy xong thì dừng để người đọc đọc lời, bấm mới sang bước sau. Chỉ hiện lời của bước đang xem.
- Hàng điều khiển giống trình phát video: thanh tiến độ chia đoạn theo bước, có số và bấm được, rồi bốn nút icon: đặt lại, lùi một bước, chạy hoặc tạm dừng, tới một bước. Nút icon chỉ để bấm: không hiện chữ khi rê chuột (không dùng `title`), tên nút để trong `aria-label` cho trình đọc màn hình. Hình chỉ có một bước thì bỏ số và hai nút lùi, tới.
- Hàng điều khiển đứng yên một chỗ khi đổi bước, dù lời của các bước dài ngắn khác nhau.
- Thứ tự từ trên xuống: hình, tên tình huống, lời giải thích, thanh kéo, hàng điều khiển. Tên tình huống không đặt trên hình, vì người đọc nhìn hình trước rồi mới đọc.
- Màu của vật đi theo đại lượng đang nói (dầm đậm dần theo độ cong), tắt màu ở cảnh không nói tới nó.
- Nhìn gần thì phóng máy quay vào đúng chỗ đó, không nhảy sang hình khác.
- Đại lượng nào người đọc tự thay đổi được thì có thanh kéo: lực ấn, vị trí mặt cắt. Thanh kéo kèm giá trị đang có, chạy liền không nhảy nấc. Con số được làm tròn, còn hình thì không. Chỗ ghi con số rộng cố định để thanh kéo không co giãn khi đang kéo.
- Mũi tên lực hay mô men lớn dần cùng nhịp với biến dạng: cùng bắt đầu, cùng dừng, độ dài tỉ lệ với lực. Kéo thanh kéo thì cả hai cùng đổi. Không để mũi tên dài hết cỡ trước rồi vật mới biến dạng tiếp. Lực không đổi thì mũi tên giữ nguyên độ dài, dù vật dời chỗ.
- Hình dạng tính từ công thức thật (đường võng, *V*, *M*), chỉ phóng đại độ lớn.
- Mỗi bước 1–4 giây. Máy bật "giảm chuyển động" thì hiện luôn trạng thái cuối.
- Hình, lời và hàng điều khiển nằm gọn trong một màn hình laptop.
- Viết một khung vẽ dùng chung cho cả môn (dầm, thanh, trục, mũi tên, máy quay, các bước), mỗi bài chỉ khai báo cảnh.

## Luyện tập

Mục tiêu: đọc đề là nhận ra dạng, chọn đúng công thức và không mắc các lỗi cơ bản. Phần này không thay cho luyện đề. Gần thi thì có thêm hai phần riêng là ôn giữa kỳ và ôn cuối kỳ, làm đúng hình thức của đề thi từng môn, người dùng giao nội dung lúc đó.

**Áp dụng cho cả 5 môn:** trang luyện tập ra từng lượt 5 câu, mọi câu đều là trắc nghiệm 5 đáp án. Không hiện sẵn cả danh sách câu, không có đoạn giới thiệu cách làm.

Cách làm một câu:

1. Câu có 5 đáp án A tới E. E luôn là "Các đáp án trên đều sai".
2. Chọn sai lần đầu: web gọi tên lỗi, giải thích một hai câu, rồi cho chọn lại. Không lộ đáp án đúng.
3. Chọn sai lần thứ hai: web mở lời giải, chỉ gồm các bước cần cho câu đang hỏi.
4. Câu tính có từ 4 đáp án nhiễu trở lên thì khoảng 1/4 số lần E là đáp án đúng. Chọn E đúng thì nhập thêm đáp số, để không đoán mò. Câu hiểu thì E không bao giờ đúng.
5. Chỉ tính là làm đúng khi chọn đúng ngay lần đầu. Lần sau gặp lại thì web lấy bộ số khác và đổi chỗ các đáp án.

Một lượt:

- Lấy theo thứ tự: câu tới ngày ôn, dạng chưa gặp, câu phụ chưa làm, dạng lâu chưa gặp nhất, câu đã làm lâu nhất. Lượt thường chỉ lấy câu của bài giảng đã học xong, lượt cả chương lấy cả câu của bài chưa học. Mỗi dạng một câu, nhiều nhất 3 câu tính và 2 câu hiểu khi còn đủ câu. Chưa đủ 5 câu thì lượt ngắn hơn.
- Bỏ dở thì mở lại vẫn đúng câu và đúng đáp án đã chọn.
- Cuối lượt có số câu đúng ngay, các lỗi đã gặp kèm số lần, và bài giảng nên đọc lại.
- Làm xong một lượt của chương thì việc luyện tập hôm nay ở trang chủ tính là xong.
- Danh sách đủ câu để trong mục "Xem cả N câu", bấm mới mở. Mở một câu từ đó thì cũng là trắc nghiệm.

**Đáp án nhiễu** khai báo bằng `HK.tn` trong `noidung/<môn>/<chương>/trac-nghiem.js`. Cách khai báo ghi ở `js/luyen.js`, mẫu là chương 1 của TR2005.

- Mỗi đáp án nhiễu là kết quả của đúng một lỗi thật mà người học hay mắc, tính ra từ chính số của đề. Không thêm số bịa cho đủ đáp án. Câu nào chưa nghĩ ra đủ 3 lỗi thật thì soạn lại câu đó.
- Lỗi lấy theo môn:

| Môn | Lỗi thường dùng làm đáp án nhiễu |
| --- | --- |
| TR2005 | Dùng đường kính thay cho bán kính, quên bình phương, lấy lực của chỗ khác, quên hệ số an toàn, sai dấu, bỏ sót một phần |
| EE2011 | Nhầm giá trị hiệu dụng với biên độ, nhầm nối tiếp với song song, nhầm dây với pha, quên căn 3, sai chiều dòng điện |
| MT1009 | Sai dấu, sai đạo hàm, lặp thiếu một bước, thế nhầm số của bước trước, làm tròn quá sớm |
| SP1031 | Hai khái niệm gần nhau, đảo nguyên nhân với kết quả, câu đúng nhưng không trả lời câu hỏi |
| EN1003 | Đảo nguyên nhân với kết quả, nhầm hai hiện tượng, nhầm chất gây ra hiện tượng |

- Tên lỗi để trong một từ điển chung của môn (`noidung/<môn>/ten-loi.js`). TR2005 dùng `HK.loi`, môn khác dùng `HK.tenLoi.<môn>`. Cùng một lỗi ở hai câu thì dùng cùng một tên, vì cuối lượt web đếm lỗi theo tên. Tên lỗi là một cụm ngắn bắt đầu bằng việc đã làm sai: "Quên hệ số an toàn".
- Lời giải thích nói người học đã làm gì để ra con số đó và vì sao không đúng, không nhắc tới bước mấy.
- Câu tính cần ít nhất 3 đáp án nhiễu ở mọi bộ số, nên khai báo từ 4 trở lên. Câu hiểu cần 4 phương án, trong đó 3 phương án sai.
- Hai đáp án cách nhau ít nhất 3%. Riêng MT1009 thì số thập phân lệch nhau ít nhất 2 đơn vị ở chữ số cuối đang hiện, số nguyên chỉ cần khác nhau. `kiem.py` báo câu thiếu đáp án nhiễu, thiếu tên lỗi hoặc thiếu lời giải thích.
- Môn cần cách viết số riêng thì khai báo `so: { le, cach }` ở môn đó trong `noidung/mon.js`: `le` là số chữ số sau dấu chấm, `cach` là khoảng cách ít nhất giữa hai đáp án, tính bằng đơn vị ở chữ số cuối. Hiện chỉ MT1009 khai báo (`le: 4, cach: 2`), môn không khai báo thì giữ cách chung.

**Cách viết số của MT1009**, áp dụng cho đáp án, lời giải và ô nhập:

- Đáp số thập phân luôn đủ 4 chữ số sau dấu chấm, kể cả số 0 ở cuối: 1.3750. Số nhỏ hơn 0.001 thì ghi dạng 1.24·10⁻⁴.
- Mỗi bước ghi `lam` khi không làm tròn thường: `'len'` cho sai số (làm tròn lên), `'xuong'` cho giá trị lớn nhất được phép (làm tròn xuống), `'nguyen'` cho số lần lặp (không có số lẻ). Đáp án nhiễu làm tròn cùng cách với đáp số đúng.
- Lỗi chỉ hỏng ở vài bộ số (dấu gạch ngang trong ngân hàng) thì hàm tính con số sai trả về `NaN` ở bộ đó.
- Con số người học gõ được chấm chặt hơn môn khác: lệch không quá 0.0005 hoặc 0.05%. Ô `'len'` và `'xuong'`: không quá 0.0001 hoặc 0.2%. Số nhỏ hơn 0.001: không quá 1.2%. Số nguyên phải đúng hẳn.
- Câu nào cũng có `duoi`, lấy từ mục "Dòng hiện dưới đề" của ngân hàng. Dòng này hiện ngay dưới đề. Câu hiểu không phải tính thì không cần.
- Trong `the` và `ket`, con số viết bằng `HK.soCau(q, bước, số)` để giống đáp số.
- Câu thuộc một dạng (`dang.js`) cũng cần khai báo, kể cả khi đó là câu cuối bài giảng như c4-b4.
- Khai báo trỏ vào `nham` theo thứ tự. Thêm, bớt, đổi chỗ bước hay `nham` của một câu thì chạy `node kiem/xem-trac-nghiem.mjs <mã câu>` rồi đọc lại: tên lỗi và lời giải thích ở mỗi dòng cần nói về cùng một lỗi. `cuoi` không kết thúc bằng bước đang hỏi thì ghi rõ `b`.
- MT1009 khai báo câu lấy từ ngân hàng bằng `HK.mt.them` trong `noidung/mt1009/khuon.js`: mỗi lỗi ở bước cuối ghi mã lỗi trong `ten-loi.js`, phần `HK.tn` tự sinh ra. `trac-nghiem.js` của môn này chỉ khai báo câu cuối bài giảng.
- Một đề có hai đáp số đều đủ đáp án nhiễu thì tách thành hai câu, câu sau thêm chữ `a`, `b` vào mã (`mt-c1-d1-2a`), xếp thứ tự bộ số khác câu gốc.
- Ngân hàng đề của các môn khác soạn theo đúng quy tắc này: câu tính ghi từ 4 lỗi có tên trở lên kèm con số ra do lỗi đó, câu hiểu có 4 phương án.

**Câu cuối bài giảng** thì vẫn giải từng bước, vì lúc đó người học vừa xem bài mẫu. Mỗi bước một ô nhập, sai thì nói vì sao sai rồi cho sửa. Nút "Mình chưa biết làm" bấm lần đầu hiện công thức dạng chữ, bấm lần nữa mới hiện phép thế số.

Khai báo ở mỗi câu tính (mẫu là `noidung/tr2005/c1/luyen.js`), dùng chung cho cả hai cách làm:

- `buoc`: lời giải từng bước, mỗi bước có `dap`, `nham` (con số sai và lý do), `the`, `ct`. Trang luyện tập lấy lời giải và đáp án nhiễu từ đây.
- `cuoi`: các đáp số đề hỏi, mỗi đáp số gồm thứ tự bước (tính từ 0) và tên. Tên không để lộ cách giải.
- `de` có câu hỏi, chỉ hỏi kết quả cuối, không kể các bước ở giữa.
- `nhac`: câu dạy cách giải, chỉ hiện khi giải từng bước. Câu mô tả vật thì để trong `de`, vì thiếu câu đó thì không giải được.
- `viSao` ở từng bước: một câu nói vì sao dùng công thức đó, hiện trước công thức khi bấm "Mình chưa biết làm". Câu mức 1, câu luyện một bước và câu cuối bài giảng thì bước nào cũng có. Câu khác thì thêm ở bước mà công thức chưa tự nói được.
- `chung`: ghi ở câu cuối bài giảng khi đề trùng với một câu ở trang luyện tập, giá trị là mã câu luyện tập. Hai câu tính là một bài: chung số lần làm, chung một lịch gặp lại. Bỏ hết số trong đề rồi so hai đề thì tìm ra các cặp này, `kiem.py` báo nếu còn cặp chưa khai báo.
- `onO`: ghi ở bài mà các bước đã nằm đủ trong một bài khác của chương, giá trị là mã bài kia. Chỉ hẹn ôn bài kia. Mẫu: c1-b1, c1-do2 ôn chung ở c1-thanh.
- Tên bài theo nội dung đề, không đặt theo cách làm.
- `hinh(b, gon)`: trang luyện tập luôn dùng hình `gon`. Phần hình đã là một bước giải, như nút tách riêng, thì bỏ đi khi `gon`.

### Ôn theo dạng

Mỗi chương chia bài tính thành các dạng, khai báo trong `noidung/<môn>/dang.js`. Hiện có cả 9 chương của TR2005. Dạng lấy từ ngân hàng đề của người dùng. Ngân hàng đề chỉ để đọc, không đưa lên repo, chỉ lấy chương có trạng thái "đưa lên web được".

Câu từ ngân hàng và câu có sẵn trên web nằm chung một kho. Phần chọn câu viết chung cho mọi môn trong `js/khung.js`, mỗi môn chỉ khai báo `dang.js`.

**Ba mức độ khó**, khai báo ở `muc`, trong một mức thì câu đứng trước gặp trước:

- Mức 1: áp dụng thẳng cách giải của dạng, gần giống bài mẫu. Môn lý thuyết: nhớ đúng khái niệm.
- Mức 2: thêm một điều mới, như hỏi ngược, thêm đoạn, thêm vật liệu, hoặc có một bước tìm lực ngắn. Môn lý thuyết: phân biệt hai khái niệm dễ lẫn.
- Mức 3: cỡ đề thi, tự tìm lực trước hoặc xét nhiều điều kiện cùng lúc. Môn lý thuyết: áp vào tình huống, hoặc câu cỡ đề thi.
- Dạng không có mức 3 thì mức 2 là cao nhất. Dạng nào cũng cần ít nhất một câu mức 1, thiếu thì báo người dùng, không lấy câu khó thay vào. Mức của 229 câu TR2005 lấy theo bảng người dùng đã giao, câu chưa có mức thì xếp theo mục này.

**Lần đầu gặp một dạng:** câu mức 1 đầu tiên. Câu cuối bài giảng có `chung` thì tính như câu gốc. Câu cần bài giảng chưa đánh dấu học xong (`ve-bai.js`) thì web không tự đưa ra, lấy câu kế tiếp, trừ lượt cả chương do người học tự bấm. Làm xong câu luyện ở cuối bài giảng cũng tính là đã học xong bài đó. Người học vẫn mở được mọi câu từ danh sách.

**Kết quả quyết định mức và ngày của lần sau:**

| Kết quả | Mức lần sau | Ngày gặp lại |
| --- | --- | --- |
| Đúng ngay | Mức ngay trên mức của câu vừa làm, không thấp hơn mức đang có | Lần đầu gặp dạng: 2 ngày. Sau đó 10 ngày, rồi 25 ngày |
| Chọn lại mới đúng, hoặc phải mở lời giải | Giữ nguyên | 2 ngày |
| Hai lần liền phải mở lời giải | Xuống một mức. Xuống rồi thì đếm lại từ đầu | 2 ngày |
| Giải từng bước xong ở cuối bài giảng | Mức 2. Quá nửa số bước sai hoặc chưa biết làm thì ở lại mức 1 | 2 ngày |

**Chọn câu trong mức đó:**

1. Câu chưa làm lần nào, theo thứ tự trong `muc`.
2. Mức đó hết câu mới: lần trước đúng ngay thì lấy câu mới ở mức cao hơn, không có thì ở mức thấp hơn. Lần trước chưa đúng ngay thì chỉ lấy câu mới ở mức thấp hơn.
3. Hết câu mới thì lấy câu đã làm lâu nhất ở đúng mức, rồi tới mức thấp hơn, với bộ số khác.
4. Không lấy lại ngay câu vừa làm nếu còn câu khác được phép lấy.

Mẫu để đối chiếu: c1-d2 lần nào cũng đúng thì gặp c1-d2-3, c1-chot, c1-d2-4, c1-den. c1-d4 lần hai chọn lại mới đúng, sau đó đúng hết thì gặp c1-dk, c1-d4-2, c1-dk với số khác, c1-d4-4.

**Lịch và cách trộn:**

- Mỗi dạng mỗi ngày một câu, hai câu liền nhau thuộc hai dạng khác nhau. Câu có bước hẹn làm lại đi trước, câu khác cùng dạng lùi một ngày. Câu đã xếp vào việc hôm nay thì giữ nguyên tới hết ngày.
- Làm sớm trước ngày hẹn: mức vẫn đổi theo kết quả. Đúng thì lịch giữ nguyên, sai thì về 2 ngày.
- Vững dạng: qua mốc 25 ngày, đã đúng ngay ít nhất một câu ở mức cao nhất, và dạng có `kieu` thì kiểu nào cũng đúng ngay một câu. Chưa đủ thì cứ 25 ngày lại gặp một câu. Vững rồi thì không hẹn nữa.
- Câu luyện một bước (như c1-b1, c2-b1, c4-b1, c5-b1), câu có `onO`, câu tìm dòng sai và câu hiểu không thuộc dạng nào, không tính là một lần gặp dạng.
- Lúc đang làm không hiện tên dạng, không ghi câu lấy từ nguồn nào. Làm xong thì hiện dòng "Nhận ra khi" (`nhan`). Dạng có câu hỏi ngược thì dòng này nói cả câu hỏi ngược, bắt đầu bằng "Hoặc hỏi ngược:".
- Trang luyện tập lúc nào cũng có nút để làm ngay, như web ôn thi XSTK: "Bắt đầu lượt 5 câu", đang dở thì là "Làm tiếp, câu 3/5". Chưa học bài nào có câu luyện tập thì nút này mở lượt cả chương, bên cạnh có nút "Học bài 1". Mới học một phần chương thì có thêm nút phụ "Lượt 5 câu cả chương". Trang môn có nút "Luyện tập chương N" ở đầu trang: chương có lượt đang dở, rồi chương học gần nhất, rồi chương đầu. Bên dưới là danh sách dạng (`ten`). Mỗi dạng có một hàng vạch, mỗi vạch một mức, vạch đậm là mức đã qua, kèm dòng "Học ở bài 2", "Chưa làm", "Câu tới: vừa" hoặc "Đã vững". Ba mức gọi tên trên web là dễ, vừa, cỡ đề thi, không ghi số mức.
- Trang chủ nhắc luyện tập ngay khi có dạng chưa gặp mà đã học đủ bài giảng, lời nhắc ghi số dạng vừa mở. Câu phụ chưa làm thì đợi học xong cả chương mới nhắc.
- Tiến độ lưu ở mục `dg`. Tiến độ cũ chưa có mức thì suy ra từ các câu đã làm: đã làm đúng câu mức nào thì lấy mức kế tiếp, mới giải từng bước thì lấy mức 2. Lịch ôn từng câu đã lưu từ trước được đổi sang lịch của dạng khi mở web. Bật dạng cho chương sau thì việc đổi này tự chạy.

### Hẹn gặp lại

Câu tới ngày ôn nằm ở trang "Ôn lại" và ở việc hôm nay của trang chủ, làm theo kiểu trắc nghiệm như trang luyện tập.

- Chương chưa chia dạng: câu tính đúng ngay thì gặp lại sau 10 ngày, rồi 25 ngày. Câu chọn lại mới đúng hoặc phải mở lời giải thì gặp lại sau 2 ngày. Câu hiểu đúng ngay thì không hẹn.
- Bước làm sai hoặc chưa biết làm ở câu cuối bài giảng: gặp lại câu đó sau 2 ngày, 10 ngày, 25 ngày. Đúng ngay thì giãn sang mốc sau, sai thì quay về mốc đầu.
- Các mốc này là điểm bắt đầu, chỉnh theo thực tế.
- Mỗi ngày nhắc tối đa 5 câu. Trang này liệt kê cả những câu chưa tới ngày, kèm ngày gặp lại.

Câu nào ở trang luyện tập cũng có link về bài giảng, khai báo trong `noidung/<môn>/ve-bai.js`. Học xong các bài của một chương mà trang luyện tập còn câu chưa làm lần nào thì trang chủ nhắc làm luyện tập trước, không khóa chương sau.

Các loại câu ở trang luyện tập:

1. Câu tính, lấy từ ngân hàng đề và câu có sẵn trên web.
2. Câu hiểu: so sánh hai trường hợp, chọn bước đầu tiên, chọn biểu đồ đúng.
3. Câu tìm dòng sai: một lời giải có đúng một lỗi thật, các dòng khác đều đúng. Các phương án là chính các dòng của lời giải, nên không có A tới E. Chỉ dùng sau khi đã xem bài đúng của dạng đó.

Quy tắc soạn câu:

- Chương nào cũng có câu cần tự tìm lực trước (cân bằng nút, lấy mô men, cắt vật), rồi mới tính ứng suất hay biến dạng.
- Đáp số tính bằng script, rồi được giải lại độc lập khi chưa xem đáp án. Loại câu có đáp án không chắc chắn.
- Bộ số khác được tạo sẵn và kiểm từng bộ, lời giải dùng đúng số của bộ đó.
- Hai bộ số bất kỳ của một bài có ít nhất một đáp số cuối chênh nhau hơn 5%, tính cả các bộ của câu cùng cặp `chung`. `kiem.py` kiểm điều này.
- Chọn số sao cho mỗi cách làm sai hay gặp ra một đáp số riêng, không trùng nhau và không trùng đáp số đúng. Nhờ vậy nhìn con số là biết nhầm ở đâu.
- Không dùng phương án "Cả A và B đều đúng".
- Phương án đúng không được luôn là phương án dài nhất.
- Web đổi chỗ các phương án mỗi lần mở, nên lời giải thích không gọi phương án theo chữ cái hay vị trí. Chỉ "Các đáp án trên đều sai" luôn đứng cuối.
- Mỗi câu có mã cố định theo môn và chương. Câu lấy từ ngân hàng đề dùng mã trong ngân hàng, viết thường, như `c1-d5-2`.

## Thiết kế

Mẫu đang dùng: Mẫu 4 (kết hợp).

- **Bố cục:** một cột chữ rộng tối đa 750 px, nằm giữa màn hình, chữ rồi tới hình rồi tới lời đọc hình, đọc từ trên xuống không phải nhìn qua lại. Không đặt ghi chú ở lề. Trang chủ được phá cách, trang bài học giữ yên tĩnh.
- **Kiểu chữ:** STIX Two Text cho bài giảng, tiêu đề và công thức (dự phòng: Tinos, Times New Roman). Source Sans 3 cho chữ trong hình, nút bấm và thanh đầu trang. Chữ bài giảng 23 px trên laptop, 20 px trên điện thoại, giãn dòng 1.62.
- **Ký hiệu** in nghiêng ở mọi nơi: trong chữ, công thức, hình, thanh kéo, nút bấm và phần báo lỗi. Mọi nơi dùng chung một kiểu chữ, không để chữ cái Hy Lạp rơi vào Source Sans 3, vì θ của Source Sans 3 nghiêng ra dạng ϑ, trông như một ký hiệu khác.
  - Riêng θ lấy của Tinos, vì θ của STIX tròn và nét đều, lệch với các chữ còn lại. Trong chỉ số dưới thì θ nhỏ hơn các chữ khác, vì θ cao gấp rưỡi chữ thường.
  - Trong công thức, mọi ký hiệu cùng một độ đậm, chỉ khác màu. Trong câu chữ thì ký hiệu có màu được in đậm.
  - Khung có từ hai công thức trở lên thì mỗi công thức một dòng, các dấu bằng đầu tiên thẳng cột.
- **Màu theo đại lượng**, giống nhau trong chữ, công thức và hình. TR2005: tải đỏ, lực cắt xanh, mô men uốn và mô men xoắn vàng nâu. Đại lượng mới thì thêm vào bảng màu chung, không tự chọn theo từng bài.

| Vai trò | Nền sáng | Nền tối |
| --- | --- | --- |
| Nền trang | #F2F5F8 | #131A21 |
| Chữ | #16202B | #ECF0F4 |
| Chữ phụ, đường kích thước | #4A5866 | #A3B2C0 |
| Khung lựa chọn | #FFFFFF | #1D2730 |
| Vật rắn | #BCC8D6 | #4A5A6A |
| Tải P | #BF2F1A | #FF8E78 |
| Lực cắt V, vùng tô | #1D4FB4, #CBDAF7 | #93B7FF, #21386A |
| Mô men uốn M, mô men xoắn T, vùng tô | #7A5000, #F9DD9A | #F1C255, #55420F |
| Lực dọc N | #6A3AA2 | #CDA9FF |
| Ứng suất pháp σ | #0B6B4B | #79DDB3 |
| Ứng suất cắt τ | #0A6480 | #86D3EC |
| Biến dạng ε, γ, δ, góc xoắn φ | #9C2468 | #FF9FCE |
| Công và năng lượng *U*, vùng tô | #566000, #DFE6A0 | #C6D65C, #3E4712 |
| Trả lời đúng, nền | #0B6B4B, #CFEEDF | #79DDB3, #12382C |
| Trả lời sai, nền | #BF2F1A, #FCE0DA | #FF8E78, #47211B |

### Tone của từng môn

Mỗi môn có một tone riêng, chỉ dùng cho khung trang. Màu trong bài giảng, công thức và hình chỉ dành cho đại lượng.

| Môn | Tone | Nền sáng | Nền tối |
| --- | --- | --- | --- |
| TR2005 | Xanh thép | #2F5673 | #8FB6D3 |
| EE2011 | Cam đồng | #93500F | #F0A96B |
| MT1009 | Tím chàm | #4B3F9E | #B5ABF5 |
| SP1031 | Đỏ mận | #7A2E4F | #E79DBA |
| EN1003 | Xanh rêu | #3F6212 | #A9CF6B |

- Trang của một môn: tone dùng cho dải đầu trang, nút chính, các vạch mức của dạng. Dải đầu trang giữ mã của nền sáng ở cả hai nền, chữ trắng. Nút điều khiển của hình chạy từng bước không đổi màu theo môn.
- Trang chung cho cả năm môn (trang chủ, Ôn lại, Cài đặt) để trung tính. Mở riêng một câu để ôn thì khung lấy tone của môn có câu đó.
- Khai báo trong `css/web.css`: thuộc tính `data-mon="tr2005"` cho ra hai biến `--mon` và `--dai`. Chỗ nào dùng tone cũng có tên môn hoặc mã môn đi kèm.

### Câu chữ của khung web

Áp dụng cho tiêu đề, nút, nhãn và dòng trạng thái. Lời giảng trong bài vẫn viết thành câu đầy đủ.

- Tiêu đề và nút là nhãn ngắn: "Môn học", "Tuần này", "Vào học". Không đếm thứ mà danh sách bên dưới đã cho thấy.
- Nói về người học, không để web tự kể về nó. Tránh "web hẹn ngày", "web đưa câu".
- Mỗi chữ một nghĩa: "bài" là bài giảng, "câu" là câu luyện tập, "ôn lại" dùng chung cho mọi câu tới ngày gặp lại.
- Cách dùng chưa rõ thì đổi tên nhãn cho rõ, không viết thêm một đoạn giải thích.

### Còn lại

- Nền sáng mặc định, có nút đổi nền tối.
- Dùng tốt trên laptop và điện thoại, công thức và bảng không tràn ngang.

## Trang chủ

Từ trên xuống, trang chủ trả lời ba câu hỏi: hôm nay làm gì, mấy ngày tới có gì, học tới đâu rồi.

Ba phần dùng cùng một kiểu tiêu đề: bên trái là nhãn ("Hôm nay", "Tuần này", "Môn học"), bên phải là thông tin ngắn hoặc link ("Thứ 2, 18/01, còn 3 việc", "Sửa thời khóa biểu"). Dưới cây dầm không có dòng giải thích.

1. **Hôm nay.** Mỗi dòng có vạch tone của môn, tên bài, tên môn, lý do có bài đó và một nút. Nút của việc nên làm tiếp theo tô đậm màu mực, các nút khác chỉ có viền.
   - Thứ tự: bài làm lại (quá hạn lâu nhất đứng đầu), bài lớp vừa học, luyện tập của chương đã học xong, bài mới.
   - Danh sách chốt một lần trong ngày. Làm xong thì dòng đó ở lại và ghi "Đã xong", không đẩy thêm việc mới vào. Xong hết thì mới gợi ý bài tiếp theo, bằng một link nhỏ.
   - Câu có bước sai ở cuối bài giảng thì lý do chỉ ghi "lần trước sai một bước", không ghi nội dung bước, để khỏi lộ cách giải.
   - Bấm "Làm bài" thì mở đúng bài đó (`#on-lai/<mã câu>`), cuối bài có nút sang bài tiếp theo.
2. **Tuần này.** Cây dầm chịu các việc còn lại từ thứ 2 tới chủ nhật: mũi tên là buổi học, mỗi khối là một câu cần ôn, đều theo tone của môn. Thân dầm màu xám. Dầm võng tối đa 24 px, màn hình hẹp 14 px, để không chạm tên các ngày. Việc đã qua thì mờ đi và không còn đè lên dầm. Làm xong bài rồi quay về thì dầm nhẹ bớt từ từ. Màn hình rộng từ 997 px trở xuống thì dầm không ghi tên buổi học, tên buổi nằm ở danh sách theo ngày bên dưới.
3. **Môn học.** Môn đã có bài thì có thanh chia theo chương, mỗi đoạn dài theo số giờ cần để vững chương nhân với độ khó của chương, khai báo ở `HK.doDai` trong `noidung/mon.js`, phần tô đậm là phần đã học, phần tô nhạt là phần chưa học. Môn chưa có bài thì ghi "Sắp có". Khi đã học, dòng chữ bên dưới ghi chương đang học và số câu luyện tập đã đúng ("Luyện tập chương 1: 14/39 câu"). Chưa học bài nào thì không có dòng này.

Nhắc trên điện thoại: web tĩnh không tự gửi thông báo khi đã đóng, nên nút "Thêm vào lịch" tạo lời nhắc hằng ngày trong ứng dụng lịch, kèm link về trang chủ. iPhone, iPad và máy Mac dùng file lịch, máy khác mở Google Lịch.

## Kỹ thuật

- Trang tĩnh, repo công khai, đăng bằng GitHub Pages qua Actions. Không tài khoản, không máy chủ.
- Tiến độ lưu trong trình duyệt, có nút xuất và nhập file để chuyển máy.
- Thời khóa biểu do người dùng tự nhập, lưu trong trình duyệt, không ghi vào repo.
- Trang chủ hiện việc cần làm hôm nay, xem mục "Trang chủ".
- HTML, CSS và JavaScript thường, không có bước đóng gói. Mở `index.html` bằng trình duyệt là chạy.
- `js/ve.js` vẽ hình và chạy từng bước, `js/luyen.js` làm phần luyện tập, `js/khung.js` làm điều hướng, thời khóa biểu và tiến độ, `js/trang-chu.js` vẽ trang chủ từ số liệu do `duLieuNha` trong `js/khung.js` đưa sang. Bài mới chỉ thêm file trong `noidung/`, không sửa bốn file này nếu không cần.
- Thêm bài: tạo file trong `noidung/<môn>/<chương>/`, ghi mã bài vào `noidung/mon.js`, thêm một dòng `<script>` vào `index.html`. Lấy các bài của chương 1 làm khuôn. Câu soạn thêm theo dạng thì để trong `cau-moi.js`, thêm mã vào `luyen` của chương, `ve-bai.js` và `dang.js`.
- Thẻ `<script>` của mỗi môn nằm giữa hai dòng ghi tên môn đó trong `index.html`. `dang.js` và `ve-bai.js` thêm vào `HK.dang`, `HK.veBai` bằng `Object.assign`, không gán đè, vì các môn dùng chung.
- Tiến độ lưu thêm mục mới thì thêm giá trị trống vào `TRONG` trong `js/khung.js`, không đổi nghĩa mục cũ, để tiến độ đã lưu vẫn đọc được.
- Không đổi mã bài và mã câu luyện tập đã có, vì tiến độ lưu theo các mã đó.
- Trước khi báo xong thì chạy `python3 kiem/kiem.py` và `python3 kiem/tuong_phan.py`. Câu luyện tập mới thì viết thêm cách giải riêng, không chép lại công thức của web: TR2005 ghi trong `kiem.py`, môn khác ghi trong `kiem/<môn>.py`. Lúc đang sửa một môn thì chạy `python3 kiem/kiem.py <môn>` cho nhanh.
- Nội dung tách khỏi giao diện, mỗi chương một thư mục. Ký hiệu và quy ước dấu của mỗi môn để trong một file riêng.
- Mỗi bài gắn nhãn "theo đề cương" hoặc "đã khớp slide".
- CI kiểm tra đáp số và độ tương phản. Chỉ gộp PR khi CI qua. Tràn ngang thì mở trang ở bề rộng 390 px để xem trước khi gộp.

## Không làm

- Không đưa slide, giáo trình hay ảnh đề thi lên repo.
- Không bắt tự vẽ biểu đồ trên web.
- Không dựng thi thử khi chưa biết cấu trúc đề. TR2005 tạm luyện theo dạng đề 2022-2023, ghi rõ là đề cũ.
- Chưa soạn EN1003 khi chưa có giáo trình.

## Thứ tự làm

1. Chốt mẫu thiết kế.
2. Khung web: trang chủ, đủ 5 môn, xuất và nhập tiến độ.
3. Chương 1 của TR2005 làm chương mẫu, chờ duyệt.
4. Các chương TR2005 còn lại theo đúng thứ tự, xong trước 13/01/2027.
5. Sáu bài mẫu của ba môn EE2011, MT1009, SP1031, mỗi kiểu bài một mẫu. Gửi người dùng đọc từng bài, duyệt rồi mới gộp.
   - Làm trước: mạch một nguồn hai điện trở (EE2011), chia đôi (MT1009), duy vật và duy tâm (SP1031).
   - Làm sau: khung dây quay, diode chỉnh lưu (EE2011), tích phân hình thang (MT1009).
6. Trước 11/01/2027: xong chương 1 của cả ba môn, rồi chương 2 của EE2011 và MT1009. Các chương sau viết trước buổi học trên lớp 1 tới 2 tuần.
7. Có slide thì khớp lại ký hiệu, thứ tự bài, rồi đổi nhãn.

TR2005 xong khi:

- [ ] Đủ 9 chương, chương nào cũng có bài giảng, bài mẫu và luyện tập
- [ ] Đại lượng mới nào cũng có hình riêng và câu định nghĩa trước lần dùng đầu tiên
- [ ] Mọi đáp số qua script và lượt giải độc lập
- [ ] Chỉ dùng kiến thức trên web là giải trọn được đề cuối kỳ 2022-2023
- [ ] Học thử một chương mà không cần hỏi thêm mới hiểu
- [ ] Mở trên điện thoại không bị tràn
