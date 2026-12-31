(() => {
const { tru, ke, kim, mom, cai, tuong } = HK.c4;
/* thanh cao su gắn tường, vặn đầu phải. p: v góc vặn đầu phải (độ), r = 1 thì phần bên phải quay rời, k khe hở, t mô men xoắn ở chỗ cắt, n tên hai phần */
const A = 96, C = 486, M = 296, Y = 122, R = 46;
const thanh = (b, p) => {
  const k = p.k / 2, ph = x => p.v * (x - A) / (C - A) * (1 - p.r), rp = p.v * p.r;
  tuong(b, A, Y, 84);
  if (p.k < .5 && p.r < .01) { tru(b, A, C, Y, R); ke(b, A, C, Y, R, ph); }
  else { tru(b, A, M - k, Y, R); ke(b, A, M - k, Y, R, x => ph(A + (x - A) * (M - A) / (M - k - A))); if (p.k > 6) kim(b, M - k, Y, R, ph(M)); tru(b, M + k, C + k, Y, R); ke(b, M + k, C + k, Y, R, x => ph(x - k) + rp); }
  kim(b, C + k, Y, R, p.v); const q = p.v / 90, hien = Math.min(1, p.v / 12); /* mũi tên dài dần cùng nhịp với góc xoắn */
  mom(b, C - 20 + k, Y, R + 20, 1, { q, h: 20 }).chu(C - 16 + k, 38, 'Tay vặn', { a: 'giua', c: 'p', o: hien });
  if (p.t > .01) mom(mom(b, M - k - 8, Y, R + 16, 1, { q: p.t * q, c: 'm' }), M + k + 16, Y, R + 16, -1, { q: p.t * q, c: 'm' }).chu(M + 2, 38, 'Mô men xoắn', { a: 'giua', c: 'm', o: p.t });
  if (p.n > .01) b.chu(204, Y + 84, 'Phần bên trái', { a: 'giua', o: p.n }).chu(M + k + 92, Y + 84, 'Phần bên phải', { a: 'giua', o: p.n });
};
const KH = [0, 14, 600, 206], p0 = { v: 0, r: 0, k: 0, t: 0, n: 0 };
const van = { so: '1.1', chuThich: 'Thanh cao su tròn bị vặn ở một đầu.', khung: [0, 14, 600, 200], p0, ve: thanh, canh: [{ ten: 'Vặn đầu bên phải của thanh', chu: 'Đầu bên trái gắn vào tường nên đứng yên. Đầu bên phải quay theo tay vặn, nên các vạch kẻ dọc bị kéo xiên đi. Mũi tên càng dài thì tay vặn càng mạnh.', buoc: [[3000, { v: 70 }]], keo: { ten: 'Kéo để vặn mạnh, nhẹ', k: 'v', min: 0, max: 90, buoc: 4.5, so: p => `<span>{p:${Math.round(p.v / .9)}%}</span>` } }] };
const giu = { so: '1.2', chuThich: 'Vì sao hai phần thanh không quay lệch nhau.', khung: KH, p0: { ...p0, n: 1 }, ve: thanh, canh: [
  { ten: 'Nếu hai phần của thanh không dính vào nhau', chu: 'Phần bên phải quay theo tay vặn, còn phần bên trái đứng yên. Vạch đậm bị đứt ở chỗ nối, vì hai phần quay lệch nhau.', buoc: [[10, { r: 1 }], [3000, { v: 70 }]] },
  { ten: 'Thanh thật, tách ra để nhìn', chu: 'Thanh thật là một khối liền. Phần bên phải sắp quay đi thì bị phần bên trái giữ lại bằng tác dụng quay ngược chiều. Phần bên trái sắp bị bỏ lại thì bị phần bên phải kéo quay theo.', buoc: [[1200, { r: 0 }], [900, { k: 84 }], [1400, { t: 1 }]] }] };
const tay = { so: '1.3', chuThich: 'Hướng ngón cái của hai chiều quay.', khung: [0, 0, 600, 184], p0: {}, ve(b) {
  tru(b, 46, 146, 92, 30); mom(b, 100, 92, 46, 1, { h: 16 }); cai(b, 172, 92, 84); b.chu(96, 32, 'Bốn ngón tay', { a: 'giua', c: 'p' }).chu(218, 72, 'Ngón cái', { a: 'giua', c: 'p' }).chu(130, 172, '(a)', { a: 'giua' });
  tru(b, 454, 554, 92, 30); mom(b, 512, 92, 46, -1, { h: 16 }); cai(b, 428, 92, -84); b.chu(506, 32, 'Bốn ngón tay', { a: 'giua', c: 'p' }).chu(382, 72, 'Ngón cái', { a: 'giua', c: 'p' }).chu(470, 172, '(b)', { a: 'giua' }); } };
const dau = { so: '1.4', chuThich: 'Dấu của *T* trên hai mặt cắt đối diện nhau: (a) dương, (b) âm.', khung: [0, 0, 600, 316], p0: {}, ve(b) {
  b.chu(126, 24, 'Phần bên trái', { a: 'giua' }).chu(476, 24, 'Phần bên phải', { a: 'giua' });
  for (const [y, d, t] of [[88, 1, '(a) *T* > 0'], [224, -1, '(b) *T* < 0']]) { tru(b, 60, 190, y, 28); tru(b, 412, 540, y, 28); mom(b, 164, y, 42, d, { c: 'm', h: 16 }); mom(b, 432, y, 42, -d, { c: 'm', h: 16 }); if (d > 0) { cai(b, 208, y, 70, { c: 'm' }); cai(b, 392, y, -70, { c: 'm' }); } else { cai(b, 278, y, -70, { c: 'm' }); cai(b, 322, y, 70, { c: 'm' }); } b.chu(300, y + 66, t, { a: 'giua', c: 'm' }); } } };
/* trục của bài mẫu; mB, mC là chữ ghi mô men, dB, dC là chiều (1: ngón cái sang phải) */
const TR = HK.c4.trucABC = (b, o) => { const y = o.y ?? 90, B = o.B ?? 300, r1 = o.r1 ?? 26, r2 = o.r2 ?? 26, dB = o.dB ?? -1, dC = o.dC ?? 1, C = o.C ?? 486; tuong(b, 90, y, 58); tru(b, 90, B, y, r1); tru(b, B, C, y, r2); mom(b, B + (o.xB ?? 6), y, Math.max(r1, r2) + 16, dB, { h: 16 }); mom(b, C - 14, y, r2 + 16, dC, { h: 16 }); b.chu(B, y - Math.max(r1, r2) - 28, o.mB, { a: 'giua', c: 'p' }).chu(C - 8, y - r2 - 28, o.mC, { a: 'giua', c: 'p' }).chu(42, y + 7, '*A*', { a: 'giua' }).chu(B - 2, y + Math.max(r1, r2) + 42, '*B*', { a: 'giua' }).chu(C - 6, y + r2 + 42, '*C*', { a: 'giua' }); };
const de = { so: '1.5', chuThich: 'Trục *ABC* chịu hai mô men ngoài quay ngược chiều nhau.', khung: [0, 8, 600, 166], p0: {}, ve(b) { TR(b, { mB: '500 N·m', mC: '300 N·m' }); } };
const nh = ok => b => { tru(b, 96, 300, 78, 24); mom(b, 118, 78, 40, ok ? 1 : -1, { c: 'm', h: 15 }); mom(b, 206, 78, 40, -1, { h: 15 }); mom(b, 286, 78, 40, 1, { h: 15 }); b.chu(96, 24, ok ? '200' : '800', { a: 'giua', c: 'm' }).chu(204, 24, '500', { a: 'giua', c: 'p' }).chu(286, 24, '300', { a: 'giua', c: 'p' }).chu(204, 144, '*B*', { a: 'giua' }).chu(286, 144, '*C*', { a: 'giua' }); };
HK.bai['tr2005-c4-b1'] = { mon: 'tr2005', ten: 'Mô men xoắn', phut: 8, khoi: [
  'Gắn một đầu thanh cao su tròn vào tường rồi vặn đầu kia. Thanh vẫn thẳng và dài như cũ, nhưng các vạch kẻ dọc trên thanh bị xiên.', { hinh: van },
  'Thanh bị vặn như vậy gọi là bị **xoắn**. Tác dụng quay mà tay đặt vào thanh gọi là {p:mô men ngoài}, tính bằng N·m. Tay vặn càng mạnh thì mô men ngoài càng lớn, và các vạch càng xiên.',
  { h: 'Cái gì giữ cho hai phần thanh không quay lệch nhau' },
  'Xét một chỗ ở giữa thanh, và coi thanh gồm hai phần nằm hai bên chỗ đó. Tay chỉ vặn phần bên phải. Vậy vì sao phần bên trái cũng bị xoắn?', { hinh: giu },
  'Tác dụng quay mà hai phần của thanh đặt lên nhau tại chỗ đó gọi là {m:mô men xoắn *T*}. *T* cũng là nội lực như lực dọc *N*, chỉ khác là *N* kéo hoặc đẩy, còn *T* làm quay. Mô men ngoài càng lớn thì *T* càng lớn.',
  { h: 'Đổi chiều quay thành một hướng thẳng' },
  'Muốn cộng trừ các mô men thì cần biết chiều của từng cái. Đưa bàn tay phải nắm quanh thanh, bốn ngón cuộn theo chiều quay, thì ngón cái chỉ dọc theo thanh. Hướng ngón cái vẽ bằng mũi tên hai đầu nhọn.', { hinh: tay },
  'Trong các hình của chương này, mũi tên cong nằm ở mặt trước của thanh. Mũi tên cong chỉ xuống thì ngón cái chỉ sang phải, chỉ lên thì ngón cái chỉ sang trái.',
  'Cắt thanh ra thì {m:*T*} dương khi ngón cái của *T* chỉ ra khỏi mặt cắt, âm khi chỉ vào mặt cắt. Quy ước này theo sách Hibbeler. Có sách tiếng Việt lấy ngược lại, khi thi thì bạn dùng cách của lớp mình.', { hinh: dau },
  'Phần được giữ lại đứng yên, nên *T* quay ngược chiều để cân bằng với các mô men ngoài trên phần đó. Mô men ngoài chỉ ra xa mặt cắt thì *T* chỉ ngược lại, tức là ra khỏi mặt cắt, và *T* dương. Vì vậy:',
  { ct: '{m:*T*} = tổng mô men chỉ ra xa mặt cắt − tổng mô men chỉ về phía mặt cắt', khi: ['“Chỉ” là hướng ngón cái của từng mô men ngoài.', 'Chỉ tính các mô men ngoài nằm trên phần thanh được giữ lại.', 'Giữ phần nào cũng được. Giữ phần không gắn tường thì không cần tìm mô men của tường.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Thanh tròn dùng để chịu xoắn trong máy gọi là **trục**. Trục thép *ABC* gắn vào tường ở *A*, chịu {p:500 N·m} ở *B* và {p:300 N·m} ở *C*. Tính *T* trong từng đoạn.', { hinh: de },
  { mau: [['Cắt trong đoạn *BC*, giữ phần bên phải', '*T*_{BC} = 300 N·m', 'Phần này chỉ có mô men ở *C*. Mặt cắt nằm ở đầu bên trái của phần này, nên ngón cái chỉ sang phải là ra xa mặt cắt, lấy dấu cộng.'], ['Cắt trong đoạn *AB*, giữ phần bên phải', '*T*_{AB} = 300 − 500 = −200 N·m', 'Phần này có cả hai mô men. Mô men ở *B* có ngón cái chỉ sang trái, về phía mặt cắt, nên lấy dấu trừ.'], ['Mô men mà tường giữ trục', '*T*_{A} = 200 N·m', 'Bằng độ lớn của *T* trong đoạn *AB*, vì đoạn này gắn vào tường. *T* của một đoạn ghi hai chữ, mô men ngoài tại một điểm ghi một chữ.']] },
  { h: 'Chỗ dễ nhầm' }, 'Đoạn *AB* bị xoắn bằng mô men bao nhiêu?', { doi: [{ khung: [40, 0, 300, 152], hinh: nh(1), t: 'Hai mô men quay ngược chiều nên bớt đi cho nhau. Độ lớn của *T*_{AB} là 500 − 300 = 200 N·m.' }, { khung: [40, 0, 300, 152], hinh: nh(0), t: 'Cộng hai độ lớn, ra 800 N·m. Số này chỉ đúng khi hai mô men quay cùng chiều.' }] },
  { h: 'Luyện tập' }, { cau: 'c4-b1' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c4', ct: '{m:*T*} = tổng mô men chỉ ra xa mặt cắt − tổng mô men chỉ về phía mặt cắt', khi: ['*T*: mô men xoắn tại mặt cắt (N·m). “Chỉ” là hướng ngón cái bàn tay phải khi bốn ngón cuộn theo chiều quay.', 'Chỉ tính các mô men ngoài trên phần được giữ lại. *T* dương khi ngón cái chỉ ra khỏi mặt cắt.', 'Trục đứng yên hoặc quay đều thì các mô men ngoài cân bằng nhau.'] });
})();
