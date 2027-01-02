/* Đáp án nhiễu của câu luyện tập chương 4. Cách khai báo: xem HK.tn trong js/luyen.js */
(() => {
const L = HK.loi, t = HK.tn, cuoi = (b, s) => s.at(-1).dap(b);
for (const id of ['c4-do1', 'c4-do2', 'c4-truc']) t(id, { b: 3, hoi: 'Ứng suất cắt lớn nhất trong đoạn *AB* bằng bao nhiêu?', bot: [0, 2], sai: [[L.dk, 0], [L.mngoai, 1], [L.kt, 2], [L.dau, [1, 0, 1, 1]], [L.cho, (b, s) => s[2].dap(b), 'Đây là ứng suất trong đoạn *BC*. Đề hỏi đoạn *AB*.']] });
t('c4-dai', { hoi: '', sai: [[L.dk, 0], [L.dau, [0, 0]], [L.sot, [0, 1]]] });
t('c4-ong', { b: 1, hoi: 'Mô men xoắn lớn nhất mà ống chịu được bằng bao nhiêu?', sai: [[L.dk, 0], [L.kt, 1], [L.rong, [0, 1]], [L.hieu, [0, 0]]] });
t('c4-cs', { hoi: '', sai: [[L.donvi, 0], [L.bk, 1], [L.pi2, [0, 0, -1 / 3]], [L.vong, [1, 0, 1 / 3]], [L.hs, (b, s) => cuoi(b, s) * Math.cbrt(2), 'Bạn dùng *J* = π*d*⁴/64. Số 64 là của *I* khi uốn, còn *J* khi xoắn thì chia cho 32.']] });
t('c4-rang', { hoi: '', sai: [[L.dk, 0], [L.mx, 1], [L.dk, [0, 1]], [L.nguoc, [1, 1]]] });
t('c4-goc', { hoi: '', sai: [[L.dau, [3, 0]], [L.sot, [3, 1]], [L.donvi, (b, s) => s[3].dap(b), 'Số này tính theo radian. Đề hỏi độ, nên nhân thêm 180/π.'], [L.sot, (b, s) => s[1].dap(b) * 180 / Math.PI, 'Đây mới là góc quay của đoạn *AB*. Đoạn *BC* cũng bị xoắn.']] });
t('c4-hai', { bot: [3], sai: [[L.mx, 0], [L.dk, 1], [L.doi, [1, 2]], [L.mngoai, (b, s) => cuoi(b, s) * b.M / s[1].dap(b), 'Bạn dùng cả mô men ngoài ở *B*. Hai đoạn cùng giữ điểm *B*, nên mỗi đoạn chỉ chịu một phần.']] });
t('c4-ban', { hoi: '', sai: [[L.dk, 0], [L.nguy, 1], [L.mngoai, [1, 0]]] });
/* câu soạn theo dạng */
t('c4-d1-5', { sai: [[L.nguy, 0], [L.kt, 1], [L.mngoai, 2], [L.dk, 3], [L.sot, 4]] });
t('c4-d1-6', { bot: [2, 3, 4], sai: [[L.dau, 0], [L.dk, 1], [L.mx, 2], [L.nguy, (b, s) => s[0].dap(b) < Math.abs(s[1].dap(b)) ? s[5].dap(b) * s[0].dap(b) / Math.abs(s[1].dap(b)) : NaN, 'Đoạn đặc gồm *BC* và *CD*. Bạn dùng mô men xoắn của đoạn *CD*, còn đoạn *BC* chịu mô men xoắn lớn hơn.'], [L.mngoai, (b, s) => s[5].dap(b) * b.MC / Math.abs(s[1].dap(b)), 'Bạn dùng mô men ngoài ở *C*. Mô men xoắn trong đoạn *BC* còn có phần của mô men ở *D*.']] });
t('c4-d2-3', { sai: [[L.nho, 0], [L.dau, 1], [L.dk, 2], [L.cong, (b, s) => s[1].dap(b) + s[2].dap(b), 'Mỗi số là mô men *M* lớn nhất mà một đoạn cho phép, không phải phần của từng đoạn.']] });
t('c4-d2-5', { sai: [[L.nho, 0], [L.bk, 1], [L.do, { k: 3, j: 1 }], [L.hs, (b, s) => s[3].dap(b) * .5 ** .25, 'Bạn dùng *J* = π*d*⁴/16. Số 16 là của công thức *τ*_{max} = 16*T*/(π*d*³), còn *J* thì chia cho 32.']] });
t('c4-d2-4', { b: 4, hoi: 'Đường kính nhỏ nhất tính ra bằng bao nhiêu?', sai: [[L.mngoai, 0], [L.dau, 1], [L.bk, 2], [L.nguy, (b, s) => s[4].dap(b) * Math.cbrt(Math.abs(s[2].dap(b)) / s[3].dap(b)), 'Bạn dùng mô men xoắn của đoạn *BC*. Trục to như nhau ở mọi chỗ nên tính theo đoạn có mô men xoắn lớn nhất.'], [L.hs, (b, s) => s[4].dap(b) * Math.cbrt(2), 'Bạn dùng *J* = π*d*⁴/64. Số 64 là của *I* khi uốn, còn *J* khi xoắn thì chia cho 32.']] });
t('c4-d3-4', { sai: [[L.rads, 0], [L.pi2, 1], [L.rong, 2], [L.dk, 3]] });
t('c4-d3-3', { sai: [['Lấy cả công suất của động cơ cho một đoạn', 0], [L.vong, 1], [L.dk, 2], [L.sot, 3]] });
t('c4-d4-3', { sai: [[L.radian, 0], [L.sot, 1], [L.gk, 2], [L.sot, 3]] });
t('c4-d4-4', { sai: [['Coi mô men xoắn như nhau trên cả trục', 0], [L.sot, 1], ['Nhầm phần lấy ra với phần còn lại', 2], [L.do, 3]] });
t('c4-d4-2', { sai: [[L.radian, 0], [L.dau, 1], [L.sot, 2], [L.dau, 3]] });
t('c4-d5-4', { bot: [3, 4], sai: [[L.doi, 0], ['Coi hai đoạn có *J* bằng nhau', 1], [L.dk, 2], [L.mx, (b, s) => s[5].dap(b) * s[3].dap(b) / s[2].dap(b), 'Bạn dùng *T*_{A}. Đoạn *BC* nằm phía tường *C* nên chịu *T*_{C}.'], [L.mngoai, (b, s) => s[5].dap(b) * b.M / s[2].dap(b), 'Bạn dùng cả mô men ngoài ở *B*. Tường *A* cũng giữ một phần.']] });
t('c4-d5-3', { sai: [[L.doi, 0], [L.mngoai, 1], [L.dk, 2], [L.nguy, 3]] });
t('c4-d5-2', { bot: [2, 3], sai: [[L.doi, 0], [L.gk, 1], [L.mx, 2], [L.dk, [3, 3]]] });
t('c4-d5-5', { sai: [[L.nho, 0], [L.sot, 1], [L.cung, 2], [L.gk, 3]] });
t('c4-b4', { bot: [0, 1], hoi: 'Đường kính nhỏ nhất của trục đặc bằng bao nhiêu?', sai: [['Quên lấy căn bậc ba', 0], ['Lấy căn bậc hai thay cho căn bậc ba', 1], [L.bk, 2], [L.hs, (b, s) => s[2].dap(b) * Math.cbrt(2), 'Bạn dùng *J* = π*d*⁴/64. Số 64 là của *I* khi uốn, còn *J* khi xoắn thì chia cho 32.']] });
t('c4-b5', { sai: [[L.dk, 0], ['Thế bán kính vào công thức dùng đường kính', 1], [L.vong, [1, 0]], [L.pi2, [1, 1]]] });
t('c4-b7', { hoi: 'Mặt cắt *B* quay một góc bao nhiêu radian?', sai: [[L.mngoai, 0], [L.do, 1, 'Đây là góc tính theo độ. Đề hỏi radian.'], [L.dai, 2], [L.mx, (b, s) => s[3].dap(b) * s[1].dap(b) / s[2].dap(b), 'Bạn dùng *T*_{C}. Đoạn *AB* nằm phía tường *A* nên chịu *T*_{A}.'], [L.doi, (b, s) => s[3].dap(b) * b.M / 2 / s[2].dap(b), 'Bạn chia đôi mô men. Khi đó hai đoạn không xoắn hai góc bằng nhau.']] });
t('c4-bdt', { ten: [L.dau, '', L.mngoai, 'Vẽ mô men xoắn thay đổi ở đoạn không có mô men ngoài'] });
t('c4-bdu', { ten: ['Tưởng ứng suất bằng 0 ở mặt trong', 'Tưởng ứng suất cắt phân bố đều', L.nguoc, ''] });
t('c4-ch1', { ten: [L.sot, '', L.sot], them: ['Giảm 4 lần', 'Giảm 4 lần là khi chia cho diện tích, như ứng suất pháp của thanh bị kéo. Ở trục bị xoắn thì nhân với *c* rồi chia cho *J*.', L.ct] });
t('c4-ch2', { ten: ['Đưa độ cứng vào công thức ứng suất', '', 'Đưa độ cứng vào công thức ứng suất'], them: ['Không khác gì, vì kích thước và mô men xoắn như nhau', 'Ứng suất thì bằng nhau, nhưng góc xoắn còn phụ thuộc *G* của vật liệu.', L.g] });
t('c4-ch3', { ten: ['', 'Nhầm công suất với mô men xoắn', 'Nhầm công suất với mô men xoắn'], them: ['Trục dài hơn', 'Chiều dài chỉ ảnh hưởng tới góc xoắn. Ứng suất cắt không phụ thuộc chiều dài của trục.', 'Nhầm ứng suất với góc xoắn'] });
t('c4-ch4', { ten: [L.doi, L.mngoai, ''], them: ['Tính góc xoắn của cả trục bằng *TL*/(*GJ*)', 'Chưa biết *T* trong từng đoạn thì chưa tính được góc xoắn. Ngoài ra hai đầu bị giữ, nên góc xoắn của cả trục bằng 0.', 'Dùng công thức khi chưa đủ số liệu'] });
t('c4-ch5', { ten: ['Tưởng trục rỗng chịu mô men nhỏ hơn', '', 'Tưởng phần rỗng cũng chịu lực'], them: ['Vì trục rỗng nhẹ hơn', 'Hai trục có cùng diện tích mặt cắt nên nặng bằng nhau. Chỗ khác nhau là vật liệu nằm gần hay xa tâm.', 'Nhầm vì sao trục rỗng có lợi'] });
})();
