(() => {
const c2 = HK.c2;
const hai = { so: '2.1', chuThich: 'Thanh thép và thanh nhôm cùng kích thước, chịu cùng một lực kéo (độ dài thêm đã phóng to).', khung: [0, 0, 600, 206], p0: { F: 0 },
  ve(b, p) {
    const t = (y, k, ten) => { const z = 380 + p.F * k; b.tuong(80, y - 36, y + 36).hcn(80, y - 20, z - 80, 40).hcn(380, y - 20, z - 380, 40, { f: 'et' }).duong(`M380 ${y - 34}v68`, { c: 'mut', w: 1.4, da: '6 5' }).chu(210, y + 8, ten, { a: 'giua' }); b.ten(z + 1, y, z + 1 + 20 + p.F * .8, y, 'p', 4.5, 18, Math.min(1, p.F / 8)).chu(z + 28 + p.F * .8, y + 7, '*F*', { c: 'p', o: Math.min(1, p.F / 8) }); };
    t(52, .5, 'Thép'); t(150, .5 * 200 / 70, 'Nhôm');
  },
  canh: [{ ten: 'Kéo hai thanh bằng cùng một lực', chu: 'Hai thanh chịu cùng một lực và to bằng nhau, nên ứng suất bằng nhau. Đoạn dài thêm được tô màu. Đoạn dài thêm của thanh nhôm gấp gần 3 lần của thanh thép.', buoc: [[2200, { F: 50 }]], keo: { ten: 'Kéo để tăng, giảm lực *F*', k: 'F', min: 0, max: 60, buoc: 1, so: p => `<span>{p:*F* = ${Math.round(p.F)} kN}</span>` } }] };
const doc = { so: '2.2', chuThich: 'Đoạn thẳng đầu biểu đồ của thép và của nhôm.', khung: [0, 0, 600, 330], p0: { a: 0, n: 0, d: 0 },
  ve(b, p) {
    const x0 = 100, y0 = 286, kx = 330000, ky = .95, X = e => x0 + e * kx, Y = s => y0 - s * ky; c2.truc(b, x0, y0, 548, 24);
    b.duong(`M${X(.001)} ${y0}v8`, { c: 'ink', w: 1.6 }).chu(X(.001), y0 + 34, '0.001', { a: 'giua', c: 'e' });
    const v = (e, E, ten, o, dx, dy) => { if (o < .01) return; const s = e * E * 1e3; b.duong(`M${x0} ${y0}L${HK.f(X(e))} ${HK.f(Y(s))}`, { c: 'ink', w: 3.5 }).tron(X(e), Y(s), 6, { f: 'ink' }).duong(`M${HK.f(X(e))} ${y0}V${HK.f(Y(s))}H${x0}`, { c: 'mut', w: 1.4, da: '6 5', o }).chu(x0 - 8, Y(s) + 7, `${Math.round(s)}`, { a: 'phai', c: 's', o }).chu(X(e) + dx, Y(s) + dy, ten, { o }); };
    if (p.a > 0) v(p.a, 200, 'Thép', 1, 12, 4); if (p.n > 0) v(p.n, 70, 'Nhôm', 1, 12, 4); b.chu(x0 + 14, 34, 'MPa', { c: 'mut' });
  },
  canh: [{ ten: 'Thanh thép', chu: 'Muốn thanh thép dài thêm một phần nghìn chiều dài lúc đầu (*ε* = 0.001) thì ứng suất cần tới 200 MPa. Muốn thanh dài thêm một nửa chừng đó thì ứng suất chỉ cần một nửa, là 100 MPa.', buoc: [[1000, { a: .0005 }], [1000, { a: .001 }]] },
    { ten: 'Thanh nhôm', chu: 'Muốn thanh nhôm cũng dài thêm một phần nghìn thì ứng suất chỉ cần 70 MPa. Vì vậy đường của nhôm thoải hơn đường của thép.', buoc: [[1500, { n: .001 }]] }] };
const de = { so: '2.3', chuThich: 'Thanh bậc *ABC* và ứng suất pháp đã tính ở chương 1.', khung: [0, 0, 600, 200], p0: {}, ve(b) { c2.abc(b); } };
const gian = sai => b => { const z = sai ? 250 : 171; b.tuong(30, 30, 90).hcn(30, 46, z - 30, 28).hcn(170, 46, z - 170, 28, { f: 'et' }).duong('M170 30v60', { c: 'mut', w: 1.4, da: '6 5' }); b.chu(30, 118, sai ? '300 mm thành 450 mm' : '300 mm thành 300.15 mm', { c: sai ? 'p' : 'ink' }); };
HK.bai['tr2005-c2-b2'] = { mon: 'tr2005', ten: 'Định luật Hooke', phut: 7, khoi: [
  'Kéo một thanh thép và một thanh nhôm to bằng nhau, dài bằng nhau, bằng cùng một lực. Thanh nhôm dài ra nhiều hơn hẳn thanh thép.', { hinh: hai },
  'Hai thanh có cùng ứng suất mà biến dạng dài khác nhau, vậy sự khác nhau nằm ở bản thân vật liệu. Ta so biểu đồ ứng suất - biến dạng của thép và của nhôm, chỉ lấy đoạn thẳng lúc đầu.', { hinh: doc },
  'Trên đoạn thẳng này, ứng suất chia cho biến dạng dài luôn ra cùng một số. Số đó gọi là **mô đun đàn hồi** *E* của vật liệu, và cũng là độ dốc của đoạn thẳng. Với thép, *E* = 200/0.001 = 200 000 MPa. Với nhôm, *E* = 70/0.001 = 70 000 MPa.',
  'Vật liệu càng cứng, tức là càng khó kéo dài ra, thì *E* càng lớn. *E* chỉ do loại vật liệu quyết định, thanh to hay nhỏ, dài hay ngắn đều như nhau. Loại thép nào cũng có *E* quanh 200 GPa, kể cả loại có giới hạn chảy cao.',
  { ct: '{s:*σ*} = *E*{e:*ε*}', khi: ['Đây là **định luật Hooke**.', '*E*: mô đun đàn hồi. Bảng thường ghi bằng GPa, 1 GPa = 1000 MPa.', 'Thép *E* = 200 GPa, nhôm *E* = 70 GPa.', 'Chỉ dùng khi {s:*σ*} chưa tới giới hạn chảy *σ*_{Y}. Quá mức đó thì biểu đồ không còn thẳng.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Thanh bậc *ABC* bằng thép, *E* = 200 GPa, *σ*_{Y} = 240 MPa. Cả thanh dài thêm bao nhiêu?', { hinh: de },
  { mau: [['Xem có dùng được định luật Hooke không', '*σ*_{BC} = 100 MPa < 240 MPa', 'Ứng suất lớn nhất chưa tới giới hạn chảy, nên cả hai đoạn đều dùng được.'], ['Biến dạng dài của từng đoạn', '*ε*_{AB} = [[50|200 000]] = 0.00025, *ε*_{BC} = [[100|200 000]] = 0.0005', 'Từ *σ* = *Eε* suy ra *ε* = *σ*/*E*. Ứng suất tính bằng MPa nên *E* cũng đổi ra MPa.'], ['Độ giãn của từng đoạn', '*δ*_{AB} = 0.00025 · 400 = 0.10 mm, *δ*_{BC} = 0.0005 · 300 = 0.15 mm', 'Từ *ε* = *δ*/*L*_{0} suy ra *δ* = *ε* · *L*_{0}.'], ['Độ giãn của cả thanh', '*δ* = 0.10 + 0.15 = 0.25 mm', 'Hai đoạn nối tiếp nhau, nên độ giãn của hai đoạn cộng lại.']] },
  { h: 'Làm tiếp bài đang dở' }, { cau: 'c2-do1' },
  { h: 'Chỗ dễ nhầm' }, 'Đoạn *BC* bằng thép dài 300 mm, ứng suất 100 MPa. Biến dạng dài là bao nhiêu?', { doi: [{ khung: [0, 16, 340, 116], hinh: gian(0), t: 'Đổi *E* = 200 GPa = 200 000 MPa. *ε* = 100/200 000 = 0.0005.' }, { khung: [0, 16, 340, 116], hinh: gian(1), t: 'Quên đổi đơn vị, lấy *ε* = 100/200 = 0.5. Con số này nghĩa là đoạn thép dài thêm một nửa. Thép này tới 240 MPa, lúc bắt đầu chảy, cũng mới có *ε* = 0.0012.' }] },
  { them: 'Vì sao mọi loại thép có *E* gần như nhau?', nd: ['*E* cho biết các nguyên tử trong vật liệu giữ nhau chặt tới đâu. Loại thép nào cũng gồm chủ yếu là sắt, nên lực giữ giữa các nguyên tử gần như nhau.', 'Nhà máy pha thêm một ít chất khác, hoặc nung rồi làm nguội nhanh, thì giới hạn chảy của thép cao lên nhiều, nhưng *E* vẫn quanh 200 GPa. Vì vậy thay bằng loại thép có giới hạn chảy cao hơn không làm thanh giãn ít đi.'] }
] };
HK.so.push({ mon: 'tr2005', chuong: 'c2', ct: '{s:*σ*} = *E*{e:*ε*}', khi: ['*σ*: ứng suất pháp (MPa). *E*: mô đun đàn hồi (MPa, 1 GPa = 1000 MPa). *ε*: biến dạng dài.', 'Dùng khi *σ* chưa tới giới hạn chảy *σ*_{Y}.', 'Tìm độ giãn: *ε* = *σ*/*E*, rồi *δ* = *ε* · *L*_{0}. Thanh nhiều đoạn thì cộng độ giãn các đoạn.'] });
})();
