(() => {
const c2 = HK.c2, khoi = (b, x, y, w, h, d, o = {}) => b.duong(`M${HK.f(x)} ${HK.f(y)}h${w}l${HK.f(d)} ${-h}h${-w}Z`, { f: 'vat', c: 'ink', ...o });
const xo = { so: '6.1', chuThich: 'Hai khối cùng kích thước, chịu cùng một lực đẩy ngang.', khung: [0, 0, 600, 226], p0: { F: 0 },
  ve(b, p) {
    const v = (x, k, ten) => { const d = p.F * k, q = Math.min(1, p.F / 8); b.hcn(x - 24, 160, 224, 12, { c: 'none' }).duong(`M${x - 24} 160h224`, { c: 'ink' }); khoi(b, x, 160, 130, 100, d); b.duong(`M${x} 160v-100h130v100`, { c: 'mut', w: 1.4, da: '7 5' }).ten(x + d - 16 - p.F * .9, 60, x + d - 2, 60, 'p', 4.5, 18, q).chu(x + d - 30, 42, 'Lực đẩy', { a: 'giua', c: 'p', o: q }).chu(x + 72, 206, ten, { a: 'giua' }); };
    v(90, 1, 'Cao su mềm'); v(376, .3, 'Cao su cứng');
  },
  canh: [{ ten: 'Đẩy ngang mặt trên của hai khối', chu: 'Mặt dưới của cả hai khối dính vào bàn, hai lực đẩy bằng nhau.', buoc: [[2000, { F: 44 }]], keo: { ten: 'Kéo để tăng, giảm lực đẩy', k: 'F', min: 0, max: 56, buoc: 1, so: p => `<span>{p:Lực đẩy ${Math.round(p.F * 10)} N}</span>` } }] };
const cat = { so: '6.2', chuThich: 'Cắt ngang khối cao su, tách phần trên ra khỏi phần dưới.', khung: [0, 0, 600, 270], p0: {}, ve(b) {
  b.hcn(150, 238, 290, 12, { c: 'none' }).duong('M150 238h290', { c: 'ink' }); khoi(b, 196, 238, 170, 70, 26).chu(294, 211, 'Phần dưới', { a: 'giua' }); khoi(b, 222, 118, 170, 70, 26).chu(320, 91, 'Phần trên', { a: 'giua' });
  b.ten(178, 48, 245, 48, 'p', 4.5, 18).chu(170, 40, 'Lực đẩy', { a: 'phai', c: 'p' }).ten(390, 130, 226, 130, 'v', 4.5, 18).chu(402, 138, '*V*', { c: 'v' }); } };
const doc = { so: '6.3', chuThich: 'Hai biểu đồ cùng dạng: (a) kéo thanh, (b) đẩy nghiêng khối.', khung: [0, 0, 600, 256], p0: {}, ve(b) {
  const v = (x0, y, x, cy, k) => { c2.truc(b, x0, 180, x0 + 200, 24, { y, x, cy }); b.duong(`M${x0} 180L${x0 + 150} 60`, { c: 'ink', w: 3.5 }).duong(`M${x0 + 60} 132h50v-40`, { c: 'mut', w: 1.6 }).chu(x0 + 120, 124, k, {}); }; v(50, '*σ*', '*ε*', 's', 'Độ dốc *E*'); v(346, '*τ*', '*γ*', 't', 'Độ dốc *G*'); b.chu(150, 236, '(a) Kéo', { a: 'giua' }).chu(446, 236, '(b) Đẩy nghiêng', { a: 'giua' }); } };
const dem = { so: '6.4', chuThich: 'Miếng đệm cao su giữa hai tấm thép.', khung: [0, 0, 600, 200], p0: {}, ve(k) { k.hcn(140, 158, 260, 18, { f: 'vat2' }).duong('M170 158h180l34 -106h-180Z', { f: 'et', c: 'ink' }).hcn(174, 34, 260, 18, { f: 'vat2' }).duong('M170 158V8M204 52V8', { c: 'mut', w: 1.4, da: '7 5' }).ten(436, 43, 492, 43, 'p', 4.5, 18).chu(500, 50, '*F*', { c: 'p' }).ktd(52, 158, 470, '50 mm').chu(214, 24, '2 mm', { c: 'e' }); } };
const ng = ok => b => { b.hcn(60, 100, 200, 10, { c: 'none' }).duong('M60 100h200', { c: 'ink' }); khoi(b, 90, 100, 120, 70, ok ? 39 : 15); b.duong('M90 100v-70h120v70', { c: 'mut', w: 1.4, da: '7 5' }).chu(170, 136, ok ? '*γ* = 0.0013' : '*γ* = 0.0005', { a: 'giua', c: ok ? 'e' : 'p' }); };
HK.bai['tr2005-c2-b6'] = { mon: 'tr2005', ten: 'Định luật Hooke khi bị cắt', phut: 6, khoi: [
  'Lấy một khối cao su mềm và một khối cao su cứng to bằng nhau, đẩy ngang mặt trên của hai khối bằng cùng một lực. Khối mềm bị xô nghiêng nhiều hơn.', { hinh: xo },
  'Độ nghiêng đo bằng {e:biến dạng góc *γ*} đã học ở chương 1. Để tìm ứng suất, ta tưởng tượng cắt ngang khối. Phần trên bị đẩy mà vẫn đứng yên, vậy phần dưới giữ phần trên lại bằng một {v:lực cắt *V*} lớn đúng bằng lực đẩy.', { hinh: cat },
  'Hai khối có cùng *V* và cùng *A* nên cùng {t:ứng suất cắt *τ*} = *V*/*A*, mà *γ* khác nhau. Vậy sự khác nhau nằm ở vật liệu.',
  'Khi vật liệu còn đàn hồi, *τ* chia cho *γ* luôn ra cùng một số. Số đó gọi là **mô đun trượt** *G* của vật liệu. Vật liệu càng khó bị xô nghiêng thì *G* càng lớn.', { hinh: doc },
  '*E* dùng khi vật dài ra hay ngắn lại, *G* dùng khi vật bị xô nghiêng.',
  { ct: '{t:*τ*} = *G*{e:*γ*}', khi: ['{e:*γ*} tính bằng radian.', 'Chỉ dùng khi vật liệu còn đàn hồi.'] },
  { ct: '*G* = [[*E*|2(1 + *ν*)]]', khi: ['Dùng khi đề cho *E* và *ν* mà cần *G*.', 'Dùng cho vật liệu có tính chất như nhau theo mọi hướng như thép, nhôm. Không dùng cho gỗ.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Miếng đệm cao su cao 50 mm, dán giữa hai tấm thép, diện tích mặt dán 20 000 mm². Cao su có *G* = 0.6 MPa. Cần kéo tấm thép trên bằng lực *F* bao nhiêu để tấm này lệch 2 mm?', { hinh: dem },
  { mau: [['Biến dạng góc của miếng đệm', '*γ* = [[2|50]] = 0.04 rad', 'Góc nhỏ nên lấy đoạn lệch chia cho chiều cao, như ở chương 1.'], ['Ứng suất cắt', '*τ* = 0.6 · 0.04 = 0.024 MPa', 'Định luật Hooke khi bị cắt, *τ* = *Gγ*.'], ['Lực kéo tấm thép', '*F* = *V* = 0.024 · 20 000 = 480 N', 'Cắt ngang miếng đệm thì lực cắt *V* lớn đúng bằng *F*, và mặt cắt có diện tích bằng mặt dán. Từ *τ* = *V*/*A* suy ra *V* = *τA*.']] },
  { h: 'Chỗ dễ nhầm' }, 'Bu lông thép có *E* = 200 GPa, *ν* = 0.3, chịu ứng suất cắt 100 MPa. Biến dạng góc là bao nhiêu?', { doi: [{ khung: [0, 16, 340, 130], hinh: ng(1), t: '*G* = 200/(2 · 1.3) = 76.9 GPa, nên *γ* = 100/76 900 = 0.0013 rad.' }, { khung: [0, 16, 340, 130], hinh: ng(0), t: 'Lấy *E* thay cho *G*: 100/200 000 = 0.0005 rad. Kết quả nhỏ đi 2.6 lần.' }] },
  { h: 'Luyện tập' }, { cau: 'c2-b6' }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c2', ct: '{t:*τ*} = *G*{e:*γ*}', khi: ['*τ*: ứng suất cắt (MPa). *G*: mô đun trượt (MPa). *γ*: biến dạng góc (rad).', 'Dùng khi vật liệu còn đàn hồi.'] },
  { mon: 'tr2005', chuong: 'c2', ct: '*G* = [[*E*|2(1 + *ν*)]]', khi: ['*E*: mô đun đàn hồi. *ν*: hệ số Poisson.', 'Dùng khi đề cho *E* và *ν* mà cần *G*.', 'Dùng cho vật liệu có tính chất như nhau theo mọi hướng như thép, nhôm. Không dùng cho gỗ.'] });
})();
