/* Luyện tập: bài từng bước, bài làm dở, tìm bước sai, chọn phương án */
(() => {
const md = HK.md, LOAI = { buoc: 'Giải từng bước', do: 'Bài làm dở, điền tiếp', chon: 'Chọn phương án', timsai: 'Tìm bước sai' };
/* số nhỏ hơn 0.01 giữ 3 chữ số có nghĩa, để biến dạng như 0.000312 không bị làm tròn mất */
HK.soViet = v => { const a = Math.abs(v); if (a > 0 && a < .01) return String(+v.toPrecision(3)).replace('-', '−'); const d = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : a >= 1 ? 3 : 5; return String(+v.toFixed(d)).replace('-', '−'); };
const doc = s => { s = s.trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'); return /^-?\d*\.?\d+(e-?\d+)?$/i.test(s) ? +s : NaN; };
const gan = (a, b, t = .012) => Math.abs(a - b) <= Math.max(Math.abs(b) * t, 1e-9);
HK.gan = gan;
// vì sao con số vừa nhập sai: so với các lỗi hay gặp, rồi tới lỗi đơn vị
HK.viSao = (b, s, v) => {
  const d = s.dap(b); for (const n of s.nham || []) if (gan(v, n.gt(b))) return n.vi(b);
  if (gan(v, -d)) return 'Độ lớn đúng, nhưng dấu ngược. Bạn xem lại chiều dương của đại lượng này.';
  for (const [k, t] of [[1e3, 'gấp 1000 lần'], [1e-3, 'nhỏ hơn 1000 lần'], [1e6, 'gấp một triệu lần'], [1e-6, 'nhỏ hơn một triệu lần']]) if (gan(v, d * k)) return `Con số của bạn ${t} đáp số, thường là do đổi đơn vị. Bước này cần đáp số theo ${s.dv || 'số không đơn vị'}.`;
  if (gan(v, d, .06)) return 'Con số của bạn gần đúng. Có thể bạn làm tròn quá sớm ở bước trước, bạn giữ thêm vài chữ số nhé.';
  return s.goi ? s.goi(b) : 'Con số này chưa khớp với công thức của bước này.';
};
const dau = (q, loai) => `<div class="loai">${LOAI[loai || q.loai]}${HK.S().cau[q.id]?.dung ? ', đã làm đúng' : ''}</div>${q.ten ? `<h3>${md(q.ten)}</h3>` : ''}`;
/* phép thế số rồi tới kết quả; phép thế số chỉ có đúng con số kết quả thì ghi một lần */
const kq = (s, b) => { const t = s.the(b), r = HK.soViet(s.dap(b)), i = t.lastIndexOf(' = '), d = `<strong>${r}${s.dv ? '\u00a0' + md(s.dv) : ''}</strong>`; return HK.phep(i > 0 && t.slice(i + 3) === r ? t.slice(0, i) : t, ' =\u00a0' + d); };
function tungBuoc(q, el, bo, san) {
  let i = Math.min(san, q.buoc.length - 1), lan = 0, saiLan = false; const b = q.bo[bo], xong = [];
  const ve = (bao = '', nhap = '') => {
    const het = i >= q.buoc.length;
    el.innerHTML = dau(q, san ? 'do' : 'buoc') + `<p>${md(q.de(b))}</p><div data-h></div>` + q.buoc.slice(0, i).map((s, j) => `<div class="b roi"><div>${j + 1}. ${md(s.hoi)}</div><div>${kq(s, b)}</div></div>`).join('')
      + (het ? `<div class="bao d"><div class="dau2">${saiLan ? 'Xong bài này. Bước bạn từng sai sẽ gặp lại sau 2 ngày, với bộ số khác.' : 'Đúng hết các bước.'}</div>${q.ket ? `<div>${md(q.ket(b))}</div>` : ''}</div>`
        : `<form class="b"><label for="${q.id}-n"><strong>${i + 1}.</strong> ${md(q.buoc[i].hoi)}</label><div class="nhap"><button type="button" class="nut nho dau-so" data-am aria-label="Đổi dấu">±</button><input id="${q.id}-n" inputmode="decimal" autocomplete="off" value="${nhap}"><span>${md(q.buoc[i].dv || '')}</span><button class="nut chinh">Kiểm tra</button></div></form>` + bao)
      + `<div class="hang">${het ? `<button type="button" class="nut" data-moi>Làm với bộ số khác</button>` : ''}</div>`;
    if (q.hinh) el.querySelector('[data-h]').replaceWith(HK.hinh(q.hinh(b)));
  };
  el.onsubmit = e => {
    e.preventDefault(); const s = q.buoc[i], raw = el.querySelector('input').value, v = doc(raw);
    if (Number.isNaN(v)) return ve('<div class="bao">Bạn nhập một con số nhé, ví dụ 12.5</div>', raw.replace(/"/g, ''));
    if (gan(v, s.dap(b))) { if (!lan) HK.dung(q.id, i, bo); i++; lan = 0; const het = i >= q.buoc.length; if (het) HK.ghiCau(q.id, !saiLan); ve(); if (!het) el.querySelector('input').focus(); return; }
    lan++; saiLan = true; HK.sai(q.id, i, bo);
    ve(`<div class="bao x" role="alert"><div class="dau2">Dừng ở bước ${i + 1}</div><div>${md(HK.viSao(b, s, v))}</div><div class="tinh">${HK.phep(s.ct)}</div>${lan > 1 ? `<div>Thế số: ${md(s.the(b))}</div>` : ''}<div>Bạn sửa rồi làm tiếp từ bước này.</div></div>`, raw); el.querySelector('input').select(); el.querySelector('.bao')?.scrollIntoView({ block: 'nearest' });
  };
  el.onclick = e => {
    if (e.target.closest('[data-moi]')) tungBuoc(q, el, (bo + 1) % q.bo.length, 0);
    /* bàn phím số của nhiều điện thoại không có dấu trừ */
    if (e.target.closest('[data-am]')) { const o = el.querySelector('input'); o.value = /^\s*[-−]/.test(o.value) ? o.value.replace(/^\s*[-−]/, '') : '-' + o.value; o.focus(); }
  };
  ve();
}
/* phương án là hình: { t: tên ngắn, moTa: lời tả cho trình đọc màn hình, khung, ve(but) } */
const svgPa = a => { const b = new HK.But(); a.ve(b); return `<svg class="hinh" aria-hidden="true" viewBox="${a.khung.join(' ')}">${b.s}</svg>`; };
/* phương án là chữ thì xáo thứ tự mỗi lần mở; phương án là hình thì giữ, vì tên hình có đánh số */
const xao = (n, giu) => { const a = [...Array(n).keys()]; if (!giu) for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function chon(q, el) {
  const thu = xao(q.pa.length, !!q.pa[0].ve); let c = -1; const ve = () => {
    el.innerHTML = dau(q) + `<p>${md(q.hoi)}</p><div data-h></div><div class="pa${q.pa[0].ve ? ' bd' : ''}">${thu.map(j => [q.pa[j], j]).map(([a, j]) => `<button type="button" data-j="${j}" class="${c === j ? (a.dung ? 'd' : 'x') : ''}" aria-pressed="${c === j}"${a.ve ? ` aria-label="${a.t}: ${a.moTa}"` : ''}>${md(a.t)}${a.ve ? svgPa(a) : ''}</button>`).join('')}</div>` + (c < 0 ? '' : `<div class="bao ${q.pa[c].dung ? 'd' : 'x'}" role="status"><div class="dau2">${q.pa[c].dung ? 'Đúng rồi' : 'Chưa đúng, bạn chọn lại nhé'}</div><div>${md(q.pa[c].vi)}</div></div>`);
    if (q.hinh) el.querySelector('[data-h]').replaceWith(HK.hinh(q.hinh()));
  }; let dau1 = true;
  el.onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; c = +b.dataset.j; const d = !!q.pa[c].dung; if (d) { HK.ghiCau(q.id, dau1); if (dau1) HK.dung(q.id, 0); } else { dau1 = false; HK.sai(q.id, 0); } ve(); };
  ve();
}
function timSai(q, el) {
  let c = -1; const ve = () => { const d = c >= 0 && q.dong[c].sai;
    el.innerHTML = dau(q) + `<p>${md(q.de)}</p><p>Lời giải dưới đây có đúng một dòng sai. Bạn bấm vào dòng đó.</p><div class="pa">${q.dong.map((a, j) => `<button type="button" data-j="${j}" class="${c === j ? (a.sai ? 'd' : 'x') : ''}" aria-pressed="${c === j}">${j + 1}. ${md(a.t)}</button>`).join('')}</div>` + (c < 0 ? '' : `<div class="bao ${d ? 'd' : 'x'}" role="status"><div class="dau2">${d ? 'Đúng, dòng này sai' : 'Dòng này đúng, lỗi nằm ở dòng khác'}</div><div>${md(q.dong[c].vi)}</div>${d ? `<div>Sửa lại: ${md(q.sua)}</div>` : ''}</div>`); };
  let dau1 = true; el.onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; c = +b.dataset.j; if (q.dong[c].sai) { HK.ghiCau(q.id, dau1); if (dau1) HK.dung(q.id, 0); } else { dau1 = false; HK.sai(q.id, 0); } ve(); };
  ve();
}
HK.oCau = (id, o = {}) => { const q = HK.cau[id], el = document.createElement('article'); el.className = 'cau'; el.id = 'q-' + id; ({ buoc: () => tungBuoc(q, el, (o.bo || 0) % q.bo.length, o.san ?? q.san ?? 0), chon: () => chon(q, el), timsai: () => timSai(q, el) })[q.loai](); return el; };
})();
