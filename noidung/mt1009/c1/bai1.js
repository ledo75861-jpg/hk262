(() => {
const f = HK.f;
/* thanh thép dài 3.476 m nhìn qua máy quay phóng dần vào đầu thanh. z: 0 là cả thanh, 1 là nhìn gần */
const A = 3.476, S0 = 118, S1 = 30000, Y = 128, DAU = 300;
const may = z => { const s = S0 * (S1 / S0) ** z, px = 440 + (DAU - 440) * z; return v => px + (v - A) * s; };
const thanh = (b, X, o = {}) => { const t = o.toi ?? A, u = Math.max(-10, X(0)); b.hcn(u, Y - 46, X(t) - u, 46, { f: 'vat', c: 'ink', w: 2 }); };
const thuoc = (b, X, z) => { b.duong(`M${f(Math.max(0, X(0)))} ${Y + 2}H600`, { c: 'ink', w: 2 });
  if (z < .5) for (let v = 0; v <= 4; v++) { const o = 1 - z * 2.5; if (X(v) > -20 && X(v) < 590 && o > 0) b.duong(`M${f(X(v))} ${Y + 2}v12`, { c: 'ink', w: 2, o }).chu(X(v), Y + 38, `${v} m`, { a: 'giua', o }); }
  const o = Math.max(0, (z - .8) * 5); if (o > 0) for (let k = 0; k <= 16; k++) { const v = 3.468 + k / 1000, x = X(v); if (x < 5 || x > 595) continue; b.duong(`M${f(x)} ${Y + 2}v${k === 2 || k === 12 ? 16 : 10}`, { c: 'ink', w: 2, o }); } };
const nhan = (b, X, v, t, o = {}) => b.chu(X(v), Y + 42, t || v.toFixed(3), { a: 'giua', ...o });
const mui = (b, X, u, v, y, t, c = 'e', o = 1) => { b.duong(`M${f(X(u))} ${y - 12}v24M${f(X(v))} ${y - 12}v24`, { c: 'mut', w: 1.2, o }).ten(X(u), y, X(v), y, c, 4, 15, o).chu((X(u) + X(v)) / 2, y - 14, t, { a: 'giua', c, o }); };
const LO = 3.473, HI = 3.479, TRON = 3.48;
const doan = (b, X, o = 1) => b.hcn(X(LO), Y - 46, X(HI) - X(LO), 46, { f: 'st', c: 'none', o: o * .8 });
/* hình 1.1: cả thanh, rồi nhìn gần đầu thanh, rồi đoạn chứa đầu thật */
const thu = { so: '1.1', chuThich: 'Đầu thanh thép khi nhìn gần.', khung: [0, 0, 600, 196], p0: { z: 0, d: 0, t: A }, ve(b, p) { const X = may(p.z); thanh(b, X, { toi: p.t }); if (p.d > .01) doan(b, X, p.d); thuoc(b, X, p.z);
    if (p.d > .01) b.duong(`M${f(X(p.t))} ${Y - 46}V${Y}`, { c: 's', w: 4, o: p.d });
    const o = Math.max(0, (p.z - .8) * 5); b.duong(`M${f(X(A))} ${Y - 56}V${Y + 20}`, { c: 'm', w: 2.5, o: Math.max(o, p.z < .2 ? 1 - p.z * 5 : 0) }); b.chu(X(A), p.z < .5 ? Y - 62 : Y + 42, '3.476', { a: 'giua', c: 'm', o: p.z < .5 ? 1 - p.z * 3 : o });
    if (p.d > .01) { nhan(b, X, LO, 0, { o: p.d }); nhan(b, X, HI, 0, { o: p.d }); mui(b, X, A, LO, 56, '0.003', 'e', p.d); mui(b, X, A, HI, 56, '0.003', 'e', p.d); } },
  canh: [{ ten: 'Nhìn gần đầu thanh', chu: 'Thước báo 3.476 m. Nhìn thật gần thì đầu thanh chưa chắc nằm đúng ở vạch này, vì thước nào cũng đo lệch một chút.', buoc: [[3000, { z: 1 }]] },
    { ten: 'Đầu thanh có thể nằm ở đâu', chu: 'Thước này đo lệch nhiều nhất 0.003 m, về bên nào cũng được. Vậy đầu thanh nằm ở một vị trí nào đó từ 3.473 m tới 3.479 m.', buoc: [[700, { d: 1 }], [700, { t: LO }], [1100, { t: HI }], [700, { t: 3.4745 }]], keo: { ten: 'Kéo để dời đầu thanh', k: 't', min: LO, max: HI, buoc: .0005, so: p => `<span>{s:${p.t.toFixed(4)} m}</span>` } }] };
/* hình 1.2: làm tròn rồi xét trường hợp lệch nhiều nhất */
const G = may(1), tron = { so: '1.2', chuThich: 'Số trên bản vẽ và đầu thật của thanh.', khung: [0, 0, 600, 236], p0: { r: A, h: 0, t: 3.4745, x: 0 }, ve(b, p) { b.s += '<g transform="translate(0 44)">'; thanh(b, G, { toi: p.t }); doan(b, G); thuoc(b, G, 1); b.duong(`M${f(G(p.t))} ${Y - 46}V${Y}`, { c: 's', w: 4 });
    nhan(b, G, LO); nhan(b, G, A, 0, { c: 'm' }); b.duong(`M${f(G(A))} ${Y - 56}V${Y + 20}`, { c: 'm', w: 2.5 }); b.duong(`M${f(G(p.r))} ${Y - 56}V${Y + 20}`, { c: 'v', w: 3, o: p.h }); b.chu(G(TRON), Y + 42, '3.48', { a: 'giua', c: 'v', o: p.r > 3.4795 ? 1 : 0 });
    if (p.r > A + .0003) mui(b, G, A, p.r, 56, p.r > 3.4799 ? '0.004' : '', 'e'); if (p.x > .01) { mui(b, G, A, LO, 56, '0.003', 'e', p.x); mui(b, G, TRON, p.t, 4, p.t < LO + 1e-5 ? '0.007' : '', 'e', p.x); } b.s += '</g>'; },
  canh: [{ ten: 'Làm tròn số đo', chu: 'Chỉ vì làm tròn, số 3.48 ghi trên bản vẽ đã lệch 0.004 m so với số đo.', buoc: [[300, { h: 1 }], [1500, { r: TRON }]] },
    { ten: 'Trường hợp lệch nhiều nhất', chu: 'Ta không biết đầu thanh nằm bên trái hay bên phải vạch 3.476. Số 3.48 lệch nhiều nhất khi đầu thanh nằm ở 3.473 m, vì khi đó hai độ lệch 0.003 và 0.004 cộng lại.', buoc: [[1500, { t: LO }], [700, { x: 1 }]] }] };
/* hình 1.3: cùng sai số trên thanh dài và thanh ngắn */
const ti = { so: '1.3', chuThich: 'Cùng lệch 0.007 m trên thanh thép và trên bu lông.', khung: [0, 0, 600, 230], p0: {}, ve(b) { const q = (x, y, w, e, t, s) => { b.hcn(x, y, w, 40).hcn(x + w - e, y, e, 40, { f: 'e', c: 'none' }).chu(x, y - 12, t).chu(590, y - 12, s, { a: 'phai', c: 'e' }); }; q(10, 44, 580, 2, 'Thanh thép dài 3.48 m', '0.007 m, khoảng 0.2%'); q(10, 158, 580, 145, 'Bu lông dài 0.028 m', '0.007 m, 25%'); } };
/* chỗ dễ nhầm */
const nham = sai => b => { const X = v => 40 + (v - LO) / .007 * 250, y = 96, c = sai ? 'sai' : 'e', t = LO; b.hcn(-10, y - 36, X(t) + 10, 36).hcn(X(LO), y - 36, X(HI) - X(LO), 36, { f: 'st', c: 'none', o: .8 }).duong(`M0 ${y}H340`, { c: 'ink', w: 2 }).duong(`M${f(X(t))} ${y - 36}V${y}`, { c: 's', w: 4 });
  b.duong(`M${f(X(A))} ${y - 42}v56`, { c: 'm', w: 2.5 }).duong(`M${f(X(TRON))} ${y - 42}v56`, { c: 'v', w: 3 }); b.chu(X(LO), y + 36, '3.473', { a: 'giua' }).chu(X(A), y + 36, '3.476', { a: 'giua', c: 'm' }).chu(X(TRON), y + 36, '3.48', { a: 'giua', c: 'v' }); mui(b, X, TRON, sai ? A : LO, 34, sai ? '0.004' : '0.007', c); };
HK.bai['mt1009-c1-b1'] = { mon: 'mt1009', ten: 'Làm tròn một số đo thì sai số tăng bao nhiêu', phut: 6, moi: ['số gần đúng', 'sai số tuyệt đối', 'sai số tương đối'], khoi: [
  'Người ta đo một thanh thép được 3.476 m, nhưng trên bản vẽ chỉ ghi 3.48 m. So với chiều dài thật của thanh, số trên bản vẽ có thể lệch tới bao nhiêu?', { hinh: thu },
  'Ta không biết chiều dài thật, chỉ biết số đo {m:*a*} = 3.476 gần bằng chiều dài đó, nên gọi *a* là **số gần đúng**. Khoảng cách lớn nhất có thể có từ *a* tới số thật gọi là **sai số tuyệt đối** của *a*, ký hiệu là {e:*Δ*_{a}}. Ở đây {e:*Δ*_{a}} = 0.003 m.',
  { h: 'Làm tròn thì sai số tăng thêm' }, { hinh: tron },
  'Số đã làm tròn ký hiệu là {v:*a∗*}, ở đây {v:*a∗*} = 3.48. Sai số tuyệt đối của {v:*a∗*} gồm sai số có sẵn của số đo và phần lệch thêm do làm tròn:',
  { ct: '{e:*Δ*_{a∗}} = {e:*Δ*_{a}} + |{v:*a∗*} − {m:*a*}|', khi: ['*Δ*_{a}: sai số tuyệt đối của số đo *a*. |*a∗* − *a*|: phần lệch thêm do làm tròn.', 'Ta không biết số thật lớn hơn hay nhỏ hơn *a*, nên công thức lấy trường hợp lệch nhiều nhất.', 'Sai số luôn làm tròn lên, và chỉ làm tròn ở đáp số. Nếu làm tròn xuống thì độ lệch thật có thể lớn hơn con số đã ghi.'] },
  { h: 'Lệch 0.007 m là nhiều hay ít?' }, { hinh: ti },
  'Độ lệch 0.007 m rất nhỏ so với thanh thép, nhưng bằng một phần tư chiều dài của bu lông. Vì vậy ta chia sai số tuyệt đối cho độ lớn của số đo. Tỉ số này gọi là **sai số tương đối**, ký hiệu là {e:*δ*_{a}}, thường viết theo phần trăm:',
  { ct: '{e:*δ*_{a}} = [[{e:*Δ*_{a}}||*a*|]]', khi: ['Với số *a∗* thì lấy *Δ*_{a∗} chia cho |*a∗*|.', 'Đề cho sẵn *δ*_{a} thì đổi phần trăm ra số thập phân, rồi tính *Δ*_{a} = *δ*_{a} · |*a*|.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Một thanh thép đo được *a* = 3.476 m với sai số tuyệt đối 0.003 m. Làm tròn *a* tới 2 chữ số sau dấu chấm được *a∗*. Tính sai số tuyệt đối và sai số tương đối của *a∗*.',
  { mau: [['Làm tròn số đo', '*a∗* = 3.48, |*a∗* − *a*| = |3.48 − 3.476| = 0.004', 'Chữ số bị bỏ là 6 nên chữ số đứng trước tăng thêm 1.'],
    ['Cộng hai phần sai số', '*Δ*_{a∗} = 0.003 + 0.004 = 0.007', 'Đề cho *Δ*_{a} = 0.003.'],
    ['Tính sai số tương đối', '*δ*_{a∗} = [[0.007|3.48]] ≈ 0.002012 = 0.2012%', 'Phép chia ra 0.0020114…, làm tròn lên. Mẫu số là *a∗* vì đang xét số đã làm tròn.']] },
  { h: 'Chỗ dễ nhầm' }, 'Số 3.48 trên bản vẽ lệch nhiều nhất bao nhiêu?', { doi: [{ khung: [0, -10, 340, 154], hinh: nham(0), t: 'Đầu thanh có thể nằm ở 3.473 m, nên số 3.48 lệch tới 0.007 m.' }, { khung: [0, -10, 340, 154], hinh: nham(1), t: 'Cách này chỉ tính phần lệch do làm tròn, tức là coi 3.476 là chiều dài thật. Nhưng số đo cũng có sai số.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c1-b1' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c1', ct: '*Δ*_{a∗} = *Δ*_{a} + |*a∗* − *a*|', khi: ['Sai số tuyệt đối sau khi làm tròn *a* thành *a∗*, làm tròn lên. *Δ*_{a}: sai số tuyệt đối của *a*.', 'Dùng khi không biết số thật nằm bên nào của *a*.'] },
  { mon: 'mt1009', chuong: 'c1', ct: '*δ*_{a} = [[*Δ*_{a}||*a*|]]', khi: ['Sai số tương đối của số gần đúng *a*, thường viết theo phần trăm.', 'Biết *δ*_{a} thì *Δ*_{a} = *δ*_{a} · |*a*|.'] });
})();
