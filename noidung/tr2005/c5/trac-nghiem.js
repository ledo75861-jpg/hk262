/* Đáp án nhiễu của câu luyện tập chương 5. Cách khai báo: xem HK.tn trong js/luyen.js */
(() => {
const L = HK.loi, t = HK.tn, cuoi = (b, s) => s.at(-1).dap(b);
t('c5-do1', { bot: [1, 2], sai: [[L.tay, 0], [L.tay, 1], [L.phanluc, 2], [L.ct, 3], [L.cho, 4]] });
t('c5-do2', { hoi: '', sai: [[L.sot, 0], [L.tay, 1], [L.ct, b => b.w * b.L * b.L / 2, '*wL*²/2 là của dầm gắn vào tường. Dầm này đặt trên hai gối.'], [L.hs, b => b.w * b.L * b.L / 12, 'Dầm đặt trên hai gối, chịu tải phân bố đều thì mô men uốn lớn nhất là *wL*²/8, không chia cho 12.']] });
t('c5-hai', { hoi: '', sai: [[L.cho, 0], [L.sot, { k: 3, j: 0 }], [L.tay, { k: 3, j: 1 }], [L.cong, (b, s) => s[2].dap(b) + s[3].dap(b), 'Bạn cộng mô men uốn tại *C* với mô men uốn tại *D*. Hai số này nằm ở hai chỗ khác nhau trên dầm.']] });
t('c5-phan', { hoi: '', sai: [[L.dt2, 0], [L.ct, 1], [L.doi, [1, 0, 2]], [L.cho, (b, s) => s[1].dap(b) * b.a - b.w * b.a * b.a / 2, 'Đây là mô men uốn tại *C*. *V* bằng 0 ở trước *C*, nên *M* lớn nhất nằm trước đó.']] });
t('c5-gop', { hoi: '', sai: [[L.cong, 1], [L.ct, b => b.P * b.L / 4 + b.w * b.L * b.L / 8, 'Công thức *PL*/4 chỉ đúng khi tải tập trung nằm giữa dầm.'], [L.sot, b => b.w * b.L * b.L / 8, 'Bạn mới tính tải phân bố. Tải tập trung cũng làm dầm bị uốn.'], [L.sot, b => b.P * b.a * (b.L - b.a) / b.L, 'Bạn mới tính tải tập trung. Tải phân bố cũng làm dầm bị uốn.']] });
t('c5-tuong', { bot: [0, 2], sai: [[L.dau, 0], [L.tay, { k: 1, j: 0, m: -1 }], [L.sot, { k: 1, j: 1, m: -1 }], [L.sot, { k: 1, j: 2, m: -1 }]] });
t('c5-chia', { bot: [0, 1, 2], sai: [[L.dau, 0], [L.goi0, 1], [L.cho, (b, s) => s[2].dap(b), 'Đây là mô men uốn tại *D*. Đề hỏi tại gối *B*.'], [L.tay, b => -b.Q * (b.l + b.e), 'Tải ở đầu *C* cách gối *B* đúng bằng đoạn *BC*. Bạn đo từ gối *A*.']] });
t('c5-mo', { sai: [[L.dau, 0], [L.nhay, 1], [L.mngoai, b => b.M, 'Đây là mô men tập trung đặt ở *C*. Mô men uốn còn có phần của phản lực.'], [L.dau, (b, s) => -cuoi(b, s), 'Độ lớn đúng nhưng ngược dấu. Bạn xem lại chiều của phản lực.']] });
/* câu soạn theo dạng */
t('c5-d1-3', { bot: [2], sai: [[L.dau, 0], [L.tay, 1], [L.tay, 2], [L.tay, 3], [L.catai, [0, 0]]] });
t('c5-d1-4', { bot: [2], sai: [[L.sot, 0], [L.dau, 1], [L.tay, 2], [L.catai, (b, s) => s[0].dap(b) * b.x - b.w * b.x * b.x / 2, 'Bạn lấy tải trên cả đoạn từ *A* tới *D*. Đoạn đầu dài *a* không có tải.']] });
t('c5-d3-3', { sai: [[L.nguy, 0], [L.sin, 1], [L.sot, 2], [L.xien, 3]] });
t('c5-d3-4', { sai: [['Quên mô men đặt ở đầu dầm', 0], [L.dau, 1], [L.sot, 2], [L.cho, (b, s) => s[1].dap(b), 'Đây là mô men uốn ngay tại tường. Đề hỏi ngay trước đầu *B*.']] });
t('c5-d4-2', { sai: [[L.nguy, 0], [L.sot, 1], [L.tay, 2], [L.dau, 3]] });
t('c5-d4-3', { bot: [0, 1, 2], sai: [[L.goi0, 0], [L.tay, 1], [L.dau, 2], [L.cho, (b, s) => s[2].dap(b), 'Đây là mô men uốn lớn nhất giữa hai gối. Đề hỏi tại gối *B*.']] });
t('c5-d4-4', { bot: [0, 1], sai: [[L.nguy, 0], [L.cong, 1], [L.tay, { k: 3, j: 0, m: -1 }], [L.tay, { k: 2, j: 0, m: -1 }]] });
t('c5-d4-5', { ten: p => p.dung ? '' : /sâu/.test(p.moTa) ? L.tay : /bằng 0/.test(p.moTa) ? L.goi0 : L.dau });
t('c5-d5-2', { sai: [[L.nhay, 0], [L.sot, 1], [L.ct, 2], [L.dau, 3]] });
t('c5-d5-3', { sai: [[L.sot, 0], [L.dau, 1], [L.dau, 2], [L.nguy, (b, s) => [1, 2, 3].map(i => Math.abs(s[i].dap(b))).sort((x, y) => y - x)[1], 'Đây chưa phải chỗ có độ lớn lớn nhất. Bạn so mô men uốn tại *C*, ngay trước *D* và ngay sau *D*.']] });
t('c5-d5-4', { sai: [[L.sot, 0], [L.dau, 1], [L.nhay, 2], [L.tay, 3]] });
t('c5-b2', { bot: [0], sai: [[L.sot, 0], [L.tay, 1], [L.tay, 2, 'Bạn dùng khoảng cách từ tải tới *B*. Khoảng cách của tải đo tới mặt cắt.'], [L.dau, 3]] });
t('c5-b4', { bot: [1], sai: [[L.tay, 0], [L.sot, 1], [L.catai, 2], [L.haigoi, (b, s) => s[2].dap(b) + s[0].dap(b) * b.x, 'Bạn lấy *A*_{y} bằng tổng tải. Hai gối đỡ đều nhau nên mỗi gối một nửa.']] });
t('c5-b3', { bot: [1], sai: [[L.tay, 0], [L.tay, 1], [L.phanluc, 2], [L.ct, 3], [L.cho, 4]] });
t('c5-b6', { sai: [[L.cho, 0], [L.dau, 1], [L.tay, 2], [L.dau, (b, s) => -s[2].dap(b), 'Độ lớn đúng. Dầm gắn vào tường thì cong vồng nên *M* âm.']] });
t('c5-bdv', { ten: ['', 'Đổi chỗ hai tải', 'Vẽ đường xiên khi không có tải phân bố', L.dau] });
t('c5-bdm', { ten: ['Vẽ đường thẳng khi có tải phân bố', 'Nhầm chiều cong của biểu đồ', L.ct, ''] });
t('c5-ch1', { ten: ['Bỏ qua bước tìm phản lực', 'Bỏ qua bước tìm phản lực', ''], them: ['Cộng *PL*/4 với *wL*²/8', 'Hai công thức này là của tải đặt giữa dầm và tải phân bố trên cả dầm. Đề cho một đoạn tải phân bố nên không dùng được.', L.ct] });
t('c5-ch2', { ten: ['Nhầm độ dốc với giá trị', '', 'Nhầm với đoạn có tải phân bố'], them: ['Là đường thẳng dốc lên', 'Dốc lên khi *V* dương. Ở đây *V* = 0 nên *M* không tăng.', 'Nhầm độ dốc với giá trị'] });
t('c5-ch3', { ten: [L.sot, '', L.sot], them: ['Giảm còn đúng một nửa', '*M* lớn nhất là *P* · *a* · *b*/*L*. Chưa biết tải dời tới đâu thì chưa nói được giảm bao nhiêu.', 'Kết luận khi chưa đủ số liệu'] });
t('c5-ch4', { ten: ['Nhầm bước nhảy của *V* với bước nhảy của *M*', 'Nhầm chỗ đổi dạng với bước nhảy', ''], them: ['Mô men tập trung 5 kN·m ngược chiều kim đồng hồ', 'Ngược chiều kim đồng hồ thì *M* nhảy xuống. Ở đây *M* nhảy lên.', L.dau] });
t('c5-ch5', { ten: ['', L.dau, 'Tưởng hai mép cùng dài ra'], them: ['Không mép nào, vì tường giữ chặt đầu dầm', 'Tường giữ cho đầu dầm không dời và không xoay. Chính ở đó mô men uốn lớn nhất, nên hai mép vẫn dài ra và ngắn lại.', 'Tưởng chỗ bị giữ thì không bị uốn'] });
})();
