/* Luyện tập: bài từng bước, bài làm dở, bài chỉ có ô đáp số cuối, tìm bước sai, chọn phương án */
(() => {
const md = HK.md, LOAI = { buoc: 'Giải từng bước', cuoi: 'Tự giải trọn', do: 'Bài làm dở, điền tiếp', chon: 'Chọn phương án', timsai: 'Tìm bước sai' };
/* số nhỏ hơn 0.01 giữ 3 chữ số có nghĩa, để biến dạng như 0.000312 không bị làm tròn mất */
/* số nguyên từ 10 000 trở lên mới có khoảng trắng ngăn hàng nghìn, như trong sách. Khoảng trắng này không xuống dòng */
HK.ng = x => { const s = String(Math.round(x)); return Math.abs(x) < 9999.5 ? s : s.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); };
HK.soViet = v => { const a = Math.abs(v); if (a >= 9999.5) return HK.ng(v).replace('-', '−'); if (a > 0 && a < .01) return String(+v.toPrecision(3)).replace('-', '−'); const d = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : a >= 1 ? 3 : 5; return String(+v.toFixed(d)).replace('-', '−'); };
/* đọc số người học gõ: 12.5, 12,5, 12 500, 3.99e-4, và kiểu của máy tính cầm tay như 3.99x10^-4, 3.99 × 10^-4, 3.99·10^-4, 3.99.10^-4 */
const doc = s => { s = s.trim().replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.').replace(/[x×*·⋅.]10\^?\(?([-+]?\d+)\)?$/i, (m, e, i) => /\^|[-+]/.test(m) ? 'e' + e : m).replace(/^([-+]?)10\^\(?([-+]?\d+)\)?$/, '$11e$2'); return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? +s : NaN; };
HK.docSo = doc; const VIDU = 'ví dụ 12.5. Số rất nhỏ thì gõ 0.000399 hoặc 3.99e-4';
const gan = (a, b, t = .012) => Math.abs(a - b) <= Math.max(Math.abs(b) * t, 1e-9);
HK.gan = gan;
// vì sao con số vừa nhập sai: so với các lỗi hay gặp, rồi tới lỗi đơn vị
HK.viSao = (b, s, v) => lyDo(b, s, v) || (s.goi ? s.goi(b) : 'Con số này chưa khớp với công thức của bước này.');
const cachNham = (b, s, v) => (s.nham || []).find(n => gan(v, n.gt(b)));
const lyDo = (b, s, v) => cachNham(b, s, v)?.vi(b) || loiSo(b, s, v);
/* lỗi về con số, không đụng tới cách giải: dấu, đơn vị, làm tròn */
const loiSo = (b, s, v) => {
  const d = s.dap(b);
  if (gan(v, -d)) return 'Độ lớn đúng, nhưng dấu ngược. Bạn xem lại chiều dương của đại lượng này.';
  for (const [k, t] of [[1e3, 'gấp 1000 lần'], [1e-3, 'nhỏ hơn 1000 lần'], [1e6, 'gấp một triệu lần'], [1e-6, 'nhỏ hơn một triệu lần']]) if (gan(v, d * k)) return `Con số của bạn ${t} đáp số, thường là do đổi đơn vị. Bạn tính đáp số theo ${s.dv || 'số không đơn vị'}.`;
  if (gan(v, d, .06) && !cachNham(b, s, v)) return 'Con số của bạn gần đúng. Có thể bạn làm tròn quá sớm ở bước trước, bạn giữ thêm vài chữ số nhé.';
  return '';
};
const dau = (q, loai, ten = q.ten) => `<div class="loai">${LOAI[loai || q.loai]}${HK.daDung(q.id) ? q.cuoi ? ', đã tự giải đúng' : ', đã làm đúng' : ''}</div>${ten ? `<h3>${md(ten)}</h3>` : ''}`;
/* hai lần liền phải mở từng bước: nhắc đọc lại bài giảng */
const xuong = id => { const x = HK.xuongMuc(id), b = HK.baiCuaCau(id); return x ? `<div>Hai lần liền bạn cần mở từng bước${x > 1 ? ', nên web đưa bài dễ hơn' : ''}. Trước lần tới, bạn đọc lại bài <a href="#${b}">${md(HK.bai[b]?.ten || '')}</a>.</div>` : ''; };
/* phép thế số rồi tới kết quả; phép thế số chỉ có đúng con số kết quả thì ghi một lần */
const kq = (s, b) => { const t = s.the(b), r = HK.soViet(s.dap(b)), i = t.lastIndexOf(' = '), d = `<strong>${r}${s.dv ? '\u00a0' + md(s.dv) : ''}</strong>`; return HK.phep(i > 0 && t.slice(i + 3) === r ? t.slice(0, i) : t, ' =\u00a0' + d); };
/* Bài tính. Câu có q.cuoi (các đáp số đề hỏi: [thứ tự bước, tên đáp số]) thì sau lần làm xong đầu tiên chỉ còn đề và ô đáp số cuối.
   Câu thuộc một dạng (HK.dang) thì tính theo dạng: đã giải từng bước một câu cùng dạng thì câu này chỉ còn ô đáp số cuối.
   Trạng thái t được lưu sau mỗi thao tác, để mở lại vẫn ở đúng chỗ đang làm:
   bo: bộ số, i: bước đang làm, cuoi: đang ở màn hình chỉ có ô đáp số cuối, thu: các số đã nhập sai ở màn hình đó, hong: đã mở từng bước từ màn hình đó,
   kem: các bước làm sai hoặc chưa biết làm, sai, cuu: đã có bước làm sai, bước bấm “Mình chưa biết làm”; lan, muc: số lần sai và mức gợi ý của riêng bước đang làm */
function tungBuoc(q, el, san) {
  let t, b, het, bao = '';
  const N = q.buoc.length, moBai = dang => { const lanDau = HK.lanDau(q.id), goc = lanDau && !HK.soLan(q.id) ? Math.min(san, N - 1) : 0; t = { bo: HK.boKe(q.id) % q.bo.length, i: goc, goc, cuoi: !!q.cuoi && !lanDau, ...dang }; t.bo %= q.bo.length; t.i = Math.min(t.i, N - 1); b = q.bo[t.bo]; het = false; bao = ''; };
  const muc = () => Math.max(t.muc || 0, Math.min(t.lan || 0, 2)), luu = () => HK.luuDang(q.id, t);
  const o = (id, s, ten, v = '') => `<div class="nhap">${ten ? `<label for="${id}"${ten.replace(/_|[*{}]/g, '').length > 6 ? ' class="dai"' : ''}>${md(ten)} =</label>` : ''}<button type="button" class="nut nho dau-so" data-am aria-label="Đổi dấu">±</button><input id="${id}" inputmode="decimal" autocomplete="off" value="${v.replace(/"/g, '')}"><span>${md(s.dv || '')}</span>`;
  const goiY = () => { const s = q.buoc[t.i]; return `<div class="tinh">${HK.phep(s.ct)}</div>${muc() > 1 ? `<div>Thế số: ${HK.phep(s.the(b))}</div>` : ''}`; };
  const buoc = nhap => { const s = q.buoc[t.i], m = muc(); return `<form class="b"><label for="${q.id}-n"><strong>${t.i + 1}.</strong> ${md(s.hoi)}</label>${o(q.id + '-n', s, '', nhap)}<button class="nut chinh">Kiểm tra</button></div></form>` + (bao || (m ? `<div class="bao" role="status"><div class="dau2">${m > 1 ? 'Phép thế số của bước này' : 'Cách làm bước này'}</div>${s.viSao ? `<div>${md(s.viSao)}</div>` : ''}${goiY()}</div>` : '')) + (m < 2 ? `<div class="hang"><button type="button" class="nut nho" data-cuu>${m ? 'Xem phép thế số' : 'Mình chưa biết làm'}</button></div>` : ''); };
  /* các bước đã sai hoặc chưa biết làm, để biết có quá nửa không */
  const kem = () => { t.kem = [...new Set([...(t.kem || []), t.i])]; };
  const chamCuoi = (k, v) => gan(doc(v), q.buoc[q.cuoi[k][0]].dap(b));
  const tenDs = ds => md(ds.map(x => x.ten).join(', '));
  /* sai lần đầu: chỉ nói ô nào đúng, ô nào chưa, và lỗi về con số */
  const suaLai = () => { const ds = q.cuoi.map(([j, ten], k) => ({ ten, dung: chamCuoi(k, t.thu[k]), vi: loiSo(b, q.buoc[j], doc(t.thu[k])) })), dung = ds.filter(x => x.dung), sai = ds.filter(x => !x.dung); return `<div class="bao x" role="alert"><div class="dau2">${dung.length ? `<span>Chưa đúng: ${tenDs(sai)}</span>` : ds.length > 1 ? 'Các đáp số đều chưa đúng' : 'Đáp số chưa đúng'}</div>${dung.length ? `<div>Đã đúng: ${tenDs(dung)}.</div>` : ''}${sai.filter(x => x.vi).map(x => `<div>${ds.length > 1 ? md(x.ten) + ': ' : ''}${md(x.vi)}</div>`).join('')}<div>Bạn xem lại bài trên giấy rồi sửa. Bạn còn một lần nữa trước khi mở từng bước.</div></div>`; };
  const cuoi = nhap => `<form class="b nhieu">${q.cuoi.map(([j, ten], k) => o(`${q.id}-c${k}`, q.buoc[j], ten, nhap[k]) + (t.thu ? `<span class="cham ${chamCuoi(k, t.thu[k]) ? 'd' : 'x'}" role="img" aria-label="${chamCuoi(k, t.thu[k]) ? 'Đúng' : 'Chưa đúng'}"></span>` : '') + '</div>').join('')}<div class="hang"><button class="nut chinh">Kiểm tra</button><button type="button" class="nut" data-mo>Mở từng bước</button></div></form>` + bao;
  const ketQua = () => { const nd = HK.ngayDang(q.id), nhan = HK.nhanDang(q.id), n = HK.ngayGap(q.id), bo = n && q.bo.length > 1 ? ', với bộ số khác' : ''; return `<div class="bao d" role="status"><div class="dau2">${t.cuoi ? t.thu ? 'Đúng đáp số sau một lần sửa' : 'Đúng đáp số' : t.sai || t.cuu || t.hong ? 'Xong bài này' : 'Đúng hết các bước'}</div>${q.ket ? `<div>${md(q.ket(b))}</div>` : ''}${t.sai || t.cuu ? `<div>Bước bạn ${[t.sai && 'làm sai', t.cuu && 'chưa biết làm'].filter(Boolean).join(' hoặc ')} sẽ gặp lại${n ? ` ${n}${bo}` : ''}.</div>` : nd ? '' : n ? `<div>${t.cuoi || !q.cuoi ? 'Bài này sẽ gặp lại' : 'Bạn sẽ tự giải lại bài này'} ${n}${bo}.</div>` : q.onO ? `<div>Bài này ôn chung với bài “${md(HK.cau[q.onO].ten)}”, nên không có lịch gặp lại riêng.</div>` : ''}${nd === 'vung' ? '<div>Bạn đã vững dạng bài này.</div>' : nd ? `<div>${HK.keLaChinh(q.id) ? `Bạn sẽ tự giải lại bài này với số khác ${nd}.` : `Bạn sẽ gặp một bài khác cùng dạng ${nd}, chỉ có ô đáp số cuối.`}</div>` : ''}${xuong(q.id)}${nhan ? `<div><strong>Nhận ra khi:</strong> ${md(nhan)}</div>` : ''}</div>`; };
  const ve = (nhap = '') => {
    const daGiai = HK.baiDaGiai(q.id);
    const giai = q.buoc.slice(0, het ? N : t.cuoi ? 0 : t.i).map((s, j) => `<div class="b roi"><div>${j + 1}. ${md(s.hoi)}</div><div>${kq(s, b)}</div></div>`).join('');
    el.innerHTML = dau(q, t.cuoi ? 'cuoi' : t.goc ? 'do' : 'buoc', q.san && !t.goc && !q.cuoi ? '' : q.ten) + `<p>${md(q.de(b))}</p>${q.nhac && !t.cuoi ? `<p class="phu">${md(q.nhac(b))}</p>` : ''}<div data-h></div>`
      + (het ? (t.cuoi ? ketQua() + '<p class="phu">Lời giải từng bước, để bạn so với bài làm trên giấy:</p>' + giai : giai + ketQua()) + `<div class="hang"><button type="button" class="nut${q.cuoi && !t.cuoi ? ' chinh' : ''}" data-moi>${q.cuoi ? 'Tự giải với số khác' : 'Làm với bộ số khác'}</button></div>`
        : t.cuoi ? (daGiai ? `<p class="phu">Bạn đã giải từng bước đề này ở cuối bài ${daGiai}, nên lần này tự giải trọn với số khác.</p>` : !HK.soLan(q.id) ? '<p class="phu">Bạn đã giải từng bước một bài cùng dạng, nên bài này bạn tự giải trọn.</p>' : '') + cuoi(nhap || t.thu || []) : (t.i === 0 && t.tin ? t.tin : '') + giai + buoc(nhap));
    if (q.hinh) el.querySelector('[data-h]').replaceWith(HK.hinh(q.hinh(b, t.cuoi))); else el.querySelector('[data-h]').remove();
  };
  const xong = () => { het = true; HK.xongBai(q.id, { bo: t.bo, dung: !(t.sai || t.cuu || t.hong), coBuoc: !!(t.sai || t.cuu), hong: !!t.hong, kem: (t.kem || []).length > N / 2, hen: !!q.cuoi, tu: t.cuoi ? t.thu ? 2 : 1 : 0 }); ve(); };
  const toi = x => el.querySelector(x)?.scrollIntoView({ block: 'nearest' }), vao = () => el.querySelector('input')?.focus({ preventScroll: true });
  const moBuoc = tin => { t = { bo: t.bo, i: 0, goc: 0, cuoi: false, hong: 1, tin }; bao = ''; luu(); ve(); vao(); toi(tin ? '.bao' : 'form'); };
  const nopCuoi = () => {
    const raw = [...el.querySelectorAll('input')].map(x => x.value), v = raw.map(doc);
    if (v.some(Number.isNaN)) { bao = `<div class="bao">${raw.length > 1 ? 'Bạn nhập số vào đủ các ô nhé' : 'Bạn nhập một con số nhé'}, ${VIDU}.</div>`; return ve(raw); }
    /* bấm lại mà chưa sửa số nào thì không tính là một lần nữa */
    if (t.thu && raw.every((x, k) => x === t.thu[k])) { bao = suaLai(); ve(raw); return toi('.bao'); }
    const ds = q.cuoi.map(([j, ten], k) => ({ ten, dung: gan(v[k], q.buoc[j].dap(b)), vi: lyDo(b, q.buoc[j], v[k]) })), sai = ds.filter(x => !x.dung), dung = ds.filter(x => x.dung);
    if (!sai.length) { if (!t.thu) HK.dungCa(q.id, t.bo); bao = ''; xong(); return toi('.bao'); }
    if (!t.thu) { t.thu = raw; luu(); bao = suaLai(); ve(raw); toi('.bao'); return el.querySelectorAll('input')[ds.findIndex(x => !x.dung)].focus({ preventScroll: true }); }
    moBuoc(`<div class="bao x" role="alert"><div class="dau2">Đáp số vẫn chưa đúng</div>${sai.map(x => `<div>${md(x.ten)}: ${md(x.vi || 'con số này chưa khớp.')}</div>`).join('')}${dung.length ? `<div>${md(dung.map(x => x.ten).join(', '))}: đúng rồi.</div>` : ''}<div>Bạn giải lại từng bước với bộ số này để tìm chỗ sai.</div></div>`);
  };
  el.onsubmit = e => {
    e.preventDefault(); if (t.cuoi) return nopCuoi();
    const s = q.buoc[t.i], raw = el.querySelector('input').value, v = doc(raw);
    if (Number.isNaN(v)) { bao = `<div class="bao">Bạn nhập một con số nhé, ${VIDU}.</div>`; return ve(raw); }
    bao = '';
    if (gan(v, s.dap(b))) { if (!muc()) HK.dung(q.id, t.i, t.bo); t.i++; t.lan = t.muc = 0; delete t.tin; if (t.i >= N) return xong(); luu(); ve(); return el.querySelector('input').focus(); }
    t.lan = (t.lan || 0) + 1; t.sai = 1; kem(); HK.sai(q.id, t.i, t.bo); luu();
    bao = `<div class="bao x" role="alert"><div class="dau2">Dừng ở bước ${t.i + 1}</div><div>${md(HK.viSao(b, s, v))}</div>${goiY()}<div>Bạn sửa rồi làm tiếp từ bước này.</div></div>`;
    ve(raw); el.querySelector('input').select(); toi('form + .bao');
  };
  el.onclick = e => {
    if (e.target.closest('[data-moi]')) { moBai(); ve(); el.scrollIntoView({ block: 'nearest' }); return; }
    if (e.target.closest('[data-mo]')) return moBuoc('');
    if (e.target.closest('[data-cuu]')) { const raw = el.querySelector('input').value; t.muc = muc() + 1; t.cuu = 1; kem(); HK.chuaBiet(q.id, t.i, t.bo); bao = ''; luu(); ve(raw); vao(); return toi('form + .bao'); }
    /* bàn phím số của nhiều điện thoại không có dấu trừ */
    const am = e.target.closest('[data-am]'); if (am) { const x = am.parentElement.querySelector('input'); x.value = /^\s*[-−]/.test(x.value) ? x.value.replace(/^\s*[-−]/, '') : '-' + x.value; x.focus(); }
  };
  moBai(HK.S().dang[q.id]); if (t.cuoi && t.thu) bao = suaLai(); ve();
}
/* câu chọn phương án thuộc một dạng thì hẹn theo dạng, không hẹn riêng. Bấm lại đáp án đúng thì không tính thêm */
const xongChon = (q, dung) => { if (q.xong && HK.coDang(q.id)) return; q.xong = 1; HK.xongChon(q.id, dung); }, nhanRa = id => { const n = HK.nhanDang(id); return n ? `<div><strong>Nhận ra khi:</strong> ${md(n)}</div>` : ''; };
/* phương án là hình: { t: tên ngắn, moTa: lời tả cho trình đọc màn hình, khung, ve(but) } */
const svgPa = a => { const b = new HK.But(); a.ve(b); return `<svg class="hinh" aria-hidden="true" viewBox="${a.khung.join(' ')}">${b.s}</svg>`; };
/* phương án là chữ thì xáo thứ tự mỗi lần mở; phương án là hình thì giữ, vì tên hình có đánh số */
const xao = (n, giu) => { const a = [...Array(n).keys()]; if (!giu) for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* câu chọn biểu đồ có thể có nhiều bộ số: hoi, hinh, pa là hàm của bộ số, mỗi lần mở dùng bộ kế tiếp */
function chon(goc, el) {
  const b = goc.bo && goc.bo[HK.soLan(goc.id) % goc.bo.length], q = b ? { ...goc, hoi: goc.hoi(b), hinh: () => goc.hinh(b), pa: goc.pa(b) } : goc;
  q.xong = 0; const thu = xao(q.pa.length, !!q.pa[0].ve); let c = -1; const ve = () => {
    el.innerHTML = dau(q) + `<p>${md(q.hoi)}</p><div data-h></div><div class="pa${q.pa[0].ve ? ' bd' : ''}">${thu.map(j => [q.pa[j], j]).map(([a, j]) => `<button type="button" data-j="${j}" class="${c === j ? (a.dung ? 'd' : 'x') : ''}" aria-pressed="${c === j}"${a.ve ? ` aria-label="${a.t}: ${a.moTa}"` : ''}>${md(a.t)}${a.ve ? svgPa(a) : ''}</button>`).join('')}</div>` + (c < 0 ? '' : `<div class="bao ${q.pa[c].dung ? 'd' : 'x'}" role="status"><div class="dau2">${q.pa[c].dung ? 'Đúng rồi' : 'Chưa đúng, bạn chọn lại nhé'}</div><div>${md(q.pa[c].vi)}</div>${q.pa[c].dung ? nhanRa(q.id) : ''}</div>`);
    if (q.hinh) el.querySelector('[data-h]').replaceWith(HK.hinh(q.hinh()));
  }; let dau1 = true;
  el.onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; c = +b.dataset.j; const d = !!q.pa[c].dung; if (d) xongChon(q, dau1); else { dau1 = false; if (!HK.coDang(q.id)) HK.sai(q.id, 0); } ve(); };
  ve();
}
function timSai(q, el) {
  q.xong = 0; let c = -1; const ve = () => { const d = c >= 0 && q.dong[c].sai;
    el.innerHTML = dau(q) + `<p>${md(q.de)}</p><p>Lời giải dưới đây có đúng một dòng sai. Bạn bấm vào dòng đó.</p><div class="pa">${q.dong.map((a, j) => `<button type="button" data-j="${j}" class="${c === j ? (a.sai ? 'd' : 'x') : ''}" aria-pressed="${c === j}">${j + 1}. ${md(a.t)}</button>`).join('')}</div>` + (c < 0 ? '' : `<div class="bao ${d ? 'd' : 'x'}" role="status"><div class="dau2">${d ? 'Đúng, dòng này sai' : 'Dòng này đúng, lỗi nằm ở dòng khác'}</div><div>${md(q.dong[c].vi)}</div>${d ? `<div>Sửa lại: ${md(q.sua)}</div>${nhanRa(q.id)}` : ''}</div>`); };
  let dau1 = true; el.onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; c = +b.dataset.j; if (q.dong[c].sai) xongChon(q, dau1); else { dau1 = false; if (!HK.coDang(q.id)) HK.sai(q.id, 0); } ve(); };
  ve();
}
/* bài giảng của từng câu: câu nằm trong bài nào thì là bài đó, câu ở trang luyện tập thì theo HK.veBai */
HK.baiCuaCau = id => HK.veBai?.[id] || Object.keys(HK.bai).find(k => HK.bai[k].khoi.some(x => x.cau === id));
HK.oCau = (id, o = {}) => {
  const q = HK.cau[id], el = document.createElement('article'), th = document.createElement('div'); el.className = 'cau'; el.id = 'q-' + id; th.className = 'than'; el.append(th);
  ({ buoc: () => tungBuoc(q, th, o.san ?? q.san ?? 0), chon: () => chon(q, th), timsai: () => timSai(q, th) })[q.loai]();
  const ve = o.veBai && HK.baiCuaCau(id); if (ve) el.insertAdjacentHTML('beforeend', `<p class="phu"><a href="#${ve}">Xem lại bài giảng của câu này</a></p>`);
  return el;
};
})();
