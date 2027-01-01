/* Khung web: lưu tiến độ, điều hướng, trang chủ, trang môn, trang bài */
(() => {
const md = HK.md, KHOA = 'hk262', MOC = [2, 10, 25], NGAY = 864e5, THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
/* bai, cau, sai, lich, nen: có từ đầu. Các mục thêm sau: tiep (bộ số cho lần sau), dang (bài đang làm dở), on (ngày gặp lại cả bài), nay (các bài đã nhắc hôm nay),
   hoc (các bài học và trang luyện tập đã nhắc hôm nay), nhac (giờ nhắc trong lịch điện thoại), dg (ngày ôn của từng dạng, xem phần ôn theo dạng).
   Tiến độ lưu từ trước không có các mục thêm sau, nên lấy giá trị trống. */
const TRONG = () => ({ bai: {}, cau: {}, sai: {}, lich: [], nen: '', tiep: {}, dang: {}, on: {}, nay: {}, hoc: {}, nhac: {}, dg: {} }), MOI_NGAY = 5;
let S = TRONG();
try { S = { ...S, ...JSON.parse(localStorage.getItem(KHOA) || '{}') }; } catch {}
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(S)); } catch {} };
const homNay = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };
HK.S = () => S;
/* bo: bộ số vừa dùng, để lần gặp lại luôn lấy bộ khác */
HK.sai = (id, b, bo = 0) => { S.sai[`${goc(id)}/${b}`] = { nac: 0, hen: homNay() + MOC[0] * NGAY, bo }; luu(); };
HK.dung = (id, b, bo = 0) => { const k = `${goc(id)}/${b}`, x = S.sai[k]; if (!x || x.hen > Date.now()) return; if (x.nac + 1 >= MOC.length) delete S.sai[k]; else S.sai[k] = { nac: x.nac + 1, hen: homNay() + MOC[x.nac + 1] * NGAY, bo }; luu(); };
/* bấm “Mình chưa biết làm”: hẹn gặp lại như bước sai, cb đánh dấu đây không phải là làm sai */
HK.chuaBiet = (id, b, bo = 0) => { const k = `${goc(id)}/${b}`, x = S.sai[k]; S.sai[k] = { nac: 0, hen: homNay() + MOC[0] * NGAY, bo, ...(x && !x.cb ? {} : { cb: 1 }) }; luu(); };
/* hai câu cùng đề, chỉ khác số (chung: mã câu ở trang luyện tập) tính là một bài: lịch hẹn ghi theo câu ở trang luyện tập, số lần làm thì cộng lại.
   Bộ số kế tiếp và bài làm dở vẫn riêng từng câu, vì mỗi câu có các bộ số riêng */
const goc = id => HK.cau[id]?.chung || id, nhom = id => [goc(id), ...Object.keys(HK.cau).filter(k => HK.cau[k].chung === goc(id))];
const tong = (id, k) => nhom(id).reduce((t, x) => t + (S.cau[x]?.[k] || 0), 0);
HK.soLan = id => tong(id, 'lan');
/* câu có ô đáp số cuối chỉ tính là làm đúng khi tự ra đáp số, không mở từng bước. tu: số lần tự giải đúng, ngay: ngày gần nhất */
HK.daDung = id => tong(id, HK.cau[id].cuoi ? 'tu' : 'dung') > 0;
/* ---------- ôn theo dạng (HK.dang) ----------
   Gặp một dạng lần đầu thì giải từng bước, các lần sau mỗi lần một câu khác của dạng đó, chỉ có ô đáp số cuối.
   S.dg[dạng]: nac, hen như S.on; cau: câu vừa làm; ke: câu của lần ôn tới; vi: vì sao hẹn sau 2 ngày; vung: đã vững, không hẹn nữa */
const DANG = HK.dang || {}, dangCua = id => Object.keys(DANG).find(d => DANG[d].cau.includes(goc(id)));
const daGap = d => DANG[d].cau.some(x => HK.soLan(x));
/* câu tiếp theo: câu chưa làm đứng trước trong danh sách. Làm hết rồi thì ưu tiên kiểu chưa tự giải đúng, rồi câu đã làm ít lần nhất */
const cauKe = (d, vua) => { const g = DANG[d], moi = g.cau.find(x => !HK.soLan(x)); if (moi) return moi; const thieu = (g.kieu || []).find(k => !k.some(HK.daDung)), ds = (thieu || g.cau).filter(x => x !== vua || thieu?.length === 1); return ds.reduce((a, x) => HK.soLan(x) < HK.soLan(a) ? x : a); };
/* vững: qua mốc cuối, đã gặp hết các câu, và kiểu nào cũng tự giải đúng ít nhất một câu */
const duVung = d => DANG[d].cau.every(x => HK.soLan(x)) && (DANG[d].kieu || []).every(k => k.some(HK.daDung));
HK.nhanDang = id => DANG[dangCua(id)]?.nhan || '';
HK.lanDau = id => { const d = dangCua(id); return d ? !daGap(d) : !HK.soLan(id); };
const ghiDang = (id, o, dau) => {
  const d = dangCua(id), g = goc(id), x = S.dg[d], mot = homNay() + MOC[0] * NGAY;
  /* câu này còn bước hẹn làm lại đúng ngày đó thì bài khác cùng dạng lùi một ngày, để mỗi ngày một câu của dạng */
  const hen2 = vi => { S.dg[d] = { nac: 0, hen: mot + (khoaCua(id).some(k => S.sai[k].hen === mot) ? NGAY : 0), cau: g, ke: cauKe(d, g), vi }; };
  if (!o.tu) hen2(dau ? 'buoc' : 'mo'); else if (o.tu === 2) hen2('sua');
  /* chỉ tính là một lần ôn khi đã tới ngày và là câu khác câu vừa làm. Luyện thêm trước ngày thì lịch giữ nguyên */
  else if (x?.hen <= Date.now() && g !== x.cau) { const n = x.nac + 1; S.dg[d] = n >= MOC.length && duVung(d) ? { vung: 1, cau: g } : { nac: Math.min(n, MOC.length - 1), hen: homNay() + MOC[Math.min(n, MOC.length - 1)] * NGAY, cau: g, ke: cauKe(d, g) }; }
  else if (x?.ke === g) x.ke = cauKe(d, g);
  luu();
};
/* lần ôn tới của dạng chứa câu này: sau mấy ngày, hoặc 'vung' */
HK.ngayDang = id => { const x = S.dg[dangCua(id)]; return x?.vung ? 'vung' : x?.hen > Date.now() ? sauNgay(x.hen) : ''; };
/* tiến độ lưu từ lúc còn ôn theo từng câu: đổi lịch của các câu cùng dạng thành lịch của dạng, giữ ngày hẹn sớm nhất */
const gopDang = () => {
  let doi = false;
  for (const d in DANG) {
    const ds = Object.keys(S.on).filter(k => dangCua(k) === d).sort((a, b) => S.on[a].hen - S.on[b].hen);
    if (!S.dg[d] && daGap(d)) { const x = S.on[ds[0]], cau = ds[0] || DANG[d].cau.find(c => HK.soLan(c)), buoc = Object.keys(S.sai).filter(k => dangCua(k.split('/')[0]) === d).map(k => S.sai[k].hen); S.dg[d] = { nac: x?.nac || 0, hen: x?.hen ?? (buoc.length ? Math.min(...buoc) : homNay() + MOC[0] * NGAY), cau, ke: cauKe(d, cau), ...(x ? x.vi && { vi: x.vi } : { vi: 'buoc' }) }; doi = true; }
    for (const k of ds) { delete S.on[k]; doi = true; if (S.nay.ds?.includes(k) && !khoaCua(k).length) S.nay = { ...S.nay, ds: S.nay.ds.filter(x => x !== k) }; }
  }
  if (doi) luu();
};
/* tiến độ cũ có thể hẹn riêng từng câu của một cặp: dồn về một câu, giữ ngày hẹn sớm hơn. Mục cau giữ nguyên */
const gopCap = () => {
  let doi = false; const don = (o, k, m) => { if (!o[m] || o[k].hen < o[m].hen) o[m] = o[k]; delete o[k]; doi = true; };
  for (const k of Object.keys(S.sai)) { const [id, b] = k.split('/'); if (goc(id) !== id) don(S.sai, k, `${goc(id)}/${b}`); }
  for (const k of Object.keys(S.on)) if (goc(k) !== k) don(S.on, k, goc(k));
  if (S.nay.ds?.some(x => goc(x) !== x)) { S.nay = { ...S.nay, ds: [...new Set(S.nay.ds.map(goc))] }; doi = true; }
  /* câu ôn chung với câu khác (onO) không hẹn cả bài, chỉ hẹn bước từng sai */
  for (const k of Object.keys(S.on)) if (HK.cau[k]?.onO) { delete S.on[k]; doi = true; if (S.nay.ds?.includes(k) && !khoaCua(k).length) S.nay = { ...S.nay, ds: S.nay.ds.filter(x => x !== k) }; }
  if (doi) luu();
};
const khoaCua = id => Object.keys(S.sai).filter(k => k.startsWith(goc(id) + '/'));
gopCap();
/* đúng đáp số cuối ngay lần đầu thì mọi bước tới hạn của bài đó coi như đúng */
HK.dungCa = (id, bo) => khoaCua(id).forEach(k => HK.dung(id, k.split('/')[1], bo));
/* bộ số cho lần mở tới. Tiến độ cũ chưa có mục tiep thì lấy bộ ngay sau bộ đã làm */
HK.boKe = id => S.tiep[id] ?? (khoaCua(id).length ? Math.max(...khoaCua(id).map(k => S.sai[k].bo || 0)) + 1 : S.cau[id]?.lan ? 1 : 0);
HK.luuDang = (id, t) => { S.dang[id] = { ...t }; luu(); };
/* làm xong một bài tính. o.hen: bài có ô đáp số cuối, nên hẹn cả bài. o.tu: 1 là tự giải đúng ngay, 2 là đúng sau một lần sửa, 0 là giải từng bước.
   vi trong S.on: vì sao hẹn sau 2 ngày. buoc: mới làm theo từng bước, mo: cần mở từng bước, sua: sửa một lần mới đúng */
HK.xongBai = (id, o) => {
  const g = goc(id), x = S.on[g], chuaTu = !tong(id, 'tu'), mot = homNay() + MOC[0] * NGAY, hen2 = vi => { S.on[g] = { nac: 0, hen: mot, vi }; }; S.tiep[id] = o.bo + 1; delete S.dang[id];
  const d = dangCua(id), dau = HK.lanDau(id); if (d) { if (o.tu === 2) khoaCua(id).forEach(k => { S.sai[k] = { ...S.sai[k], nac: 0, hen: mot, bo: o.bo }; }); }
  else if (o.hen && !o.tu) { if (o.coBuoc) delete S.on[g]; else hen2(o.hong ? 'mo' : 'buoc'); }
  else if (o.tu === 2) { khoaCua(id).forEach(k => { S.sai[k] = { ...S.sai[k], nac: 0, hen: mot, bo: o.bo }; }); if (khoaCua(id).length) delete S.on[g]; else hen2('sua'); }
  else if (o.tu && (x ? !x.nac || x.hen <= Date.now() : chuaTu && !khoaCua(id).length)) { const n = x ? x.nac + 1 : 1; if (n >= MOC.length) delete S.on[g]; else S.on[g] = { nac: n, hen: homNay() + MOC[n] * NGAY }; }
  if (HK.cau[g].onO) delete S.on[g];
  HK.ghiCau(id, o.dung); if (o.tu) { const c = S.cau[id]; c.tu = (c.tu || 0) + 1; c.ngay = homNay(); luu(); }
  if (d) ghiDang(id, o, dau);
};
gopDang();
/* đề này đã được giải từng bước ở cuối một bài giảng mà chưa làm lần nào ở đây: trả về số thứ tự bài giảng */
HK.baiDaGiai = id => { const k = !S.cau[id]?.lan && nhom(id).find(x => x !== id && S.cau[x]?.lan); if (!k) return 0; for (const m of HK.mon) for (const c of m.chuong) { const i = (c.bai || []).findIndex(b => HK.bai[b]?.khoi.some(x => x.cau === k)); if (i >= 0) return i + 1; } return 0; };
const ngay = h => { const d = new Date(h); return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`; };
const sauNgay = h => `sau ${Math.round((h - homNay()) / NGAY)} ngày (${ngay(h)})`;
/* ngày gặp lại gần nhất của một câu, dạng “sau 2 ngày (02/01)” */
HK.ngayGap = id => { const h = [...khoaCua(id).map(k => S.sai[k].hen), ...(S.on[goc(id)] ? [S.on[goc(id)].hen] : [])].filter(x => x > Date.now()); if (!h.length) return ''; return sauNgay(Math.min(...h)); };
HK.ghiCau = (id, d) => { const c = S.cau[id] || { lan: 0, dung: 0 }; c.lan++; if (d) c.dung++; S.cau[id] = c; luu(); };
const $ = document.getElementById('trang'), theo = id => HK.mon.find(m => m.id === id), baiCua = m => m.chuong.flatMap(c => c.bai || []);
const nen = () => { document.documentElement.dataset.nen = S.nen || (document.documentElement.dataset.theme === 'dark' ? 'toi' : 'sang'); document.getElementById('nen').textContent = document.documentElement.dataset.nen === 'toi' ? 'Nền sáng' : 'Nền tối'; };
document.getElementById('nen').onclick = () => { S.nen = document.documentElement.dataset.nen === 'toi' ? 'sang' : 'toi'; luu(); nen(); };
/* mọi lần gặp lại: b là thứ tự bước, không có b là gặp lại cả bài, dg là lần ôn của một dạng */
const moiHen = () => [...Object.entries(S.sai).map(([k, x]) => ({ id: k.split('/')[0], b: +k.split('/')[1], ...x })), ...Object.entries(S.on).map(([id, x]) => ({ id, ...x })), ...Object.entries(S.dg).filter(([d, x]) => DANG[d] && x.hen).map(([dg, x]) => ({ id: x.ke, dg, ...x }))].filter(x => HK.cau[x.id]);
/* mỗi ngày nhắc tối đa MOI_NGAY bài: bước từng sai trước, rồi tới bài hẹn sớm hơn. Bài đã nhắc hôm nay làm xong rồi vẫn tính vào số đó */
const toiHan = () => {
  const han = moiHen().filter(x => x.hen <= Date.now()).sort((a, b) => (a.b === undefined) - (b.b === undefined) || a.hen - b.hen).map(x => x.id).filter((x, i, a) => a.indexOf(x) === i);
  /* chọn xong thì xếp bài quá hạn lâu nhất lên đầu, rồi giữ nguyên thứ tự đó cả ngày */
  const hanCua = id => Math.min(...moiHen().filter(x => x.id === id && x.hen <= Date.now()).map(x => x.hen));
  const nay = S.nay.ngay === homNay() ? S.nay.ds : [], coDang = new Set(nay.map(dangCua)), motDang = x => { const d = dangCua(x); if (!d) return true; if (coDang.has(d)) return false; coDang.add(d); return true; };
  /* một dạng mỗi ngày một câu, câu còn lại dời sang ngày sau */
  const ds = [...nay, ...han.filter(x => !nay.includes(x) && motDang(x)).slice(0, Math.max(0, MOI_NGAY - nay.length)).sort((a, b) => hanCua(a) - hanCua(b))];
  if (S.nay.ngay !== homNay() || ds.length !== nay.length) { S.nay = { ngay: homNay(), ds }; luu(); }
  /* sai một bước rồi bỏ dở thì ngày gặp lại đã dời, nhưng bài chưa xong nên vẫn còn trong hôm nay */
  return ds.filter(x => han.includes(x) || S.dang[x]);
};
const the = (t, html, cls) => { const e = document.createElement(t); if (cls) e.className = cls; e.innerHTML = html; return e; };
const cho = (ma, ten) => { document.getElementById('cho').innerHTML = ten ? `<a href="#${ma}">${ten}</a>` : ''; };
/* ---------- trang chủ ---------- */
const buoiKe = () => { const n = new Date(), t = (n.getDay() + 6) % 7, p = n.getHours() * 60 + n.getMinutes(); return S.lich.filter(l => theo(l.mon)).map(l => { const [h, m] = l.gio.split(':').map(Number), g = h * 60 + m; let c = (l.thu - t) * 1440 + g - p; return { ...l, toi: c > 0 ? c : c + 10080, qua: c <= 0 ? -c : 10080 - c }; }); };
const luc = c => c < 1440 && new Date().getHours() * 60 + new Date().getMinutes() + c < 1440 ? 'hôm nay' : c < 2880 && new Date().getHours() * 60 + new Date().getMinutes() + c < 2880 ? 'ngày mai' : '';
const baiKe = (m, k) => { const ds = baiCua(m); return k === 'truoc' ? ds.find(b => !S.bai[b]) : ds.find(b => S.bai[b] === 'doc') || ds.find(b => S.bai[b] !== 'xong'); };
/* chương đã học xong mọi bài mà trang luyện tập còn câu chưa làm lần nào, và bài b nằm ở chương sau */
/* các câu hiện sẵn ở trang luyện tập: mỗi dạng một câu để gặp lần đầu, và mọi câu không thuộc dạng nào. Câu còn lại chờ tới ngày ôn */
const hienSan = c => c.luyen.filter(q => { const d = dangCua(q); return !d || q === (DANG[d].cau.find(x => HK.soLan(x)) || DANG[d].cau[0]); });
const chuaLam = c => hienSan(c).filter(q => !HK.soLan(q));
const canLuyen = (m, b) => m.chuong.find((c, i) => c.luyen && c.bai.every(x => S.bai[x] === 'xong') && chuaLam(c).length && !(b && m.chuong.findIndex(x => x.bai?.includes(b)) <= i));
/* câu hỏi của một bước rút thành cụm ngắn: “Lấy mô men quanh A. Phản lực B bằng bao nhiêu?” → “Phản lực B”. Câu hỏi kiểu khác thì để nguyên trong ngoặc kép */
const gonHoi = h => { const c = h.split(/\. (?=\p{Lu}|\*)/u).find(x => x.includes('?')) || h, m = c.match(/^(.*?),? (?:có độ lớn )?bằng bao nhiêu/); return m ? m[1].replace(/^\p{Lu}(?=\p{Ll})/u, x => x.toLowerCase()) : `“${c.slice(0, c.indexOf('?') + 1) || c}”`; };
/* tên câu trắc nghiệm là cả câu hỏi, nên cắt ở chỗ ngắt từ, không cắt giữa một ký hiệu */
const gonTen = t => { if (t.length <= 92) return t; let c = t.slice(0, 92); do c = c.slice(0, c.lastIndexOf(' ')); while ((c.match(/\*/g) || []).length % 2 || c.lastIndexOf('{') > c.lastIndexOf('}')); return c.replace(/[,.:;]$/, '') + '…'; };
const chuongCua = b => { if (!HK.bai[b]) return { ten: '' }; const m = theo(HK.bai[b].mon), i = m.chuong.findIndex(c => c.bai?.includes(b)); return { m, i, ten: `${HK.mon.filter(x => baiCua(x).length).length > 1 ? m.ma + ', chương' : 'Chương'} ${i + 1}.` }; };
/* một bài cần làm lại trên trang chủ. Bài chỉ hiện ô đáp số cuối thì không ghi nội dung bước, để khỏi lộ cách giải */
function viecLai(id, xong) {
  const q = HK.cau[id], han = moiHen().filter(x => x.id === id && x.hen <= Date.now()), buoc = han.filter(x => x.b !== undefined).sort((a, b) => a.b - b.b), tre = han.length ? Math.round((homNay() - Math.min(...han.map(x => x.hen))) / NGAY) : 0, sau = HK.ngayGap(id);
  const on = han.find(x => x.dg), saud = HK.ngayDang(id), ly = xong ? (saud && saud !== 'vung' ? `Gặp bài khác cùng dạng ${saud}.` : sau ? `Gặp lại ${sau}.` : 'Bạn đã nắm bài này.') : q.loai === 'chon' ? 'Lần trước chọn sai.' : q.loai === 'timsai' ? 'Lần trước chọn sai bước.' : !buoc.length && on ? (on.nac ? 'Lần trước bạn làm đúng bài cùng dạng, đã tới ngày ôn.' : { buoc: 'Lần trước bạn giải từng bước một bài cùng dạng, lần này tự giải.', sua: 'Bài cùng dạng lần trước sửa một lần mới đúng.' }[on.vi] || 'Bài cùng dạng lần trước cần mở từng bước.') : !buoc.length ? (han[0]?.nac ? 'Lần trước làm đúng, đã tới ngày làm lại.' : { buoc: 'Lần trước làm theo từng bước, lần này tự giải.', sua: 'Lần trước sửa một lần mới đúng.' }[han[0]?.vi] || 'Lần trước cần mở từng bước.')
    : `Lần trước ${buoc.every(x => x.cb) ? 'chưa biết làm' : 'sai ở'} bước ${buoc.map(x => x.b + 1).join(', ').replace(/, (\d+)$/, ' và $1')}${buoc.length > 1 || q.cuoi ? '' : `: ${gonHoi(q.buoc[buoc[0].b].hoi)}`}.`;
  return { loai: on && !buoc.length || xong && !khoaCua(id).length && dangCua(id) ? 'Ôn lại' : 'Làm lại', ten: gonTen(q.ten || q.hoi || q.de), tre: tre > 0 ? `Quá hạn ${tre} ngày.` : '', lyDo: `${chuongCua(HK.baiCuaCau(id)).ten} ${ly}`.trim(), nut: 'Làm bài', href: 'on-lai/' + id, xong };
}
/* bài học và trang luyện tập cần nhắc hôm nay. Mỗi loại của một môn chỉ nhắc một việc mỗi ngày, làm xong thì ghi Đã xong chứ không đẩy thêm việc mới */
function viecHoc() {
  const kes = buoiKe(), cu = S.hoc.ngay === homNay() ? S.hoc.ds : {}, ds = { ...cu }, them = (k, v) => { if (v && !ds[k]) ds[k] = v; };
  const vua = [...kes].filter(x => x.qua < 4320).sort((a, b) => a.qua - b.qua).find(x => baiCua(theo(x.mon)).some(b => S.bai[b] === 'doc')), sap = [...kes].sort((a, b) => a.toi - b.toi).find(x => baiKe(theo(x.mon), 'truoc')), m = theo(sap?.mon || HK.mon[0].id), b = baiKe(m, 'truoc');
  if (vua) them('tron:' + vua.mon, baiCua(theo(vua.mon)).find(x => S.bai[x] === 'doc'));
  [...new Set([vua?.mon, m.id])].filter(Boolean).forEach(k => { const x = theo(k), c = canLuyen(x, b && HK.bai[b].mon === k ? b : ''); if (c) them('luyen:' + k, c.id); });
  them('doc:' + m.id, b); if (S.hoc.ngay !== homNay() || Object.keys(ds).length !== Object.keys(cu).length) { S.hoc = { ngay: homNay(), ds }; luu(); }
  const khi = k => { const x = kes.filter(y => y.mon === k).sort((a, c) => a.toi - c.toi)[0]; if (!x) return ''; const l = luc(x.toi); return ` Đọc trước cho buổi ${l ? `${x.gio} ${l}` : `${THU[x.thu].toLowerCase()} lúc ${x.gio}`}, khoảng`; };
  return Object.entries(ds).filter(([k, v]) => k.startsWith('luyen') ? theo(k.split(':')[1])?.chuong.some(c => c.id === v && c.luyen) : HK.bai[v]).map(([k, v]) => {
    const [loai, mon] = k.split(':'), x = theo(mon);
    if (loai === 'luyen') { const c = x.chuong.find(y => y.id === v), i = x.chuong.indexOf(c) + 1, con = chuaLam(c).length; return { tt: 1, loai: 'Luyện tập', ten: `Luyện tập chương ${i}`, lyDo: con ? `Bạn đã học xong các bài của chương này, còn ${con}/${hienSan(c).length} câu chưa làm.` : 'Bạn đã làm hết các câu cần làm lúc này.', nut: 'Luyện tập', href: `${mon}-${v}-luyen`, xong: !con }; }
    const ch = chuongCua(v).ten, ten = HK.bai[v].ten, phut = HK.bai[v].phut;
    if (loai === 'tron') return { tt: 0, loai: 'Học tiếp', ten, lyDo: `${ch} Lớp vừa học, bạn đọc trọn bài rồi làm bài tập cuối bài.`, nut: 'Mở bài', href: v, xong: S.bai[v] === 'xong' };
    return { tt: 2, loai: 'Bài mới', ten, lyDo: S.bai[v] ? `${ch} Bạn đã đọc trước bài này.` : `${ch}${khi(mon) || ' Khoảng'} ${phut} phút.`, nut: khi(mon) ? 'Đọc trước' : 'Mở bài', href: v, xong: !!S.bai[v] };
  }).sort((a, c) => a.tt - c.tt);
}
function duLieuNha() {
  const con = toiHan(), lai = S.nay.ds.filter(id => HK.cau[id]).map(id => viecLai(id, !con.includes(id))), hoc = viecHoc(), viec = [...lai, ...hoc], n = viec.filter(v => !v.xong).length, t = (new Date().getDay() + 6) % 7, p = new Date().getHours() * 60 + new Date().getMinutes(), dauTuan = new Date(homNay()); dauTuan.setDate(dauTuan.getDate() - t);
  const moi = !S.lich.length && !Object.keys(S.bai).length && !Object.keys(S.cau).length && !lai.length, mai = new Date(homNay()); mai.setDate(mai.getDate() + 1);
  /* bài chưa tới ngày, và bài dư của hôm nay dời sang ngày mai */
  const sau = {}; moiHen().filter(x => !con.includes(x.id)).forEach(x => { const h = Math.max(x.hen, mai.getTime()); sau[x.id] = Math.min(sau[x.id] ?? h, h); }); const cacNgay = Object.values(sau), gan = Math.min(...cacNgay), cung = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
  const tuan = THU.map((ten, d) => { const g = new Date(dauTuan); g.setDate(g.getDate() + d); return { ten, nay: d === t, mai: d === t + 1, sau: d > t, lop: S.lich.filter(l => l.thu === d && theo(l.mon)).sort((a, b) => a.gio < b.gio ? -1 : 1).map(l => { const [h, m] = l.gio.split(':').map(Number); return { ma: theo(l.mon).ma, gio: l.gio, qua: d < t || (d === t && h * 60 + m <= p) }; }), lai: d === t ? con.length : d < t ? 0 : cacNgay.filter(h => cung(h, g)).length }; });
  const du = moiHen().filter(x => x.hen <= Date.now() && !S.nay.ds.includes(x.id)).map(x => x.id).filter((x, i, a) => a.indexOf(x) === i).length, ngayGan = cacNgay.length ? `${cung(gan, mai) ? 'ngày mai' : `${THU[(new Date(gan).getDay() + 6) % 7].toLowerCase()}, ${ngay(gan)}`}, có ${cacNgay.filter(h => cung(h, gan)).length} bài` : '';
  const m0 = theo(S.lich[0]?.mon || '') || HK.mon[0], ke = baiKe(baiKe(m0, 'truoc') ? m0 : HK.mon[0], 'truoc'), hom = `${THU[t]}, ${ngay(homNay())}.`;
  return {
    viec, tuan, coLich: S.lich.length > 0, nhac: moi || S.nhac.da ? null : S.nhac, luuNhac: x => { S.nhac = x; luu(); },
    tua: moi ? 'Bắt đầu từ bài đầu tiên' : !viec.length ? 'Hôm nay không có việc' : !n ? 'Xong việc hôm nay' : !lai.length ? 'Hôm nay không có bài làm lại' : `Hôm nay ${n === viec.length ? 'có' : 'còn'} ${n} việc`,
    phu: moi ? 'Làm sai ở đâu thì web hẹn ngày làm lại và ghi vào đây.' : [hom, con.length ? (con.some(id => HK.cau[id].loai === 'buoc') ? 'Bài tính nào cũng là bài mới hoặc bộ số mới.' : '') : ngayGan ? `Lần làm lại tới là ${ngayGan}.` : '', con.length && du ? `Còn ${du} bài nữa dời sang ngày mai.` : '', !n && ke ? `Muốn học tiếp thì mở bài <a href="#${ke}">${md(HK.bai[ke].ten)}</a>.` : ''].filter(Boolean).join(' '),
    mon: HK.mon.map(m => { const ds = baiCua(m), het = b => S.bai[b] === 'xong', co = m.chuong.map((c, i) => ({ c, i })).filter(x => x.c.bai), dang = co.find(x => x.c.bai.some(b => !het(b))), lt = co.filter(x => x.c.luyen?.some(q => HK.soLan(q))).map(x => ({ so: x.i + 1, n: x.c.luyen.length, d: x.c.luyen.filter(q => HK.daDung(q)).length })), xl = lt.filter(x => x.d === x.n).map(x => x.so), dl = lt.filter(x => x.d < x.n), x = ds.filter(het).length;
      return { href: m.id, ten: m.ten, xong: x, tong: ds.length, chuong: co.map(({ c, i }) => ({ so: i + 1, href: `${m.id}-${c.id}`, tong: c.bai.length, xong: c.bai.filter(het).length, dang: x > 0 && dang?.i === i })), loi: !x ? `${co.length} chương, ${ds.length} bài giảng.` : `${dang ? `Đang học chương ${dang.i + 1}: ${dang.c.ten}.` : 'Bạn đã học xong mọi bài.'}${xl.length ? ` Luyện tập đã xong chương ${xl.join(', ').replace(/, (\d+)$/, ' và $1')}.` : ''}${dl.length ? ` Luyện tập ${dl.map(x => `chương ${x.so}: đúng ${x.d}/${x.n} bài`).join(', ')}.` : ''}` }; })
  };
}
function trangChu() { cho(); $.className = 'rong bai'; $.append(HK.trangChu(duLieuNha())); HK.veTuan($.querySelector('.tuan'), true); }
/* ---------- môn, bài, luyện, sổ ---------- */
const NHAN = { doc: 'Đã đọc trước', xong: 'Đã học xong' };
function trangMon(m, den) {
  cho(); $.className = 'rong bai';
  $.append(the('section', `<h1>${m.ten}</h1><p>${md(m.gioi)}</p><p class="phu">${md(m.thi)}</p>${HK.so.some(s => s.mon === m.id) ? `<div><a class="nut" href="#${m.id}-so">Sổ công thức</a></div>` : ''}`));
  m.chuong.forEach((c, i) => $.append(the('section', `<h2${c === den ? ' data-den' : ''}>${m.chuong.length > 1 ? `Chương ${i + 1}. ` : ''}${c.ten}</h2>${c.bai ? `<div class="dong">${c.bai.map((b, j) => `<a href="#${b}"><span class="ma">Bài ${j + 1}</span><span class="ten">${md(HK.bai[b].ten)}</span><span class="tt">${NHAN[S.bai[b]] || ''}</span></a>`).join('')}${c.luyen ? `<a href="#${m.id}-${c.id}-luyen"><span class="ma">Luyện tập</span><span class="ten">${c.luyen.length} bài của cả chương</span><span class="tt">${c.luyen.filter(q => HK.daDung(q)).length}/${c.luyen.length} đã làm đúng</span></a>` : ''}</div>` : '<p class="phu">Chưa soạn.</p>'}`)));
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
function trangLuyen(m, c) {
  cho(m.id, m.ten); $.className = 'bai'; const xong = c.luyen.filter(q => HK.daDung(q)).length, cuoi = c.luyen.some(q => HK.cau[q].cuoi), san = hienSan(c), con = c.luyen.filter(q => !san.includes(q)), theoDang = c.luyen.some(dangCua);
  $.append(the('section', `<h1>Luyện tập: ${c.ten[0].toLowerCase() + c.ten.slice(1)}</h1><p>${theoDang ? 'Gặp một dạng bài lần đầu thì bạn giải từng bước. Các lần sau web đưa một bài khác cùng dạng, chỉ có đề và ô đáp số cuối, bạn giải ra giấy như lúc đi thi rồi nhập đáp số.' : cuoi ? 'Lần đầu, mỗi bài tính được giải theo từng bước. Từ lần thứ hai chỉ còn đề và ô đáp số cuối, bạn giải ra giấy như lúc đi thi rồi nhập đáp số.' : 'Làm sai một bước thì web dừng ở đúng bước đó, nói vì sao, rồi bạn làm tiếp.'}</p>${xong ? `<p class="phu">Bạn đã làm đúng ${xong}/${c.luyen.length} bài.${cuoi ? ' Bài tính chỉ được đếm khi bạn tự ra đáp số.' : ''}</p>` : ''}`));
  san.forEach(q => $.append(HK.oCau(q, { veBai: 1 })));
  /* các bài chờ tới ngày ôn: ghi trạng thái, không ghi dạng */
  const tt = q => { const x = Object.values(S.dg).find(y => y.ke === q && y.hen); return HK.daDung(q) ? 'Đã tự giải đúng' : HK.soLan(q) ? 'Đã làm' : x ? `Ôn ngày ${ngay(Math.max(x.hen, homNay()))}` : ''; };
  if (con.length) $.append(the('section', `<h2>Các bài để dành cho ngày ôn</h2><p>Tới ngày thì bài hiện ở trang chủ. Muốn làm sớm thì bạn mở ở đây, lịch ôn vẫn giữ nguyên nếu bạn tự giải đúng.</p><div class="dong">${con.map(q => `<a href="#on-lai/${q}"><span class="ten">${md(HK.cau[q].ten)}</span><span class="tt">${tt(q)}</span></a>`).join('')}</div>`));
  $.append(the('section', `<div class="hang"><a class="nut" href="#${m.id}">Danh sách bài</a>${sangChuong(m, c)}</div>`));
}
function trangSo(m) {
  cho(m.id, m.ten); $.className = 'bai'; const co = m.chuong.filter(c => HK.so.some(s => s.mon === m.id && s.chuong === c.id)), so = c => m.chuong.indexOf(c) + 1;
  const dau = the('section', `<h1>Sổ công thức</h1><p>Mỗi dòng ghi công thức, nghĩa từng ký hiệu và lúc nào thì dùng.</p>${co.length > 1 ? `<div class="hang">${co.map(c => `<button type="button" class="nut nho" data-c="${so(c)}">Chương ${so(c)}</button>`).join('')}</div>` : ''}`); $.append(dau);
  co.forEach(c => { const e = the('section', `<h2>Chương ${so(c)}. ${c.ten}</h2>`); e.id = 'so-' + so(c); HK.so.filter(s => s.mon === m.id && s.chuong === c.id).forEach(s => e.append(KHOI.ct(s))); $.append(e); });
  dau.onclick = e => { const b = e.target.closest('[data-c]'); if (b) document.getElementById('so-' + b.dataset.c).scrollIntoView(); };
}
/* mot: mở từ trang chủ thì chỉ hiện đúng bài đó, cuối bài có nút sang bài tiếp theo */
function trangOn(mot) {
  cho(); $.className = 'bai'; const h = toiHan();
  if (mot && HK.cau[mot] && !h.includes(mot)) { const m = HK.mon.find(x => x.chuong.some(c => c.luyen?.includes(mot))), c = m?.chuong.find(x => x.luyen?.includes(mot)); if (c) { cho(m.id, m.ten); $.append(the('section', '<h1>Luyện tập</h1>'), HK.oCau(mot, { veBai: 1 }), the('section', `<div class="hang"><a class="nut chinh" href="#${m.id}-${c.id}-luyen">Về trang luyện tập</a></div>`)); return; } }
  if (mot && h.includes(mot)) { const ke = h.filter(x => x !== mot); $.append(the('section', `<h1>Ôn lại</h1><p>${HK.soLan(mot) ? 'Bài này dùng bộ số khác lần trước.' : 'Bài này khác bài lần trước, bạn tự giải trọn ra giấy.'}${ke.length ? ` Sau bài này còn ${ke.length} bài.` : ' Đây là bài cuối của hôm nay.'}</p>`), HK.oCau(mot, { san: 0, veBai: 1 }), the('section', `<div class="hang">${ke.length ? `<a class="nut chinh" href="#on-lai/${ke[0]}">Bài tiếp theo</a>` : ''}<a class="nut${ke.length ? '' : ' chinh'}" href="#trang-chu">Về trang chủ</a></div>`)); return; }
  const sau = moiHen().filter(x => !h.includes(x.id) || x.hen > Date.now()).sort((a, b) => a.hen - b.hen), mai = homNay() + NGAY;
  $.append(the('section', `<h1>Ôn lại</h1><p>${h.length ? `Hôm nay có ${h.length} bài, là bài mới hoặc bộ số mới. Làm đúng thì lần gặp sau giãn ra, làm sai thì quay về 2 ngày.` : 'Hôm nay không có bài nào cần làm lại.'}</p>`)); h.forEach(id => $.append(HK.oCau(id, { san: 0, veBai: 1 })));
  if (!sau.length) return;
  /* bài đang hiện ở trên chỉ có ô đáp số cuối thì không ghi câu hỏi của bước, để khỏi lộ cách giải */
  const ten = q => q.ten || q.hoi || q.de, viec = x => { const q = HK.cau[x.id], s = q.loai === 'buoc' && q.buoc[x.b]; return x.dg ? HK.soLan(x.id) ? 'Ôn dạng này với bộ số khác' : 'Bài khác cùng dạng với bài đã làm' : x.b === undefined ? x.vi === 'buoc' ? 'Tự giải cả bài' : 'Làm lại cả bài' : !s ? 'Làm lại câu này' : `${x.cb ? 'Chưa biết làm' : 'Từng sai'} bước ${x.b + 1}${q.cuoi && h.includes(x.id) ? '' : `: ${s.hoi}`}`; };
  $.append(the('section', `<h2>Chưa tới ngày</h2><p class="phu">Mỗi ngày web nhắc tối đa ${MOI_NGAY} bài, bài dư dời sang ngày sau.</p><div class="dong hen">${sau.map(x => { const d = Math.max(x.hen, mai), b = HK.baiCuaCau(x.id); return `<a href="#${b}"><span class="ma">${THU[(new Date(d).getDay() + 6) % 7]}, ${ngay(d)}</span><span class="ten">${md(ten(HK.cau[x.id]))}<span class="phu">${md(viec(x))}</span></span></a>`; }).join('')}</div>`));
}
/* ---------- lịch và tiến độ ---------- */
function trangLich() {
  cho(); $.className = 'bai'; const e = the('section', '<h1>Thời khóa biểu</h1><p>Lịch chỉ lưu trong trình duyệt của bạn, không đưa lên web.</p><form class="bieu"></form><div class="dong"></div>'); $.append(e);
  const fm = e.querySelector('form'), ds = e.querySelector('.dong'); fm.innerHTML = `<label for="l-mon">Môn<select id="l-mon">${HK.mon.map(m => `<option value="${m.id}">${m.ma} ${m.ten}</option>`).join('')}</select></label><label for="l-thu">Ngày<select id="l-thu">${THU.map((t, i) => `<option value="${i}">${t}</option>`).join('')}</select></label><label for="l-gio">Giờ bắt đầu<input id="l-gio" type="time" value="07:00" required></label><button class="nut chinh">Thêm buổi học</button>`;
  const v = () => { S.lich.sort((a, b) => a.thu - b.thu || (a.gio < b.gio ? -1 : 1)); ds.innerHTML = S.lich.map((l, i) => `<div><span class="ma">${THU[l.thu]}, ${l.gio}</span><span class="ten">${theo(l.mon).ten}</span><button type="button" class="nut nho" data-x="${i}">Xóa</button></div>`).join(''); };
  fm.onsubmit = x => { x.preventDefault(); S.lich.push({ mon: fm.querySelector('#l-mon').value, thu: +fm.querySelector('#l-thu').value, gio: fm.querySelector('#l-gio').value }); luu(); v(); }; ds.onclick = x => { const b = x.target.closest('[data-x]'); if (b) { S.lich.splice(+b.dataset.x, 1); luu(); v(); } }; v();
  const n = the('section', '<h2>Nhắc trên điện thoại</h2><p>Web không tự gửi thông báo được, nên nhờ ứng dụng lịch nhắc bạn mở web mỗi ngày.</p>'); n.append(HK.oNhac(S.nhac, x => { S.nhac = x; luu(); })); $.append(n);
  const t = the('section', '<h2>Chuyển tiến độ sang máy khác</h2><p>Xuất ở máy này, rồi nhập ở máy kia. Tiến độ gồm bài đã học, bài đang làm dở, ngày gặp lại và thời khóa biểu.</p><div class="hang"><button type="button" class="nut" data-tai>Tải file tiến độ</button><button type="button" class="nut" data-chep>Chép mã tiến độ</button><label class="nut" for="t-file">Nhập từ file<input id="t-file" type="file" accept=".json" hidden></label></div><label for="t-ma" class="phu">Hoặc dán mã tiến độ vào đây</label><textarea id="t-ma"></textarea><div class="hang"><button type="button" class="nut" data-nhap>Nhập từ mã</button><span role="status" class="phu"></span></div>'); $.append(t);
  const bao = x => { t.querySelector('[role=status]').textContent = x; }, nhap = x => { try { const o = JSON.parse(x); if (!o.bai || !o.sai) throw 0; S = { ...TRONG(), ...o }; luu(); gopCap(); gopDang(); nen(); v(); bao('Đã nhập tiến độ.'); } catch { bao('Mã này không đọc được, bạn kiểm tra lại nhé.'); } };
  t.onclick = async x => { const b = x.target.closest('button'); if (!b) return; const j = JSON.stringify(S); if ('tai' in b.dataset) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([j], { type: 'application/json' })); a.download = 'tien-do-hk262.json'; a.click(); bao('Nếu không thấy file tải về, bạn dùng nút Chép mã.'); } else if ('chep' in b.dataset) { t.querySelector('textarea').value = j; try { await navigator.clipboard.writeText(j); bao('Đã chép. Dán ở máy kia rồi bấm Nhập từ mã.'); } catch { t.querySelector('textarea').select(); bao('Bạn chép đoạn mã đang bôi đen nhé.'); } } else if ('nhap' in b.dataset) nhap(t.querySelector('textarea').value); };
  t.querySelector('#t-file').onchange = async x => { const q = x.target.files[0]; if (q) nhap(await q.text()); };
}
/* ---------- điều hướng ---------- */
/* web mở sẵn từ lâu thì chưa biết các bài mới thêm, nên nói rõ thay vì về trang chủ */
function trangLa() { cho(); $.className = 'bai'; const e = the('section', '<h1>Không có trang này</h1><p>Có thể bài này được thêm sau khi bạn mở web. Bạn tải lại trang để lấy bản mới nhất.</p><div class="hang"><button type="button" class="nut chinh">Tải lại trang</button><a class="nut" href="#trang-chu">Về trang chủ</a></div>'); e.querySelector('button').onclick = () => location.reload(); $.append(e); }
function di() {
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch { h = '?'; } $.replaceChildren(); nen(); const m = HK.mon.find(x => h === x.id || h.startsWith(x.id + '-')), c = m?.chuong.find(x => h === `${m.id}-${x.id}-luyen`), ch = m?.chuong.find(x => h === `${m.id}-${x.id}`);
  if (HK.bai[h]) trangBai(HK.bai[h], h); else if (c?.luyen) trangLuyen(m, c); else if (m && h === m.id + '-so') trangSo(m); else if (m && (h === m.id || ch)) trangMon(m, ch); else if (h === 'lich') trangLich(); else if (h === 'on-lai' || h.startsWith('on-lai/')) trangOn(h.slice(7)); else if (!h || h === 'trang-chu') trangChu(); else trangLa();
  document.title = ($.querySelector('h1')?.textContent || 'Học kỳ 2') + ' | HK262'; scrollTo(0, 0); $.querySelector('[data-den]')?.scrollIntoView();
}
addEventListener('hashchange', di); let rs; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { const t = $.querySelector('.tuan'); if (t) HK.veTuan(t); }, 120); });
HK.di = di; di();
})();
