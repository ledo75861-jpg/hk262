/* Luyện tập: câu trắc nghiệm ở trang luyện tập và trang ôn lại (HK.oTN), câu giải từng bước ở cuối bài giảng (HK.oCau) */
(() => {
const md = HK.md, LOAI = { buoc: 'Giải từng bước', cuoi: 'Tự giải trọn', do: 'Điền tiếp lời giải', chon: 'Chọn phương án', timsai: 'Tìm bước sai' };
/* số nhỏ hơn 0.01 giữ 3 chữ số có nghĩa, để biến dạng như 0.000312 không bị làm tròn mất */
/* số nguyên từ 10 000 trở lên mới có khoảng trắng ngăn hàng nghìn, như trong sách. Khoảng trắng này không xuống dòng */
HK.ng = x => { const s = String(Math.round(x)); return Math.abs(x) < 9999.5 ? s : s.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); };
HK.soViet = v => { const a = Math.abs(v); if (a >= 9999.5) return HK.ng(v).replace('-', '−'); if (a > 0 && a < .01) return String(+v.toPrecision(3)).replace('-', '−'); const d = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : a >= 1 ? 3 : 5; return String(+v.toFixed(d)).replace('-', '−'); };
/* Môn khai báo so: { le, cach } trong noidung/mon.js thì mọi đáp số hiện đủ le chữ số sau dấu chấm, kể cả số 0 ở cuối, và hai đáp án chỉ cần lệch nhau cach đơn vị ở chữ số cuối.
   Môn không khai báo thì giữ cách cũ: HK.soViet và mức 3%.
   Mỗi bước ghi thêm lam khi không làm tròn thường: 'len' (sai số, làm tròn lên), 'xuong' (giá trị lớn nhất được phép, làm tròn xuống), 'nguyen' (số lần lặp, không có số lẻ). */
const monCua = q => { const b = HK.baiCuaCau(q.id); return HK.mon.find(m => m.chuong.some(c => c.luyen?.includes(q.id) || c.bai?.includes(b))); };
const cachSo = q => monCua(q)?.so;
/* trả về n: số sau khi làm tròn, dv: một đơn vị ở chữ số cuối, chu: chữ hiện ra. Số khác 0 mà nhỏ hơn 0.001 thì ghi dạng 1.24·10⁻⁴. Làm gọn trước rồi mới làm tròn, để 0.00130000000001 không bị đẩy lên 0.0014 */
const lamTron = (v, le, lam) => {
  const tron = x => lam === 'len' ? Math.ceil(+x.toFixed(6)) : lam === 'xuong' ? Math.floor(+x.toFixed(6)) : Math.sign(x) * Math.floor(+Math.abs(x).toFixed(6) + .5), am = x => x < 0 ? '−' : '';
  if (lam === 'nguyen') { const n = Math.round(v); return { n, dv: 1, chu: am(n) + HK.ng(Math.abs(n)) }; }
  const a = Math.abs(v);
  if (a > 1e-12 && a < .001) { let e = Math.floor(Math.log10(a)), m = tron(v / 10 ** e * 100) / 100; if (Math.abs(m) >= 10) { m /= 10; e++; } return { n: m * 10 ** e, dv: 10 ** (e - 2), chu: `${am(m)}${Math.abs(m).toFixed(2)}·10${[...String(e)].map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')}` }; }
  const n = tron(v * 10 ** le) / 10 ** le, [ng, l] = Math.abs(n).toFixed(le).split('.'); return { n, dv: 10 ** -le, chu: am(n) + HK.ng(+ng) + '.' + l };
};
/* đáp số hoặc con số sai của bước s, viết theo cách của môn */
HK.soCau = (q, s, v) => { const m = cachSo(q); return m ? lamTron(v, m.le, s.lam).chu : HK.soViet(v); };
/* đọc số người học gõ: 12.5, 12,5, 12 500, 3.99e-4, và kiểu của máy tính cầm tay như 3.99x10^-4, 3.99 × 10^-4, 3.99·10^-4, 3.99.10^-4 */
const doc = s => { s = s.trim().replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.').replace(/[x×*·⋅.]10\^?\(?([-+]?\d+)\)?$/i, (m, e, i) => /\^|[-+]/.test(m) ? 'e' + e : m).replace(/^([-+]?)10\^\(?([-+]?\d+)\)?$/, '$11e$2'); return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? +s : NaN; };
HK.docSo = doc; const VIDU = 'ví dụ 12.5. Số rất nhỏ thì gõ 0.000399 hoặc 3.99e-4';
const gan = (a, b, t = .012) => Math.abs(a - b) <= Math.max(Math.abs(b) * t, 1e-9);
HK.gan = gan;
/* số gõ vào có khớp đáp số của bước s không. Môn khai báo so thì chấm chặt hơn 1.2%, vì hai đáp án có thể chỉ lệch nhau vài đơn vị ở chữ số cuối */
const khop = (q, s, v, d) => { if (!cachSo(q)) return gan(v, d); const a = Math.abs(d), h = Math.abs(v - d); return s.lam === 'nguyen' ? v === Math.round(d) : h <= (a < .001 ? .012 * a : s.lam ? Math.max(1e-4, .002 * a) : Math.max(5e-4, 5e-4 * a)) + 1e-12; };
// vì sao con số vừa nhập sai: so với các lỗi hay gặp, rồi tới lỗi đơn vị
HK.viSao = (q, b, s, v) => lyDo(q, b, s, v) || (s.goi ? s.goi(b) : 'Con số này chưa khớp với công thức của bước này.');
const cachNham = (q, b, s, v) => { const ds = (s.nham || []).filter(n => khop(q, s, v, n.gt(b))); return cachSo(q) ? ds.sort((x, y) => Math.abs(v - x.gt(b)) - Math.abs(v - y.gt(b)))[0] : ds[0]; };
const lyDo = (q, b, s, v) => cachNham(q, b, s, v)?.vi(b) || loiSo(q, b, s, v);
/* lỗi về con số, không đụng tới cách giải: dấu, đơn vị, làm tròn */
const loiSo = (q, b, s, v) => {
  const d = s.dap(b);
  if (gan(v, -d)) return 'Độ lớn đúng, nhưng dấu ngược. Bạn xem lại chiều dương của đại lượng này.';
  for (const [k, t] of [[1e3, 'gấp 1000 lần'], [1e-3, 'nhỏ hơn 1000 lần'], [1e6, 'gấp một triệu lần'], [1e-6, 'nhỏ hơn một triệu lần']]) if (gan(v, d * k)) return `Con số của bạn ${t} đáp số, thường là do đổi đơn vị. Bạn tính đáp số theo ${s.dv || 'số không đơn vị'}.`;
  if (gan(v, d, .06) && !cachNham(q, b, s, v)) return 'Con số của bạn gần đúng. Có thể bạn làm tròn quá sớm ở bước trước, bạn giữ thêm vài chữ số nhé.';
  return '';
};
const dau = (q, loai, ten = q.ten) => `<div class="loai">${LOAI[loai || q.loai]}${HK.daDung(q.id) ? q.cuoi ? ', đã tự giải đúng' : ', đã làm đúng' : ''}</div>${ten ? `<h3>${md(ten)}</h3>` : ''}`;
/* hai lần liền phải mở từng bước: nhắc đọc lại bài giảng */
const xuong = id => { const x = HK.xuongMuc(id), b = HK.baiCuaCau(id); return x ? `<div>Hai lần liền bạn cần mở từng bước${x > 1 ? ', nên câu tới dễ hơn' : ''}. Trước lần tới, bạn đọc lại bài <a href="#${b}">${md(HK.bai[b]?.ten || '')}</a>.</div>` : ''; };
/* duoi: dòng dặn cách làm tròn, hiện ngay dưới đề ở mọi kiểu làm bài */
const duoiDe = q => q.duoi ? `<p class="phu">${md(q.duoi)}</p>` : '';
/* phép thế số rồi tới kết quả; phép thế số chỉ có đúng con số kết quả thì ghi một lần */
const kq = (q, s, b) => { const t = s.the(b), r = HK.soCau(q, s, s.dap(b)), i = t.lastIndexOf(' = '), d = `<strong>${r}${s.dv ? '\u00a0' + md(s.dv) : ''}</strong>`; return HK.phep(i > 0 && t.slice(i + 3) === r ? t.slice(0, i) : t, ' =\u00a0' + d); };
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
  const chamCuoi = (k, v) => khop(q, q.buoc[q.cuoi[k][0]], doc(v), q.buoc[q.cuoi[k][0]].dap(b));
  const tenDs = ds => md(ds.map(x => x.ten).join(', '));
  /* sai lần đầu: chỉ nói ô nào đúng, ô nào chưa, và lỗi về con số */
  const suaLai = () => { const ds = q.cuoi.map(([j, ten], k) => ({ ten, dung: chamCuoi(k, t.thu[k]), vi: loiSo(q, b, q.buoc[j], doc(t.thu[k])) })), dung = ds.filter(x => x.dung), sai = ds.filter(x => !x.dung); return `<div class="bao x" role="alert"><div class="dau2">${dung.length ? `<span>Chưa đúng: ${tenDs(sai)}</span>` : ds.length > 1 ? 'Các đáp số đều chưa đúng' : 'Đáp số chưa đúng'}</div>${dung.length ? `<div>Đã đúng: ${tenDs(dung)}.</div>` : ''}${sai.filter(x => x.vi).map(x => `<div>${ds.length > 1 ? md(x.ten) + ': ' : ''}${md(x.vi)}</div>`).join('')}<div>Bạn xem lại bài trên giấy rồi sửa. Bạn còn một lần nữa trước khi mở từng bước.</div></div>`; };
  const cuoi = nhap => `<form class="b nhieu">${q.cuoi.map(([j, ten], k) => o(`${q.id}-c${k}`, q.buoc[j], ten, nhap[k]) + (t.thu ? `<span class="cham ${chamCuoi(k, t.thu[k]) ? 'd' : 'x'}" role="img" aria-label="${chamCuoi(k, t.thu[k]) ? 'Đúng' : 'Chưa đúng'}"></span>` : '') + '</div>').join('')}<div class="hang"><button class="nut chinh">Kiểm tra</button><button type="button" class="nut" data-mo>Mở từng bước</button></div></form>` + bao;
  const ketQua = () => { const nd = HK.ngayDang(q.id), nhan = HK.nhanDang(q.id), n = HK.ngayGap(q.id), bo = n && q.bo.length > 1 ? ', với bộ số khác' : ''; return `<div class="bao d" role="status"><div class="dau2">${t.cuoi ? t.thu ? 'Đúng đáp số sau một lần sửa' : 'Đúng đáp số' : t.sai || t.cuu || t.hong ? 'Xong câu này' : 'Đúng hết các bước'}</div>${q.ket ? `<div>${md(q.ket(b))}</div>` : ''}${t.sai || t.cuu ? `<div>Bước bạn ${[t.sai && 'làm sai', t.cuu && 'chưa biết làm'].filter(Boolean).join(' hoặc ')} sẽ gặp lại${n ? ` ${n}${bo}` : ''}.</div>` : nd ? '' : n ? `<div>${t.cuoi || !q.cuoi ? 'Câu này sẽ gặp lại' : 'Bạn sẽ tự giải lại câu này'} ${n}${bo}.</div>` : q.onO ? `<div>Câu này ôn chung với câu “${md(HK.cau[q.onO].ten)}”, nên không có lịch gặp lại riêng.</div>` : ''}${nd === 'vung' ? '<div>Bạn đã vững dạng này.</div>' : nd ? `<div>${HK.keLaChinh(q.id) ? `Bạn sẽ tự giải lại câu này với số khác ${nd}.` : `Bạn sẽ gặp một câu khác cùng dạng ${nd}.`}</div>` : ''}${xuong(q.id)}${nhan ? `<div><strong>Nhận ra khi:</strong> ${md(nhan)}</div>` : ''}</div>`; };
  const ve = (nhap = '') => {
    const daGiai = HK.baiDaGiai(q.id);
    const giai = q.buoc.slice(0, het ? N : t.cuoi ? 0 : t.i).map((s, j) => `<div class="b roi"><div>${j + 1}. ${md(s.hoi)}</div><div>${kq(q, s, b)}</div></div>`).join('');
    el.innerHTML = dau(q, t.cuoi ? 'cuoi' : t.goc ? 'do' : 'buoc', q.san && !t.goc && !q.cuoi ? '' : q.ten) + `<p>${md(q.de(b))}</p>${duoiDe(q)}${q.nhac && !t.cuoi ? `<p class="phu">${md(q.nhac(b))}</p>` : ''}<div data-h></div>`
      + (het ? (t.cuoi ? ketQua() + '<p class="phu">Lời giải từng bước, để bạn so với bài làm trên giấy:</p>' + giai : giai + ketQua()) + `<div class="hang"><button type="button" class="nut${q.cuoi && !t.cuoi ? ' chinh' : ''}" data-moi>${q.cuoi ? 'Tự giải với số khác' : 'Làm với bộ số khác'}</button></div>`
        : t.cuoi ? (daGiai ? `<p class="phu">Bạn đã giải từng bước đề này ở cuối bài ${daGiai}, nên lần này tự giải trọn với số khác.</p>` : !HK.soLan(q.id) ? '<p class="phu">Bạn đã giải từng bước một câu cùng dạng, nên câu này bạn tự giải trọn.</p>' : '') + cuoi(nhap || t.thu || []) : (t.i === 0 && t.tin ? t.tin : '') + giai + buoc(nhap));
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
    const ds = q.cuoi.map(([j, ten], k) => ({ ten, dung: khop(q, q.buoc[j], v[k], q.buoc[j].dap(b)), vi: lyDo(q, b, q.buoc[j], v[k]) })), sai = ds.filter(x => !x.dung), dung = ds.filter(x => x.dung);
    if (!sai.length) { if (!t.thu) HK.dungCa(q.id, t.bo); bao = ''; xong(); return toi('.bao'); }
    if (!t.thu) { t.thu = raw; luu(); bao = suaLai(); ve(raw); toi('.bao'); return el.querySelectorAll('input')[ds.findIndex(x => !x.dung)].focus({ preventScroll: true }); }
    moBuoc(`<div class="bao x" role="alert"><div class="dau2">Đáp số vẫn chưa đúng</div>${sai.map(x => `<div>${md(x.ten)}: ${md(x.vi || 'con số này chưa khớp.')}</div>`).join('')}${dung.length ? `<div>${md(dung.map(x => x.ten).join(', '))}: đúng rồi.</div>` : ''}<div>Bạn giải lại từng bước với bộ số này để tìm chỗ sai.</div></div>`);
  };
  el.onsubmit = e => {
    e.preventDefault(); if (t.cuoi) return nopCuoi();
    const s = q.buoc[t.i], raw = el.querySelector('input').value, v = doc(raw);
    if (Number.isNaN(v)) { bao = `<div class="bao">Bạn nhập một con số nhé, ${VIDU}.</div>`; return ve(raw); }
    bao = '';
    if (khop(q, s, v, s.dap(b))) { if (!muc()) HK.dung(q.id, t.i, t.bo); t.i++; t.lan = t.muc = 0; delete t.tin; if (t.i >= N) return xong(); luu(); ve(); return el.querySelector('input').focus(); }
    t.lan = (t.lan || 0) + 1; t.sai = 1; kem(); HK.sai(q.id, t.i, t.bo); luu();
    bao = `<div class="bao x" role="alert"><div class="dau2">Dừng ở bước ${t.i + 1}</div><div>${md(HK.viSao(q, b, s, v))}</div>${goiY()}<div>Bạn sửa rồi làm tiếp từ bước này.</div></div>`;
    ve(raw); el.querySelector('input').select(); toi('form + .bao');
  };
  el.onclick = e => {
    if (e.target.closest('[data-moi]')) { moBai(); ve(); el.scrollIntoView({ block: 'nearest' }); return; }
    if (e.target.closest('[data-mo]')) return moBuoc('');
    if (e.target.closest('[data-cuu]')) { const raw = el.querySelector('input').value; t.muc = muc() + 1; t.cuu = 1; kem(); HK.chuaBiet(q.id, t.i, t.bo); bao = ''; luu(); ve(raw); vao(); return toi('form + .bao'); }
    /* bàn phím số của nhiều điện thoại không có dấu trừ */
    const am = e.target.closest('[data-am]'); if (am) { const x = am.parentElement.querySelector('input'); x.value = /^\s*[-−]/.test(x.value) ? x.value.replace(/^\s*[-−]/, '') : '-' + x.value; x.focus(); }
  };
  /* bỏ qua lượt trắc nghiệm đang dở của cùng câu này */ moBai(HK.S().dang[q.id]?.tn ? undefined : HK.S().dang[q.id]); if (t.cuoi && t.thu) bao = suaLai(); ve();
}
/* câu chọn phương án thuộc một dạng thì hẹn theo dạng, không hẹn riêng. Bấm lại đáp án đúng thì không tính thêm */
const xongChon = (q, dung) => { if (q.xong && HK.coDang(q.id)) return; q.xong = 1; HK.xongChon(q.id, dung); }, nhanRa = id => { const n = HK.nhanDang(id); return n ? `<div><strong>Nhận ra khi:</strong> ${md(n)}</div>` : ''; };
/* phương án là hình: { t: tên ngắn, moTa: lời tả cho trình đọc màn hình, khung, ve(but) } */
const svgPa = a => { const b = new HK.But(); a.ve(b); return `<svg class="hinh" aria-hidden="true" viewBox="${a.khung.join(' ')}">${b.s}</svg>`; };
/* xáo thứ tự các phương án mỗi lần mở. giu: giữ nguyên thứ tự, dùng cho phương án là hình có đánh số */
const xao = (n, giu) => { const a = [...Array(n).keys()]; if (!giu) for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* câu chọn biểu đồ có thể có nhiều bộ số: hoi, hinh, pa là hàm của bộ số, mỗi lần mở dùng bộ kế tiếp */
function chon(goc, el) {
  const b = goc.bo && goc.bo[HK.soLan(goc.id) % goc.bo.length], q = b ? { ...goc, hoi: goc.hoi(b), hinh: () => goc.hinh(b), pa: goc.pa(b) } : goc;
  q.xong = 0; const thu = xao(q.pa.length, !!q.pa[0].ve); let c = -1; const ve = () => {
    el.innerHTML = dau(q) + `<p>${md(q.hoi)}</p>${duoiDe(q)}<div data-h></div><div class="pa${q.pa[0].ve ? ' bd' : ''}">${thu.map(j => [q.pa[j], j]).map(([a, j]) => `<button type="button" data-j="${j}" class="${c === j ? (a.dung ? 'd' : 'x') : ''}" aria-pressed="${c === j}"${a.ve ? ` aria-label="${a.t}: ${a.moTa}"` : ''}>${md(a.t)}${a.ve ? svgPa(a) : ''}</button>`).join('')}</div>` + (c < 0 ? '' : `<div class="bao ${q.pa[c].dung ? 'd' : 'x'}" role="status"><div class="dau2">${q.pa[c].dung ? 'Đúng rồi' : 'Chưa đúng, bạn chọn lại nhé'}</div><div>${md(q.pa[c].vi)}</div>${q.pa[c].dung ? nhanRa(q.id) : ''}</div>`);
    if (q.hinh) el.querySelector('[data-h]').replaceWith(HK.hinh(q.hinh()));
  }; let dau1 = true;
  el.onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; c = +b.dataset.j; const d = !!q.pa[c].dung; if (d) xongChon(q, dau1); else { dau1 = false; if (!HK.coDang(q.id)) HK.sai(q.id, 0); } ve(); };
  ve();
}
function timSai(q, el, xongTN) {
  q.xong = 0; let c = -1; const ve = () => { const d = c >= 0 && q.dong[c].sai;
    el.innerHTML = dau(q) + `<p>${md(q.de)}</p>${duoiDe(q)}<p>Lời giải dưới đây có đúng một dòng sai. Bạn bấm vào dòng đó.</p><div class="pa">${q.dong.map((a, j) => `<button type="button" data-j="${j}" class="${c === j ? (a.sai ? 'd' : 'x') : ''}" aria-pressed="${c === j}">${j + 1}. ${md(a.t)}</button>`).join('')}</div>` + (c < 0 ? '' : `<div class="bao ${d ? 'd' : 'x'}" role="status"><div class="dau2">${d ? 'Đúng, dòng này sai' : 'Dòng này đúng, lỗi nằm ở dòng khác'}</div><div>${md(q.dong[c].vi)}</div>${d ? `<div>Sửa lại: ${md(q.sua)}</div>${nhanRa(q.id)}` : ''}</div>`); };
  let dau1 = true; el.onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; c = +b.dataset.j; if (xongTN) { const d = q.dong[c].sai; if (d && !xongRoi) { xongRoi = 1; HK.xongTN(q.id, 0, Math.min(lan, 2)); } else if (!d && !xongRoi) lan++; ve(); if (d) xongTN({ lan, loi: lan ? ['Chưa tìm ra dòng sai'] : [] }); return; } if (q.dong[c].sai) xongChon(q, dau1); else { dau1 = false; if (!HK.coDang(q.id)) HK.sai(q.id, 0); } ve(); };
  let lan = 0, xongRoi = 0; ve();
}
/* bài giảng của từng câu: câu nằm trong bài nào thì là bài đó, câu ở trang luyện tập thì theo HK.veBai */
HK.baiCuaCau = id => HK.veBai?.[id] || Object.keys(HK.bai).find(k => HK.bai[k].khoi.some(x => x.cau === id));
HK.oCau = (id, o = {}) => {
  const q = HK.cau[id], el = document.createElement('article'), th = document.createElement('div'); el.className = 'cau'; el.id = 'q-' + id; th.className = 'than'; el.append(th);
  ({ buoc: () => tungBuoc(q, th, o.san ?? q.san ?? 0), chon: () => chon(q, th), timsai: () => timSai(q, th) })[q.loai]();
  const ve = o.veBai && HK.baiCuaCau(id); if (ve) el.insertAdjacentHTML('beforeend', `<p class="phu"><a href="#${ve}">Xem lại bài giảng của câu này</a></p>`);
  return el;
};

/* ---------- trắc nghiệm ----------
   HK.tn(mã câu, khai báo), để trong noidung/<môn>/<chương>/trac-nghiem.js.
   Câu tính:
     b: hỏi đáp số của bước nào (tính từ 0), không ghi thì là bước cuối. bot: các bước không cần hiện trong lời giải. hoi: câu hỏi in đậm dưới đề, không ghi thì lấy từ cuoi hoặc câu hỏi của bước, để '' khi đề đã hỏi đúng một số. dv: đơn vị khác với đơn vị của bước.
     sai: các đáp án nhiễu, mỗi cái là [tên lỗi, số sai, lời giải thích]. Số sai viết theo một trong bốn kiểu:
       2                     lỗi thứ 2 (tính từ 0) trong nham của chính bước đang hỏi
       [k, j, mu, 1]         lỗi thứ j của bước k ở giữa, làm đáp số lệch theo tỉ số đó mũ mu (không ghi thì là 1). Số 1 ở cuối: bỏ dấu của tỉ số
       { k, j, m }           lấy thẳng con số của lỗi thứ j ở bước k, nhân với m
       (b, s) => số          tính riêng, trả về NaN ở bộ số mà lỗi này không dùng được. b là bộ số, s là các bước của câu. Kiểu này cần có lời giải thích, ba kiểu trên thì lấy sẵn lời của lỗi đó
   Câu hiểu:
     ten: tên lỗi của từng phương án theo thứ tự trong pa, phương án đúng để trống. Thứ tự đổi theo bộ số thì ghi hàm (phương án) => tên lỗi. them: thêm một phương án sai, [chữ, lời giải thích, tên lỗi]. Câu có bốn phương án sai thì mỗi lần mở web lấy ba.
   Mỗi câu có 5 đáp án, E luôn là “Các đáp án trên đều sai”. Câu tính có từ 4 đáp án nhiễu trở lên thì thỉnh thoảng E là đáp án đúng, khi đó người học nhập thêm đáp số. */
const TN = HK.dsTN = {}; HK.tn = (id, o) => { TN[id] = o; };
const KHONG = 'Các đáp án trên đều sai', TI_LE_E = .28, buocHoi = q => TN[q.id].b ?? (q.cuoi ? q.cuoi.at(-1)[0] : q.buoc.length - 1), hienSo = (q, v) => HK.soCau(q, q.buoc[buocHoi(q)], v) + ((TN[q.id].dv ?? q.buoc[buocHoi(q)].dv) ? '\u00a0' + md(TN[q.id].dv ?? q.buoc[buocHoi(q)].dv) : '');
/* hai số chênh nhau dưới 3% thì coi là một, để không có hai đáp án gần như nhau. Môn khai báo so thì xét trên số đã làm tròn: số nguyên chỉ cần khác nhau, số thập phân lệch ít nhất cach đơn vị ở chữ số cuối */
const ganNhau = (q, s, a, b) => { const m = cachSo(q); if (!m) return gan3(a, b); const x = lamTron(a, m.le, s.lam), y = lamTron(b, m.le, s.lam); return Math.abs(x.n - y.n) < (s.lam === 'nguyen' ? 1 : m.cach) * Math.max(x.dv, y.dv) * (1 - 1e-6); };
const gan3 = (a, b) => Math.abs(a - b) <= .03 * Math.max(Math.abs(a), Math.abs(b)) || HK.soViet(a) === HK.soViet(b);
HK.nhieu = (q, b) => {
  const s = q.buoc, f = s[buocHoi(q)], dung = f.dap(b), ra = [];
  TN[q.id].sai.forEach(([ten, x, vi], j) => {
    let v, n;
    if (typeof x === 'function') v = x(b, s); else if (typeof x === 'number') { n = f.nham[x]; v = n.gt(b); } else if (Array.isArray(x)) { n = s[x[0]].nham[x[1]]; const r = n.gt(b) / s[x[0]].dap(b), mu = x[2] ?? 1; v = dung * (mu === 1 && !x[3] ? r : Math.abs(r) ** mu); } else { n = s[x.k].nham[x.j]; v = n.gt(b) * (x.m || 1); }
    if (Number.isFinite(v) && !ganNhau(q, f, v, dung) && !ra.some(y => ganNhau(q, f, v, y.v))) ra.push({ j, v, ten, vi: vi || n.vi(b) });
  });
  return ra;
};
/* câu hỏi in đậm dưới đề. Câu viết cho lúc nhập số thì bỏ phần dặn cách nhập */
const CACH = / (?:Bạn nhập|Nhập|Chỉ ghi|Nhớ ghi|Nhớ) (?:số dương|độ lớn|dấu|theo 10)[^.]*\./g, boNhap = t => t.replace(CACH, '').replace(/,? (?:bạn )?nhập số dương/g, ', lấy độ lớn');
HK.hoiTN = q => { const d = TN[q.id]; return d.hoi ?? (!q.cuoi ? boNhap(q.buoc[buocHoi(q)].hoi) : q.cuoi.length > 1 ? `${q.cuoi.find(x => x[0] === buocHoi(q))?.[1] || q.buoc[buocHoi(q)].hoi} bằng bao nhiêu?` : ''); };
const khungTN = (el, tren, pa, hinh) => { el.innerHTML = `${tren}<div data-h></div><div class="pa tn${hinh ? ' bd' : ''}">${pa.map((x, i) => `<button type="button" data-i="${i}"${x.moTa ? ` aria-label="${'ABCDE'[i]}: ${x.moTa}"` : ''}${hinh && !x.ve ? ' class="ca"' : ''}><b>${'ABCDE'[i]}</b><span>${x.ve ? svgPa(x) : x.t}</span></button>`).join('')}</div><div data-kq aria-live="polite"></div>`; return [el.querySelector('.pa'), el.querySelector('[data-kq]')]; };
/* pa: các đáp án đã xếp, { t, ten, vi, dung, tatCa }. Sai lần đầu thì nói lỗi rồi cho chọn lại, sai lần thứ hai thì mở lời giải */
function chonMot(el, q, pa, o) {
  const [khung, kq] = khungTN(el, o.tren, pa, o.hinhPa), nut = [...khung.children], sai = []; let lan = 0;
  if (o.hinh) el.querySelector('[data-h]').replaceWith(HK.hinh(o.hinh)); else el.querySelector('[data-h]').remove();
  const loi = x => x.tatCa ? `<div class="dau2"><span>Có một đáp án đúng trong các đáp án trên</span></div>` : `<div class="dau2"><span>${md(x.ten)}</span></div><div>${md(x.vi)}</div>`;
  const xong = (dau, kieu) => {
    nut.forEach((n, i) => { n.disabled = true; n.classList.remove('chon'); if (pa[i].dung) n.classList.add('d'); }); HK.xongTN(q.id, o.bo || 0, Math.min(lan, 2));
    const nd = HK.ngayDang(q.id) || HK.ngayGap(q.id), nhan = HK.nhanDang(q.id);
    kq.innerHTML = `<div class="bao ${kieu}">${dau}${o.giai}${kieu === 'x' && o.loiDung ? `<div>Đáp án đúng: ${o.loiDung}</div>` : ''}${nhan ? `<div><strong>Nhận ra khi:</strong> ${md(nhan)}</div>` : ''}${nd === 'vung' ? '<div>Bạn đã vững dạng này.</div>' : nd ? `<div class="phu">Ôn lại ${nd}</div>` : ''}</div>`;
    kq.scrollIntoView({ block: 'nearest' }); o.xong?.({ lan, loi: sai });
  };
  const tieu = t => `<div class="dau2"><span>${t}</span></div>`;
  const chonSai = i => { nut[i].disabled = true; nut[i].classList.add('x'); lan++; sai.push(pa[i].tatCa ? 'Chọn E khi đáp án đúng đã có ở trên' : pa[i].ten); };
  const nhap = (giu = '') => {
    nut.forEach((n, i) => { n.disabled = true; if (pa[i].dung) n.classList.add('chon'); });
    kq.innerHTML = `<form class="b"><label for="${q.id}-e"><strong>Đáp số của bạn là bao nhiêu?</strong>${o.cach}</label><div class="nhap"><button type="button" class="nut nho dau-so" data-am aria-label="Đổi dấu">±</button><input id="${q.id}-e" inputmode="decimal" autocomplete="off"><span>${o.dv}</span><button class="nut chinh">Kiểm tra</button></div><div class="bao" hidden>Bạn nhập một con số nhé, ${VIDU}.</div></form>`;
    const ip = kq.querySelector('input'); ip.value = giu; ip.focus({ preventScroll: true }); kq.scrollIntoView({ block: 'nearest' });
    kq.querySelector('[data-am]').onclick = () => { ip.value = /^\s*[-−]/.test(ip.value) ? ip.value.replace(/^\s*[-−]/, '') : '-' + ip.value; ip.focus(); };
    kq.querySelector('form').onsubmit = e => {
      e.preventDefault(); const v = doc(ip.value); if (Number.isNaN(v)) { kq.querySelector('.bao').hidden = false; return; }
      /* số gõ vào gần một đáp án sai ở trên hơn thì tính là đáp án sai đó */
      const nham = cachSo(q) && o.ds.find(x => Math.abs(x.v - v) < Math.abs(o.dap - v) && khop(q, q.buoc[buocHoi(q)], v, x.v));
      if (!nham && khop(q, q.buoc[buocHoi(q)], v, o.dap)) return xong(tieu('Đúng. Bốn đáp án trên đều sai'), 'd');
      const ly = nham ? nham.vi : lyDo(q, o.b, q.buoc[buocHoi(q)], v); lan = 2; sai.push('Chọn đúng nhưng tính ra số khác'); xong(tieu('Bốn đáp án trên đều sai, nhưng số của bạn chưa đúng') + (ly ? `<div>${md(ly)}</div>` : ''), 'x');
    };
  };
  khung.onclick = e => {
    const n = e.target.closest('[data-i]'); if (!n || n.disabled) return; const i = +n.dataset.i, x = pa[i];
    if (x.dung) return x.tatCa ? nhap() : xong(tieu(lan ? 'Đúng ở lần chọn thứ hai' : 'Đúng') + (x.vi ? `<div>${md(x.vi)}</div>` : ''), 'd');
    chonSai(i); if (lan > 1) return xong(loi(x), 'x');
    o.luu?.(i); kq.innerHTML = `<div class="bao x">${loi(x)}<div>Bạn xem lại rồi chọn lần nữa.</div></div>`; kq.scrollIntoView({ block: 'nearest' });
  };
  /* mở lại câu đang làm dở: giữ đáp án đã chọn sai */
  if (o.daChon !== undefined) { chonSai(o.daChon); kq.innerHTML = `<div class="bao x">${loi(pa[o.daChon])}<div>Bạn xem lại rồi chọn lần nữa.</div></div>`; }
}
function tinhTN(q, el, o) {
  const d = TN[q.id], cu = HK.S().dang[q.id], k = buocHoi(q); let bo = HK.boKe(q.id) % q.bo.length, xep, daChon;
  if (cu?.tn && cu.bo < q.bo.length) { const co = HK.nhieu(q, q.bo[cu.bo]).map(x => x.j); if (cu.pa.every(j => j < 0 || co.includes(j))) { bo = cu.bo; xep = cu.pa; daChon = cu.chon; } }
  const b = q.bo[bo], ds = HK.nhieu(q, b), dap = q.buoc[k].dap(b);
  if (!xep) { const e = ds.length > 3 && Math.random() < TI_LE_E, lay = xao(ds.length).slice(0, e ? 4 : 3).map(i => ds[i].j); if (!e) lay.push(-1); xep = xao(lay.length).map(i => lay[i]); }
  const pa = [...xep.map(j => { const x = ds.find(y => y.j === j); return x ? { t: hienSo(q, x.v), ten: x.ten, vi: x.vi } : { t: hienSo(q, dap), dung: 1 }; }), { t: KHONG, tatCa: 1, dung: xep.includes(-1) ? 0 : 1 }], hoi = HK.hoiTN(q);
  const giai = `<ol class="y giai">${q.buoc.slice(0, k + 1).map((s, j) => d.bot?.includes(j) ? '' : `<li><span class="phu">${md(boNhap(s.hoi))}</span><div>${kq(q, s, b)}</div></li>`).join('')}</ol>${q.ket && !d.bot && k === q.buoc.length - 1 ? `<div>${md(q.ket(b))}</div>` : ''}`;
  chonMot(el, q, pa, { ...o, bo, b, ds, dap, daChon, cach: md((q.buoc[k].hoi.match(CACH) || []).join('')), dv: md(d.dv ?? q.buoc[k].dv ?? ''), giai, hinh: q.hinh && q.hinh(b, !!q.cuoi), tren: `<p>${md(boNhap(q.de(b)))}</p>${duoiDe(q)}${hoi ? `<p><strong>${md(hoi)}</strong></p>` : ''}`, luu: i => HK.luuDang(q.id, { tn: 1, bo, pa: xep, chon: i }) });
}
/* câu chọn biểu đồ có nhiều bộ số thì hoi, hinh, pa là hàm của bộ số */
function hieuTN(c, el, o) {
  const bo = c.bo ? HK.boKe(c.id) % c.bo.length : 0, b = c.bo?.[bo], q = b ? { ...c, hoi: c.hoi(b), hinh: () => c.hinh(b), pa: c.pa(b) } : c;
  const d = TN[q.id], hinhPa = !!q.pa[0].ve, goc = q.pa.map((a, j) => ({ ...a, t: md(a.t), ten: typeof d.ten === 'function' ? d.ten(a) : d.ten[j], dung: a.dung ? 1 : 0 })); if (d.them) goc.push({ t: md(d.them[0]), vi: d.them[1], ten: d.them[2], dung: 0 });
  /* nhiều hơn ba phương án sai thì mỗi lần mở lấy ba, để câu nào cũng có năm đáp án. Mở lại câu đang dở thì giữ nguyên các đáp án và đáp án đã chọn */
  const cu = HK.S().dang[q.id], con = cu?.tn && cu.bo === bo && cu.pa.every(i => goc[i]) && cu.pa.some(i => goc[i].dung), sai = xao(goc.length).filter(i => !goc[i].dung).slice(0, 3), lay = [goc.findIndex(x => x.dung), ...sai], xep = con ? cu.pa : xao(lay.length).map(i => lay[i]);
  const pa = [...xep.map(i => goc[i]), { t: KHONG, tatCa: 1, dung: 0 }], dung = goc.find(x => x.dung);
  chonMot(el, q, pa, { ...o, bo, hinhPa, daChon: con ? cu.chon : undefined, luu: i => HK.luuDang(q.id, { tn: 1, bo, pa: xep, chon: i }), hinh: q.hinh && q.hinh(), tren: `<p>${md(q.hoi)}</p>${duoiDe(q)}`, giai: '', loiDung: `<strong>${hinhPa ? 'hình ' + 'ABCDE'[pa.indexOf(dung)] : dung.t}</strong>${/[.?!]”?$/.test(dung.t) ? '' : '.'} ${md(dung.vi)}` });
}
/* o.xong({ lan, loi }): gọi khi làm xong. lan: số lần chọn sai, loi: tên các lỗi đã gặp */
HK.oTN = (id, o = {}) => {
  /* câu cuối bài giảng không có đáp án nhiễu: ôn lại thì vẫn giải từng bước */
  if (!TN[id] && HK.cau[id].loai !== 'timsai') return HK.oCau(id, { veBai: true });
  const q = HK.cau[id], el = document.createElement('article'), th = document.createElement('div'); el.className = 'cau tn'; el.id = 'q-' + id; th.className = 'than'; el.append(th);
  if (q.loai === 'timsai') timSai(q, th, o.xong || (() => {})); else if (q.loai === 'buoc') tinhTN(q, th, o); else hieuTN(q, th, o);
  const ve = HK.baiCuaCau(id); if (ve) el.insertAdjacentHTML('beforeend', `<p class="phu"><a href="#${ve}">Xem lại bài giảng của câu này</a></p>`);
  return el;
};
})();
