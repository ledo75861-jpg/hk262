/* Khung web: lưu tiến độ, điều hướng, trang chủ, trang môn, trang bài */
(() => {
const md = HK.md, KHOA = 'hk262', MOC = [2, 10, 25], NGAY = 864e5, THU = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
/* bai, cau, sai, lich, nen: có từ đầu. Các mục thêm sau: tiep (bộ số cho lần sau), dang (bài đang làm dở), on (ngày gặp lại cả bài), nay (các bài đã nhắc hôm nay),
   hoc (các bài học và trang luyện tập đã nhắc hôm nay), nhac (giờ nhắc trong lịch điện thoại), dg (ngày ôn và mức của từng dạng, xem phần ôn theo dạng), vd (dạng của câu vừa làm), luot (lượt luyện tập đang làm, ca: 1 là lượt lấy câu của cả chương), xl (ngày gần nhất làm xong một lượt của từng chương).
   Tiến độ lưu từ trước không có các mục thêm sau, nên lấy giá trị trống. */
const TRONG = () => ({ bai: {}, cau: {}, sai: {}, lich: [], nen: '', tiep: {}, dang: {}, on: {}, nay: {}, hoc: {}, nhac: {}, dg: {}, vd: '', luot: null, xl: {} }), MOI_NGAY = 5, SO_CAU = 5;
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
/* ---------- ôn theo dạng (HK.dang), dùng chung cho mọi môn ----------
   Gặp một dạng lần đầu thì làm một câu mức 1. Các lần sau mỗi lần một câu, mức lên xuống theo kết quả.
   S.dg[dạng]: nac, hen như S.on; cau: câu vừa làm; muc: mức của lần tới; dung: lần trước tự làm đúng ngay; mo: số lần liền phải mở lời giải;
   xuong: vừa xuống mức; ke: câu đã xếp vào việc hôm nay; vi: vì sao hẹn sau 2 ngày; vung: đã vững, không hẹn nữa; luc: lúc vừa làm */
const DANG = HK.dang || {}, dangCua = id => Object.keys(DANG).find(d => DANG[d].cau.includes(goc(id)));
const daGap = d => DANG[d].cau.some(x => HK.soLan(x)), mucCau = (d, q) => DANG[d].muc.findIndex(m => m.includes(q)) + 1, caoNhat = d => DANG[d].muc.length;
/* đã học một bài giảng: đã đánh dấu học xong, hoặc đã làm xong câu luyện ở cuối bài đó (phòng khi quên đánh dấu) */
/* caChuong: chỉ bật trong lúc lapLuot chọn câu cho một lượt cả chương, khi đó câu của bài chưa học cũng được lấy */
let caChuong = false;
const daHoc = b => S.bai[b] === 'xong' || !!S.cau[HK.bai[b]?.khoi.at(-1).cau]?.lan, hocXong = q => caChuong || !HK.veBai?.[q] || daHoc(HK.veBai[q]), lucLam = q => Math.max(...nhom(q).map(x => S.cau[x]?.luc || S.cau[x]?.ngay || 0));
/* tiến độ lưu từ lúc chưa có mức: đã tự giải đúng câu mức nào thì lần sau lấy mức kế tiếp, mới giải từng bước thì mức 2 */
const mucDang = d => S.dg[d]?.muc ?? (daGap(d) ? Math.min(caoNhat(d), Math.max(1, ...DANG[d].cau.filter(HK.daDung).map(q => mucCau(d, q))) + 1) : 1), vuaDung = x => x?.dung ?? !!(x && !x.vi && (x.nac || x.vung));
/* câu kế tiếp của một dạng. Câu mới thì chỉ lấy khi đã học xong bài giảng cần cho câu đó. Dạng chưa gặp mà chưa học tới thì trả về '' */
const chonCau = d => {
  const g = DANG[d], x = S.dg[d], M = mucDang(d), vua = x?.cau, tren = [], duoi = [], lau = ds => ds.length ? ds.reduce((a, q) => lucLam(q) < lucLam(a) ? q : a) : '';
  if (!daGap(d)) return g.cau.find(q => S.dang[q]) || g.muc[0].find(hocXong) || '';
  for (let i = M + 1; i <= caoNhat(d); i++) tren.push(i); for (let i = M - 1; i > 0; i--) duoi.push(i);
  const dung = vuaDung(x), moi = [M, ...(dung ? tren : []), ...duoi].flatMap(i => g.muc[i - 1]).find(q => !HK.soLan(q) && hocXong(q)); if (moi) return moi;
  /* kiểu chưa tự giải đúng mà mức cao nhất không có câu nào thì gặp lại câu của kiểu đó, nếu không thì không bao giờ vững */
  const thieu = dung && x.nac >= MOC.length - 1 && (g.kieu || []).find(k => !k.some(HK.daDung) && !k.some(q => mucCau(d, q) === caoNhat(d))), cu = ds => lau(ds.filter(q => HK.soLan(q) && q !== vua)); if (thieu && cu(thieu)) return cu(thieu);
  for (const i of [M, ...duoi]) if (cu(g.muc[i - 1])) return cu(g.muc[i - 1]);
  return vua || cu(g.cau);
};
/* câu đã xếp vào việc hôm nay thì giữ nguyên tới hết ngày */
const keCua = d => { const x = S.dg[d]; return x?.ke && x.hen <= Date.now() && S.nay.ngay === homNay() && S.nay.ds.includes(x.ke) ? x.ke : chonCau(d); };
/* vững: qua mốc cuối, đã tự giải đúng một câu ở mức cao nhất, và kiểu nào cũng tự giải đúng ít nhất một câu */
const duVung = d => DANG[d].muc.at(-1).some(HK.daDung) && (DANG[d].kieu || []).every(k => k.some(HK.daDung));
HK.nhanDang = id => DANG[dangCua(id)]?.nhan || '';
HK.lanDau = id => { const d = dangCua(id); return d ? !daGap(d) : !HK.soLan(id); };
HK.coDang = id => !!dangCua(id);
/* gọi trước khi ghi số lần làm, vì mức và câu kế tiếp tính từ số lần làm */
const truocDang = d => ({ dau: !daGap(d), muc: mucDang(d), ke: daGap(d) ? keCua(d) : '' });
/* o.tu: 1 là đúng ngay, 2 là đúng sau một lần sửa, 0 là giải từng bước. o.hong: đã mở từng bước từ màn hình chỉ có ô đáp số cuối. o.kem: quá nửa số bước làm sai hoặc chưa biết làm */
const ghiDang = (id, o, t) => {
  const d = dangCua(id), g = goc(id), x = S.dg[d] || {}, mot = homNay() + MOC[0] * NGAY, y = { cau: g, muc: t.muc, dung: 0, mo: 0, luc: Date.now() };
  if (t.dau) { y.muc = o.kem ? 1 : Math.min(2, caoNhat(d)); y.vi = 'buoc'; }
  else if (o.tu === 1) { y.dung = 1; y.muc = Math.max(t.muc, Math.min(caoNhat(d), mucCau(d, g) + 1)); }
  else if (o.tu) y.vi = 'sua';
  else if (o.hong) { y.vi = 'mo'; y.mo = (x.mo || 0) + 1; if (y.mo > 1) { y.mo = 0; y.xuong = t.muc > 1 ? 2 : 1; y.muc = Math.max(1, t.muc - 1); } }
  else { y.vi = 'buoc'; y.mo = x.mo || 0; }
  if (!y.dung) { S.dg[d] = { ...y, nac: 0, hen: mot }; /* câu này còn bước hẹn làm lại đúng ngày đó thì bài khác cùng dạng lùi một ngày, để mỗi ngày một câu của dạng */ if (chonCau(d) !== g && khoaCua(id).some(k => S.sai[k].hen === mot)) S.dg[d].hen += NGAY; }
  else if (x.vung) S.dg[d] = { ...y, vung: 1 };
  /* chỉ tính là một lần ôn khi đã tới ngày, và không phải làm lại câu vừa làm trong khi web đưa câu khác. Luyện thêm trước ngày thì mức đổi, lịch giữ nguyên */
  else if (x.hen <= Date.now() && (g !== x.cau || t.ke === g)) { const n = Math.min(x.nac + 1, MOC.length - 1); S.dg[d] = x.nac + 1 >= MOC.length && duVung(d) ? { ...y, vung: 1 } : { ...y, nac: n, hen: homNay() + MOC[n] * NGAY }; }
  else S.dg[d] = { ...y, nac: x.nac || 0, hen: x.hen || mot, ...(x.ke && { ke: x.ke }) };
  luu();
};
/* câu trắc nghiệm, câu tìm bước sai của môn có chia dạng: chọn đúng ngay là tự làm đúng, chọn lại mới đúng là sửa một lần */
HK.xongChon = (id, dung) => { const d = dangCua(id), t = d && truocDang(d); HK.ghiCau(id, dung); if (d) ghiDang(id, { tu: dung ? 1 : 2, kem: !dung }, t); else if (dung) HK.dung(id, 0); };
/* làm xong một câu trắc nghiệm. lan: số lần chọn sai, 0 là đúng ngay, 1 là chọn lại mới đúng, 2 là cần mở lời giải. Chỉ đếm là làm đúng khi đúng ngay */
HK.xongTN = (id, bo, lan) => {
  const d = dangCua(id), t = d && truocDang(d), g = goc(id), q = HK.cau[g], mot = homNay() + MOC[0] * NGAY, x = S.on[g], chuaTu = !tong(id, 'tu'), vi = lan === 1 ? 'sua' : 'mo'; S.tiep[id] = bo + 1; delete S.dang[id];
  if (!lan) HK.dungCa(id, bo); else khoaCua(id).forEach(k => { S.sai[k] = { ...S.sai[k], nac: 0, hen: mot, bo }; });
  if (!d && !khoaCua(id).length) { if (lan) S.on[g] = { nac: 0, hen: mot, vi }; /* câu hiểu đúng ngay thì không hẹn ôn */ else if (x ? !x.nac || x.hen <= Date.now() : chuaTu && q.loai === 'buoc') { const n = x ? x.nac + 1 : 1; if (n >= MOC.length) delete S.on[g]; else S.on[g] = { nac: n, hen: homNay() + MOC[n] * NGAY }; } }
  if (q.onO || d) delete S.on[g];
  HK.ghiCau(id, !lan); if (!lan) { const c = S.cau[id]; c.tu = (c.tu || 0) + 1; c.ngay = homNay(); luu(); }
  /* lần đầu gặp dạng cũng tính theo kết quả, vì không còn lượt giải từng bước */
  if (d) ghiDang(id, { tu: lan > 1 ? 0 : lan + 1, hong: lan > 1 }, { ...t, dau: false }); luu();
};
/* câu tới của dạng có phải chính câu này không, và bài giảng cần đọc lại khi vừa hai lần liền phải mở từng bước */
HK.keLaChinh = id => { const d = dangCua(id); return !!d && chonCau(d) === goc(id); };
HK.xuongMuc = id => S.dg[dangCua(id)]?.xuong || 0;
/* lần ôn tới của dạng chứa câu này: sau mấy ngày, hoặc 'vung' */
HK.ngayDang = id => { const x = S.dg[dangCua(id)]; return x?.vung ? 'vung' : x?.hen > Date.now() ? sauNgay(x.hen) : ''; };
/* tiến độ lưu từ lúc còn ôn theo từng câu: đổi lịch của các câu cùng dạng thành lịch của dạng, giữ ngày hẹn sớm nhất */
const gopDang = () => {
  let doi = false;
  for (const d in DANG) {
    const ds = Object.keys(S.on).filter(k => dangCua(k) === d).sort((a, b) => S.on[a].hen - S.on[b].hen);
    if (!S.dg[d] && daGap(d)) { const x = S.on[ds[0]], cau = ds[0] || DANG[d].cau.find(c => HK.soLan(c)), buoc = Object.keys(S.sai).filter(k => dangCua(k.split('/')[0]) === d).map(k => S.sai[k].hen); S.dg[d] = { nac: x?.nac || 0, hen: x?.hen ?? (buoc.length ? Math.min(...buoc) : homNay() + MOC[0] * NGAY), cau, ...(x ? x.vi && { vi: x.vi } : { vi: 'buoc' }) }; doi = true; }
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
  const d = dangCua(id), truoc = d && truocDang(d); if (d) { if (o.tu === 2) khoaCua(id).forEach(k => { S.sai[k] = { ...S.sai[k], nac: 0, hen: mot, bo: o.bo }; }); }
  else if (o.hen && !o.tu) { if (o.coBuoc) delete S.on[g]; else hen2(o.hong ? 'mo' : 'buoc'); }
  else if (o.tu === 2) { khoaCua(id).forEach(k => { S.sai[k] = { ...S.sai[k], nac: 0, hen: mot, bo: o.bo }; }); if (khoaCua(id).length) delete S.on[g]; else hen2('sua'); }
  else if (o.tu && (x ? !x.nac || x.hen <= Date.now() : chuaTu && !khoaCua(id).length)) { const n = x ? x.nac + 1 : 1; if (n >= MOC.length) delete S.on[g]; else S.on[g] = { nac: n, hen: homNay() + MOC[n] * NGAY }; }
  if (HK.cau[g].onO) delete S.on[g];
  HK.ghiCau(id, o.dung); if (o.tu) { const c = S.cau[id]; c.tu = (c.tu || 0) + 1; c.ngay = homNay(); luu(); }
  if (d) ghiDang(id, o, truoc);
};
gopDang();
/* đề này đã được giải từng bước ở cuối một bài giảng mà chưa làm lần nào ở đây: trả về số thứ tự bài giảng */
HK.baiDaGiai = id => { const k = !S.cau[id]?.lan && nhom(id).find(x => x !== id && S.cau[x]?.lan); if (!k) return 0; for (const m of HK.mon) for (const c of m.chuong) { const i = (c.bai || []).findIndex(b => HK.bai[b]?.khoi.some(x => x.cau === k)); if (i >= 0) return i + 1; } return 0; };
const ngay = h => { const d = new Date(h); return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`; };
const sauNgay = h => `sau ${Math.round((h - homNay()) / NGAY)} ngày (${ngay(h)})`;
/* ngày gặp lại gần nhất của một câu, dạng “sau 2 ngày (02/01)” */
HK.ngayGap = id => { const h = [...khoaCua(id).map(k => S.sai[k].hen), ...(S.on[goc(id)] ? [S.on[goc(id)].hen] : [])].filter(x => x > Date.now()); if (!h.length) return ''; return sauNgay(Math.min(...h)); };
HK.ghiCau = (id, d) => { const c = S.cau[id] || { lan: 0, dung: 0 }; c.lan++; if (d) c.dung++; c.luc = Date.now(); S.cau[id] = c; S.vd = dangCua(id) || ''; luu(); };
const $ = document.getElementById('trang'), theo = id => HK.mon.find(m => m.id === id), baiCua = m => m.chuong.flatMap(c => c.bai || []);
const nen = () => { document.documentElement.dataset.nen = S.nen || (document.documentElement.dataset.theme === 'dark' ? 'toi' : 'sang'); document.getElementById('nen').textContent = document.documentElement.dataset.nen === 'toi' ? 'Nền sáng' : 'Nền tối'; };
document.getElementById('nen').onclick = () => { S.nen = document.documentElement.dataset.nen === 'toi' ? 'sang' : 'toi'; luu(); nen(); };
/* mọi lần gặp lại: b là thứ tự bước, không có b là gặp lại cả bài, dg là lần ôn của một dạng */
const moiHen = () => [...Object.entries(S.sai).map(([k, x]) => ({ id: k.split('/')[0], b: +k.split('/')[1], ...x })), ...Object.entries(S.on).map(([id, x]) => ({ id, ...x })), ...Object.entries(S.dg).filter(([d, x]) => DANG[d] && x.hen).map(([dg, x]) => ({ ...x, id: keCua(dg), dg }))].filter(x => HK.cau[x.id]);
/* mỗi ngày nhắc tối đa MOI_NGAY bài: bước từng sai trước, rồi tới bài hẹn sớm hơn. Bài đã nhắc hôm nay làm xong rồi vẫn tính vào số đó */
const toiHan = () => {
  const han = moiHen().filter(x => x.hen <= Date.now()).sort((a, b) => (a.b === undefined) - (b.b === undefined) || a.hen - b.hen).map(x => x.id).filter((x, i, a) => a.indexOf(x) === i);
  /* chọn xong thì xếp bài quá hạn lâu nhất lên đầu, rồi giữ nguyên thứ tự đó cả ngày */
  const hanCua = id => Math.min(...moiHen().filter(x => x.id === id && x.hen <= Date.now()).map(x => x.hen));
  const nay = S.nay.ngay === homNay() ? S.nay.ds : [], coDang = new Set(nay.map(dangCua)), motDang = x => { const d = dangCua(x); if (!d) return true; if (coDang.has(d)) return false; coDang.add(d); return true; };
  /* một dạng mỗi ngày một câu, câu còn lại dời sang ngày sau */
  const ds = [...nay, ...han.filter(x => !nay.includes(x) && motDang(x)).slice(0, Math.max(0, MOI_NGAY - nay.length)).sort((a, b) => hanCua(a) - hanCua(b))];
  if (S.nay.ngay !== homNay() || ds.length !== nay.length) { const ke = ds.filter(q => !nay.includes(q)).map(q => [dangCua(q), q]).filter(([d, q]) => S.dg[d]?.hen <= Date.now() && keCua(d) === q); S.nay = { ngay: homNay(), ds }; ke.forEach(([d, q]) => { S.dg[d].ke = q; }); luu(); }
  /* sai một bước rồi bỏ dở thì ngày gặp lại đã dời, nhưng bài chưa xong nên vẫn còn trong hôm nay */
  return ds.filter(x => han.includes(x) || S.dang[x]);
};
const the = (t, html, cls) => { const e = document.createElement(t); if (cls) e.className = cls; e.innerHTML = html; return e; };
/* mon: mã môn để khung trang lấy tone, trang chung cho cả năm môn thì để trống */
const cho = (ma, ten, mon = ma) => { document.getElementById('cho').innerHTML = ten ? `<a href="#${ma}">${ten}</a>` : ''; if (mon) document.documentElement.dataset.mon = mon; else delete document.documentElement.dataset.mon; };
/* ---------- trang chủ ---------- */
const buoiKe = () => { const n = new Date(), t = (n.getDay() + 6) % 7, p = n.getHours() * 60 + n.getMinutes(); return S.lich.filter(l => theo(l.mon)).map(l => { const [h, m] = l.gio.split(':').map(Number), g = h * 60 + m; let c = (l.thu - t) * 1440 + g - p; return { ...l, toi: c > 0 ? c : c + 10080, qua: c <= 0 ? -c : 10080 - c }; }); };
const luc = c => c < 1440 && new Date().getHours() * 60 + new Date().getMinutes() + c < 1440 ? 'hôm nay' : c < 2880 && new Date().getHours() * 60 + new Date().getMinutes() + c < 2880 ? 'ngày mai' : '';
const baiKe = (m, k) => { const ds = baiCua(m); return k === 'truoc' ? ds.find(b => !S.bai[b]) : ds.find(b => S.bai[b] === 'doc') || ds.find(b => S.bai[b] !== 'xong'); };
/* chương đã học xong mọi bài mà trang luyện tập còn câu chưa làm lần nào, và bài b nằm ở chương sau */
/* các câu hiện sẵn ở trang luyện tập: mỗi dạng một câu để gặp lần đầu, và mọi câu không thuộc dạng nào. Câu còn lại chờ tới ngày ôn */
const hienSan = c => c.luyen.filter(q => { const d = dangCua(q); return !d || q === (DANG[d].cau.find(x => HK.soLan(x)) || chonCau(d) || DANG[d].cau[0]); });
const dangTrong = c => Object.keys(DANG).filter(d => DANG[d].cau.some(q => c.luyen.includes(q)));
/* một lượt luyện tập: câu tới ngày ôn, dạng chưa gặp, câu phụ chưa làm, dạng lâu chưa gặp, rồi câu đã làm lâu nhất. Chỉ lấy câu của bài giảng đã học xong.
   Vòng đầu giữ cho lượt có cả hai loại: nhiều nhất 3 câu tính và 2 câu hiểu, mỗi dạng một câu. Chưa đủ câu thì vòng sau bỏ hai giới hạn đó.
   ca: lượt cả chương, lấy cả câu của bài chưa học. Chưa học bài nào có câu luyện tập thì lượt nào cũng là lượt cả chương */
const xaoDs = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const coHoc = c => c.luyen.some(hocXong);
const lapLuot = (c, ca) => { const han = toiHan(); caChuong = !!ca; try { return chonLuot(c, han); } finally { caChuong = false; } };
const chonLuot = (c, han) => {
  const ds = dangTrong(c), co = c.luyen.filter(hocXong), tinh = q => HK.cau[q].loai === 'buoc', ra = [], coDang = new Set();
  const nhom = [han.filter(q => c.luyen.includes(q)), xaoDs(ds.filter(d => !daGap(d)).map(chonCau).filter(Boolean)), xaoDs(co.filter(q => !dangCua(q) && !HK.soLan(q) && !HK.cau[q].onO)),
    ds.filter(d => daGap(d) && !S.dg[d]?.vung).sort((x, y) => (S.dg[x]?.luc || 0) - (S.dg[y]?.luc || 0)).map(chonCau), co.filter(q => HK.soLan(q) || !dangCua(q)).sort((x, y) => lucLam(x) - lucLam(y))];
  const them = (q, chat) => { const d = dangCua(q); if (!q || ra.length >= SO_CAU || ra.includes(q) || d && coDang.has(d) || chat && ra.filter(x => tinh(x) === tinh(q)).length >= (tinh(q) ? 3 : 2)) return; ra.push(q); if (d) coDang.add(d); };
  for (const chat of [true, false]) nhom.forEach(n => n.forEach(q => them(q, chat))); return xaoDs(ra);
};
const chuaLam = c => hienSan(c).filter(q => !HK.soLan(q));
/* số dạng chưa gặp mà đã học đủ bài giảng. Có dạng như vậy thì nhắc luyện tập ngay, không đợi học xong cả chương */
const dangMo = c => dangTrong(c).filter(d => !daGap(d) && chonCau(d)).length, hetBai = c => c.bai.every(x => S.bai[x] === 'xong');
const canLuyen = (m, b) => m.chuong.find((c, i) => c.luyen && (dangMo(c) || hetBai(c) && chuaLam(c).length && !(b && m.chuong.findIndex(x => x.bai?.includes(b)) <= i)));
/* tên câu trắc nghiệm là cả câu hỏi, nên cắt ở chỗ ngắt từ, không cắt giữa một ký hiệu */
const gonTen = t => { if (t.length <= 92) return t; let c = t.slice(0, 92); do c = c.slice(0, c.lastIndexOf(' ')); while ((c.match(/\*/g) || []).length % 2 || c.lastIndexOf('{') > c.lastIndexOf('}')); return c.replace(/[,.:;]$/, '') + '…'; };
const chuongCua = b => { const m = theo(HK.bai[b].mon), i = m.chuong.findIndex(c => c.bai?.includes(b)); return { m, ten: `chương ${i + 1}` }; };
const monCau = id => theo(HK.bai[HK.baiCuaCau(id)]?.mon) || HK.mon.find(m => m.chuong.some(c => c.luyen?.includes(id)));
/* một câu cần ôn trên trang chủ */
function viecLai(id, xong) {
  const q = HK.cau[id], han = moiHen().filter(x => x.id === id && x.hen <= Date.now()), buoc = han.filter(x => x.b !== undefined).sort((a, b) => a.b - b.b), tre = han.length ? Math.round((homNay() - Math.min(...han.map(x => x.hen))) / NGAY) : 0, sau = HK.ngayGap(id);
  const on = han.find(x => x.dg), saud = HK.ngayDang(id), m = monCau(id), ly = xong ? (saud && saud !== 'vung' ? `gặp câu khác cùng dạng ${saud}` : sau ? `gặp lại ${sau}` : 'bạn đã nắm câu này') : q.loai !== 'buoc' ? han[0]?.nac ? 'tới ngày ôn' : 'lần trước chọn sai' : !buoc.length && on ? (vuaDung(on) ? 'tới ngày ôn' : { buoc: 'câu cùng dạng lần trước giải từng bước', sua: 'câu cùng dạng lần trước chọn lại mới đúng' }[on.vi] || 'câu cùng dạng lần trước chưa làm được') : !buoc.length ? (han[0]?.nac ? 'tới ngày ôn' : { buoc: 'lần trước giải từng bước', sua: 'lần trước chọn lại mới đúng' }[han[0]?.vi] || 'lần trước chưa làm được')
    : `lần trước ${buoc.every(x => x.cb) ? 'chưa biết làm' : 'sai'} ${buoc.length > 1 ? buoc.length : 'một'} bước`;
  return { mon: m.id, tenMon: m.ten, ten: gonTen(q.ten || q.hoi || q.de), tre: tre > 0 ? `quá hạn ${tre} ngày` : '', lyDo: `Ôn lại, ${ly}`, nut: 'Làm bài', href: 'on-lai/' + id, xong };
}
/* bài học và trang luyện tập cần nhắc hôm nay. Mỗi loại của một môn chỉ nhắc một việc mỗi ngày, làm xong thì ghi Đã xong chứ không đẩy thêm việc mới */
function viecHoc() {
  const kes = buoiKe(), cu = S.hoc.ngay === homNay() ? S.hoc.ds : {}, ds = { ...cu }, them = (k, v) => { if (v && !ds[k]) ds[k] = v; };
  const vua = [...kes].filter(x => x.qua < 4320).sort((a, b) => a.qua - b.qua).find(x => baiCua(theo(x.mon)).some(b => S.bai[b] === 'doc')), sap = [...kes].sort((a, b) => a.toi - b.toi).find(x => baiKe(theo(x.mon), 'truoc')), m = theo(sap?.mon || HK.mon[0].id), b = baiKe(m, 'truoc');
  if (vua) them('tron:' + vua.mon, baiCua(theo(vua.mon)).find(x => S.bai[x] === 'doc'));
  [...new Set([vua?.mon, m.id])].filter(Boolean).forEach(k => { const x = theo(k), c = canLuyen(x, b && HK.bai[b].mon === k ? b : ''); if (c) them('luyen:' + k, c.id); });
  them('doc:' + m.id, b); if (S.hoc.ngay !== homNay() || Object.keys(ds).length !== Object.keys(cu).length) { S.hoc = { ngay: homNay(), ds }; luu(); }
  const khi = k => { const x = kes.filter(y => y.mon === k).sort((a, c) => a.toi - c.toi)[0]; if (!x) return ''; const l = luc(x.toi); return `Đọc trước cho buổi ${l ? `${x.gio} ${l}` : `${THU[x.thu].toLowerCase()} lúc ${x.gio}`}`; };
  return Object.entries(ds).filter(([k, v]) => k.startsWith('luyen') ? theo(k.split(':')[1])?.chuong.some(c => c.id === v && c.luyen) : HK.bai[v]).map(([k, v]) => {
    const [loai, mon] = k.split(':'), x = theo(mon);
    if (loai === 'luyen') { const c = x.chuong.find(y => y.id === v), i = x.chuong.indexOf(c) + 1, mo = dangMo(c), het = hetBai(c), con = het ? chuaLam(c).length : mo; return { tt: 1, mon, tenMon: x.ten, ten: `Luyện tập chương ${i}`, lyDo: S.xl[`${mon}-${v}`] === homNay() ? 'Đã làm một lượt hôm nay' : con && !het ? `Một lượt ${SO_CAU} câu, có ${mo} dạng mới từ bài vừa học` : con ? `Một lượt ${SO_CAU} câu, còn ${con} câu chưa làm` : 'Đã làm hết các câu cần làm lúc này', nut: 'Luyện tập', href: `${mon}-${v}-luyen`, xong: !con || S.xl[`${mon}-${v}`] === homNay() }; }
    const ch = chuongCua(v).ten, ten = HK.bai[v].ten, phut = HK.bai[v].phut;
    if (loai === 'tron') return { tt: 0, mon, tenMon: x.ten, ten, lyDo: `Lớp vừa học, ${ch}, đọc trọn bài và làm câu cuối bài`, nut: 'Vào học', href: v, xong: S.bai[v] === 'xong' };
    return { tt: 2, mon, tenMon: x.ten, ten, lyDo: S.bai[v] ? `Bài mới, ${ch}, ${S.bai[v] === 'xong' ? 'đã học xong' : 'đã đọc trước'}` : `${khi(mon) || 'Bài mới'}, ${ch}, ${phut} phút`, nut: khi(mon) ? 'Đọc trước' : 'Vào học', href: v, xong: !!S.bai[v] };
  }).sort((a, c) => a.tt - c.tt);
}
/* độ dài đoạn của chương trên thanh tiến trình, khai báo ở HK.doDai trong noidung/mon.js. Môn chưa khai báo thì các đoạn bằng nhau */
const dai = (m, c) => { const [gio, kho] = HK.doDai[m.id]?.[c.id] || [1, 1]; return gio * [1, 1.25, 1.5][kho - 1]; };
function duLieuNha() {
  const con = toiHan(), lai = S.nay.ds.filter(id => HK.cau[id]).map(id => viecLai(id, !con.includes(id))), hoc = viecHoc(), viec = [...lai, ...hoc], n = viec.filter(v => !v.xong).length, t = (new Date().getDay() + 6) % 7, p = new Date().getHours() * 60 + new Date().getMinutes(), dauTuan = new Date(homNay()); dauTuan.setDate(dauTuan.getDate() - t);
  const moi = !S.lich.length && !Object.keys(S.bai).length && !Object.keys(S.cau).length && !lai.length, mai = new Date(homNay()); mai.setDate(mai.getDate() + 1);
  /* bài chưa tới ngày, và bài dư của hôm nay dời sang ngày mai */
  const sau = {}; moiHen().filter(x => !con.includes(x.id)).forEach(x => { const h = Math.max(x.hen, mai.getTime()); sau[x.id] = Math.min(sau[x.id] ?? h, h); }); const hen = Object.entries(sau), cacNgay = Object.values(sau), gan = Math.min(...cacNgay), cung = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
  /* các câu của một ngày xếp theo thứ tự môn, để khối cùng màu nằm liền nhau */
  const lai1 = ids => ({ lai: ids.length, laiMon: ids.map(x => monCau(x).id).sort((a, b) => HK.mon.findIndex(m => m.id === a) - HK.mon.findIndex(m => m.id === b)) });
  const tuan = THU.map((ten, d) => { const g = new Date(dauTuan); g.setDate(g.getDate() + d); return { ten, nay: d === t, mai: d === t + 1, sau: d > t, lop: S.lich.filter(l => l.thu === d && theo(l.mon)).sort((a, b) => a.gio < b.gio ? -1 : 1).map(l => { const [h, m] = l.gio.split(':').map(Number); return { mon: l.mon, ma: theo(l.mon).ma, gio: l.gio, qua: d < t || (d === t && h * 60 + m <= p) }; }), ...lai1(d === t ? con : d < t ? [] : hen.filter(x => cung(x[1], g)).map(x => x[0])) }; });
  const du = moiHen().filter(x => x.hen <= Date.now() && !S.nay.ds.includes(x.id)).map(x => x.id).filter((x, i, a) => a.indexOf(x) === i).length, ngayGan = cacNgay.length ? `${cung(gan, mai) ? 'ngày mai' : `${THU[(new Date(gan).getDay() + 6) % 7].toLowerCase()}, ${ngay(gan)}`}, ${cacNgay.filter(h => cung(h, gan)).length} câu` : '';
  const m0 = theo(S.lich[0]?.mon || '') || HK.mon[0], ke = baiKe(baiKe(m0, 'truoc') ? m0 : HK.mon[0], 'truoc'), hom = `${THU[t]}, ${ngay(homNay())}`;
  return {
    viec, tuan, coLich: S.lich.length > 0, nhac: moi || S.nhac.da ? null : S.nhac, luuNhac: x => { S.nhac = x; luu(); },
    tua: moi ? 'Bắt đầu học' : 'Hôm nay', ngay: moi ? hom : `${hom}, ${!viec.length ? 'không có việc' : n ? `còn ${n} việc` : 'đã xong'}`,
    phu: moi ? '' : [con.length && du ? `Còn ${du} câu dời sang ngày mai.` : '', !con.length && ngayGan ? `Lần ôn tới: ${ngayGan}.` : '', !n && ke ? `Học tiếp: <a href="#${ke}">${md(HK.bai[ke].ten)}</a>` : ''].filter(Boolean).join(' '),
    mon: HK.mon.map(m => { const ds = baiCua(m), het = b => S.bai[b] === 'xong', co = m.chuong.map((c, i) => ({ c, i })).filter(x => x.c.bai), dang = co.find(x => x.c.bai.some(b => !het(b))), lt = co.filter(x => x.c.luyen?.some(q => HK.soLan(q))).map(x => ({ so: x.i + 1, n: x.c.luyen.length, d: x.c.luyen.filter(q => HK.daDung(q)).length })), xl = lt.filter(x => x.d === x.n).map(x => x.so), dl = lt.filter(x => x.d < x.n), x = ds.filter(het).length;
      return { href: m.id, ten: m.ten, xong: x, tong: ds.length, chuong: co.map(({ c, i }) => ({ so: i + 1, href: `${m.id}-${c.id}`, tong: c.bai.length, dai: dai(m, c), xong: c.bai.filter(het).length, dang: x > 0 && dang?.i === i })), loi: [x ? dang ? `Chương ${dang.i + 1}: ${dang.c.ten}.` : 'Đã học xong mọi bài.' : '', xl.length ? `Luyện tập xong chương ${xl.join(', ').replace(/, (\d+)$/, ' và $1')}.` : '', dl.length ? `Luyện tập ${dl.map(x => `chương ${x.so}: ${x.d}/${x.n} câu`).join(', ')}.` : ''].filter(Boolean).join(' ') }; })
  };
}
function trangChu() { cho(); $.className = 'rong bai'; $.append(HK.trangChu(duLieuNha())); HK.veTuan($.querySelector('.tuan'), true); }
/* ---------- môn, bài, luyện, sổ ---------- */
const NHAN = { doc: 'Đã đọc trước', xong: 'Đã học xong' };
/* môn không có công thức thì đặt tên khác cho sổ, khai báo soTay: [tên, câu giới thiệu] trong noidung/mon.js */
const tenSo = m => m.soTay || ['Sổ công thức', 'Mỗi dòng ghi công thức, nghĩa từng ký hiệu và lúc nào thì dùng.'];
function trangMon(m, den) {
  cho('', '', m.id); $.className = 'rong bai';
  /* chương để luyện tập ngay: chương có lượt đang dở, rồi chương học gần nhất, chưa học gì thì chương đầu */
  const cl = m.chuong.filter(c => c.luyen), lt = cl.find(c => dangLuot(m, c)) || cl.filter(c => c.bai.some(daHoc)).at(-1) || cl[0], so = HK.so.some(s => s.mon === m.id);
  $.append(the('section', `<h1>${m.ten}</h1><p>${md(m.gioi)}</p><p class="phu">${md(m.thi)}</p>${lt || so ? `<div class="hang">${lt ? `<a class="nut chinh" href="#${maLuot(m, lt)}-luyen">Luyện tập chương ${m.chuong.indexOf(lt) + 1}</a>` : ''}${so ? `<a class="nut" href="#${m.id}-so">${tenSo(m)[0]}</a>` : ''}</div>` : ''}`));
  const co = m.chuong.some(c => c.bai);
  m.chuong.forEach((c, i) => (c.bai || !co && m.chuong.length === 1) && $.append(the('section', `<h2${c === den ? ' data-den' : ''}>${m.chuong.length > 1 ? `Chương ${i + 1}. ` : ''}${c.ten}</h2>${c.soan ? `<p class="phu">${c.soan}</p>` : ''}${c.bai ? `<div class="dong">${c.bai.map((b, j) => `<a href="#${b}"><span class="ma">Bài ${j + 1}</span><span class="ten">${md(HK.bai[b].ten)}</span><span class="tt">${NHAN[S.bai[b]] || ''}</span></a>`).join('')}${c.luyen ? `<a href="#${m.id}-${c.id}-luyen"><span class="ma">Luyện tập</span><span class="ten">${c.luyen.length} câu</span><span class="tt">Đúng ${c.luyen.filter(q => HK.daDung(q)).length}/${c.luyen.length}</span></a>` : ''}</div>` : '<p class="phu">Sắp có</p>'}`)));
  /* chương chưa có bài thì gom vào một danh sách, để trang không dài ra vì các chương trống */
  const trong = m.chuong.filter(c => !c.bai); if (trong.length && m.chuong.length > 1) $.append(the('section', `<h2>${co ? 'Chương sắp có' : 'Sắp có'}</h2><div class="dong hai">${trong.map(c => `<div><span class="ten">Chương ${m.chuong.indexOf(c) + 1}. ${c.ten}</span></div>`).join('')}</div>`));
}
const KHOI = {
  h: x => the('h2', md(x.h)), hinh: x => HK.hinh(x.hinh), ds: x => the('ol', x.ds.map(t => `<li>${md(t)}</li>`).join(''), 'y'),
  /* khung có từ hai công thức trở lên: mỗi công thức một dòng, các dấu bằng đầu tiên thẳng cột */
  ct: x => { const ds = HK.tach(x.ct), nh = ds.length > 1; return the('div', `<div>${nh ? ds.map(c => { const h = md(c), i = h.search(/[ \u00a0][=≈≤≥][ \u00a0]/); return `<span>${h.slice(0, i)}</span><span>${h.slice(i + 1)}</span>`; }).join('') : md(x.ct)}</div><ul>${x.khi.map(t => `<li>${md(t)}</li>`).join('')}</ul>`, nh ? 'ct nh' : 'ct'); },
  mau: x => { const e = the('div', x.mau.map((s, i) => `<div><span class="sb">${i + 1}</span><div><div>${md(s[0])}</div><div class="tinh">${HK.phep(s[1])}</div><div class="vi">${md(s[2])}</div></div></div>`).join(''), 'mau'); return e; },
  doi: x => { const e = the('div', '', 'doi'); [['d', 'Cách đúng', x.doi[0]], ['x', 'Cách hay nhầm', x.doi[1]]].forEach(([k, t, o]) => { const d = the('div', `<h3>${t}</h3>`, k); if (o.hinh) d.insertAdjacentHTML('beforeend', `<svg class="hinh" role="img" aria-label="${t}" viewBox="${o.khung.join(' ')}">${(b => (o.hinh(b), b.s))(new HK.But())}</svg>`); d.append(the('p', md(o.t))); e.append(d); }); return e; },
  them: x => { const e = the('details', `<summary>${md(x.them)}</summary><div></div>`); x.nd.forEach(k => e.lastElementChild.append(khoi(k))); return e; },
  /* bảng số: cot là hàng tiêu đề, hang là các dòng */
  bang: x => the('div', `<table><thead><tr>${x.bang.cot.map(t => `<th scope="col">${md(t)}</th>`).join('')}</tr></thead><tbody>${x.bang.hang.map(h => `<tr>${h.map(t => `<td>${md(t)}</td>`).join('')}</tr>`).join('')}</tbody></table>`, 'bang'),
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
const maLuot = (m, c) => `${m.id}-${c.id}`, dangLuot = (m, c) => S.luot?.ma === maLuot(m, c) && S.luot.i < S.luot.ds.length && S.luot.ds.every(q => HK.cau[q]) ? S.luot : null;
function trangLuyen(m, c) {
  cho(m.id, m.ten); $.className = 'bai'; const xong = c.luyen.filter(q => HK.daDung(q)).length, ma = maLuot(m, c), dl = dangLuot(m, c), hoc = coHoc(c), het = c.luyen.every(hocXong), n = lapLuot(c, !hoc).length, ds = dangTrong(c), sauBai = q => c.bai.indexOf(HK.veBai[q]) + 1, chuaHoc = c.bai.find(b => !daHoc(b));
  $.append(the('section', `<h1>Luyện tập chương ${m.chuong.indexOf(c) + 1}</h1><p class="phu">${c.ten}, đúng ${xong}/${c.luyen.length} câu</p><div class="hang">${dl ? `<a class="nut chinh" href="#${ma}-luot">Làm tiếp, câu ${dl.i + 1}/${dl.ds.length}</a>` : `<button type="button" class="nut chinh" data-luot="${hoc ? '' : 1}">Bắt đầu lượt ${n} câu</button>${!hoc ? `<a class="nut" href="#${chuaHoc}">Học bài ${c.bai.indexOf(chuaHoc) + 1}</a>` : het ? '' : `<button type="button" class="nut" data-luot="1">Lượt ${lapLuot(c, true).length} câu cả chương</button>`}`}</div>${dl || het ? '' : `<p class="phu">${hoc ? 'Lượt thường chỉ có câu của các bài bạn đã học. Lượt cả chương có thêm câu của bài chưa học.' : 'Bạn chưa học bài nào có câu luyện tập, nên lượt này lấy câu của cả chương.'}</p>`}`));
  $.querySelectorAll('[data-luot]').forEach(x => x.addEventListener('click', () => { batLuot(m, c, x.dataset.luot); location.hash = ma + '-luot'; }));
  if (ds.length) {
    /* mỗi vạch là một mức khó của dạng, vạch đậm là mức đã qua */
    const TEN_MUC = ['dễ', 'vừa', 'cỡ đề thi'], vung = d => S.dg[d]?.vung, qua = d => vung(d) ? caoNhat(d) : daGap(d) ? mucDang(d) - 1 : 0;
    const tt = d => vung(d) ? 'Đã vững' : daGap(d) ? `Câu tới: ${TEN_MUC[mucDang(d) - 1]}` : chonCau(d) ? 'Chưa làm' : `Học ở bài ${sauBai(DANG[d].muc[0][0])}`;
    $.append(the('section', `<div class="tua"><h2>Dạng bài</h2><span>Đã vững ${ds.filter(vung).length}/${ds.length}</span></div><div class="dong dang">${ds.map(d => `<div><span class="ten">${md(DANG[d].ten)}</span><span class="bac" aria-hidden="true">${DANG[d].muc.map((_, j) => `<i${j < qua(d) ? ' class="day"' : ''}></i>`).join('')}</span><span class="tt">${tt(d)}</span></div>`).join('')}</div>`, 'nha'));
  }
  /* danh sách đủ câu: ghi trạng thái, không ghi dạng */
  const tinh = q => HK.cau[q].loai === 'buoc', dong = ds => `<div class="dong hai">${ds.map(q => `<a href="#on-lai/${q}"><span class="ten">${md(gonTen(HK.cau[q].ten || HK.cau[q].hoi || HK.cau[q].de))}</span><span class="tt">${HK.daDung(q) ? 'Đã làm đúng' : HK.soLan(q) ? 'Đã làm' : ''}</span></a>`).join('')}</div>`;
  $.append(the('section', `<details><summary>Xem cả ${c.luyen.length} câu</summary><div><h3>Câu tính</h3>${dong(c.luyen.filter(tinh))}<h3>Câu hiểu</h3>${dong(c.luyen.filter(q => !tinh(q)))}</div></details>`));
  $.append(the('section', `<div class="hang"><a class="nut" href="#${m.id}">Danh sách bài</a>${sangChuong(m, c)}</div>`));
}
/* ---------- một lượt luyện tập ---------- */
const batLuot = (m, c, ca = !coHoc(c)) => { S.luot = { ma: maLuot(m, c), ...(ca && { ca: 1 }), ds: lapLuot(c, ca), i: 0, lan: [], loi: {} }; luu(); };
function trangLuot(m, c) {
  cho(m.id, m.ten); $.className = 'bai'; const ma = maLuot(m, c); if (S.luot?.ma !== ma || !S.luot.ds.every(q => HK.cau[q])) batLuot(m, c);
  const l = S.luot, N = l.ds.length, chuong = `Luyện tập chương ${m.chuong.indexOf(c) + 1}`; if (!N) { location.hash = ma + '-luyen'; return; }
  if (l.i >= N) return ketLuot(m, c);
  const sec = the('section', `<h1 class="an">${chuong}, câu ${l.i + 1} trên ${N}</h1><div class="luot" aria-hidden="true">${l.ds.map((_, j) => `<i${j <= l.i ? ' class="day"' : ''}></i>`).join('')}<span>Câu ${l.i + 1}/${N}</span></div>`);
  sec.append(HK.oTN(l.ds[l.i], { xong: k => {
    l.lan[l.i] = k.lan; k.loi.forEach(x => { l.loi[x] = (l.loi[x] || 0) + 1; }); l.i++; if (l.i >= N) S.xl[ma] = homNay(); luu();
    const e = the('div', `<button type="button" class="nut chinh">${l.i < N ? 'Câu tiếp theo' : 'Xem kết quả'}</button>`, 'hang'); e.firstElementChild.onclick = di; sec.querySelector('.cau>.phu')?.before(e); e.scrollIntoView({ block: 'nearest' });
  } })); $.append(sec);
}
function ketLuot(m, c) {
  const l = S.luot, dung = l.lan.filter(x => !x).length, loi = Object.entries(l.loi).sort((a, b) => b[1] - a[1]), doc = [...new Set(l.ds.filter((_, j) => l.lan[j]).map(HK.baiCuaCau))].filter(Boolean);
  $.append(the('section', `<h1>Đúng ngay ${dung}/${l.ds.length} câu</h1>${loi.length ? '' : '<p>Lượt này bạn không sai câu nào.</p>'}<div class="hang"><button type="button" class="nut chinh" data-moi>Làm lượt mới</button><a class="nut" href="#${maLuot(m, c)}-luyen">Về trang luyện tập</a></div>`)); $.querySelector('[data-moi]').onclick = () => { batLuot(m, c, l.ca || !coHoc(c)); di(); };
  if (loi.length) $.append(the('section', `<div class="tua"><h2>Lỗi đã gặp</h2></div><div class="dong hai">${loi.map(([t, n]) => `<div><span class="ten">${md(t)}</span><span class="tt">${n} lần</span></div>`).join('')}</div>`, 'nha'));
  if (doc.length) $.append(the('section', `<div class="tua"><h2>Nên đọc lại</h2></div><div class="dong hai">${doc.map(b => `<a href="#${b}"><span class="ten">${md(HK.bai[b].ten)}</span><span class="tt">Bài ${c.bai.indexOf(b) + 1}</span></a>`).join('')}</div>`, 'nha'));
}
function trangSo(m) {
  cho(m.id, m.ten); $.className = 'bai'; const co = m.chuong.filter(c => HK.so.some(s => s.mon === m.id && s.chuong === c.id)), so = c => m.chuong.indexOf(c) + 1;
  const dau = the('section', `<h1>${tenSo(m)[0]}</h1><p>${tenSo(m)[1]}</p>${co.length > 1 ? `<div class="hang">${co.map(c => `<button type="button" class="nut nho" data-c="${so(c)}">Chương ${so(c)}</button>`).join('')}</div>` : ''}`); $.append(dau);
  co.forEach(c => { const e = the('section', `<h2>Chương ${so(c)}. ${c.ten}</h2>`); e.id = 'so-' + so(c); HK.so.filter(s => s.mon === m.id && s.chuong === c.id).forEach(s => e.append(KHOI.ct(s))); $.append(e); });
  dau.onclick = e => { const b = e.target.closest('[data-c]'); if (b) document.getElementById('so-' + b.dataset.c).scrollIntoView(); };
}
/* mot: mở đúng một câu, từ trang chủ hoặc từ danh sách câu. Câu tới hạn thì cuối câu có nút sang câu cần ôn tiếp theo */
function trangOn(mot) {
  cho(); $.className = 'bai'; const h = toiHan(), gon = q => md(gonTen(HK.cau[q].ten || HK.cau[q].hoi || HK.cau[q].de));
  if (mot && HK.cau[mot]) {
    const m = monCau(mot), c = m.chuong.find(x => x.luyen?.includes(mot) || x.bai?.includes(HK.baiCuaCau(mot))), han = h.includes(mot), ke = han ? h.filter(x => x !== mot) : []; cho(m.id, m.ten);
    const e = the('section', `<h1 class="nho">${han ? 'Ôn lại' : 'Luyện tập'}</h1>${ke.length ? `<p class="phu">Sau câu này còn ${ke.length} câu</p>` : ''}`), nut = han ? `${ke.length ? `<a class="nut chinh" href="#on-lai/${ke[0]}">Câu tiếp theo</a>` : ''}<a class="nut${ke.length ? '' : ' chinh'}" href="#trang-chu">Về trang chủ</a>` : `<a class="nut" href="#${c?.luyen ? maLuot(m, c) + '-luyen' : m.id}">${c?.luyen ? 'Về trang luyện tập' : 'Danh sách bài'}</a>`;
    e.append(HK.oTN(mot)); $.append(e, the('section', `<div class="hang">${nut}</div>`)); return;
  }
  const sau = moiHen().filter(x => !h.includes(x.id) || x.hen > Date.now()).sort((a, b) => a.hen - b.hen), mai = homNay() + NGAY;
  $.append(the('section', `<h1>Ôn lại</h1>${h.length ? `<p>Hôm nay có ${h.length} câu cần ôn.</p><div class="hang"><a class="nut chinh" href="#on-lai/${h[0]}">Bắt đầu ôn</a></div><div class="dong hai">${h.map(q => `<a href="#on-lai/${q}"><span class="ten">${gon(q)}</span><span class="tt">${monCau(q).ma}</span></a>`).join('')}</div>` : '<p>Hôm nay không có câu nào cần ôn.</p>'}`));
  if (!sau.length) return;
  const viec = x => x.dg ? HK.soLan(x.id) ? 'Ôn dạng này với bộ số khác' : 'Câu khác cùng dạng với câu đã làm' : x.vi === 'mo' ? 'Lần trước chưa làm được' : x.vi === 'sua' ? 'Lần trước chọn lại mới đúng' : 'Ôn lại câu này';
  $.append(the('section', `<h2>Chưa tới ngày</h2><p class="phu">Mỗi ngày ôn tối đa ${MOI_NGAY} câu, câu dư dời sang ngày sau.</p><div class="dong hen">${sau.map(x => { const d = Math.max(x.hen, mai), b = HK.baiCuaCau(x.id); return `<a href="#${b}"><span class="ma">${THU[(new Date(d).getDay() + 6) % 7]}, ${ngay(d)}</span><span class="ten">${gon(x.id)}<span class="phu">${viec(x)}</span></span></a>`; }).join('')}</div>`));
}
/* ---------- lịch và tiến độ ---------- */
function trangLich() {
  cho(); $.className = 'bai'; const e = the('section', '<h1>Cài đặt</h1><h2>Thời khóa biểu</h2><p>Lịch chỉ lưu trong trình duyệt của bạn, không đưa lên mạng.</p><form class="bieu"></form><div class="dong"></div>'); $.append(e);
  const fm = e.querySelector('form'), ds = e.querySelector('.dong'); fm.innerHTML = `<label for="l-mon">Môn<select id="l-mon">${HK.mon.map(m => `<option value="${m.id}">${m.ma} ${m.ten}</option>`).join('')}</select></label><label for="l-thu">Ngày<select id="l-thu">${THU.map((t, i) => `<option value="${i}">${t}</option>`).join('')}</select></label><label for="l-gio">Giờ bắt đầu<input id="l-gio" type="time" value="07:00" required></label><button class="nut chinh">Thêm buổi học</button>`;
  const v = () => { S.lich.sort((a, b) => a.thu - b.thu || (a.gio < b.gio ? -1 : 1)); ds.innerHTML = S.lich.map((l, i) => `<div><span class="ma">${THU[l.thu]}, ${l.gio}</span><span class="ten">${theo(l.mon).ten}</span><button type="button" class="nut nho" data-x="${i}">Xóa</button></div>`).join(''); };
  fm.onsubmit = x => { x.preventDefault(); S.lich.push({ mon: fm.querySelector('#l-mon').value, thu: +fm.querySelector('#l-thu').value, gio: fm.querySelector('#l-gio').value }); luu(); v(); }; ds.onclick = x => { const b = x.target.closest('[data-x]'); if (b) { S.lich.splice(+b.dataset.x, 1); luu(); v(); } }; v();
  const n = the('section', '<h2>Nhắc trên điện thoại</h2><p>Ứng dụng lịch trên điện thoại sẽ nhắc bạn mở web mỗi ngày.</p>'); n.append(HK.oNhac(S.nhac, x => { S.nhac = x; luu(); })); $.append(n);
  const t = the('section', '<h2>Chuyển tiến độ sang máy khác</h2><p>Xuất ở máy này, rồi nhập ở máy kia. Tiến độ gồm bài đã học, câu đang làm dở, ngày ôn và thời khóa biểu.</p><div class="hang"><button type="button" class="nut" data-tai>Tải file tiến độ</button><button type="button" class="nut" data-chep>Chép mã tiến độ</button><label class="nut" for="t-file">Nhập từ file<input id="t-file" type="file" accept=".json" hidden></label></div><label for="t-ma" class="phu">Hoặc dán mã tiến độ vào đây</label><textarea id="t-ma"></textarea><div class="hang"><button type="button" class="nut" data-nhap>Nhập từ mã</button><span role="status" class="phu"></span></div>'); $.append(t);
  const bao = x => { t.querySelector('[role=status]').textContent = x; }, nhap = x => { try { const o = JSON.parse(x); if (!o.bai || !o.sai) throw 0; S = { ...TRONG(), ...o }; luu(); gopCap(); gopDang(); nen(); v(); bao('Đã nhập tiến độ.'); } catch { bao('Mã này không đọc được, bạn kiểm tra lại nhé.'); } };
  t.onclick = async x => { const b = x.target.closest('button'); if (!b) return; const j = JSON.stringify(S); if ('tai' in b.dataset) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([j], { type: 'application/json' })); a.download = 'tien-do-hk262.json'; a.click(); bao('Nếu không thấy file tải về, bạn dùng nút Chép mã.'); } else if ('chep' in b.dataset) { t.querySelector('textarea').value = j; try { await navigator.clipboard.writeText(j); bao('Đã chép. Dán ở máy kia rồi bấm Nhập từ mã.'); } catch { t.querySelector('textarea').select(); bao('Bạn chép đoạn mã đang bôi đen nhé.'); } } else if ('nhap' in b.dataset) nhap(t.querySelector('textarea').value); };
  t.querySelector('#t-file').onchange = async x => { const q = x.target.files[0]; if (q) nhap(await q.text()); };
}
/* ---------- điều hướng ---------- */
/* web mở sẵn từ lâu thì chưa biết các bài mới thêm, nên nói rõ thay vì về trang chủ */
function trangLa() { cho(); $.className = 'bai'; const e = the('section', '<h1>Không có trang này</h1><p>Có thể bài này được thêm sau khi bạn mở web. Bạn tải lại trang để lấy bản mới nhất.</p><div class="hang"><button type="button" class="nut chinh">Tải lại trang</button><a class="nut" href="#trang-chu">Về trang chủ</a></div>'); e.querySelector('button').onclick = () => location.reload(); $.append(e); }
function di() {
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch { h = '?'; } $.replaceChildren(); nen(); const m = HK.mon.find(x => h === x.id || h.startsWith(x.id + '-')), c = m?.chuong.find(x => h === `${m.id}-${x.id}-luyen`), cl = m?.chuong.find(x => h === `${m.id}-${x.id}-luot`), ch = m?.chuong.find(x => h === `${m.id}-${x.id}`);
  if (HK.bai[h]) trangBai(HK.bai[h], h); else if (c?.luyen) trangLuyen(m, c); else if (cl?.luyen) trangLuot(m, cl); else if (m && h === m.id + '-so') trangSo(m); else if (m && (h === m.id || ch)) trangMon(m, ch); else if (h === 'lich') trangLich(); else if (h === 'on-lai' || h.startsWith('on-lai/')) trangOn(h.slice(7)); else if (!h || h === 'trang-chu') trangChu(); else trangLa();
  document.title = ($.querySelector('h1')?.textContent || 'Học kỳ 2') + ' | HK262'; scrollTo(0, 0); $.querySelector('[data-den]')?.scrollIntoView();
}
addEventListener('hashchange', di); let rs; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { const t = $.querySelector('.tuan'); if (t) HK.veTuan(t); }, 120); });
HK.di = di; di();
})();
