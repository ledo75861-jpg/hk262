(() => {
const c1 = HK.c1, X = c1.X;
/* Dùng chung cho cả chương: tường bên phải, hai mũi tên trên cùng một vật */
const c3 = HK.c3 = { tuong2(b, x, y1, y2, o = {}) { return b.hcn(x, y1, 16, y2 - y1, { c: 'none', ...o }).duong(`M${x} ${y1}V${y2}`, { c: 'ink', ...o }); },
  /* thanh bậc ABC, lực ở B đẩy vào vai thanh sang trái, lực ở C kéo sang phải; uB, uC là đoạn dời đã phóng đại */
  nen(b, y, F1, F2, uB = 0, uC = 0) { const B = c1.xB + uB, C = c1.xC + uC; b.tuong(70, y - 46, y + 46).hcn(70, y - 26, B - 70, 52).hcn(B, y - 14, C - B, 28).ten(B + 58, y - 21, B + 2, y - 21, 'p', 4.5, 18).chu(B + 64, y - 20, F1, { c: 'p' }).ten(C + 1, y, C + 52, y, 'p', 4.5, 18).chu(Math.min(C + 66, 596), y - 16, F2, { a: 'phai', c: 'p' }); } };
const thun = { so: '1.1', chuThich: 'Ba sợi thun cùng loại chịu cùng một lực kéo.', khung: [0, 0, 600, 282], p0: { F: 0 },
  ve(b, p) { const s = (y, L, h, t) => { const d = p.F * L / h * .083, z = 70 + L + d, q = Math.min(1, p.F / 8); b.tuong(70, y - 26, y + 26).hcn(70, y - h / 2, z - 70, h).hcn(70 + L, y - h / 2, d, h, { f: 'et' }).duong(`M${70 + L} ${y - 26}v52`, { c: 'mut', w: 1.4, da: '6 5' }).ten(z + 1, y, z + 16 + p.F * .6, y, 'p', 4.5, 18, q).chu(z + 24 + p.F * .6, y + 7, '*F*', { c: 'p', o: q }).chu(70, y - 34, t); }; s(64, 130, 18, 'Sợi thứ nhất'); s(156, 260, 18, 'Sợi dài gấp đôi'); s(248, 130, 36, 'Sợi to gấp đôi'); },
  canh: [{ ten: 'Kéo ba sợi thun bằng cùng một lực', chu: 'Đoạn dài thêm được tô màu. Sợi dài gấp đôi có đoạn dài thêm gấp đôi, sợi to gấp đôi thì chỉ bằng một nửa.', buoc: [[2200, { F: 50 }]], keo: { ten: 'Kéo để tăng, giảm lực *F*', k: 'F', min: 0, max: 60, buoc: 1, so: p => `<span>{p:*F* = ${Math.round(p.F)} N}</span>` } }] };
const de = { so: '1.2', chuThich: 'Thanh bậc *ABC* có lực ở *B* đẩy về phía tường.', khung: [0, 0, 600, 200], p0: {}, ve(b) { c3.nen(b, 76, '80 kN', '30 kN'); c1.ten(b, 76); b.kt(X(0), c1.xB, 166, '400 mm', { g: 46 }).kt(c1.xB, c1.xC, 166, '300 mm', { g: 46 }); } };
const doi = { so: '1.3', chuThich: 'Điểm *C* dời đi khi từng đoạn thanh ngắn lại hoặc dài ra.', khung: [0, 0, 600, 268], p0: { a: 0, c: 0, h1: 0, h2: 0, h3: 0 },
  ve(b, p) { const y = 76, uB = -40 * p.a, uC = uB + 60 * p.c, C = c1.xC; c3.nen(b, y, '80 kN', '30 kN', uB, uC); b.duong(`M${c1.xB} 40v86`, { c: 'mut', w: 1.4, da: '6 5' }).duong(`M${C} 66V252`, { c: 'mut', w: 1.4, da: '6 5' }).chu(X(0) - 32, y + 7, '*A*', { a: 'giua' }).chu(c1.xB + uB - 12, y + 54, '*B*', { a: 'giua' }).chu(C + uC + (uC < 0 ? -14 : 14), y + 46, '*C*', { a: 'giua' });
    b.ten(C, 164, C - 40, 164, 'e', 4, 15, p.h1).chu(C - 52, 171, 'Đoạn *AB* ngắn lại', { a: 'phai', o: p.h1 }).ten(C - 40, 200, C + 20, 200, 'e', 4, 15, p.h2).chu(C - 52, 207, 'Đoạn *BC* dài ra', { a: 'phai', o: p.h2 }).ten(C, 240, C + 20, 240, 'e', 4, 15, p.h3).chu(C - 52, 247, 'Cộng lại', { a: 'phai', o: p.h3 }); },
  canh: [{ ten: 'Đoạn *AB* bị nén', chu: 'Lực 80 kN đẩy về phía tường mạnh hơn lực 30 kN kéo ra, nên đoạn *AB* ngắn lại và đưa cả đoạn *BC* sang trái theo.', buoc: [[1500, { a: 1 }], [500, { h1: 1 }]] },
    { ten: 'Đoạn *BC* bị kéo', chu: 'Lực 30 kN kéo đoạn *BC* dài ra, nên điểm *C* dời sang phải so với điểm *B*.', buoc: [[1500, { c: 1 }], [500, { h2: 1 }]] },
    { ten: 'So với chỗ cũ', chu: 'Đường nét đứt là chỗ cũ. Điểm *C* sang trái ít, sang phải nhiều, nên cuối cùng nằm bên phải chỗ cũ.', buoc: [[700, { h3: 1 }]] }] };
const dau = ok => b => { b.duong('M150 14v98', { c: 'mut', w: 1.4, da: '6 5' }); if (ok) b.ten(150, 34, 90, 34, 'e', 4, 15).chu(160, 41, '0.10 mm', { c: 'e' }).ten(90, 66, 180, 66, 'e', 4, 15).chu(190, 73, '0.15 mm', { c: 'e' }).ten(150, 98, 180, 98, 'ink', 4, 15).chu(190, 105, '0.05 mm'); else b.ten(150, 34, 210, 34, 'p', 4, 15).chu(140, 41, '0.10 mm', { a: 'phai', c: 'p' }).ten(210, 66, 300, 66, 'e', 4, 15).chu(140, 73, '0.15 mm', { a: 'phai', c: 'e' }).ten(150, 98, 300, 98, 'p', 4, 15).chu(140, 105, '0.25 mm', { a: 'phai', c: 'p' }); };
HK.bai['tr2005-c3-b1'] = { mon: 'tr2005', ten: 'Độ giãn và chuyển vị', phut: 7, khoi: [
  'Kéo ba sợi thun cùng loại bằng cùng một lực. Sợi dài thì dài thêm nhiều, sợi to thì dài thêm ít.', { hinh: thun },
  { h: 'Gộp ba công thức đã học' },
  'Độ giãn của thanh thép tính được bằng các công thức cũ: {s:*σ*} = {n:*N*}/*A*, {e:*ε*} = {s:*σ*}/*E*, {e:*δ*} = {e:*ε*} · *L*. Thế lần lượt từ trái sang phải thì được:',
  { ct: '{e:*δ*} = [[{n:*N*}*L*|*AE*]]', khi: ['{n:*N*}: lực dọc trong đoạn thanh, tính bằng N.', '*L*: chiều dài đoạn thanh lúc đầu, tính bằng mm. *A* tính bằng mm², *E* tính bằng MPa.', '{e:*δ*}: độ giãn của đoạn thanh, tính bằng mm.', 'Dùng khi *N*, *A*, *E* không đổi trên cả đoạn, và *σ* chưa tới giới hạn chảy *σ*_{Y}.'] },
  'Đoạn thanh bị kéo có {n:*N*} dương nên {e:*δ*} dương, đoạn đó dài ra. Đoạn thanh bị nén có {n:*N*} âm nên {e:*δ*} âm, đoạn đó ngắn lại.', { moc: 1 },
  { h: 'Khi có đoạn dài ra, có đoạn ngắn lại' },
  'Thanh bậc *ABC* bằng thép có *E* = 200 GPa, *σ*_{Y} = 240 MPa. Đoạn *AB* có diện tích 1000 mm², đoạn *BC* có diện tích 300 mm². Lực {p:80 kN} ở *B* đẩy về phía tường, lực {p:30 kN} ở *C* kéo ra. Điểm *C* dời đi bao nhiêu, về phía nào?', { hinh: de },
  { hinh: doi },
  'Đoạn đường mà một điểm dời đi so với chỗ cũ gọi là {e:chuyển vị} của điểm đó. Chuyển vị của điểm *C* viết là {e:*δ*_{C}}. Độ giãn là của một đoạn nên ghi hai chữ, chuyển vị là của một điểm nên ghi một chữ.',
  'Hai đoạn cùng dài ra thì chuyển vị của điểm *C* lớn. Đoạn này dài ra mà đoạn kia ngắn lại thì chuyển vị đó nhỏ.',
  { ct: '{e:*δ*_{C}} = {e:*δ*_{AB}} + {e:*δ*_{BC}}', khi: ['Cộng độ giãn của mọi đoạn nằm giữa điểm đang xét và đầu gắn tường, giữ nguyên dấu của từng đoạn.', 'Kết quả dương: điểm đó dời ra xa tường. Kết quả âm: điểm đó dời về phía tường.'] },
  { h: 'Bài mẫu' }, 'Tính chuyển vị của điểm *C* trong Hình 1.2.',
  { mau: [['Lực dọc trong từng đoạn', '*N*_{BC} = 30 kN, *N*_{AB} = 30 − 80 = −50 kN', 'Cắt từng đoạn rồi giữ phần thanh bên phải mặt cắt. Lực ở *C* kéo ra nên lấy dấu cộng, lực ở *B* đẩy vào nên lấy dấu trừ.'], ['Độ giãn của đoạn *AB*', '*δ*_{AB} = [[−50 000 · 400|1000 · 200 000]] = −0.10 mm', 'Đổi 50 kN = 50 000 N, 200 GPa = 200 000 MPa để *δ* ra mm. Dấu trừ cho biết đoạn *AB* ngắn lại.'], ['Độ giãn của đoạn *BC*', '*δ*_{BC} = [[30 000 · 300|300 · 200 000]] = 0.15 mm', 'Ứng suất lớn nhất trong thanh là 30 000/300 = 100 MPa, dưới 240 MPa, nên dùng được công thức này.'], ['Chuyển vị của điểm *C*', '*δ*_{C} = −0.10 + 0.15 = 0.05 mm', 'Kết quả dương nên điểm *C* dời sang phải.']] },
  { h: 'Làm tiếp bài đang dở' }, { cau: 'c3-do1' },
  { h: 'Chỗ dễ nhầm' }, 'Đoạn *AB* ngắn lại 0.10 mm, đoạn *BC* dài ra 0.15 mm. Điểm *C* dời đi bao nhiêu?', { doi: [{ khung: [0, 0, 340, 122], hinh: dau(1), t: 'Đoạn *AB* đưa điểm *C* sang trái, đoạn *BC* đưa điểm *C* sang phải, nên *δ*_{C} = −0.10 + 0.15 = 0.05 mm.' }, { khung: [0, 0, 340, 122], hinh: dau(0), t: 'Quên dấu trừ của đoạn bị nén, lấy 0.10 + 0.15 = 0.25 mm. Cách này coi cả hai đoạn cùng dài ra.' }] },
  { h: 'Luyện tập' }, { cau: 'c3-b1' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c3', ct: '{e:*δ*} = [[{n:*N*}*L*|*AE*]]', khi: ['*δ*: độ giãn của đoạn thanh (mm). *N*: lực dọc (N). *L*: chiều dài lúc đầu (mm). *A*: diện tích mặt cắt (mm²). *E*: mô đun đàn hồi (MPa).', 'Dùng khi *N*, *A*, *E* không đổi trên cả đoạn và *σ* chưa tới *σ*_{Y}.', 'Bị kéo thì *δ* dương, bị nén thì *δ* âm.'] },
  { mon: 'tr2005', chuong: 'c3', ct: '{e:*δ*_{C}} = {e:*δ*_{AB}} + {e:*δ*_{BC}}', khi: ['*δ*_{C}: chuyển vị của điểm *C*, là đoạn đường điểm *C* dời đi so với chỗ cũ.', 'Cộng độ giãn, kèm dấu, của mọi đoạn nằm giữa điểm đó và đầu gắn tường.'] });
})();
