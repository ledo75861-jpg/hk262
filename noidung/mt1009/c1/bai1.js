(() => {
const f = HK.f;
/* ba người bấm giờ một người chạy. Trên vạch ngang, vị trí của người chạy cũng là thời điểm đang xét. T chỉ dùng để vẽ, không ghi lên hình */
const A = 13.46, LO = 13.31, HI = 13.61, TRON = 13.5, T = 13.43, BAM = [13.39, A, 13.58], Y = 236, X = v => 300 + (v - A) * 1300;
const dongHo = (b, x, y, t, o = 1, c = 'ink') => b.duong(`M${x} ${y - 42}v-12M${x - 9} ${y - 55}h18M${x + 30} ${y - 32}l7 -7`, { c: 'ink', w: 4, o }).tron(x, y, 42, { f: 'vat', c: 'ink', w: 2, o }).chu(x, y + 8, t, { a: 'giua', c, o });
const nguoi = (b, x, t, o = 1) => { const g = Math.cos((t - 13.62) * 44), q = (u, v) => `${f(x + u)} ${f(Y + v)}`;
  b.duong(`M${q(0, -62)}L${q(-8, -34)}L${q(-8 + 15 * g, -18)}L${q(-16 + 18 * g, -2)}M${q(-8, -34)}L${q(-8 - 15 * g, -18)}L${q(-16 - 18 * g, -2)}M${q(-1, -57)}L${q(-3 - 13 * g, -45)}L${q(8 - 13 * g, -38)}M${q(-1, -57)}L${q(-3 + 13 * g, -45)}L${q(8 + 13 * g, -38)}`, { c: 'ink', w: 5, o }).tron(x + 3, Y - 73, 9, { f: 'vat', c: 'ink', w: 2, o }); };
const truc = (b, o = 1) => b.duong(`M0 ${Y}H596`, { c: 'ink', w: 2 }).chu(596, Y + 62, 'thời gian (giây)', { a: 'phai', o });
const vach = (b, v, c, h = 30, o = 1, w = 3) => b.duong(`M${f(X(v))} ${Y - h}V${Y + 10}`, { c, w, o });
const so = (b, v, t, o = {}) => b.chu(X(v) + (o.dx || 0), Y + 34, t, { a: 'giua', ...o });
const dich = (b, t, o = 1) => b.duong(`M${f(X(t))} ${Y - 112}V${Y}`, { c: 's', w: 4, o });
const toi = (b, t, dx, o) => b.chu(X(t) + dx, Y - 98, 'lúc tới đích', { a: dx < 0 ? 'phai' : 0, c: 's', o });
const mui = (b, u, v, y, t, o = 1, c = 'e') => b.duong(`M${f(X(u))} ${y - 10}v20M${f(X(v))} ${y - 10}v20`, { c: 'mut', w: 1.2, o }).ten(X(u), y, X(v), y, c, 4, 13, o).chu((X(u) + X(v)) / 2, y - 14, t, { a: 'giua', c, o });
const doan = (b, o = 1) => b.hcn(X(LO), Y - 22, X(HI) - X(LO), 22, { f: 'st', c: 'none', o });
/* hình 1.1: ba người bấm, rồi chỉ còn một đồng hồ */
const chay = { so: '1.1', chuThich: 'Ba người cùng bấm giờ một người chạy.', khung: [0, 0, 600, 306], p0: { t: 13.255, z: 0, d: T }, ve(b, p) { const o = 1 - p.z;
    if (p.z > 0) doan(b, p.z); BAM.forEach((v, i) => { const q = i === 1 ? 1 : o; if (q <= 0) return; const x = [110, 300, 490][i], xong = p.t >= v; dongHo(b, x, 62, Math.min(v, p.t).toFixed(2), q, xong ? 'm' : 'ink'); if (xong) { b.duong(`M${x} 108L${f(X(v))} ${Y - 92}V${Y + 10}`, { c: 'm', w: i === 1 ? 2.5 : 1.8, o: q }); } });
    truc(b, p.z); dich(b, p.d); if (o > 0) b.chu(X(T) - 10, Y + 34, 'vạch đích', { a: 'giua', c: 's', o }); if (o > 0) nguoi(b, X(p.t), p.t, o);
    if (p.z > 0) { toi(b, p.d, p.d < A ? -8 : 8, p.z); so(b, A, '13.46', { c: 'm', o: p.z }); so(b, LO, '13.31', { o: p.z }); so(b, HI, '13.61', { o: p.z }); mui(b, A, LO, Y - 50, '0.15', p.z); mui(b, A, HI, Y - 50, '0.15', p.z); } },
  canh: [{ ten: 'Ba đồng hồ, ba con số', chu: 'Không ai bấm đúng lúc người chạy tới đích. Người thì bấm khi bạn ấy chưa tới vạch, người thì bấm khi bạn ấy đã qua.', buoc: [[3600, { t: 13.62 }]] },
    { ten: 'Khi chỉ có một đồng hồ', chu: 'Người giữ đồng hồ này bấm lệch nhiều nhất 0.15 giây, nhưng ta không biết là sớm hay trễ. Vậy người chạy tới đích vào một lúc nào đó từ 13.31 tới 13.61 giây.', buoc: [[1000, { z: 1 }], [700, { d: LO }], [1100, { d: HI }], [700, { d: T }]], keo: { ten: 'Kéo để đổi lúc tới đích', k: 'd', min: LO, max: HI, buoc: .005, so: p => `<span>{s:${p.d.toFixed(3)} giây}</span>` } }] };
/* hình 1.2: làm tròn rồi xét trường hợp lệch nhiều nhất */
const tron = { so: '1.2', chuThich: 'Số trên phiếu và lúc người chạy tới đích.', khung: [0, 0, 600, 306], p0: { r: A, h: 0, d: T, x: 0 }, ve(b, p) { dongHo(b, 110, 62, '13.46', 1, 'm'); b.hcn(350, 22, 200, 74, { f: 'panel', c: 'ink', w: 2, o: p.h }).chu(450, 50, 'Phiếu ghi', { a: 'giua', o: p.h }).chu(450, 80, '13.5 giây', { a: 'giua', c: 'v', o: p.h });
    if (p.h > 0) b.ten(170, 62, 170 + 166 * p.h, 62, 'ink', 2, 12, p.h).chu(253, 48, 'làm tròn', { a: 'giua', o: p.h }); doan(b); truc(b); dich(b, p.d); toi(b, p.d, -8, 1 - p.x); vach(b, A, 'm', 60); so(b, A, '13.46', { c: 'm', dx: -14 }); so(b, LO, '13.31'); so(b, HI, '13.61');
    if (p.h > 0) { vach(b, p.r, 'v', 110, p.h); so(b, TRON, '13.5', { c: 'v', dx: 16, o: p.r > TRON - .004 ? 1 : 0 }); }
    if (p.r > A + .01) mui(b, A, p.r, Y - 46, p.r > TRON - 1e-4 ? '0.04' : ''); if (p.x > 0) { mui(b, A, LO, Y - 46, '0.15', p.x); mui(b, TRON, p.d, Y - 98, '0.19', p.x); } },
  canh: [{ ten: 'Làm tròn số đo', chu: 'Chỉ riêng việc làm tròn đã làm số trên phiếu lệch 0.04 giây so với đồng hồ.', buoc: [[700, { h: 1 }], [1300, { r: TRON }]] },
    { ten: 'Trường hợp lệch nhiều nhất', chu: 'Nếu người chạy tới đích lúc 13.31 giây thì người bấm đã trễ 0.15 giây, và việc làm tròn đẩy con số đi xa thêm 0.04 giây.', buoc: [[1300, { d: LO }], [800, { x: 1 }]] }] };
/* hình 1.3: cùng độ lệch trên hai khoảng thời gian dài ngắn khác nhau */
const ti = { so: '1.3', chuThich: 'Cùng lệch 0.19 giây trong hai lần đo.', khung: [0, 0, 600, 218], p0: {}, ve(b) { const q = (y, e, t, s) => { b.hcn(10, y, 580, 36).hcn(590 - e, y, e, 36, { f: 'e', c: 'none' }).chu(10, y - 12, t).chu(590, y - 12, s, { a: 'phai', c: 'e' }); }; q(44, 8, 'Chạy 100 m: 13.5 giây', 'lệch khoảng 1.4%'); q(156, 275.5, 'Viên bi rơi từ mặt bàn: 0.4 giây', 'lệch 47.5%'); } };
/* chỗ dễ nhầm */
const nham = sai => b => { const x = v => 50 + (v - LO) / .19 * 250, y = 100; b.hcn(x(LO), y - 22, 290, 22, { f: 'st', c: 'none' }).duong(`M0 ${y}H340`, { c: 'ink', w: 2 }).duong(`M${f(x(LO))} ${y - 60}V${y}`, { c: 's', w: 4 }).duong(`M${f(x(A))} ${y - 60}V${y + 10}`, { c: 'm', w: 2.5 }).duong(`M${f(x(TRON))} ${y - 60}V${y + 10}`, { c: 'v', w: 3 });
  b.chu(x(LO), y + 34, '13.31', { a: 'giua' }).chu(x(A) - 14, y + 34, '13.46', { a: 'giua', c: 'm' }).chu(x(TRON) + 8, y + 34, '13.5', { a: 'giua', c: 'v' }); const u = x(sai ? A : LO), c = sai ? 'sai' : 'e'; b.ten(x(TRON), y - 46, u, y - 46, c, 4, 13).chu((x(TRON) + u) / 2, y - 66, sai ? '0.04' : '0.19', { a: 'giua', c }); };
HK.bai['mt1009-c1-b1'] = { mon: 'mt1009', ten: 'Số đã làm tròn lệch nhiều nhất bao nhiêu', phut: 6, moi: ['số gần đúng', 'sai số tuyệt đối', 'sai số tương đối'], khoi: [
  'Ba người cùng bấm giờ một bạn chạy 100 m mà ba đồng hồ hiện ba số khác nhau. Nếu lấy một con số, làm tròn rồi ghi vào phiếu thì số trên phiếu có thể lệch thời gian thật bao nhiêu?', { hinh: chay },
  'Người này từng bấm thử nhiều lần cùng lúc với máy đo tự động, lệch nhiều nhất là 0.15 giây.',
  'Ta không biết thời gian thật, chỉ có {m:*a*} = 13.46 gần bằng số đó, nên *a* gọi là **số gần đúng**. Độ lệch lớn nhất có thể có giữa *a* và số thật gọi là **sai số tuyệt đối** của *a*, ký hiệu là {e:*Δ*_{a}}. Ở đây {e:*Δ*_{a}} = 0.15 giây.',
  { h: 'Làm tròn thì sai số tăng thêm' }, { hinh: tron },
  'Số đã làm tròn ký hiệu là {v:*a∗*}, ở đây {v:*a∗*} = 13.5. Sai số tuyệt đối của {v:*a∗*} gồm sai số có sẵn của số đo và phần lệch thêm do làm tròn:',
  { ct: '{e:*Δ*_{a∗}} = {e:*Δ*_{a}} + |{v:*a∗*} − {m:*a*}|', khi: ['*Δ*_{a}: sai số tuyệt đối của số đo *a*. |*a∗* − *a*|: phần lệch thêm do làm tròn.', 'Không biết số thật nằm bên nào của *a*, nên lấy trường hợp lệch nhiều nhất.', 'Sai số luôn làm tròn lên, vì làm tròn xuống thì độ lệch thật có thể lớn hơn con số đã ghi. Khi tính tiếp thì dùng số chưa làm tròn.'] },
  { h: 'Lệch 0.19 giây là nhiều hay ít?' }, { hinh: ti },
  'Nếu đo thời gian rơi của viên bi cũng lệch 0.19 giây thì độ lệch bằng gần nửa số đo. Vì vậy ta chia sai số tuyệt đối cho độ lớn của số đang xét. Tỉ số này gọi là **sai số tương đối**, ký hiệu là {e:*δ*_{a}}, thường viết theo phần trăm:',
  { ct: '{e:*δ*_{a}} = [[{e:*Δ*_{a}}||*a*|]]', khi: ['Với số *a∗* thì lấy *Δ*_{a∗} chia cho |*a∗*|.', 'Đề cho sẵn *δ*_{a} thì đổi phần trăm ra số thập phân, rồi tính *Δ*_{a} = *δ*_{a} · |*a*|.'] }, { moc: 1 },
  { h: 'Bài mẫu' }, 'Một lần chạy bấm giờ được *a* = 13.46 giây với sai số tuyệt đối 0.15 giây. Làm tròn *a* tới 1 chữ số sau dấu chấm được *a∗*. Tính sai số tuyệt đối và sai số tương đối của *a∗*.',
  { mau: [['Làm tròn số đo', '*a∗* = 13.5, |*a∗* − *a*| = |13.5 − 13.46| = 0.04', 'Chữ số bị bỏ là 6 nên làm tròn lên.'],
    ['Cộng hai phần sai số', '*Δ*_{a∗} = 0.15 + 0.04 = 0.19', 'Lấy trường hợp lệch nhiều nhất.'],
    ['Tính sai số tương đối', '*δ*_{a∗} = [[0.19|13.5]] ≈ 0.014075 = 1.4075%', 'Phép chia ra 0.01407407…, làm tròn lên. Mẫu số là *a∗* vì đang xét số đã làm tròn.']] },
  { h: 'Chỗ dễ nhầm' }, 'Số 13.5 trên phiếu lệch nhiều nhất bao nhiêu?', { doi: [{ khung: [0, 6, 340, 142], hinh: nham(0), t: 'Người chạy có thể đã tới đích lúc 13.31 giây, nên số 13.5 lệch tới 0.19 giây.' }, { khung: [0, 6, 340, 142], hinh: nham(1), t: 'Cách này chỉ tính phần lệch do làm tròn, tức là coi 13.46 là thời gian thật.' }] },
  { h: 'Luyện tập' }, { cau: 'mt-c1-b1' }
] };
HK.so.push({ mon: 'mt1009', chuong: 'c1', ct: '*Δ*_{a∗} = *Δ*_{a} + |*a∗* − *a*|', khi: ['Sai số tuyệt đối sau khi làm tròn *a* thành *a∗*, làm tròn lên. *Δ*_{a}: sai số tuyệt đối của *a*.', 'Dùng khi không biết số thật nằm bên nào của *a*.'] },
  { mon: 'mt1009', chuong: 'c1', ct: '*δ*_{a} = [[*Δ*_{a}||*a*|]]', khi: ['Sai số tương đối của số gần đúng *a*, thường viết theo phần trăm.', 'Biết *δ*_{a} thì *Δ*_{a} = *δ*_{a} · |*a*|.'] });
})();
