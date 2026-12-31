/* Khung web: lưu tiến độ, điều hướng, trang chủ, trang môn, trang bài */
(() => {
const md = HK.md, KHOA = 'hk262', MOC = [2, 10, 25], NGAY = 864e5, THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
/* bai, cau, sai, lich, nen: có từ đầu. Các mục thêm sau: tiep (bộ số cho lần sau), dang (bài đang làm dở), on (ngày gặp lại cả bài), nay (các bài đã nhắc hôm nay).
   Tiến độ lưu từ trước không có các mục thêm sau, nên lấy giá trị trống. */
const TRONG = () => ({ bai: {}, cau: {}, sai: {}, lich: [], nen: '', tiep: {}, dang: {}, on: {}, nay: {} }), MOI_NGAY = 5;
let S = TRONG();
try { S = { ...S, ...JSON.parse(localStorage.getItem(KHOA) || '{}') }; } catch {}
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(S)); } catch {} };
const homNay = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };
HK.S = () => S;
/* bo: bộ số vừa dùng, để lần gặp lại luôn lấy bộ khác */
HK.sai = (id, b, bo = 0) => { S.sai[`${id}/${b}`] = { nac: 0, hen: homNay() + MOC[0] * NGAY, bo }; luu(); };
HK.dung = (id, b, bo = 0) => { const k = `${id}/${b}`, x = S.sai[k]; if (!x || x.hen > Date.now()) return; if (x.nac + 1 >= MOC.length) delete S.sai[k]; else S.sai[k] = { nac: x.nac + 1, hen: homNay() + MOC[x.nac + 1] * NGAY, bo }; luu(); };
/* bấm “Mình chưa biết làm”: hẹn gặp lại như bước sai, cb đánh dấu đây không phải là làm sai */
HK.chuaBiet = (id, b, bo = 0) => { const k = `${id}/${b}`, x = S.sai[k]; S.sai[k] = { nac: 0, hen: homNay() + MOC[0] * NGAY, bo, ...(x && !x.cb ? {} : { cb: 1 }) }; luu(); };
const khoaCua = id => Object.keys(S.sai).filter(k => k.startsWith(id + '/'));
/* đúng đáp số cuối ngay lần đầu thì mọi bước tới hạn của bài đó coi như đúng */
HK.dungCa = (id, bo) => khoaCua(id).forEach(k => HK.dung(id, k.split('/')[1], bo));
/* bộ số cho lần mở tới. Tiến độ cũ chưa có mục tiep thì lấy bộ ngay sau bộ đã làm */
HK.boKe = id => S.tiep[id] ?? (khoaCua(id).length ? Math.max(...khoaCua(id).map(k => S.sai[k].bo || 0)) + 1 : S.cau[id]?.lan ? 1 : 0);
HK.luuDang = (id, t) => { S.dang[id] = { ...t }; luu(); };
/* làm xong một bài tính. o.hen: bài này có hẹn gặp lại cả bài, kể cả khi làm đúng */
HK.xongBai = (id, o) => {
  const dau = !S.cau[id]?.lan, x = S.on[id]; S.tiep[id] = o.bo + 1; delete S.dang[id];
  if (o.hen) {
    if (!o.dung) { if (o.coBuoc) delete S.on[id]; else S.on[id] = { nac: 0, hen: homNay() + MOC[0] * NGAY }; }
    else if (x ? x.hen <= Date.now() : dau && !khoaCua(id).length) { const n = x ? x.nac + 1 : 1; if (n >= MOC.length) delete S.on[id]; else S.on[id] = { nac: n, hen: homNay() + MOC[n] * NGAY }; }
  }
  HK.ghiCau(id, o.dung);
};
const ngay = h => { const d = new Date(h); return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`; };
/* ngày gặp lại gần nhất của một câu, dạng “sau 2 ngày (02/01)” */
HK.ngayGap = id => { const h = [...khoaCua(id).map(k => S.sai[k].hen), ...(S.on[id] ? [S.on[id].hen] : [])].filter(x => x > Date.now()); if (!h.length) return ''; const m = Math.min(...h); return `sau ${Math.round((m - homNay()) / NGAY)} ngày (${ngay(m)})`; };
HK.ghiCau = (id, d) => { const c = S.cau[id] || { lan: 0, dung: 0 }; c.lan++; if (d) c.dung++; S.cau[id] = c; luu(); };
const $ = document.getElementById('trang'), theo = id => HK.mon.find(m => m.id === id), baiCua = m => m.chuong.flatMap(c => c.bai || []);
const nen = () => { document.documentElement.dataset.nen = S.nen || (document.documentElement.dataset.theme === 'dark' ? 'toi' : 'sang'); document.getElementById('nen').textContent = document.documentElement.dataset.nen === 'toi' ? 'Nền sáng' : 'Nền tối'; };
document.getElementById('nen').onclick = () => { S.nen = document.documentElement.dataset.nen === 'toi' ? 'sang' : 'toi'; luu(); nen(); };
/* mọi lần gặp lại: b là thứ tự bước, không có b là gặp lại cả bài */
const moiHen = () => [...Object.entries(S.sai).map(([k, x]) => ({ id: k.split('/')[0], b: +k.split('/')[1], ...x })), ...Object.entries(S.on).map(([id, x]) => ({ id, ...x }))].filter(x => HK.cau[x.id]);
/* mỗi ngày nhắc tối đa MOI_NGAY bài: bước từng sai trước, rồi tới bài hẹn sớm hơn. Bài đã nhắc hôm nay làm xong rồi vẫn tính vào số đó */
const toiHan = () => {
  const han = moiHen().filter(x => x.hen <= Date.now()).sort((a, b) => (a.b === undefined) - (b.b === undefined) || a.hen - b.hen).map(x => x.id).filter((x, i, a) => a.indexOf(x) === i);
  const nay = S.nay.ngay === homNay() ? S.nay.ds : [], ds = [...nay, ...han.filter(x => !nay.includes(x))].slice(0, MOI_NGAY);
  if (S.nay.ngay !== homNay() || ds.length !== nay.length) { S.nay = { ngay: homNay(), ds }; luu(); }
  return ds.filter(x => han.includes(x));
};
const the = (t, html, cls) => { const e = document.createElement(t); if (cls) e.className = cls; e.innerHTML = html; return e; };
const cho = (ma, ten) => { document.getElementById('cho').innerHTML = ten ? `<a href="#${ma}">${ten}</a>` : ''; };
/* ---------- trang chủ ---------- */
const buoiKe = () => { const n = new Date(), t = (n.getDay() + 6) % 7, p = n.getHours() * 60 + n.getMinutes(); return S.lich.map(l => { const [h, m] = l.gio.split(':').map(Number), g = h * 60 + m; let c = (l.thu - t) * 1440 + g - p; return { ...l, toi: c > 0 ? c : c + 10080, qua: c <= 0 ? -c : 10080 - c }; }); };
const luc = c => c < 1440 && new Date().getHours() * 60 + new Date().getMinutes() + c < 1440 ? 'hôm nay' : c < 2880 && new Date().getHours() * 60 + new Date().getMinutes() + c < 2880 ? 'ngày mai' : '';
function tuan(svg) {
  const W = innerWidth < 700 ? 520 : 1200, H = 300, A = 46, B = W - 46, s = (B - A) / 7, X = d => A + (d + .5) * s, b = new HK.But(), Y = 176, L = B - A;
  const loads = S.lich.map(l => ({ ...l, x: X(l.thu) })), dv = (x, c) => { const a = c - A, r = B - c; x -= A; return x <= a ? r * x * (L * L - r * r - x * x) : a * (L - x) * (2 * L * x - x * x - a * a); }, mg = (x, c) => x <= c ? (x - A) * (B - c) / L : (B - x) * (c - A) / L;
  const c0 = dv((A + B) / 2, (A + B) / 2), v = x => loads.reduce((t, l) => t + dv(x, l.x) / c0, 0), M = x => loads.reduce((t, l) => t + mg(x, l.x), 0); let vm = 0, mm = 0; for (let i = 0; i <= 60; i++) { const x = A + L * i / 60; vm = Math.max(vm, v(x)); mm = Math.max(mm, M(x)); }
  const k = vm ? Math.min(13, 48 / vm) : 0, y = x => Y + k * v(x), day = W > 600 ? 22 : 20, N = 70, up = [], dn = []; for (let i = 0; i <= N; i++) { const x = A + L * i / N; up.push(`${HK.f(x)} ${HK.f(y(x) - day / 2)}`); dn.unshift(`${HK.f(x)} ${HK.f(y(x) + day / 2)}`); }
  const d = 'M' + up.join('L') + 'L' + dn.join('L') + 'Z', g = Array.from({ length: 29 }, (_, i) => `<stop offset="${i / 28}" stop-color="var(--m)" stop-opacity="${mm ? HK.f(M(A + L * i / 28) / mm * 72) / 100 : 0}"/>`).join('');
  b.s += `<defs><linearGradient id="g-tuan" gradientUnits="userSpaceOnUse" x1="${A}" x2="${B}">${g}</linearGradient></defs>`;
  b.duong(d, { f: loads.length ? 'mt' : 'vat' }).duong(d, { f: 'url(#g-tuan)' }).duong(d, { c: 'ink' });
  const yb = Y + day / 2; b.duong(`M${A} ${yb}l-15 26h30Z`, { f: 'bg', c: 'ink' }).hcn(A - 25, yb + 26, 50, 10, { c: 'none' }).duong(`M${A - 25} ${yb + 26}h50`, { c: 'ink' }).tron(B, yb + 13, 12, { f: 'bg' }).hcn(B - 25, yb + 26, 50, 10, { c: 'none' }).duong(`M${B - 25} ${yb + 26}h50`, { c: 'ink' });
  const t = (new Date().getDay() + 6) % 7;
  for (let i = 0; i < 7; i++) { const l = loads.filter(q => q.thu === i).sort((a, c) => a.gio < c.gio ? -1 : 1), x = X(i); l.forEach((q, j) => { const xx = x + (j - (l.length - 1) / 2) * 30, yt = y(xx) - day / 2 - 2; b.ten(xx, yt - 62, xx, yt, 'p', 4.5, 18); }); const yt = y(x) - day / 2 - 74 - (l.length - 1) * 24; l.forEach((q, j) => b.chu(x, yt + j * 24, theo(q.mon).ma + (W > 600 ? ' ' + q.gio : ''), { a: 'giua', c: 'p', co: W > 600 ? 1 : .74 })); b.chu(x, 268, W > 600 ? THU[i] : i === 6 ? 'CN' : 'T' + (i + 2), { a: 'giua', c: i === t ? 'ink' : 'mut', dam: i === t }); if (i === t) b.chu(x, 292, 'Hôm nay', { a: 'giua', co: .82 }); }
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = b.s;
}
const baiKe = (m, k) => { const ds = baiCua(m); return k === 'truoc' ? ds.find(b => !S.bai[b]) : ds.find(b => S.bai[b] === 'doc') || ds.find(b => S.bai[b] !== 'xong'); };
/* chương đã học xong mọi bài mà trang luyện tập còn câu chưa làm lần nào, và bài b nằm ở chương sau */
const canLuyen = (m, b) => m.chuong.find((c, i) => c.luyen && c.bai.every(x => S.bai[x] === 'xong') && c.luyen.some(q => !S.cau[q]?.lan) && !(b && m.chuong.findIndex(x => x.bai?.includes(b)) <= i));
function trangChu() {
  cho(); const kes = buoiKe(), sap = [...kes].sort((a, b) => a.toi - b.toi)[0], vua = [...kes].filter(x => x.qua < 4320).sort((a, b) => a.qua - b.qua)[0], han = toiHan();
  const nhieu = [0, 1, 2, 3, 4, 5, 6].map(d => S.lich.filter(l => l.thu === d).length), dinh = Math.max(...nhieu);
  $.className = 'rong bai';
  $.append(the('section', `<h1>${S.lich.length ? (dinh > 1 && nhieu.filter(x => x === dinh).length === 1 ? `Tuần này nặng nhất ở ${THU[nhieu.indexOf(dinh)].toLowerCase()}` : 'Tuần học của bạn') : 'Tuần này chưa có buổi học nào'}</h1><svg class="tuan" role="img" aria-label="Các buổi học trong tuần vẽ thành lực ấn lên một cây dầm"></svg><p class="phu">${S.lich.length ? 'Mỗi buổi học là một lực ấn lên cây dầm. Tuần càng nhiều buổi thì dầm càng cong. <a href="#lich">Sửa thời khóa biểu</a>' : 'Nhập thời khóa biểu thì mỗi buổi học thành một lực ấn lên cây dầm này, và web biết nhắc bạn đọc trước bài nào.'}</p>${S.lich.length ? '' : '<div><a class="nut chinh" href="#lich">Nhập thời khóa biểu</a></div>'}`));
  const viec = []; const dong = (h, t, a) => viec.push(`<div><h3>${h}</h3><p>${t}</p>${a || ''}</div>`);
  /* nhắc luyện tập trước, sang chương sau vẫn là nút phụ. Mỗi chương nhắc một lần */
  const daNhac = [], nhac = (h, m, b, mo = '') => { const c = canLuyen(m, b); if (!c) return false; const k = m.id + c.id, so = m.chuong.indexOf(c) + 1, con = c.luyen.filter(q => !S.cau[q]?.lan).length; if (!daNhac.includes(k)) { daNhac.push(k); dong(h, `${mo || m.ten + '. '}Bạn đã học xong các bài của chương ${so}, còn ${con}/${c.luyen.length} câu luyện tập chưa làm. Bạn làm luyện tập trước, rồi sang chương sau.`, `<div class="hang"><a class="nut chinh" href="#${m.id}-${c.id}-luyen">Luyện tập chương ${so}</a>${sangChuong(m, c, b)}</div>`); } return true; };
  if (sap) { const m = theo(sap.mon), b = baiKe(m, 'truoc'), khi = `${m.ten}, ${luc(sap.toi) || THU[sap.thu].toLowerCase()} lúc ${sap.gio}. `; if (!nhac('Buổi học sắp tới', m, b, khi)) dong('Buổi học sắp tới', `${khi}${b ? `Đọc trước phần mở đầu của bài “${md(HK.bai[b].ten)}”, khoảng ${HK.bai[b].phut} phút.` : baiCua(m).length ? 'Bạn đã đọc trước hết các bài đang có.' : 'Môn này chưa có bài trên web.'}`, b ? `<a class="nut chinh" href="#${b}">Đọc trước</a>` : ''); }
  if (vua) { const m = theo(vua.mon), b = baiKe(m, 'sau'); if (b && !(S.bai[b] !== 'doc' && nhac('Vừa học xong', m, b))) dong('Vừa học xong', `${m.ten}. Đọc trọn bài “${md(HK.bai[b].ten)}” khi còn nhớ, rồi làm bài tập.`, `<a class="nut" href="#${b}">Xem lại bài</a>`); }
  if (!sap) { const b = baiKe(HK.mon[0], 'truoc'); if (!nhac('Làm tiếp', HK.mon[0], b) && b) dong('Bắt đầu từ đây', `${HK.mon[0].ten}, bài “${md(HK.bai[b].ten)}”.`, `<a class="nut" href="#${b}">Mở bài</a>`); }
  const soHen = moiHen().length; dong('Ôn lại', han.length ? `Hôm nay có ${han.length} bài cần làm lại, với bộ số khác lần trước.` : soHen ? 'Hôm nay không có bài nào cần làm lại.' : 'Bước bạn làm sai hoặc chưa biết làm sẽ gặp lại sau 2, 10, rồi 25 ngày.', han.length ? '<a class="nut" href="#on-lai">Làm lại</a>' : soHen ? '<a class="nut" href="#on-lai">Xem ngày gặp lại</a>' : '');
  $.append(the('section', `<div class="viec">${viec.join('')}</div>`));
  $.append(the('section', `<h2>Năm môn học kỳ này</h2><div class="dong">${HK.mon.map(m => { const ds = baiCua(m), x = ds.filter(b => S.bai[b] === 'xong').length; return `<a href="#${m.id}"><span class="ma">${m.ma}</span><span class="ten">${m.ten}</span><span class="tt">${ds.length ? `${x}/${ds.length} bài đã xong` : 'Chưa có bài'}</span></a>`; }).join('')}</div>`));
  tuan($.querySelector('.tuan'));
}
/* ---------- môn, bài, luyện, sổ ---------- */
const NHAN = { doc: 'Đã đọc trước', xong: 'Đã học xong' };
function trangMon(m) {
  cho(); $.className = 'rong bai';
  $.append(the('section', `<h1>${m.ten}</h1><p>${md(m.gioi)}</p><p class="phu">${md(m.thi)}</p>${HK.so.some(s => s.mon === m.id) ? `<div><a class="nut" href="#${m.id}-so">Sổ công thức</a></div>` : ''}`));
  m.chuong.forEach((c, i) => $.append(the('section', `<h2>${m.chuong.length > 1 ? `Chương ${i + 1}. ` : ''}${c.ten}</h2>${c.bai ? `<div class="dong">${c.bai.map((b, j) => `<a href="#${b}"><span class="ma">Bài ${j + 1}</span><span class="ten">${md(HK.bai[b].ten)}</span><span class="tt">${NHAN[S.bai[b]] || ''}</span></a>`).join('')}${c.luyen ? `<a href="#${m.id}-${c.id}-luyen"><span class="ma">Luyện tập</span><span class="ten">${c.luyen.length} bài của cả chương</span><span class="tt">${c.luyen.filter(q => S.cau[q]?.dung).length}/${c.luyen.length} đã làm đúng</span></a>` : ''}</div>` : '<p class="phu">Chưa soạn.</p>'}`)));
}
const KHOI = {
  h: x => the('h2', md(x.h)), hinh: x => HK.hinh(x.hinh), ds: x => the('ol', x.ds.map(t => `<li>${md(t)}</li>`).join(''), 'y'),
  /* khung có từ hai công thức trở lên: mỗi công thức một dòng, các dấu bằng đầu tiên thẳng cột */
  ct: x => { const ds = HK.tach(x.ct), nh = ds.length > 1; return the('div', `<div>${nh ? ds.map(c => { const h = md(c), i = h.search(/[ \u00a0][=≈≤≥][ \u00a0]/); return `<span>${h.slice(0, i)}</span><span>${h.slice(i + 1)}</span>`; }).join('') : md(x.ct)}</div><ul>${x.khi.map(t => `<li>${md(t)}</li>`).join('')}</ul>`, nh ? 'ct nh' : 'ct'); },
  mau: x => { const e = the('div', x.mau.map((s, i) => `<div><span class="sb">${i + 1}</span><div><div>${md(s[0])}</div><div class="tinh">${HK.phep(s[1])}</div><div class="vi">${md(s[2])}</div></div></div>`).join(''), 'mau'); return e; },
  doi: x => { const e = the('div', '', 'doi'); [['d', 'Cách đúng', x.doi[0]], ['x', 'Cách hay nhầm', x.doi[1]]].forEach(([k, t, o]) => { const d = the('div', `<h3>${t}</h3>`, k); if (o.hinh) d.insertAdjacentHTML('beforeend', `<svg class="hinh" role="img" aria-label="${t}" viewBox="${o.khung.join(' ')}">${(b => (o.hinh(b), b.s))(new HK.But())}</svg>`); d.append(the('p', md(o.t))); e.append(d); }); return e; },
  them: x => { const e = the('details', `<summary>${md(x.them)}</summary><div></div>`); x.nd.forEach(k => e.lastElementChild.append(khoi(k))); return e; },
  cau: x => HK.oCau(x.cau, x.o)
};
const khoi = x => typeof x === 'string' ? the('p', md(x)) : KHOI[Object.keys(x).find(k => KHOI[k])](x);
/* b: bài cụ thể muốn mở, không có thì mở bài đầu của chương kế */
const sangChuong = (m, c, b) => { const i = m.chuong.findIndex((x, j) => b ? x.bai?.includes(b) : j > m.chuong.indexOf(c) && x.bai); return i < 0 ? '' : `<a class="nut" href="#${b || m.chuong[i].bai[0]}">Sang chương ${i + 1}</a>`; };
function trangBai(b, id) {
  const m = theo(b.mon), ds = baiCua(m), i = ds.indexOf(id), ch = m.chuong.find(c => c.bai?.includes(id)); cho(m.id, m.ten); $.className = 'bai'; let s = null;
  const cap = [], ghi = k => { if (k) S.bai[id] = k; else delete S.bai[id]; luu(); cap.forEach(v => v()); };
  const danh = (k, t, p) => { const e = the('div', `<p>${p}</p><div class="hang"><button type="button" class="nut"></button><button type="button" class="nut nho">Bỏ dấu</button></div>`, 'moc'), [n, x] = e.querySelectorAll('button'), v = () => { const d = S.bai[id] === k || (k === 'doc' && S.bai[id] === 'xong'); n.textContent = d ? NHAN[k] : t; n.disabled = d; x.hidden = S.bai[id] !== k; }; n.onclick = () => ghi(k); x.onclick = () => ghi(k === 'xong' ? 'doc' : ''); cap.push(v); v(); return e; };
  b.khoi.forEach((x, j) => { if (!s || x.h) { s = document.createElement('section'); $.append(s); if (!j) s.append(the('h1', md(b.ten))); } s.append(x.moc ? danh('doc', 'Đánh dấu đã đọc trước', 'Hết phần đọc trước buổi học. Phần dưới dành cho lúc học xong trên lớp.') : khoi(x)); });
  const c = the('section', ''); c.append(danh('xong', 'Đánh dấu đã học xong', 'Hết bài. Nội dung này theo đề cương, sẽ khớp lại ký hiệu khi có slide của lớp.')); const truoc = ds[i - 1] ? `<a class="nut" href="#${ds[i - 1]}">Bài trước</a>` : '';
  /* hết chương thì luyện tập trước, sang chương sau là nút phụ */
  c.append(the('div', truoc + (ch.luyen && id === ch.bai.at(-1) ? `<a class="nut chinh gian" href="#${m.id}-${ch.id}-luyen">Luyện tập cả chương</a>${sangChuong(m, ch)}` : ds[i + 1] ? `<a class="nut chinh gian" href="#${ds[i + 1]}">Bài tiếp: ${md(HK.bai[ds[i + 1]].ten)}</a>` : `<a class="nut chinh gian" href="#${m.id}">Danh sách bài</a>`), 'hang')); $.append(c);
}
function trangLuyen(m, c) { cho(m.id, m.ten); $.className = 'bai'; const xong = c.luyen.filter(q => S.cau[q]?.dung).length; $.append(the('section', `<h1>Luyện tập: ${c.ten[0].toLowerCase() + c.ten.slice(1)}</h1><p>${c.luyen.some(q => HK.cau[q].cuoi) ? 'Lần đầu, mỗi bài tính được giải theo từng bước. Từ lần thứ hai chỉ còn đề và ô đáp số cuối, bạn giải ra giấy như lúc đi thi rồi nhập đáp số.' : 'Làm sai một bước thì web dừng ở đúng bước đó, nói vì sao, rồi bạn làm tiếp.'}</p>${xong ? `<p class="phu">Bạn đã làm đúng ${xong}/${c.luyen.length} bài.</p>` : ''}`)); c.luyen.forEach(q => $.append(HK.oCau(q, { veBai: 1 }))); $.append(the('section', `<div class="hang"><a class="nut" href="#${m.id}">Danh sách bài</a>${sangChuong(m, c)}</div>`)); }
function trangSo(m) {
  cho(m.id, m.ten); $.className = 'bai'; const co = m.chuong.filter(c => HK.so.some(s => s.mon === m.id && s.chuong === c.id)), so = c => m.chuong.indexOf(c) + 1;
  const dau = the('section', `<h1>Sổ công thức</h1><p>Mỗi dòng ghi công thức, nghĩa từng ký hiệu và lúc nào thì dùng.</p>${co.length > 1 ? `<div class="hang">${co.map(c => `<button type="button" class="nut nho" data-c="${so(c)}">Chương ${so(c)}</button>`).join('')}</div>` : ''}`); $.append(dau);
  co.forEach(c => { const e = the('section', `<h2>Chương ${so(c)}. ${c.ten}</h2>`); e.id = 'so-' + so(c); HK.so.filter(s => s.mon === m.id && s.chuong === c.id).forEach(s => e.append(KHOI.ct(s))); $.append(e); });
  dau.onclick = e => { const b = e.target.closest('[data-c]'); if (b) document.getElementById('so-' + b.dataset.c).scrollIntoView(); };
}
function trangOn() {
  cho(); $.className = 'bai'; const h = toiHan(), sau = moiHen().filter(x => !h.includes(x.id) || x.hen > Date.now()).sort((a, b) => a.hen - b.hen), mai = homNay() + NGAY;
  $.append(the('section', `<h1>Ôn lại</h1><p>${h.length ? `Hôm nay có ${h.length} bài, dùng bộ số khác lần trước. Làm đúng thì lần gặp sau giãn ra, làm sai thì quay về 2 ngày.` : 'Hôm nay không có bài nào cần làm lại.'}</p>`)); h.forEach(id => $.append(HK.oCau(id, { san: 0, veBai: 1 })));
  if (!sau.length) return;
  /* bài đang hiện ở trên chỉ có ô đáp số cuối thì không ghi câu hỏi của bước, để khỏi lộ cách giải */
  const ten = q => q.ten || q.hoi || q.de, viec = x => { const q = HK.cau[x.id], s = q.loai === 'buoc' && q.buoc[x.b]; return x.b === undefined ? 'Làm lại cả bài' : !s ? 'Làm lại câu này' : `${x.cb ? 'Chưa biết làm' : 'Từng sai'} bước ${x.b + 1}${q.cuoi && h.includes(x.id) ? '' : `: ${s.hoi}`}`; };
  $.append(the('section', `<h2>Chưa tới ngày</h2><p class="phu">Mỗi ngày web nhắc tối đa ${MOI_NGAY} bài, bài dư dời sang ngày sau.</p><div class="dong hen">${sau.map(x => { const d = Math.max(x.hen, mai), b = HK.baiCuaCau(x.id); return `<a href="#${b}"><span class="ma">${THU[(new Date(d).getDay() + 6) % 7]}, ${ngay(d)}</span><span class="ten">${md(ten(HK.cau[x.id]))}<span class="phu">${md(viec(x))}</span></span></a>`; }).join('')}</div>`));
}
/* ---------- lịch và tiến độ ---------- */
function trangLich() {
  cho(); $.className = 'bai'; const e = the('section', '<h1>Thời khóa biểu</h1><p>Lịch chỉ lưu trong trình duyệt của bạn, không đưa lên web.</p><form class="bieu"></form><div class="dong"></div>'); $.append(e);
  const fm = e.querySelector('form'), ds = e.querySelector('.dong'); fm.innerHTML = `<label for="l-mon">Môn<select id="l-mon">${HK.mon.map(m => `<option value="${m.id}">${m.ma} ${m.ten}</option>`).join('')}</select></label><label for="l-thu">Ngày<select id="l-thu">${THU.map((t, i) => `<option value="${i}">${t}</option>`).join('')}</select></label><label for="l-gio">Giờ bắt đầu<input id="l-gio" type="time" value="07:00" required></label><button class="nut chinh">Thêm buổi học</button>`;
  const v = () => { S.lich.sort((a, b) => a.thu - b.thu || (a.gio < b.gio ? -1 : 1)); ds.innerHTML = S.lich.map((l, i) => `<div><span class="ma">${THU[l.thu]}, ${l.gio}</span><span class="ten">${theo(l.mon).ten}</span><button type="button" class="nut nho" data-x="${i}">Xóa</button></div>`).join(''); };
  fm.onsubmit = x => { x.preventDefault(); S.lich.push({ mon: fm.querySelector('#l-mon').value, thu: +fm.querySelector('#l-thu').value, gio: fm.querySelector('#l-gio').value }); luu(); v(); }; ds.onclick = x => { const b = x.target.closest('[data-x]'); if (b) { S.lich.splice(+b.dataset.x, 1); luu(); v(); } }; v();
  const t = the('section', '<h2>Chuyển tiến độ sang máy khác</h2><p>Xuất ở máy này, rồi nhập ở máy kia. Tiến độ gồm bài đã học, bài đang làm dở, ngày gặp lại và thời khóa biểu.</p><div class="hang"><button type="button" class="nut" data-tai>Tải file tiến độ</button><button type="button" class="nut" data-chep>Chép mã tiến độ</button><label class="nut" for="t-file">Nhập từ file<input id="t-file" type="file" accept=".json" hidden></label></div><label for="t-ma" class="phu">Hoặc dán mã tiến độ vào đây</label><textarea id="t-ma"></textarea><div class="hang"><button type="button" class="nut" data-nhap>Nhập từ mã</button><span role="status" class="phu"></span></div>'); $.append(t);
  const bao = x => { t.querySelector('[role=status]').textContent = x; }, nhap = x => { try { const o = JSON.parse(x); if (!o.bai || !o.sai) throw 0; S = { ...TRONG(), ...o }; luu(); nen(); v(); bao('Đã nhập tiến độ.'); } catch { bao('Mã này không đọc được, bạn kiểm tra lại nhé.'); } };
  t.onclick = async x => { const b = x.target.closest('button'); if (!b) return; const j = JSON.stringify(S); if ('tai' in b.dataset) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([j], { type: 'application/json' })); a.download = 'tien-do-hk262.json'; a.click(); bao('Nếu không thấy file tải về, bạn dùng nút Chép mã.'); } else if ('chep' in b.dataset) { t.querySelector('textarea').value = j; try { await navigator.clipboard.writeText(j); bao('Đã chép. Dán ở máy kia rồi bấm Nhập từ mã.'); } catch { t.querySelector('textarea').select(); bao('Bạn chép đoạn mã đang bôi đen nhé.'); } } else if ('nhap' in b.dataset) nhap(t.querySelector('textarea').value); };
  t.querySelector('#t-file').onchange = async x => { const q = x.target.files[0]; if (q) nhap(await q.text()); };
}
/* ---------- điều hướng ---------- */
/* web mở sẵn từ lâu thì chưa biết các bài mới thêm, nên nói rõ thay vì về trang chủ */
function trangLa() { cho(); $.className = 'bai'; const e = the('section', '<h1>Không có trang này</h1><p>Có thể bài này được thêm sau khi bạn mở web. Bạn tải lại trang để lấy bản mới nhất.</p><div class="hang"><button type="button" class="nut chinh">Tải lại trang</button><a class="nut" href="#trang-chu">Về trang chủ</a></div>'); e.querySelector('button').onclick = () => location.reload(); $.append(e); }
function di() {
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch { h = '?'; } $.replaceChildren(); nen(); const m = HK.mon.find(x => h === x.id || h.startsWith(x.id + '-')), c = m?.chuong.find(x => h === `${m.id}-${x.id}-luyen`);
  if (HK.bai[h]) trangBai(HK.bai[h], h); else if (c?.luyen) trangLuyen(m, c); else if (m && h === m.id + '-so') trangSo(m); else if (m && h === m.id) trangMon(m); else if (h === 'lich') trangLich(); else if (h === 'on-lai') trangOn(); else if (!h || h === 'trang-chu') trangChu(); else trangLa();
  document.title = ($.querySelector('h1')?.textContent || 'Học kỳ 2') + ' | HK262'; scrollTo(0, 0);
}
addEventListener('hashchange', di); let rs; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { const t = $.querySelector('.tuan'); if (t) tuan(t); }, 120); });
HK.di = di; di();
})();
