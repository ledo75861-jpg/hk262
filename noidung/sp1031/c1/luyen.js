/* Câu luyện tập chương 1, lấy từ ngân hàng đề. Phương án đầu là phương án đúng, web tự đổi chỗ. Tên chỗ nhầm của từng phương án nằm ở trac-nghiem.js, theo cùng thứ tự */
(() => {
const c = (id, ten, hoi, ...pa) => { HK.cau['sp-c1-' + id] = { id: 'sp-c1-' + id, mon: 'sp1031', loai: 'chon', ten, hoi, pa: pa.map(([t, vi], i) => ({ t, vi, ...(!i && { dung: 1 }) })) }; };
/* Nguồn gốc, khái niệm và đối tượng của triết học */
c('d1-1', 'Hai nguồn gốc của triết học', 'Theo giáo trình, triết học ra đời từ những nguồn gốc nào?',
  ['Nguồn gốc nhận thức và nguồn gốc xã hội', 'Triết học ra đời từ nguồn gốc nhận thức và nguồn gốc xã hội. Nguồn gốc nhận thức là tư duy đã đủ sức trừu tượng hóa. Nguồn gốc xã hội là xã hội đã có phân công lao động, có giai cấp, có tầng lớp trí thức (tr. 12-16).'],
  ['Nguồn gốc tự nhiên và nguồn gốc xã hội', 'Nguồn gốc tự nhiên và nguồn gốc xã hội là của ý thức, học ở chương 2 (tr. 154-155).'],
  ['Nguồn gốc tôn giáo và nguồn gốc huyền thoại', 'Triết học là hình thức tư duy lý luận đầu tiên thay thế được tư duy huyền thoại và tôn giáo (tr. 13).'],
  ['Nguồn gốc khách quan và nguồn gốc chủ quan', 'Điều kiện khách quan và nhân tố chủ quan được dùng để giải thích sự ra đời của triết học Mác (tr. 48).'],
  ['Nguồn gốc lý luận và nguồn gốc khoa học tự nhiên', 'Nguồn gốc lý luận và tiền đề khoa học tự nhiên thuộc hoàn cảnh ra đời của triết học Mác ở thế kỷ XIX (tr. 52, 55).']);
c('d1-2', 'Triết học là gì', 'Cách nói nào đúng với khái niệm triết học của triết học Mác - Lênin?',
  ['Hệ thống quan điểm lý luận chung nhất về thế giới và vị trí con người trong thế giới đó', 'Triết học là hệ thống quan điểm lý luận chung nhất về thế giới và vị trí con người trong thế giới đó. Khái niệm này có ba ý: là lý luận, là chung nhất, và nói về cả thế giới lẫn con người (tr. 22).'],
  ['Kinh nghiệm sống mà một cộng đồng đúc kết rồi truyền lại qua nhiều thế hệ', 'Tri thức ban đầu của con người còn cụ thể, riêng lẻ, cảm tính (tr. 13). Triết học phải có tính hệ thống và khái quát.'],
  ['Tổng hợp tri thức của các ngành khoa học cụ thể từ xưa tới nay thành một hệ thống', 'Triết học Mác đoạn tuyệt với quan niệm này (tr. 26).'],
  ['Hệ thống niềm tin về lực lượng siêu nhiên chi phối đời sống con người', 'Triết học dùng công cụ lý tính và tiêu chuẩn lôgích, không dựa vào niềm tin (tr. 20).'],
  ['Hệ thống quan niệm về đời sống con người, với các nguyên tắc và định hướng giá trị', 'Quan niệm về đời sống, với các nguyên tắc và định hướng giá trị, là nhân sinh quan (tr. 29). Triết học nói về cả thế giới (tr. 22).']);
c('d1-3', 'Dấu hiệu của nguồn gốc xã hội', 'Điều kiện nào dưới đây thuộc nguồn gốc xã hội của triết học?',
  ['Lao động trí óc đã tách khỏi lao động chân tay', 'Lao động trí óc tách khỏi lao động chân tay là điều kiện thuộc nguồn gốc xã hội. Nhờ sự phân công này, xã hội có tầng lớp trí thức đủ điều kiện và năng lực để dựng nên học thuyết (tr. 15-16).'],
  ['Tư duy con người đã đạt tới trình độ trừu tượng hóa', 'Tư duy trừu tượng và năng lực khái quát thuộc nguồn gốc nhận thức (tr. 15).'],
  ['Con người có nhu cầu giải thích thế giới quanh mình', 'Giáo trình xếp nhu cầu nhận thức thế giới vào nguồn gốc nhận thức (tr. 12).'],
  ['Con người đã tích lũy được một vốn hiểu biết nhất định', 'Vốn hiểu biết thuộc nguồn gốc nhận thức (tr. 15). Sự xuất hiện của tầng lớp trí thức mới thuộc nguồn gốc xã hội.'],
  ['Tri thức riêng lẻ đã được khái quát thành khái niệm, quy luật', 'Khái quát tri thức cụ thể, riêng lẻ thành khái niệm, quy luật là việc của tư duy, thuộc nguồn gốc nhận thức (tr. 15).']);
c('d1-4', 'Triết học thời trung cổ ở Tây Âu', 'Ở Tây Âu thời trung cổ, triết học có vị trí như thế nào?',
  ['Là “nữ tì của thần học”, bàn nhiều về niềm tin tôn giáo', 'Ở Tây Âu thời trung cổ, quyền lực của Giáo hội bao trùm đời sống xã hội, triết học trở thành “nữ tì của thần học”. Triết học kinh viện thay cho triết học tự nhiên và bàn nhiều về niềm tin tôn giáo, thiên đường (tr. 24).'],
  ['Là nền triết học tự nhiên, không chịu sự chi phối của Giáo hội', 'Nền triết học tự nhiên đạt thành tựu rực rỡ ở Hy Lạp cổ đại, tới thời trung cổ thì bị triết học kinh viện thay thế (tr. 24).'],
  ['Là cơ sở cho các khoa học thực nghiệm đang hình thành', 'Khoa học Tây Âu mới dần phục hưng ở thế kỷ XV, XVI, rồi các khoa học thực nghiệm mới ra đời (tr. 25).'],
  ['Là vũ khí tinh thần của giai cấp vô sản chống áp bức', 'Đây là vai trò của triết học Mác, ra đời ở thế kỷ XIX (tr. 76).'],
  ['Là chủ nghĩa duy vật ở đỉnh cao mới, chống lại tôn giáo', 'Những đỉnh cao mới của chủ nghĩa duy vật xuất hiện ở Anh, Pháp, Hà Lan trong thế kỷ XVII - XVIII (tr. 25).']);
c('d1-5', 'Người nói mình không cần triết học', 'Một kỹ sư nói: “Tôi chỉ làm việc với số liệu, không bị triết học nào chi phối.” Theo giáo trình, nhận xét nào đúng?',
  ['Người này vẫn bị một thứ triết học chi phối mà không để ý', 'Dù yêu thích hay ghét bỏ triết học, con người vẫn bị triết học chi phối. Người kỹ sư này không để ý tới điều đó, nên vấn đề chỉ là thứ triết học nào đang chi phối công việc đó (tr. 32).'],
  ['Người này cần bỏ số liệu để chuyển sang suy luận bằng triết học', 'Cùng với tri thức triết học, con người vẫn cần tri thức khoa học cụ thể và kinh nghiệm thực tiễn (tr. 101).'],
  ['Người này nói đúng, vì khoa học kỹ thuật tách rời khỏi triết học', 'Hoạt động khoa học chuyên sâu cũng phải giải quyết các quan hệ nhân quả, ngẫu nhiên - tất yếu (tr. 32).'],
  ['Người này nói đúng, vì chỉ nhà triết học mới có thế giới quan', 'Triết học có mặt trong thế giới quan của mỗi người, dù người đó hiểu sâu hay nông cạn (tr. 32).'],
  ['Người này nói đúng, vì không theo triết học thì không bị chi phối', 'Triết học chi phối mọi thế giới quan, dù người ta có chú ý và thừa nhận điều đó hay không (tr. 33).']);
c('d1-6', 'Xã hội nào sinh ra triết học', 'Triết học ra đời trong hoàn cảnh xã hội nào?',
  ['Xã hội đã có giai cấp, khi chế độ chiếm hữu nô lệ đã hình thành', 'Triết học ra đời khi chế độ cộng sản nguyên thủy tan rã, chế độ chiếm hữu nô lệ đã hình thành. Lúc đó xã hội có phân công lao động, có giai cấp, lao động trí óc đã tách khỏi lao động chân tay (tr. 15-16).'],
  ['Xã hội nguyên thủy, khi con người còn giải thích thế giới bằng huyền thoại', 'Triết học ra đời khi tư duy huyền thoại và tôn giáo nguyên thủy đã suy giảm (tr. 13).'],
  ['Xã hội phong kiến Tây Âu, khi Giáo hội chi phối đời sống tinh thần', 'Thời trung cổ tới sau thời cổ đại, khi triết học đã có từ lâu (tr. 24).'],
  ['Xã hội tư bản, khi cách mạng công nghiệp đang phát triển mạnh', 'Hoàn cảnh này thuộc những năm 40 của thế kỷ XIX (tr. 48).'],
  ['Xã hội Tây Âu thế kỷ XV, XVI, khi các khoa học bắt đầu phục hưng', 'Triết học có từ khoảng thế kỷ VIII đến thế kỷ VI trước Công nguyên (tr. 12).']);
/* Vấn đề cơ bản của triết học và khả năng nhận thức */
c('d2-1', 'Nội dung vấn đề cơ bản', 'Vấn đề cơ bản của triết học là vấn đề về mối quan hệ giữa hai thứ nào?',
  ['Vật chất và ý thức', 'Vấn đề cơ bản của triết học là vấn đề về mối quan hệ giữa vật chất và ý thức. Ăngghen gọi đó là quan hệ giữa tư duy với tồn tại. Giải quyết vấn đề này trước thì mới giải quyết được những vấn đề còn lại (tr. 33).'],
  ['Cá nhân và xã hội', 'Quan hệ cá nhân - xã hội học ở chương 3 (tr. 466), không phải điểm xuất phát để giải quyết các vấn đề còn lại.'],
  ['Lý luận và thực tiễn', 'Thống nhất lý luận và thực tiễn là nguyên tắc, là đặc tính mới của triết học duy vật biện chứng (tr. 75).'],
  ['Con người và tự nhiên', 'Việc chia duy vật, duy tâm dựa vào quan hệ vật chất - ý thức (tr. 35).'],
  ['Biện chứng và siêu hình', 'Biện chứng và siêu hình là hai phương pháp tư duy đối lập nhau (tr. 43), không phải hai bên của vấn đề cơ bản.']);
c('d2-2', 'Mặt thứ hai hỏi gì', 'Mặt **thứ hai** của vấn đề cơ bản của triết học trả lời câu hỏi nào?',
  ['Con người có khả năng nhận thức được thế giới hay không?', 'Mặt thứ hai hỏi con người có khả năng nhận thức được thế giới hay không. Trả lời “có” là thuyết khả tri, trả lời “không” là thuyết bất khả tri (tr. 35, 39-40).'],
  ['Vật chất và ý thức, cái nào có trước và quyết định cái nào?', 'Câu này chia ra duy vật và duy tâm (tr. 34-35).'],
  ['Thế giới do một hay nhiều chất cụ thể tạo thành?', 'Các nhà duy vật cổ đại đồng nhất vật chất với một hay một số chất cụ thể (tr. 36).'],
  ['Thế giới vận động, phát triển hay đứng yên, bất biến?', 'Câu này phân biệt phương pháp biện chứng với phương pháp siêu hình (tr. 44-45).'],
  ['Thế giới có một bản nguyên hay có hai bản nguyên?', 'Câu hỏi này chia ra nhất nguyên luận và nhị nguyên luận. Hai thuyết này trả lời vật chất hay tinh thần là nguồn gốc của thế giới, tức là nói về mặt thứ nhất (tr. 38-39).']);
c('d2-3', 'Căn cứ chia duy vật và duy tâm', 'Căn cứ vào đâu để xếp một nhà triết học vào chủ nghĩa duy vật hay chủ nghĩa duy tâm?',
  ['Cách giải quyết mặt thứ nhất của vấn đề cơ bản', 'Căn cứ là cách giải quyết mặt thứ nhất của vấn đề cơ bản, tức là vật chất hay ý thức có trước và quyết định. Coi vật chất có trước là nhà duy vật, coi ý thức có trước là nhà duy tâm (tr. 35).'],
  ['Việc tin hay không tin vào một tôn giáo cụ thể', 'Giáo trình phân biệt chủ nghĩa duy tâm triết học với chủ nghĩa duy tâm tôn giáo (tr. 38).'],
  ['Cách giải quyết mặt thứ hai của vấn đề cơ bản', 'Mặt thứ hai chia khả tri với bất khả tri. Cả nhà duy vật lẫn nhà duy tâm đa số đều là khả tri (tr. 39).'],
  ['Việc thừa nhận hay phủ nhận sự phát triển của thế giới', 'Hegel có phép biện chứng nhưng vẫn là nhà duy tâm (tr. 47).'],
  ['Việc coi thế giới có một bản nguyên hay hai bản nguyên', 'Cùng coi thế giới có một bản nguyên vẫn có nhất nguyên luận duy vật và nhất nguyên luận duy tâm (tr. 38-39).']);
c('d2-4', 'Nhận ra thuyết bất khả tri', 'Quan điểm nào là của thuyết bất khả tri?',
  ['Con người biết được vẻ ngoài, không thể biết bản chất của sự vật', 'Thuyết bất khả tri cho rằng con người không thể hiểu được bản chất của đối tượng. Theo thuyết này, kết quả nhận thức chỉ là hình thức bề ngoài, hạn hẹp và cắt xén về đối tượng (tr. 40).'],
  ['Con người chưa biết hết thế giới, nhưng sẽ biết ngày càng sâu hơn', 'Đây là quan điểm khả tri: nhận thức là quá trình không ngừng đi sâu (tr. 43).'],
  ['Thế giới chỉ là phức hợp những cảm giác của con người', 'Câu này trả lời cho mặt thứ nhất của vấn đề cơ bản (tr. 37).'],
  ['Tri thức của con người phải được kiểm tra lại bằng thực tiễn', 'Lênin nhấn mạnh thực tiễn là tiêu chuẩn khách quan của chân lý (tr. 84).'],
  ['Con người hiểu được bản chất sự vật, vì ý thức phù hợp với sự vật', 'Đây là thuyết khả tri: về nguyên tắc, ý thức mà con người có được phù hợp với bản thân sự vật (tr. 40).']);
c('d2-5', 'Phản bác “vật tự nó”', 'Người ta từng cho rằng không thể biết bản chất của một chất trong cây. Về sau, nhà hóa học tổng hợp được chính chất đó trong phòng thí nghiệm. Theo Ăngghen, việc này chứng tỏ điều gì?',
  ['“Vật tự nó” đã trở thành “vật cho ta”', 'Trước kia bản chất của chất đó bị coi là “vật tự nó”, tức là không thể biết. Khi con người tự làm ra được chất đó từ những điều kiện của nó thì không còn “vật tự nó” không thể nắm được, và “vật tự nó” đã trở thành “vật cho ta” (Ăngghen, dẫn ở tr. 42-43).'],
  ['Bản chất của sự vật do ý thức của nhà khoa học tạo ra', 'Nhà hóa học tạo ra hiện tượng “từ những điều kiện của nó” (tr. 42), tức là làm theo cái có sẵn trong sự vật.'],
  ['Con người đã hiểu xong thế giới, không còn gì chưa biết', 'Nhận thức là quá trình không ngừng đi sâu khám phá bản chất sự vật (tr. 43).'],
  ['Kant đúng khi cho rằng bản chất sự vật nằm ngoài hiểu biết của con người', 'Ví dụ này bác bỏ thuyết “vật tự nó” của Kant (tr. 42-43).']);
c('d2-6', 'Hegel và khả năng nhận thức', 'Hegel là nhà duy tâm và từng phê phán gay gắt quan niệm “vật tự nó” của Kant. Ở mặt thứ hai của vấn đề cơ bản, Hegel đứng về phía nào?',
  ['Thuyết khả tri, tức là thừa nhận con người nhận thức được thế giới', 'Hegel thừa nhận con người nhận thức được thế giới, nên đứng về phía thuyết khả tri. Hegel vẫn là nhà duy tâm, vì duy tâm là câu trả lời ở mặt thứ nhất. Tuyệt đại đa số nhà triết học, cả duy vật và duy tâm, đều theo thuyết khả tri (tr. 39-40, 42).'],
  ['Thuyết bất khả tri, vì nhà duy tâm phủ nhận khả năng nhận thức thế giới', 'Duy tâm là câu trả lời ở mặt thứ nhất, bất khả tri là câu trả lời ở mặt thứ hai (tr. 35, 39-40).'],
  ['Chủ nghĩa duy vật, vì người tin thế giới nhận thức được là nhà duy vật', 'Nhà duy tâm cũng có thể tin rằng con người nhận thức được thế giới (tr. 39).'],
  ['Nhị nguyên luận, vì Hegel nói cả về tinh thần lẫn thế giới hiện thực', 'Nhị nguyên luận coi vật chất và tinh thần là hai bản nguyên (tr. 39), và đó là chuyện của mặt thứ nhất.'],
  ['Hoài nghi luận, vì Hegel nghi ngờ quan niệm “vật tự nó” của Kant', 'Hoài nghi luận cho rằng con người không thể đạt đến chân lý khách quan (tr. 41). Hegel thì phê phán chính quan niệm không thể biết (tr. 42).']);
c('d2-7', 'Mặt thứ nhất hỏi gì', 'Mặt **thứ nhất** của vấn đề cơ bản của triết học trả lời câu hỏi nào?',
  ['Vật chất và ý thức, cái nào có trước và quyết định cái nào?', 'Mặt thứ nhất hỏi giữa ý thức và vật chất thì cái nào có trước, cái nào có sau, cái nào quyết định cái nào (tr. 34). Coi vật chất có trước là duy vật, coi ý thức có trước là duy tâm (tr. 35).'],
  ['Con người có khả năng nhận thức được thế giới hay không?', 'Câu này chia ra thuyết khả tri và thuyết bất khả tri (tr. 35, 39-40).'],
  ['Sự vật tồn tại cô lập hay trong mối liên hệ với nhau?', 'Câu này phân biệt phương pháp siêu hình với phương pháp biện chứng (tr. 43, 45).'],
  ['Nguyên nhân của sự biến đổi nằm bên trong hay bên ngoài sự vật?', 'Siêu hình cho rằng nguyên nhân ở bên ngoài, biện chứng cho rằng ở mâu thuẫn bên trong (tr. 44-45).'],
  ['Thế giới bắt đầu từ nước, từ lửa hay từ một chất khác?', 'Người hỏi câu này đã coi vật chất có trước rồi mới đi tìm chất cụ thể (tr. 36).']);
/* Nhận ra lập trường duy vật, duy tâm, nhị nguyên */
c('d3-1', 'Ba hình thức của chủ nghĩa duy vật', 'Chủ nghĩa duy vật đã có ba hình thức cơ bản nào trong lịch sử?',
  ['Chất phác, siêu hình, biện chứng', 'Chủ nghĩa duy vật có ba hình thức: chất phác ở thời cổ đại, siêu hình điển hình ở thế kỷ XVII, XVIII, và biện chứng do Mác và Ăngghen xây dựng (tr. 35-37).'],
  ['Tự phát, duy tâm, duy vật', 'Tự phát, duy tâm, duy vật là ba hình thức của phép biện chứng (tr. 46-47).'],
  ['Chủ quan, khách quan, biện chứng', 'Chủ quan và khách quan là hai phái của chủ nghĩa duy tâm (tr. 37).'],
  ['Cổ đại, trung cổ, cận đại', 'Mỗi hình thức gắn với một thời kỳ, nhưng tên gọi dựa vào cách nhìn thế giới (tr. 36-37).'],
  ['Chất phác, duy tâm, biện chứng', 'Duy tâm là trường phái đối lập với duy vật (tr. 35, 37). Hình thức thứ hai của chủ nghĩa duy vật là duy vật siêu hình (tr. 36).']);
c('d3-2', 'Câu nói về quả táo', '“Quả táo này chỉ là một nhóm cảm giác về màu đỏ, vị ngọt và độ cứng trong tôi.” Câu này theo lập trường nào?',
  ['Duy tâm chủ quan', 'Câu nói coi quả táo chỉ là cảm giác ở trong người nói, tức là coi ý thức của con người có trước. Coi sự vật là phức hợp những cảm giác là duy tâm chủ quan (tr. 37).'],
  ['Duy vật chất phác', 'Nhà duy vật chất phác thừa nhận tính thứ nhất của vật chất (tr. 36), còn câu này coi quả táo chỉ là cảm giác.'],
  ['Nhị nguyên luận', 'Nhị nguyên luận coi vật chất và tinh thần là hai bản nguyên (tr. 39), còn câu này chỉ thừa nhận cảm giác.'],
  ['Duy tâm khách quan', 'Duy tâm khách quan nói tới tinh thần có trước và độc lập với con người (tr. 37).'],
  ['Thuyết bất khả tri', 'Thuyết bất khả tri nói con người không hiểu được bản chất của đối tượng (tr. 40). Câu nói về quả táo lại khẳng định quả táo là cảm giác, tức là trả lời mặt thứ nhất.']);
c('d3-3', 'Nhận ra duy tâm khách quan', 'Nhà triết học nào dưới đây theo chủ nghĩa duy tâm khách quan?',
  ['Người coi giới tự nhiên là biểu hiện của “tinh thần tuyệt đối”', 'Người coi giới tự nhiên là biểu hiện của “tinh thần tuyệt đối” theo duy tâm khách quan. Tinh thần đó có trước và độc lập với con người nên gọi là khách quan, nhưng vẫn là tinh thần nên là duy tâm (tr. 37).'],
  ['Người coi sự vật chỉ tồn tại trong cảm giác của chính mình', 'Coi sự vật là phức hợp cảm giác là duy tâm chủ quan (tr. 37).'],
  ['Người coi giới tự nhiên tồn tại khách quan, có trước và độc lập với ý thức', 'Coi giới tự nhiên có trước là lập trường duy vật (tr. 35).'],
  ['Người coi lửa là nguồn gốc đầu tiên của các vật trong vũ trụ', 'Đồng nhất vật chất với một chất cụ thể là duy vật chất phác (tr. 36).'],
  ['Người coi vật chất và tinh thần là hai bản nguyên cùng quyết định thế giới', 'Coi cả vật chất và tinh thần là bản nguyên là nhị nguyên luận (tr. 39). Duy tâm khách quan chỉ coi tinh thần có trước (tr. 37).']);
c('d3-4', 'Nhị nguyên luận rốt cuộc thuộc về đâu', 'Theo giáo trình, xét đến cùng nhị nguyên luận thuộc về đâu?',
  ['Chủ nghĩa duy tâm', 'Nhị nguyên luận coi vật chất và tinh thần là hai bản nguyên. Người theo thuyết này có lúc là người duy vật, có lúc là người duy tâm, nhưng “xét đến cùng nhị nguyên luận thuộc về chủ nghĩa duy tâm” (tr. 39).'],
  ['Thuyết bất khả tri', 'Nhị nguyên luận nói về bản nguyên của thế giới, không nói về khả năng nhận thức (tr. 39-40).'],
  ['Một trường phái thứ ba, ngang hàng với hai trường phái kia', 'Giáo trình nói các học phái chỉ thuộc về hai lập trường cơ bản là duy vật và duy tâm (tr. 39).'],
  ['Chủ nghĩa duy vật', 'Người theo nhị nguyên luận có lúc là người duy vật, có lúc là người duy tâm, nhưng xét đến cùng không thuộc chủ nghĩa duy vật (tr. 39).']);
c('d3-5', 'Thế giới như cỗ máy', 'Một nhà triết học cho rằng thế giới là vật chất, giống một chiếc đồng hồ lớn: các bánh răng tách rời nhau, chạy mãi theo một kiểu. Quan điểm này thuộc về đâu?',
  ['Chủ nghĩa duy vật siêu hình', 'Người này coi thế giới là vật chất nên là nhà duy vật. Người này lại nhìn thế giới như cỗ máy gồm các bộ phận biệt lập, nên đó là chủ nghĩa duy vật siêu hình (tr. 36).'],
  ['Chủ nghĩa duy tâm khách quan', 'Người này coi thế giới là vật chất, nên không phải nhà duy tâm (tr. 35).'],
  ['Chủ nghĩa duy vật chất phác', 'Duy vật chất phác quy vật chất về một hay một số chất cụ thể (tr. 36).'],
  ['Chủ nghĩa duy vật biện chứng', 'Biện chứng nhìn sự vật trong mối liên hệ, trong khuynh hướng phát triển (tr. 45).'],
  ['Phép biện chứng tự phát', 'Các nhà biện chứng thời cổ đại thấy sự vật vận động trong sự sinh thành, biến hóa vô cùng vô tận (tr. 46), không phải chạy mãi theo một kiểu.']);
c('d3-6', 'Descartes và hai bản nguyên', 'Descartes coi vật chất và tinh thần là hai bản nguyên, cùng quyết định nguồn gốc và sự vận động của thế giới. Quan điểm này gọi là gì?',
  ['Nhị nguyên luận', 'Giải thích thế giới bằng hai bản nguyên vật chất và tinh thần, coi cả hai có thể cùng quyết định nguồn gốc và sự vận động của thế giới, gọi là nhị nguyên luận. Giáo trình nêu Descartes là đại biểu điển hình (tr. 39).'],
  ['Nhất nguyên luận duy vật', 'Nhất nguyên luận chỉ thừa nhận một thực thể là bản nguyên (tr. 38-39).'],
  ['Nhất nguyên luận duy tâm', 'Nhất nguyên luận duy tâm chỉ coi tinh thần là bản nguyên, còn Descartes nêu hai bản nguyên (tr. 38-39).'],
  ['Chủ nghĩa duy vật siêu hình', 'Chủ nghĩa duy vật siêu hình vẫn coi vật chất có trước (tr. 35-36).'],
  ['Thuyết bất khả tri', 'Bất khả tri nói con người không hiểu được bản chất của đối tượng (tr. 40).']);
/* Phép biện chứng và phép siêu hình */
c('d4-1', 'Cách nhìn của phương pháp siêu hình', 'Phương pháp siêu hình xem xét sự vật như thế nào?',
  ['Trong trạng thái cô lập, tĩnh tại', 'Phương pháp siêu hình xem sự vật trong trạng thái cô lập, tĩnh tại, tách khỏi các quan hệ. Ăngghen ví cách nhìn này là chỉ nhìn thấy cây mà không thấy rừng (tr. 43-45).'],
  ['Trong mối liên hệ với các sự vật khác và đang vận động', 'Nhìn sự vật trong liên hệ và vận động là phương pháp biện chứng (tr. 45).'],
  ['Như phức hợp những cảm giác của người quan sát', 'Coi sự vật là phức hợp cảm giác là duy tâm chủ quan (tr. 37).'],
  ['Như một thứ vượt khỏi cảm tính và thực nghiệm', 'Aristotle dùng “siêu hình” để chỉ khoa học siêu cảm tính, phi thực nghiệm. Triết học Mác dùng chữ này để chỉ một phương pháp tư duy (tr. 43).'],
  ['Như kết quả của một lực lượng siêu nhiên, thần bí', 'Trong triết học Mác, siêu hình là một phương pháp tư duy (tr. 43), có cội nguồn hợp lý từ cơ học cổ điển (tr. 44), không phải niềm tin thần bí.']);
c('d4-2', 'Ba hình thức của phép biện chứng', 'Phép biện chứng đã trải qua ba hình thức lịch sử nào, theo đúng thứ tự?',
  ['Tự phát, duy tâm, duy vật', 'Phép biện chứng đi qua ba hình thức: tự phát ở thời cổ đại, duy tâm ở triết học cổ điển Đức, duy vật do Mác và Ăngghen xây dựng (tr. 46-47).'],
  ['Chất phác, siêu hình, duy vật', 'Chất phác và siêu hình là hai hình thức của chủ nghĩa duy vật (tr. 36).'],
  ['Chủ quan, khách quan, duy vật', 'Chủ quan và khách quan là hai phái của chủ nghĩa duy tâm (tr. 37).'],
  ['Duy tâm, tự phát, duy vật', 'Phép biện chứng tự phát có từ thời cổ đại, trước phép biện chứng duy tâm (tr. 46-47).'],
  ['Tự phát, duy vật, duy tâm', 'Phép biện chứng duy vật ra đời sau cùng, kế thừa hạt nhân hợp lý trong phép biện chứng duy tâm (tr. 47).']);
c('d4-3', 'Nguồn gốc của vận động', 'Theo **phép biện chứng duy vật**, nguồn gốc của vận động và biến đổi nằm ở đâu?',
  ['Ở đấu tranh của các mặt đối lập trong sự vật', 'Theo phép biện chứng duy vật, sự vật vận động và biến đổi do đấu tranh giữa các mặt đối lập của mâu thuẫn nội tại, tức là nguồn gốc nằm ngay trong bản thân sự vật (tr. 45).'],
  ['Ở sự tăng giảm về số lượng và các hiện tượng bề ngoài', 'Siêu hình coi biến đổi chỉ là biến đổi về số lượng, về hiện tượng bề ngoài (tr. 44).'],
  ['Ở ý niệm, tinh thần có trước thế giới hiện thực', 'Triết học cổ điển Đức cho rằng biện chứng bắt đầu từ tinh thần (tr. 47). Giáo trình đặt nguồn gốc vận động trong bản thân sự vật (tr. 45).'],
  ['Ở những lực tác động từ bên ngoài vào sự vật', 'Siêu hình coi nguyên nhân biến đổi nằm ở bên ngoài đối tượng (tr. 44).']);
c('d4-4', 'Hạn chế của phép biện chứng Hegel', 'Vì sao phép biện chứng của Hegel được gọi là phép biện chứng duy tâm?',
  ['Vì cho rằng biện chứng bắt đầu và kết thúc ở tinh thần', 'Phép biện chứng của Hegel là duy tâm vì cho rằng biện chứng bắt đầu từ tinh thần và kết thúc cũng ở tinh thần. Theo cách hiểu này, thế giới hiện thực chỉ là sự phản ánh biện chứng của ý niệm (tr. 47).'],
  ['Vì phủ nhận sự vận động và phát triển của thế giới', 'Hegel có thừa nhận vận động, phát triển, nhưng coi đó là sự vận động của ý niệm tuyệt đối (tr. 74).'],
  ['Vì chỉ dựa vào quan sát trực tiếp, chưa có hệ thống', 'Phép biện chứng tự phát mới là trực kiến, chưa có các kết quả của nghiên cứu và thực nghiệm khoa học minh chứng (tr. 46-47).'],
  ['Vì cho rằng con người không nhận thức được bản chất thế giới', 'Hegel phê phán gay gắt thuyết bất khả tri và quan niệm “vật tự nó” của Kant (tr. 42).'],
  ['Vì cho rằng sự vật chỉ là phức hợp cảm giác của mỗi người', 'Coi sự vật là phức hợp cảm giác là duy tâm chủ quan (tr. 37). Hegel nói về ý niệm tuyệt đối, không nói về cảm giác của mỗi người (tr. 74).']);
c('d4-5', 'Đánh giá một sinh viên qua một bài kiểm tra', 'Một sinh viên bị điểm kém ở bài kiểm tra đầu tiên. Nhận xét nào theo phương pháp biện chứng?',
  ['Cần xem vì sao điểm kém và sinh viên này đang thay đổi ra sao', 'Xem vì sao điểm kém là đặt kết quả vào mối liên hệ với nguyên nhân. Xem sinh viên đang thay đổi ra sao là nhìn cả trạng thái động. Đó là cách nhìn của phương pháp biện chứng (tr. 45).'],
  ['Chỉ cần nhìn điểm số, hoàn cảnh và cách học không liên quan', 'Siêu hình tách đối tượng ra khỏi các quan hệ (tr. 43).'],
  ['Điểm kém là do đề khó, không cần xét bản thân sinh viên', 'Siêu hình coi nguyên nhân của biến đổi nằm ở bên ngoài đối tượng (tr. 44).'],
  ['Điểm kém chứng tỏ sinh viên này học kém, các kỳ sau cũng vậy', 'Siêu hình đồng nhất đối tượng với trạng thái tĩnh nhất thời (tr. 44).'],
  ['Chỉ cần xem lần sau điểm tăng hay giảm, không cần xét cách học', 'Siêu hình coi biến đổi chỉ là biến đổi về số lượng, về các hiện tượng bề ngoài (tr. 44).']);
c('d4-6', 'Giá trị của phương pháp siêu hình', 'Theo giáo trình, đánh giá nào đúng về phương pháp siêu hình?',
  ['Có tác dụng trong một phạm vi nhất định', 'Phương pháp siêu hình có tác dụng trong một phạm vi nhất định. Muốn nhận thức một đối tượng, trước hết phải tách đối tượng đó ra và xét ở trạng thái không biến đổi. Phương pháp này có công lớn trong các vấn đề về cơ học cổ điển (tr. 44).'],
  ['Là phương pháp luận tối ưu cho các khoa học', 'Giáo trình dành lời đánh giá này cho phương pháp tư duy biện chứng (tr. 46).'],
  ['Giải quyết tốt các vấn đề về vận động và liên hệ', 'Khi mở rộng sang vận động, liên hệ thì cách nhìn này làm nhận thức rơi vào phương pháp luận siêu hình (tr. 44).'],
  ['Là một sai lầm, không giúp gì cho khoa học', 'Phương pháp siêu hình có công lớn trong các vấn đề liên quan đến cơ học cổ điển (tr. 44).'],
  ['Phản ánh hiện thực đúng như hiện thực tồn tại', 'Giáo trình nói điều này về phương pháp biện chứng (tr. 46). Hiện thực không rời rạc và không ngưng đọng như siêu hình quan niệm (tr. 44).']);
/* Vì sao triết học Mác ra đời */
c('d5-1', 'Thời điểm ra đời', 'Triết học Mác ra đời vào thời gian nào?',
  ['Những năm 40 của thế kỷ XIX', 'Triết học Mác ra đời vào những năm 40 của thế kỷ XIX. Lúc này cách mạng công nghiệp làm cho phương thức sản xuất tư bản chủ nghĩa được củng cố vững chắc (tr. 48).'],
  ['Những năm 20 của thế kỷ XX', 'Lênin tổng kết kinh nghiệm cách mạng và bổ sung triết học Mác trong thời kỳ 1917 - 1924 (tr. 87).'],
  ['Những năm 90 của thế kỷ XIX', 'Thời kỳ đầu của Lênin là 1893 - 1907 (tr. 82).'],
  ['Những năm 40 của thế kỷ XVIII', 'Thế kỷ XVII - XVIII là thời của các nhà duy vật Anh, Pháp, Hà Lan (tr. 25).'],
  ['Những năm 60 của thế kỷ XIX', 'Tập 1 bộ Tư bản xuất bản năm 1867, thuộc thời kỳ Mác và Ăngghen bổ sung, phát triển lý luận (tr. 70). Triết học Mác đã ra đời trước đó.']);
c('d5-2', 'Nguồn gốc lý luận trực tiếp', 'Nguồn gốc lý luận **trực tiếp** của **triết học** Mác là gì?',
  ['Triết học cổ điển Đức, tiêu biểu là Hegel và Feuerbach', 'Nguồn gốc lý luận trực tiếp của triết học Mác là triết học cổ điển Đức, tiêu biểu là Hegel và Feuerbach. Mác kế thừa phép biện chứng của Hegel, dựa vào chủ nghĩa duy vật của Feuerbach, và cải tạo cả hai (tr. 53).'],
  ['Triết học tự nhiên Hy Lạp cổ đại, tiêu biểu là Thales', 'Triết học Hy Lạp cổ đại còn ảnh hưởng tới Tây Âu mãi về sau (tr. 24), nhưng giáo trình không gọi là nguồn gốc trực tiếp của triết học Mác.'],
  ['Kinh tế chính trị học Anh, tiêu biểu là Adam Smith', 'Kinh tế chính trị Anh là nguồn gốc để xây dựng học thuyết kinh tế, và còn là nhân tố không thể thiếu trong sự hình thành triết học Mác. Nhưng giáo trình không gọi đó là nguồn gốc lý luận trực tiếp của triết học Mác (tr. 54).'],
  ['Chủ nghĩa xã hội không tưởng Pháp, tiêu biểu là Saint Simon', 'Đây là nguồn gốc lý luận trực tiếp của học thuyết Mác về chủ nghĩa xã hội (tr. 54-55).'],
  ['Chủ nghĩa duy vật Pháp thế kỷ XVIII, tiêu biểu là Diderot', 'Lênin đánh giá cao công lao của các nhà duy vật Pháp trong lịch sử triết học trước Mác (tr. 25). Chủ nghĩa duy vật mà Mác trực tiếp dựa vào là của Feuerbach (tr. 53).']);
c('d5-3', 'Ba phát minh khoa học tự nhiên', 'Ba phát minh nào là tiền đề khoa học tự nhiên cho triết học Mác?',
  ['Định luật bảo toàn và chuyển hóa năng lượng, thuyết tế bào, thuyết tiến hóa', 'Ba phát minh là định luật bảo toàn và chuyển hóa năng lượng, thuyết tế bào, thuyết tiến hóa. Ba phát minh này vạch ra mối liên hệ thống nhất giữa các dạng tồn tại và tính biện chứng của sự vận động (tr. 56).'],
  ['Phát hiện ra tia phóng xạ, phát hiện ra điện tử, sự thay đổi của khối lượng', 'Các phát minh này gắn với hoàn cảnh Lênin phát triển triết học Mác (tr. 80).'],
  ['Thuyết tế bào, thuyết tiến hóa, sự thay đổi của khối lượng', 'Sự thay đổi của khối lượng được chứng minh ở cuối thế kỷ XIX, đầu thế kỷ XX (tr. 80). Bộ ba phải có định luật bảo toàn và chuyển hóa năng lượng (tr. 56).'],
  ['Các định luật của cơ học cổ điển, định luật vạn vật hấp dẫn, thuyết nhật tâm', 'Cơ học cổ điển là cội nguồn của phương pháp siêu hình (tr. 44).'],
  ['Định luật bảo toàn và chuyển hóa năng lượng, thuyết tiến hóa, các định luật của cơ học cổ điển', 'Cơ học cổ điển là cội nguồn của phương pháp siêu hình (tr. 44). Bộ ba phải có thuyết tế bào (tr. 56).']);
c('d5-4', 'Mác kế thừa gì từ Hegel', 'Mác đã làm gì với triết học của Hegel?',
  ['Cải tạo phép biện chứng, lột bỏ cái vỏ thần bí', 'Mác giữ tư tưởng biện chứng, tức là “hạt nhân hợp lý” trong triết học Hegel, bằng cách cải tạo và lột bỏ cái vỏ thần bí. Từ đó Mác xây dựng nên phép biện chứng duy vật (tr. 53).'],
  ['Lắp ghép chủ nghĩa duy vật của Feuerbach với phép biện chứng của Hegel', 'Chủ nghĩa duy vật và phép biện chứng đều biến đổi về chất so với nguồn gốc của chúng (tr. 53-54).'],
  ['Giữ cả hệ thống triết học lẫn phép biện chứng của Hegel', 'Hệ thống của Hegel bảo thủ, giáo điều, mâu thuẫn với phương pháp biện chứng cách mạng (tr. 73).'],
  ['Giữ chủ nghĩa duy tâm, bỏ phép biện chứng', 'Mác từ bỏ chủ nghĩa duy tâm và vẫn đánh giá cao tư tưởng biện chứng của Hegel (tr. 53).'],
  ['Bỏ cả phép biện chứng lẫn hệ thống triết học của Hegel', 'Khi đã từ bỏ chủ nghĩa duy tâm của Hegel, Mác và Ăngghen vẫn đánh giá cao tư tưởng biện chứng (tr. 53).']);
c('d5-5', 'Sự kiện thợ dệt Lyon nói lên điều gì', 'Năm 1831 và 1834, thợ dệt ở Lyon (Pháp) khởi nghĩa. Trong các điều kiện ra đời của triết học Mác, sự kiện này minh họa cho điều nào?',
  ['Giai cấp vô sản đã thành lực lượng chính trị - xã hội độc lập', 'Thợ dệt Lyon đứng lên đấu tranh với giai cấp tư sản, cho thấy giai cấp vô sản đã thành một lực lượng chính trị - xã hội độc lập. Đây là nhân tố chính trị - xã hội quan trọng cho sự ra đời triết học Mác (tr. 49-50).'],
  ['Mác và Ăngghen đã kế thừa và cải tạo triết học cổ điển Đức', 'Triết học cổ điển Đức là nguồn gốc lý luận (tr. 53).'],
  ['Khoa học tự nhiên đã vạch ra tính biện chứng của sự vận động', 'Điều này gắn với ba phát minh lớn (tr. 56).'],
  ['Giai cấp vô sản vẫn đang đi theo giai cấp tư sản để lật đổ phong kiến', 'Giai cấp vô sản từng đi theo giai cấp tư sản để lật đổ chế độ phong kiến. Khi chế độ tư bản được xác lập, hai giai cấp này đấu tranh với nhau (tr. 50).'],
  ['Mác và Ăngghen đã đứng trên lập trường giai cấp công nhân', 'Lập trường của hai ông thuộc nhân tố chủ quan (tr. 57). Cuộc khởi nghĩa của thợ dệt là sự kiện xã hội, không phải hoạt động của hai ông.']);
c('d5-6', 'Điều nào là nhân tố chủ quan', 'Điều nào thuộc **nhân tố chủ quan** trong sự ra đời của triết học Mác?',
  ['Mác và Ăngghen đứng trên lập trường giai cấp công nhân', 'Nhân tố chủ quan là phần của chính Mác và Ăngghen: hoạt động thực tiễn, lập trường giai cấp công nhân, tình cảm với nhân dân lao động và tình bạn của hai ông (tr. 57).'],
  ['Giai cấp vô sản bước lên vũ đài lịch sử như một lực lượng độc lập', 'Sự xuất hiện của giai cấp vô sản là điều kiện khách quan (tr. 49).'],
  ['Ba phát minh lớn đã làm lộ rõ hạn chế của tư duy siêu hình', 'Các phát minh là tiền đề đã được nhân loại tạo ra (tr. 55-57).'],
  ['Triết học cổ điển Đức đã để lại phép biện chứng của Hegel', 'Di sản này có trước và nằm ngoài hoạt động của hai ông (tr. 53).'],
  ['Cách mạng công nghiệp đã củng cố phương thức sản xuất tư bản', 'Sự củng cố của phương thức sản xuất tư bản chủ nghĩa là điều kiện kinh tế - xã hội (tr. 48).']);
c('d5-7', 'Các cách giải thích sự ra đời của triết học Mác', 'Các sinh viên trong nhóm giải thích vì sao triết học Mác ra đời ở thế kỷ XIX. Ý kiến nào đúng với giáo trình?',
  ['“Thời đại cần lý luận mới, và hai ông có đủ lập trường, năng lực để làm.”', 'Triết học Mác ra đời nhờ sự thống nhất giữa điều kiện khách quan và nhân tố chủ quan. Thời đại cần lý luận mới là điều kiện khách quan. Lập trường và năng lực của hai ông là nhân tố chủ quan (tr. 48, 57).'],
  ['“Mác là thiên tài, sống ở thế kỷ nào thì cũng viết ra được học thuyết này.”', 'Ý này bỏ mất điều kiện khách quan như sự phát triển của chủ nghĩa tư bản và giai cấp vô sản (tr. 48-49).'],
  ['“Công nghiệp và khoa học phát triển thì học thuyết này tự khắc xuất hiện.”', 'Triết học Mác còn được hình thành thông qua vai trò của nhân tố chủ quan (tr. 57).'],
  ['“Có sẵn Hegel và Feuerbach thì chỉ còn việc ghép hai học thuyết lại.”', 'Hiểu như vậy thì không hiểu được triết học Mác (tr. 53-54).'],
  ['“Giai cấp tư sản đang cách mạng nên cần học thuyết này làm vũ khí.”', 'Lúc này giai cấp tư sản không còn đóng vai trò là giai cấp cách mạng (tr. 50). Triết học Mác là vũ khí tinh thần của giai cấp vô sản (tr. 76).']);
c('d5-8', 'Cơ sở chủ yếu nhất', 'Giáo trình coi điều nào là cơ sở **chủ yếu nhất** cho sự ra đời triết học Mác?',
  ['Thực tiễn cách mạng của giai cấp vô sản', 'Giáo trình coi thực tiễn cách mạng của giai cấp vô sản là cơ sở chủ yếu nhất cho sự ra đời triết học Mác, vì thực tiễn đó đòi hỏi phải được soi sáng bởi lý luận (tr. 51).'],
  ['Ba phát minh lớn của khoa học tự nhiên', 'Ba phát minh là tiền đề, cung cấp cơ sở tri thức khoa học (tr. 55-56).'],
  ['Triết học của Hegel và Feuerbach', 'Đây là nguồn gốc lý luận trực tiếp (tr. 53).'],
  ['Kinh tế chính trị học của Smith và Ricardo', 'Giáo trình gọi kinh tế chính trị học Anh là nhân tố không thể thiếu (tr. 54).'],
  ['Tình bạn vĩ đại giữa Mác và Ăngghen', 'Tình bạn của hai ông thuộc nhân tố chủ quan (tr. 57).']);
/* Các giai đoạn, các tác phẩm và đóng góp của từng người */
c('d6-1', 'Cương lĩnh đầu tiên', 'Văn kiện có tính chất cương lĩnh đầu tiên của chủ nghĩa Mác là tác phẩm nào?',
  ['Tuyên ngôn của Đảng Cộng sản', 'Tuyên ngôn của Đảng Cộng sản là văn kiện có tính chất cương lĩnh đầu tiên của chủ nghĩa Mác. Mác và Ăngghen viết chung năm 1848, thống nhất cơ sở triết học với các quan điểm kinh tế và chính trị - xã hội (tr. 69).'],
  ['Phê phán Cương lĩnh Gôta', 'Mác viết tác phẩm này năm 1875, bàn về con đường và mô hình của xã hội cộng sản (tr. 71).'],
  ['Nhà nước và cách mạng', 'Tác phẩm này của Lênin, viết cuối năm 1917 (tr. 86).'],
  ['Luận cương về Phoiơbắc', 'Ăngghen đánh giá Luận cương như vậy, không gọi là cương lĩnh (tr. 67).'],
  ['Hệ tư tưởng Đức', 'Tác phẩm này Mác và Ăngghen cũng viết chung, nhưng để trình bày quan điểm duy vật lịch sử một cách hệ thống (tr. 67).']);
c('d6-2', 'Nơi có định nghĩa vật chất', 'Lênin đưa ra định nghĩa vật chất trong tác phẩm nào?',
  ['Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán', 'Lênin đưa ra định nghĩa kinh điển về vật chất trong Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán, viết năm 1908 để chống chủ nghĩa Makhơ (tr. 84).'],
  ['Biện chứng của tự nhiên', 'Ăngghen viết tác phẩm này (tr. 71).'],
  ['Nhà nước và cách mạng', 'Tác phẩm này phát triển quan điểm về nguồn gốc, bản chất của nhà nước (tr. 86).'],
  ['Bút ký triết học', 'Bút ký triết học (1914 - 1916) bổ sung, phát triển phép biện chứng duy vật (tr. 85).'],
  ['Sáng kiến vĩ đại', 'Tác phẩm này của Lênin đưa ra định nghĩa hoàn chỉnh về giai cấp, không phải về vật chất (tr. 89).']);
c('d6-3', 'Tác phẩm trình bày quan điểm duy vật lịch sử có hệ thống', 'Tác phẩm nào do Mác và Ăngghen **viết chung**, trình bày quan điểm duy vật lịch sử một cách hệ thống?',
  ['Hệ tư tưởng Đức', 'Hệ tư tưởng Đức là tác phẩm Mác và Ăngghen viết chung, trình bày quan điểm duy vật lịch sử một cách hệ thống. Hai ông viết cuối năm 1845, đầu năm 1846. Tác phẩm xem xét lịch sử từ con người hiện thực và coi sản xuất vật chất là hành vi lịch sử đầu tiên (tr. 67).'],
  ['Lútvích Phoiơbắc và sự cáo chung của triết học cổ điển Đức', 'Tác phẩm này của riêng Ăngghen, viết năm 1886 (tr. 71).'],
  ['Bản thảo kinh tế - triết học năm 1844', 'Tác phẩm này của riêng Mác, mới trình bày khái lược quan điểm kinh tế và triết học của Mác (tr. 65).'],
  ['Gia đình thần thánh', 'Tác phẩm này chứa quan niệm gần hoàn thành về vai trò cách mạng của giai cấp vô sản, mới tiến gần tới tư tưởng về quan hệ sản xuất (tr. 66-67).'],
  ['Luận cương về Phoiơbắc', 'Tác phẩm này của riêng Mác, mới chứa mầm mống của thế giới quan mới. Tư tưởng xuyên suốt là vai trò quyết định của thực tiễn đối với đời sống xã hội (tr. 67).']);
c('d6-4', 'Đóng góp của Lênin', 'Đóng góp nào là của riêng Lênin?',
  ['Chỉ ra lối thoát cho cuộc khủng hoảng vật lý', 'Lênin chỉ ra lối thoát cho cuộc khủng hoảng vật lý cuối thế kỷ XIX, đầu thế kỷ XX: thay chủ nghĩa duy vật siêu hình bằng chủ nghĩa duy vật biện chứng (tr. 85).'],
  ['Viết Tuyên ngôn của Đảng Cộng sản', 'Mác cùng Ăngghen viết Tuyên ngôn năm 1848 (tr. 69).'],
  ['Sáng tạo ra chủ nghĩa duy vật lịch sử', 'Mác và Ăngghen sáng tạo ra chủ nghĩa duy vật lịch sử (tr. 74), Lênin phát triển thêm.'],
  ['Thống nhất chủ nghĩa duy vật với phép biện chứng', 'Đây là công lao của Mác và Ăngghen (tr. 47).'],
  ['Chỉ ra vai trò lịch sử toàn thế giới của giai cấp vô sản', 'Tư tưởng này của Mác, là điểm xuất phát của chủ nghĩa cộng sản khoa học (tr. 63).']);
c('d6-5', 'Câu trích trong Luận cương về Phoiơbắc', '“Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới.” Câu này của Mác nhấn mạnh điều gì?',
  ['Lý luận phải gắn với việc biến đổi thực tế', 'Câu trích nhấn mạnh lý luận phải gắn với việc biến đổi thực tế. Triết học không dừng ở việc giải thích thế giới mà còn phải trở thành công cụ nhận thức khoa học để cải tạo thế giới (tr. 75).'],
  ['Triết học chỉ cần giải thích thế giới chính xác hơn trước', 'Triết học không chỉ có chức năng giải thích thế giới, mà còn phải trở thành công cụ nhận thức khoa học để cải tạo thế giới (tr. 75).'],
  ['Các học thuyết triết học trước Mác nên bị gạt bỏ', 'Mác và Ăngghen không phủ nhận mà đánh giá cao vai trò của các học thuyết triết học tiến bộ (tr. 73-74). Câu trích chỉ ra điều các học thuyết đó còn thiếu.'],
  ['Tư tưởng đúng thì tự nó làm thay đổi được thế giới', 'Tự bản thân ý thức không thể biến đổi được hiện thực, mà phải thông qua hoạt động thực tiễn của con người (tr. 179).'],
  ['Mỗi nhà triết học giải thích một kiểu nên không thể biết ai đúng', 'Cho rằng con người không thể biết được bản chất của sự vật là thuyết bất khả tri (tr. 40-41). Triết học Mác khẳng định con người nhận thức được thế giới (tr. 42).']);
c('d6-6', 'Bước chuyển trong những năm 1841 - 1844', 'Trong thời kỳ 1841 - 1844, lập trường của Mác thay đổi như thế nào?',
  ['Từ duy tâm, dân chủ cách mạng sang duy vật, cộng sản', 'Lúc đầu Mác có thế giới quan duy tâm và lập trường dân chủ cách mạng. Tới năm 1844, Mác đã chuyển dứt khoát sang chủ nghĩa duy vật và chủ nghĩa cộng sản (tr. 59-63).'],
  ['Từ duy vật của Feuerbach sang phép biện chứng của Hegel', 'Mác theo Hegel trước, rồi trong khi phê phán Hegel mới tiếp nhận quan niệm duy vật của Feuerbach (tr. 60-62).'],
  ['Từ chủ nghĩa cộng sản sang chủ nghĩa dân chủ cách mạng', 'Dân chủ cách mạng là lập trường ban đầu (tr. 59-61).'],
  ['Từ duy vật siêu hình sang duy vật biện chứng', 'Lúc đầu thế giới quan của Mác nhìn chung vẫn là duy tâm (tr. 61).'],
  ['Không thay đổi, vẫn là duy tâm, dân chủ cách mạng', 'Duy tâm là lập trường của Mác trong năm 1842 (tr. 61). Các bài báo in tháng 2/1844 đánh dấu việc hoàn thành bước chuyển dứt khoát (tr. 62-63).']);
c('d6-7', 'Việc thuộc thời kỳ 1848 - 1895', 'Việc nào thuộc thời kỳ Mác và Ăngghen bổ sung, phát triển toàn diện lý luận triết học (1848 - 1895)?',
  ['Mác viết bộ Tư bản, Ăngghen viết Chống Đuyrinh', 'Cả hai tác phẩm đều thuộc thời kỳ 1848 - 1895. Mác viết bộ Tư bản, tập 1 xuất bản năm 1867. Ăngghen viết Chống Đuyrinh để bảo vệ chủ nghĩa Mác trước những người chống đối (tr. 70-71).'],
  ['Hai ông viết chung Hệ tư tưởng Đức để trình bày duy vật lịch sử', 'Tác phẩm này viết cuối năm 1845, đầu năm 1846 (tr. 67).'],
  ['Mác viết Luận cương về Phoiơbắc để phê phán duy vật trước đó', 'Luận cương ra đời mùa xuân năm 1845 (tr. 67).'],
  ['Lênin viết Bút ký triết học để phát triển phép biện chứng duy vật', 'Tác phẩm này viết trong những năm 1914 - 1916 (tr. 85).'],
  ['Hai ông viết chung Gia đình thần thánh về vai trò của vô sản', 'Tác phẩm này xuất bản tháng 2/1845 (tr. 66), trước thời kỳ 1848 - 1895.']);
c('d6-8', 'Tác phẩm của Lênin trong những năm 1917 - 1924', 'Tác phẩm nào thuộc thời kỳ 1917 - 1924, khi Lênin bổ sung triết học Mác gắn với việc xây dựng chủ nghĩa xã hội?',
  ['Sáng kiến vĩ đại', 'Lênin viết Sáng kiến vĩ đại trong thời kỳ 1917 - 1924. Tác phẩm đưa ra định nghĩa hoàn chỉnh về giai cấp và bàn về năng suất lao động, điều bảo đảm cho thắng lợi của chế độ xã hội mới (tr. 87-89).'],
  ['Bút ký triết học', 'Lênin viết tác phẩm này trong những năm 1914 - 1916 (tr. 85).'],
  ['Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán', 'Tác phẩm viết năm 1908 (tr. 84).'],
  ['Chúng ta từ bỏ di sản nào?', 'Tác phẩm viết năm 1897, thuộc thời kỳ 1893 - 1907 (tr. 82-83).'],
  ['Hai sách lược của Đảng dân chủ - xã hội trong cách mạng dân chủ', 'Tác phẩm thuộc thời kỳ 1893 - 1907 (tr. 82-83).']);
c('d6-9', 'Nơi có định nghĩa giai cấp', 'Lần đầu tiên Lênin đưa ra định nghĩa hoàn chỉnh về giai cấp trong tác phẩm nào?',
  ['Sáng kiến vĩ đại', 'Lênin lần đầu tiên đưa ra định nghĩa hoàn chỉnh về giai cấp trong Sáng kiến vĩ đại. Định nghĩa này chỉ ra những đặc trưng chung của giai cấp, là cơ sở để phân biệt các giai cấp trong lịch sử (tr. 89).'],
  ['Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán', 'Tác phẩm này có định nghĩa kinh điển về vật chất (tr. 84).'],
  ['Những nhiệm vụ trước mắt của chính quyền Xôviết', 'Tác phẩm này vạch ra đường lối chung xây dựng chủ nghĩa xã hội ở Nga (tr. 88).'],
  ['Bút ký triết học', 'Bút ký triết học bàn về phép biện chứng duy vật (tr. 85).'],
  ['Nhà nước và cách mạng', 'Tác phẩm này phát triển quan điểm về nguồn gốc, bản chất của nhà nước (tr. 86).']);
c('d6-10', 'Đóng góp của Đảng Cộng sản Việt Nam', 'Theo giáo trình, đóng góp nào vào sự phát triển triết học Mác - Lênin là của Đảng Cộng sản Việt Nam?',
  ['Thực hiện đồng thời hai nhiệm vụ chiến lược sau năm 1954', 'Sau năm 1954, Đảng Cộng sản Việt Nam có đường lối thực hiện đồng thời hai nhiệm vụ chiến lược: xây dựng chủ nghĩa xã hội ở miền Bắc, đấu tranh giải phóng dân tộc, thống nhất Tổ quốc ở miền Nam. Giáo trình coi đây là một đóng góp quan trọng (tr. 93).'],
  ['Nêu khả năng cách mạng vô sản thắng lợi ở một số nước riêng lẻ', 'Lênin nêu kết luận này (tr. 86).'],
  ['Viết Chính sách kinh tế mới về kinh tế nhiều thành phần', 'Lênin viết Chính sách kinh tế mới (tr. 90).'],
  ['Chỉ ra vai trò lịch sử toàn thế giới của giai cấp vô sản', 'Đây là tư tưởng của Mác, điểm xuất phát của chủ nghĩa cộng sản khoa học (tr. 63).'],
  ['Sáng tạo ra chủ nghĩa duy vật lịch sử để giải thích xã hội', 'Mác và Ăngghen sáng tạo ra chủ nghĩa duy vật lịch sử (tr. 74).']);
c('d6-11', 'Lênin có chỉ giải thích lại Mác không', 'Một bạn nói: “Lênin chỉ giải thích lại học thuyết Mác cho người Nga dễ hiểu.” Câu trả lời nào đúng với giáo trình?',
  ['Bạn nói sai, vì Lênin còn khái quát thực tiễn mới để phát triển học thuyết', 'Chủ nghĩa Lênin không phải là “sự giải thích” chủ nghĩa Mác. Đó là sự khái quát lý luận về thực tiễn đấu tranh cách mạng trong thời đại mới, tức là phát triển học thuyết Mác (tr. 90-91).'],
  ['Bạn nói đúng, vì học thuyết Mác đã xong xuôi, không cần ai bổ sung', 'Chính Lênin viết rằng không coi lý luận của Mác là cái gì đã xong xuôi hẳn (tr. 78-79).'],
  ['Bạn nói đúng, vì Lênin chỉ bàn về cách mạng ở nước Nga', 'Lênin coi cách mạng ở một nước là bộ phận của cách mạng xã hội chủ nghĩa thế giới (tr. 86).'],
  ['Bạn nói sai, vì Lênin đã bỏ học thuyết Mác để lập học thuyết khác', 'Lênin kế tục trung thành, bảo vệ và phát triển sáng tạo chủ nghĩa Mác (tr. 79, 81).'],
  ['Bạn nói đúng, vì Lênin chỉ làm việc truyền bá chủ nghĩa Mác vào Nga', 'Lênin vừa tuyên truyền chủ nghĩa Mác vào phong trào công nhân Nga, vừa phát triển sáng tạo chủ nghĩa Mác (tr. 82).']);
/* Cái mới, khái niệm, đối tượng, chức năng của triết học Mác - Lênin */
c('d7-1', 'Hai chức năng cơ bản', 'Triết học Mác - Lênin có hai chức năng **cơ bản** nào?',
  ['Thế giới quan và phương pháp luận', 'Hai chức năng cơ bản là thế giới quan và phương pháp luận. Chức năng thế giới quan cho con người cách nhìn thế giới. Chức năng phương pháp luận cho các nguyên tắc chỉ đạo nhận thức và hành động (tr. 99-101).'],
  ['Kinh tế và chính trị', 'Giáo trình không kể hai điều này trong các chức năng của triết học Mác - Lênin (tr. 99).'],
  ['Nhận thức và giáo dục', 'Giáo trình có kể hai chức năng này nhưng không gọi là cơ bản (tr. 99).'],
  ['Dự báo và phê phán', 'Giáo trình có kể hai chức năng này nhưng không gọi là cơ bản (tr. 99).'],
  ['Tổng hợp và thay thế các khoa học', 'Triết học Mác chấm dứt tham vọng biến triết học thành khoa học của mọi khoa học (tr. 76-77).']);
c('d7-2', 'Đối tượng nghiên cứu', 'Triết học Mác - Lênin nghiên cứu những quy luật nào?',
  ['Quy luật chung nhất của tự nhiên, xã hội và tư duy', 'Triết học Mác - Lênin nghiên cứu những quy luật vận động, phát triển chung nhất của cả tự nhiên, xã hội và tư duy. Kèm với đó là giải quyết quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng (tr. 97).'],
  ['Quy luật của sản xuất và trao đổi hàng hóa', 'Quy luật kinh tế là quy luật của một lĩnh vực riêng, không phải quy luật chung nhất (tr. 98).'],
  ['Quy luật của tư duy, tách khỏi tự nhiên và xã hội', 'Triết học nghiên cứu những quy luật tác động trong cả ba lĩnh vực (tr. 98).'],
  ['Quy luật riêng của từng ngành khoa học tự nhiên', 'Các khoa học cụ thể nghiên cứu quy luật trong những lĩnh vực riêng biệt (tr. 98).'],
  ['Quy luật của xã hội loài người, tách khỏi tự nhiên', 'Quy luật của lịch sử xã hội chỉ là một phần của đối tượng nghiên cứu, bên cạnh quy luật phổ biến của tự nhiên và tư duy (tr. 97-98).']);
c('d7-3', 'Nội dung chủ yếu của bước ngoặt cách mạng', 'Theo giáo trình, **nội dung chủ yếu** của bước ngoặt cách mạng mà Mác và Ăngghen thực hiện trong triết học là gì?',
  ['Sáng tạo ra chủ nghĩa duy vật lịch sử', 'Nội dung chủ yếu của bước ngoặt là sáng tạo ra chủ nghĩa duy vật lịch sử. Trước Mác, các học thuyết duy vật chỉ duy vật về tự nhiên, còn về lịch sử xã hội thì vẫn duy tâm (tr. 73-74).'],
  ['Sáng tạo ra phép biện chứng đầu tiên', 'Phép biện chứng đã có từ thời cổ đại (tr. 46).'],
  ['Sáng tạo ra chủ nghĩa duy vật đầu tiên', 'Chủ nghĩa duy vật đã có từ thời cổ đại (tr. 36).'],
  ['Ghép thuyết của Feuerbach với thuyết của Hegel', 'Hiểu triết học Mác như sự lắp ghép cơ học hai học thuyết thì không hiểu được triết học Mác (tr. 53-54).'],
  ['Đưa phép biện chứng duy tâm vào lịch sử xã hội', 'Hai ông vận dụng quan điểm duy vật biện chứng vào nghiên cứu lịch sử xã hội (tr. 73-74). Phép biện chứng duy tâm thì đã bị cải tạo.']);
c('d7-4', 'Phương pháp luận khác phương pháp', 'Phương pháp luận khác phương pháp cụ thể ở chỗ nào?',
  ['Phương pháp luận là hệ thống quan điểm, nguyên tắc chỉ đạo việc dùng các phương pháp', 'Phương pháp luận là hệ thống quan điểm, nguyên tắc chỉ đạo việc sử dụng các phương pháp. Ví dụ: “xem xét toàn diện” là nguyên tắc thuộc phương pháp luận, còn phỏng vấn hay đo đạc là phương pháp cụ thể (tr. 101).'],
  ['Phương pháp luận là một phương pháp cụ thể, cho kết quả chính xác hơn các phương pháp khác', 'Phương pháp luận chỉ đạo việc sử dụng các phương pháp (tr. 101).'],
  ['Phương pháp luận là tên gọi khác của thế giới quan, nói về cách nhìn thế giới của con người', 'Thế giới quan là những quan điểm về thế giới và vị trí con người (tr. 99). Giáo trình có nói trên một ý nghĩa nhất định, thế giới quan cũng đóng vai trò của phương pháp luận (tr. 100), nhưng đó là hai chức năng, không phải hai tên của một thứ.'],
  ['Phương pháp luận dùng trong triết học, còn phương pháp dùng trong khoa học', 'Phương pháp luận duy vật biện chứng trước hết là phương pháp chung của toàn bộ nhận thức khoa học (tr. 101).'],
  ['Phương pháp luận là tập hợp mọi phương pháp cụ thể được gom lại trong một danh sách', 'Gom các phương pháp lại vẫn chưa có nguyên tắc nào chỉ đạo việc dùng chúng. Phương pháp luận là các quan điểm, nguyên tắc chỉ đạo đó (tr. 101).']);
c('d7-5', 'Dùng triết học để giải quyết công việc', 'Một nhóm sinh viên làm đồ án gặp lỗi. Trưởng nhóm nói: “Học triết học rồi, chỉ cần áp nguyên lý vào là ra cách sửa lỗi.” Nhận xét nào đúng?',
  ['Sai, vì triết học chỉ định hướng chung, còn phải có tri thức chuyên ngành', 'Nói như vậy là sai. Triết học định hướng chung, không phải “đơn thuốc vạn năng”. Muốn sửa được lỗi, nhóm còn phải có tri thức khoa học cụ thể và kinh nghiệm thực tiễn (tr. 101).'],
  ['Sai, vì triết học không có ích gì cho một việc kỹ thuật cụ thể như sửa lỗi đồ án', 'Xem thường phương pháp luận triết học thì dễ mò mẫm, mất phương hướng (tr. 102).'],
  ['Đúng, vì triết học Mác - Lênin là khoa học của mọi khoa học', 'Triết học Mác ra đời đã chấm dứt tham vọng này (tr. 76-77).'],
  ['Đúng, vì nguyên lý triết học cho sẵn cách sửa từng lỗi cụ thể', 'Kết luận của triết học không phải lời giải đáp trực tiếp cho từng vấn đề cụ thể (tr. 107).'],
  ['Sai, vì nguyên lý triết học chỉ có tác dụng với các vấn đề xã hội', 'Nguyên lý của phép biện chứng duy vật phản ánh những mối liên hệ phổ biến nhất của cả tự nhiên, xã hội và tư duy, nên có tác dụng định hướng trong tất cả mọi trường hợp (tr. 103).']);
c('d7-6', 'Nhược điểm của triết học trước Mác', 'Để sáng tạo ra chủ nghĩa duy vật biện chứng, Mác và Ăngghen phải khắc phục tình trạng nào của triết học trước đó?',
  ['Chủ nghĩa duy vật mang tính siêu hình, phép biện chứng mang tính duy tâm', 'Trước Mác, chủ nghĩa duy vật mang tính siêu hình, còn phép biện chứng mang tính duy tâm thần bí. Hai ông khắc phục cả hai nhược điểm đó rồi thống nhất chủ nghĩa duy vật với phép biện chứng (tr. 72-73).'],
  ['Chủ nghĩa duy vật mang tính duy tâm thần bí, phép biện chứng mang tính siêu hình', 'Siêu hình là nhược điểm của chủ nghĩa duy vật cũ, duy tâm là nhược điểm của phép biện chứng Hegel (tr. 72-73).'],
  ['Chủ nghĩa duy vật và phép biện chứng đã thống nhất nhưng trình bày còn rời rạc', 'Trước Mác, chủ nghĩa duy vật và phép biện chứng tách rời nhau (tr. 72).'],
  ['Chủ nghĩa duy vật đã giải thích đúng xã hội nhưng chưa giải thích được tự nhiên', 'Các học thuyết cũ chỉ duy vật về tự nhiên, chưa thoát khỏi quan niệm duy tâm về lịch sử xã hội (tr. 74).'],
  ['Chủ nghĩa duy vật và phép biện chứng đều chưa có ai bàn tới trong lịch sử', 'Chủ nghĩa duy vật và phép biện chứng đều có từ thời cổ đại (tr. 36, 46).']);
c('d7-7', 'Triết học Mác - Lênin gồm gì', 'Triết học Mác - Lênin là sự thống nhất hữu cơ giữa hai bộ phận nào?',
  ['Chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử', 'Triết học Mác - Lênin là triết học duy vật biện chứng cả về tự nhiên và xã hội, nên là sự thống nhất hữu cơ giữa chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử (tr. 95).'],
  ['Chủ nghĩa duy vật biện chứng và chủ nghĩa xã hội khoa học', 'Chủ nghĩa xã hội khoa học là một trong ba bộ phận hợp thành chủ nghĩa Mác, nằm ngoài phần triết học (tr. 53-55, 69).'],
  ['Chủ nghĩa duy vật lịch sử và kinh tế chính trị học', 'Học thuyết kinh tế là bộ phận riêng của chủ nghĩa Mác (tr. 54, 69).'],
  ['Chủ nghĩa duy vật của Feuerbach và phép biện chứng của Hegel', 'Hai học thuyết này là nguồn gốc và đã được cải tạo (tr. 53-54).'],
  ['Chủ nghĩa duy vật siêu hình và phép biện chứng duy tâm', 'Mác và Ăngghen khắc phục tính siêu hình và tính duy tâm của hai bên (tr. 72).']);
/* Vai trò của triết học Mác - Lênin trong đời sống xã hội và trong đổi mới */
c('d8-1', 'Triết học giúp gì cho việc cụ thể', 'Hiệu quả của nghiên cứu triết học đối với hoạt động thực tiễn nằm ở đâu?',
  ['Ở giá trị định hướng của những kết luận chung', 'Hiệu quả của nghiên cứu triết học nằm ở giá trị định hướng. Kết luận chung của triết học là cơ sở để xác định lời giải đáp cho từng việc cụ thể, chưa phải là lời giải đáp đó (tr. 107-108).'],
  ['Ở lời giải đáp cụ thể cho từng trường hợp cụ thể', 'Kết luận của triết học không phải lời giải đáp trực tiếp cho từng vấn đề (tr. 107-108).'],
  ['Ở chỗ thay cho tri thức của các khoa học chuyên ngành', 'Muốn thành công phải kết hợp tri thức chung, có cả tri thức chuyên ngành, với tri thức thực tiễn (tr. 110).'],
  ['Ở sản phẩm làm ra ngay như trong sản xuất trực tiếp', 'Hiệu quả nghiên cứu triết học không giống hiệu quả của hoạt động sản xuất trực tiếp (tr. 107).'],
  ['Ở chỗ khỏi phải tìm hiểu tình hình cụ thể nữa', 'Thiếu hiểu biết tình hình thực tế ở từng nơi, từng lúc thì vận dụng nguyên lý chung không hiệu quả, còn có thể dẫn đến sai lầm nghiêm trọng (tr. 109).']);
c('d8-2', 'Hậu quả của việc xem thường triết học', 'Giáo trình nêu hai thái cực sai lầm trong thái độ với triết học. Thái cực **xem thường** triết học dẫn tới điều gì?',
  ['Mò mẫm, tùy tiện, mất phương hướng', 'Người xem thường triết học sẽ sa vào tình trạng mò mẫm, tùy tiện, dễ bằng lòng với những biện pháp cụ thể nhất thời, đi đến chỗ mất phương hướng (tr. 109).'],
  ['Giáo điều, áp dụng máy móc nguyên lý chung', 'Giáo điều là hậu quả của thái cực tuyệt đối hóa triết học (tr. 109).'],
  ['Ảo tưởng có chìa khóa vạn năng để xử lý công việc', 'Coi triết học là chìa khóa vạn năng là tuyệt đối hóa (tr. 108).'],
  ['Dùng quy luật chung mà không tính tới tình hình cụ thể', 'Bỏ qua tình hình cụ thể gắn với thái cực tuyệt đối hóa (tr. 109-110).']);
c('d8-3', 'Cấm đoán có làm hết tôn giáo không', 'Một người cho rằng cứ cấm đoán là loại trừ được tôn giáo. Theo giáo trình, cách nghĩ này sai ở đâu?',
  ['Dùng sức mạnh ý chí, bỏ qua nguyên nhân vật chất sinh ra tôn giáo', 'Cấm đoán là dùng sức mạnh của ý chí mà bỏ qua nguyên nhân vật chất sinh ra tôn giáo. Cách làm này đi từ lập trường coi ý thức có trước và quyết định vật chất, nên không thể dẫn đến kết quả (tr. 105).'],
  ['Coi trọng nguyên nhân vật chất mà xem nhẹ sức mạnh của ý chí', 'Đi tìm nguyên nhân vật chất là cách làm mà giáo trình cho là đúng (tr. 105).'],
  ['Xuất phát từ lập trường duy vật nên không hiểu đời sống tinh thần', 'Giáo trình coi cách cấm đoán xuất phát từ lập trường duy tâm, dù tự giác hay tự phát (tr. 105).'],
  ['Nghĩ tôn giáo có nguyên nhân khách quan, trong khi tôn giáo do ý muốn tạo ra', 'Tôn giáo xuất hiện và tồn tại do những nguyên nhân khách quan nhất định (tr. 104).'],
  ['Quên rằng tôn giáo chỉ do sức mạnh của thiên nhiên gây ra', 'Ngoài sức mạnh thiên nhiên còn có sức mạnh xã hội. Trong xã hội có giai cấp, áp bức xã hội là nguồn gốc chủ yếu của tôn giáo (tr. 104).']);
c('d8-4', 'Kết luận của Đại hội VI', 'Đại hội VI kết luận: lực lượng sản xuất bị kìm hãm cả khi quan hệ sản xuất có những yếu tố đi quá xa so với trình độ của lực lượng sản xuất. Giáo trình dùng ví dụ này để cho thấy điều gì?',
  ['Kết luận chung là cơ sở để xác định chính sách cụ thể', 'Kết luận của Đại hội VI là một kết luận chung về quan hệ giữa quan hệ sản xuất và lực lượng sản xuất. Kết luận chung này là cơ sở để xác định hàng loạt chính sách mới về phát triển kinh tế - xã hội (tr. 107-108).'],
  ['Kết luận chung là bản hướng dẫn có sẵn cho từng chính sách', 'Kết luận chung không phải lời giải đáp cụ thể cho từng trường hợp (tr. 108).'],
  ['Chính sách cụ thể nên làm trước, quan điểm lớn bàn sau', 'Vướng mắc những năm đầu đổi mới bắt nguồn từ những quan điểm lớn chưa rõ ràng, nhất quán (tr. 107).'],
  ['Thực tiễn phải đổi theo cho khớp với nguyên lý đã có', 'Áp dụng máy móc nguyên lý chung dẫn tới sai lầm giáo điều (tr. 108).'],
  ['Kết luận chung quá rộng nên không giúp gì cho chính sách', 'Nhờ kết luận chung này mà xác định được hàng loạt chính sách mới, đúng đắn hơn (tr. 108).']);
c('d8-5', 'Điều mở đường cho đổi mới', 'Theo giáo trình, công cuộc đổi mới toàn diện ở Việt Nam được **mở đường** bằng điều gì?',
  ['Đổi mới tư duy lý luận', 'Công cuộc đổi mới toàn diện được mở đường bằng đổi mới tư duy lý luận, trong đó có vai trò của triết học Mác - Lênin. Không đổi mới tư duy, nhất là tư duy lý luận, thì không có sự nghiệp đổi mới (tr. 113-114).'],
  ['Chủ động hội nhập quốc tế', 'Hội nhập quốc tế là một quan điểm trong đường lối xây dựng đất nước (tr. 94).'],
  ['Đổi mới chính trị', 'Quan hệ giữa đổi mới kinh tế và đổi mới chính trị là mối quan hệ cốt lõi cần giải quyết trong quá trình đổi mới (tr. 115).'],
  ['Phát triển kinh tế thị trường', 'Quan hệ giữa kinh tế thị trường với chủ nghĩa xã hội cũng là vấn đề phải giải quyết trong quá trình đổi mới (tr. 115).'],
  ['Cách mạng khoa học và công nghệ hiện đại', 'Đây là đặc điểm của thời đại, làm vai trò của triết học được nâng cao (tr. 110).']);
c('d8-6', 'Khoa học tiến nhanh thì triết học hết vai trò', 'Một bạn nói: “Khoa học bây giờ tiến nhanh như vậy thì triết học Mác - Lênin hết vai trò.” Theo giáo trình, nên trả lời thế nào?',
  ['Khoa học vẫn phải dựa trên thế giới quan, phương pháp luận duy vật biện chứng', 'Triết học không hết vai trò. Khoa học hiện đại phát triển vẫn phải dựa trên thế giới quan, phương pháp luận duy vật biện chứng, dù nhà khoa học tự giác hay tự phát. Khoa học càng phát triển thì triết học cũng phải phát triển theo (tr. 110-111).'],
  ['Triết học vẫn cần, vì triết học đứng trên và gộp các khoa học vào mình', 'Triết học Mác đã chấm dứt tham vọng này (tr. 76-77).'],
  ['Triết học vẫn cần, và cứ giữ nguyên như cũ dù khoa học có vấn đề mới', 'Vấn đề mới của khoa học đòi hỏi triết học Mác - Lênin phải có bước phát triển mới (tr. 111).'],
  ['Bạn nói đúng, vì khoa học hiện đại tự đủ, không dính tới thế giới quan', 'Các khoa học cụ thể đều phải dựa vào một thế giới quan và phương pháp luận nhất định (tr. 98-99).'],
  ['Bạn nói đúng, vì triết học không cho kết quả cụ thể nên không còn ích gì', 'Kết luận triết học là cơ sở để xác định lời giải cho từng việc (tr. 107). Triết học còn là phương pháp luận cho các phát minh khoa học (tr. 110).']);
/* Thế giới quan và vai trò hạt nhân lý luận của triết học */
c('d9-1', 'Thế giới quan là gì', 'Hiểu ngắn gọn, thế giới quan là gì?',
  ['Hệ thống quan điểm của con người về thế giới', 'Hiểu ngắn gọn, thế giới quan là hệ thống quan điểm của con người về thế giới. Đầy đủ hơn, đó là hệ thống tri thức, quan điểm, tình cảm, niềm tin, lý tưởng về thế giới và vị trí con người trong thế giới đó (tr. 28).'],
  ['Quan niệm của con người về đời sống, với các định hướng giá trị', 'Nhân sinh quan là quan niệm về đời sống. Thế giới quan thường được coi là bao hàm nhân sinh quan (tr. 29).'],
  ['Hệ thống nguyên tắc chỉ đạo việc dùng các phương pháp', 'Phương pháp luận chỉ đạo việc sử dụng các phương pháp (tr. 101).'],
  ['Hệ thống tín điều, đặt tín ngưỡng cao hơn lý trí', 'Đây là đặc điểm của thế giới quan tôn giáo (tr. 31).'],
  ['Những tri thức khoa học mà con người đã học được', 'Tri thức mới là một thành phần. Tri thức phải trở thành niềm tin thì mới gia nhập thế giới quan (tr. 29).']);
c('d9-2', 'Thành phần của thế giới quan', 'Những thành phần chủ yếu của thế giới quan là gì?',
  ['Tri thức, niềm tin, lý tưởng', 'Những thành phần chủ yếu của thế giới quan là tri thức, niềm tin và lý tưởng. Tri thức là cơ sở trực tiếp hình thành thế giới quan, lý tưởng là trình độ phát triển cao nhất (tr. 29).'],
  ['Tôn giáo, khoa học, triết học', 'Đây là ba hình thức chủ yếu khi phân loại thế giới quan (tr. 29).'],
  ['Khái niệm, phạm trù, quy luật', 'Khái niệm, phạm trù, quy luật là công cụ nhận thức mà triết học trang bị cho con người (tr. 101).'],
  ['Tri thức, tình cảm, ý chí', 'Tri thức, tình cảm, ý chí là các yếu tố trong kết cấu của ý thức, học ở chương 2 (tr. 164-165).'],
  ['Tự nhiên, xã hội, tư duy', 'Tự nhiên, xã hội và tư duy là ba lĩnh vực mà triết học tìm quy luật chung nhất (tr. 22), không phải các thành phần của thế giới quan.']);
c('d9-3', 'Khi nào tri thức thành thế giới quan', 'Tri thức chỉ gia nhập thế giới quan của một người khi nào?',
  ['Khi đã được kiểm nghiệm ít nhiều trong thực tiễn và trở thành niềm tin', 'Tri thức chỉ gia nhập thế giới quan khi có đủ hai điều kiện: đã được kiểm nghiệm ít nhiều trong thực tiễn, và đã trở thành niềm tin của người đó (tr. 29).'],
  ['Ngay khi người đó học thuộc và nhắc lại được tri thức ấy', 'Tri thức phải trở thành niềm tin thì mới gia nhập thế giới quan (tr. 29).'],
  ['Khi được chứng minh chặt chẽ, đầy đủ căn cứ như một định lý trong toán học', 'Với thế giới quan, sự chứng minh nào cũng không đủ căn cứ (tr. 27).'],
  ['Khi phát triển thành lý tưởng sống của người đó', 'Lý tưởng là trình độ phát triển cao nhất của thế giới quan, không phải điều kiện ban đầu (tr. 29).'],
  ['Ngay khi người đó thấy tin, dù chưa có kiểm nghiệm nào trong thực tiễn', 'Mới có niềm tin thì còn thiếu một điều kiện. Tri thức phải được kiểm nghiệm ít nhiều trong thực tiễn rồi mới trở thành niềm tin (tr. 29).']);
c('d9-4', 'Đỉnh cao của các loại thế giới quan', 'Theo giáo trình, loại nào được coi là đỉnh cao của các loại thế giới quan đã từng có trong lịch sử?',
  ['Thế giới quan duy vật biện chứng', 'Thế giới quan duy vật biện chứng được coi là đỉnh cao, vì đòi hỏi xem xét thế giới theo nguyên lý về mối liên hệ phổ biến và nguyên lý về sự phát triển (tr. 30).'],
  ['Thế giới quan tôn giáo', 'Thế giới quan tôn giáo cũng có ý nghĩa phổ biến, nhưng đặt niềm tin vào các tín điều, coi tín ngưỡng cao hơn lý trí (tr. 31).'],
  ['Thế giới quan huyền thoại', 'Thế giới quan huyền thoại thể hiện tiêu biểu ở Thần thoại Hy Lạp (tr. 29).'],
  ['Thế giới quan kinh nghiệm', 'Thế giới quan kinh nghiệm cũng chịu sự chi phối của triết học, dù có thể không tự giác (tr. 30).'],
  ['Thế giới quan duy vật siêu hình', 'Cách nhìn siêu hình coi các bộ phận của thế giới là biệt lập và tĩnh tại (tr. 36).']);
c('d9-5', 'Vì sao triết học là hạt nhân', 'Vì sao nói triết học là hạt nhân lý luận của thế giới quan?',
  ['Vì triết học là phần cốt lõi, chi phối các thế giới quan khác', 'Triết học là nhân tố cốt lõi trong các thế giới quan khác. Triết học ảnh hưởng và chi phối cả thế giới quan tôn giáo, kinh nghiệm, thông thường, dù có thể không tự giác (tr. 30).'],
  ['Vì triết học gộp tri thức của các khoa học cụ thể vào mình', 'Triết học Mác đoạn tuyệt với quan niệm triết học là “khoa học của các khoa học” (tr. 26).'],
  ['Vì con người chỉ có một loại thế giới quan là thế giới quan triết học', 'Còn có thế giới quan tôn giáo, khoa học, huyền thoại và các loại khác (tr. 29-30).'],
  ['Vì triết học ra đời trước thế giới quan huyền thoại và tôn giáo', 'Huyền thoại và tôn giáo nguyên thủy có trước, rồi triết học mới thay thế (tr. 12-13).'],
  ['Vì triết học cho sẵn lời giải cho từng việc cụ thể trong đời sống', 'Kết luận của triết học không phải lời giải đáp trực tiếp cho từng vấn đề cụ thể (tr. 107).']);
c('d9-6', 'Nhà khoa học sùng đạo', 'Một nhà vật lý sùng đạo có phát minh lớn. Có người kết luận: “Phát minh đó là nhờ niềm tin tôn giáo.” Theo giáo trình, nên đánh giá kết luận này thế nào?',
  ['Không thuyết phục, cần tìm nguyên nhân ở ngoài các tín điều', 'Kết luận đó không thuyết phục. Có nhà khoa học sùng đạo mà vẫn có phát minh, nhưng mọi giải thích bằng nguyên nhân tôn giáo đều không thuyết phục. Cần lý giải bằng những nguyên nhân ở ngoài các tín điều (tr. 31-32).'],
  ['Không thuyết phục, vì người sùng đạo thì không thể có phát minh', 'Trên thực tế có không ít nhà khoa học sùng đạo mà vẫn có phát minh (tr. 31).'],
  ['Hợp lý, vì thế giới quan tôn giáo được ứng dụng tốt trong khoa học', 'Thế giới quan tôn giáo không được ứng dụng trong khoa học (tr. 31).'],
  ['Hợp lý, vì thế giới quan tôn giáo cũng là thế giới quan chung nhất', 'Thế giới quan tôn giáo có ý nghĩa phổ biến, nhưng phủ nhận tính khách quan của tri thức khoa học (tr. 31).'],
  ['Hợp lý, vì tín điều giải thích được chỗ mà khoa học chưa giải thích', 'Giáo trình nói thế giới quan tôn giáo hợp hơn với những trường hợp con người không thể giải thích. Với phát minh khoa học thì mọi giải thích bằng nguyên nhân tôn giáo đều không thuyết phục (tr. 31-32).']);
/* hai từ của chương 3, nói nghĩa ngắn ngay dưới đề */
HK.cau['sp-c1-d8-4'].duoi = 'Lực lượng sản xuất gồm người lao động và công cụ, máy móc. Quan hệ sản xuất là quan hệ giữa người với người trong sản xuất, như ai sở hữu nhà máy. Chương 3 học kỹ hai từ này.';
})();
