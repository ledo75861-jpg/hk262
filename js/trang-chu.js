/* Trang chủ: việc hôm nay, phần còn lại của tuần, tiến độ năm môn. File này chỉ vẽ, số liệu do duLieuNha trong js/khung.js đưa sang */
(() => {
const md = HK.md, f = HK.f, NGAN = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], DAU = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10.5l4.6 4.8L17 5" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>';
const the = (t, html, cls) => { const e = document.createElement(t); if (cls) e.className = cls; e.innerHTML = html; return e; };

/* ---------- lời nhắc hằng ngày trong ứng dụng lịch ---------- */
const hai = n => String(n).padStart(2, '0');
/* lần đầu là hôm nay nếu giờ đó chưa qua, không thì ngày mai */
const moc = (gio, them = 0) => { const d = new Date(), [h, m] = gio.split(':').map(Number); d.setHours(h, m, 0, 0); if (d <= new Date()) d.setDate(d.getDate() + 1); d.setMinutes(d.getMinutes() + them); return `${d.getFullYear()}${hai(d.getMonth() + 1)}${hai(d.getDate())}T${hai(d.getHours())}${hai(d.getMinutes())}00`; };
const trang = () => location.href.split('#')[0], TEN = 'Ôn bài HK262';
HK.linkLich = gio => 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: TEN, details: 'Mở web xem hôm nay cần làm gì: ' + trang(), dates: `${moc(gio)}/${moc(gio, 15)}`, recur: 'RRULE:FREQ=DAILY', ctz: Intl.DateTimeFormat().resolvedOptions().timeZone.replace('Asia/Saigon', 'Asia/Ho_Chi_Minh') });
HK.fileLich = gio => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//HK262//VI', 'BEGIN:VEVENT', 'UID:on-bai-hk262', `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART:${moc(gio)}`, `DTEND:${moc(gio, 15)}`, 'RRULE:FREQ=DAILY', `SUMMARY:${TEN}`, `DESCRIPTION:${trang()}`, `URL:${trang()}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${TEN}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
const tai = gio => { const a = document.createElement('a'); a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(HK.fileLich(gio)); a.target = '_self'; a.download = 'nhac-on-bai-hk262.ics'; a.click(); };
/* nhac: { gio, da } đang lưu. luu(moi): ghi lại. an: có nút ẩn hẳn dòng này khỏi trang chủ */
HK.oNhac = (nhac, luu, an) => {
  const e = the('div', '', 'nhac'), ap = /iPhone|iPad|Macintosh/.test(navigator.userAgent); let mo = false;
  const ve = () => {
    const gio = nhac.gio || '19:30';
    e.innerHTML = mo ? `<p>${ap ? 'Đã tải file lịch. Bạn mở file rồi thêm vào lịch của máy.' : 'Lịch đã mở ở thẻ mới. Bạn chọn thông báo đúng lúc bắt đầu, rồi bấm Lưu.'}</p><div class="hang"><button type="button" class="nut nho" data-lui>Sửa giờ</button>${ap ? '' : '<button type="button" class="nut nho" data-tai>Không mở được, tải file lịch</button>'}<button type="button" class="nut nho" data-xong>Đã thêm xong</button></div>`
      : `<label for="gio-nhac">${nhac.da && !an ? 'Bạn đã đặt lời nhắc. Muốn đổi giờ thì xóa lời nhắc cũ trong lịch, rồi thêm lại lúc' : 'Để khỏi quên, đặt điện thoại nhắc bạn mỗi ngày vào lúc'}</label><div class="hang"><input id="gio-nhac" type="time" value="${gio}" required>${ap ? '<button type="button" class="nut" data-tai>Thêm vào lịch</button>' : `<a class="nut" target="_blank" rel="noopener" href="${HK.linkLich(gio).replace(/&/g, '&amp;')}" data-mo>Thêm vào lịch</a>`}</div>`;
  };
  /* chỉ thay link, không vẽ lại, để gõ giờ rồi gõ tiếp phút không bị mất con trỏ */
  e.oninput = x => { if (x.target.type === 'time' && x.target.value) { nhac = { ...nhac, gio: x.target.value }; luu(nhac); const a = e.querySelector('[data-mo]'); if (a) a.href = HK.linkLich(nhac.gio); } };
  e.onclick = x => { const b = x.target.closest('button,a'); if (!b) return; if ('tai' in b.dataset) { tai(nhac.gio || '19:30'); mo = true; ve(); } else if ('mo' in b.dataset) setTimeout(() => { mo = true; ve(); }); else if ('lui' in b.dataset) { mo = false; ve(); } else { nhac = { ...nhac, da: 1 }; luu(nhac); if (an) e.remove(); else { mo = false; ve(); } } };
  ve(); return e;
};

/* ---------- cây dầm của tuần ---------- */
/* mỗi buổi học còn lại là một lực bằng 1, mỗi bài cần làm lại nặng bằng NANG */
const NANG = .45; let truoc = null;
function dam(svg, tuan, nhe) {
  /* hẹp hơn 950 thì tên các buổi học đè lên nhau, nên chỉ vẽ mũi tên, còn tên buổi nằm ở danh sách .ngay ngay bên dưới */
  const W = Math.max(300, svg.clientWidth || svg.parentNode.clientWidth), hep = W < 640, coTen = W >= 950, A = hep ? 14 : 42, B = W - A, L = B - A, s = L / 7, X = d => A + (d + .5) * s, b = new HK.But(), day = hep ? 16 : 22;
  const kw = hep ? 17 : 34, kh = hep ? 9 : 14, dai = hep ? 34 : 54, dx = hep ? 11 : 36, coViec = tuan.some(n => n.lop.length || n.lai), nay = tuan.findIndex(n => n.nay);
  /* trong một ngày: chồng khối nằm bên trái, các mũi tên nằm bên phải, cả cụm nằm giữa ngày */
  const cho = tuan.map((n, d) => { const k = n.lop.length + (n.lai ? 1 : 0), o = j => X(d) + (j - (k - 1) / 2) * (k > 2 ? Math.min(dx * 1.1, s * .92 / k) : 2 * dx); return { khoi: o(0), lop: n.lop.map((_, j) => o(j + (n.lai ? 1 : 0))) }; });
  const T = tuan.flatMap((n, d) => [...n.lop.map((l, j) => [cho[d].lop[j], l.qua ? 0 : 1]), [cho[d].khoi, NANG * (n.nay ? n.lai + nhe : n.lai)]]).filter(t => t[1]);
  const dv = (x, c) => { const a = c - A, r = B - c; x -= A; return x <= a ? r * x * (L * L - r * r - x * x) : a * (L - x) * (2 * L * x - x * x - a * a); }, g = (A + B) / 2, c0 = dv(g, g);
  const vt = x => T.reduce((t, l) => t + l[1] * dv(x, l[0]) / c0, 0), M = x => T.reduce((t, l) => t + l[1] * (x <= l[0] ? (x - A) * (B - l[0]) : (B - x) * (l[0] - A)) / (L * L), 0), k = Math.min(hep ? 7 : 12, (hep ? 30 : 58) / (vt(g) || 1));
  /* chiều cao trên mặt dầm: của chồng khối kèm số bài, và của chân dòng tên buổi học */
  const caoKhoi = n => n.lai ? Math.min(6, n.lai) * (kh + 1) + (hep ? 20 : 26) : 0, caoTen = n => n.lop.length > 1 ? Math.max(dai + 9, caoKhoi(n) + 4) : dai + 9, cao = n => Math.max(caoKhoi(n), n.lop.length ? (coTen ? caoTen(n) + 18 + 22 * (n.lop.length - 1) : dai) : 0), Y = Math.max(...tuan.map(cao)) + day / 2 + 6, y = x => Y + k * vt(x), H = Y + (hep ? 74 : 118);
  const up = [], dn = []; for (let i = 0; i <= 60; i++) { const x = A + L * i / 60; up.push(`${f(x)} ${f(y(x) - day / 2)}`); dn.unshift(`${f(x)} ${f(y(x) + day / 2)}`); }
  const than = 'M' + up.join('L') + 'L' + dn.join('L') + 'Z', yb = Y + day / 2, q = hep ? .62 : 1, t1 = 26 * q, n1 = 25 * q, bn = hep ? 6 : 10, a0 = Math.max(0, A - n1), b0 = Math.min(W, B + n1);
  b.s += `<defs><linearGradient id="g-tuan" gradientUnits="userSpaceOnUse" x1="${A}" x2="${B}">${Array.from({ length: 29 }, (_, i) => `<stop offset="${i / 28}" stop-color="var(--m)" stop-opacity="${f(Math.min(.8, M(A + L * i / 28) / 1.05) * 100) / 100}"/>`).join('')}</linearGradient></defs>`;
  b.duong(than, { f: coViec ? 'mt' : 'vat' }).duong(than, { f: 'url(#g-tuan)' }).duong(than, { c: 'ink' });
  b.duong(`M${A} ${yb}l${-15 * q} ${t1}h${30 * q}Z`, { f: 'bg', c: 'ink' }).tron(B, yb + t1 / 2, t1 / 2 - 1, { f: 'bg' });
  [[a0, A + n1], [B - n1, b0]].forEach(([u, v]) => b.hcn(u, yb + t1, v - u, bn, { c: 'none' }).duong(`M${f(u)} ${yb + t1}H${f(v)}`, { c: 'ink' }));
  tuan.forEach((n, d) => {
    n.lop.forEach((l, j) => { const x = cho[d].lop[j], yt = y(x) - day / 2 - 1, mot = n.lop.length < 2; b.ten(x, yt - dai, x, yt, 'p', hep ? 3 : 4.5, hep ? 11 : 18, l.qua ? .4 : 1); if (coTen) b.chu(mot ? x : X(d), (mot ? yt : y(X(d)) - day / 2 - 1) - caoTen(n) - (n.lop.length - 1 - j) * 22, `${l.ma} ${l.gio}`, { a: 'giua', c: l.qua ? 'mut' : 'p' }); });
    const x = cho[d].khoi, yt = y(x) - day / 2, c = Math.min(6, n.lai); for (let j = 0; j < c; j++) b.hcn(x - kw / 2, yt - (j + 1) * (kh + 1) + 1, kw, kh, { w: 1.6 }); if (c) b.chu(x, yt - c * (kh + 1) - (hep ? 6 : 8), hep ? n.lai + '' : `${n.lai} bài`, { a: 'giua', dam: 1, co: hep ? .9 : 1 });
    b.chu(X(d), Y + (hep ? 52 : 90), hep ? NGAN[d] : n.ten, { a: 'giua', c: d === nay ? 'ink' : 'mut', dam: d === nay, co: hep ? .9 : 1.1 }); if (d === nay) b.chu(Math.min(W - 26, Math.max(26, X(d))), Y + (hep ? 70 : 112), 'Hôm nay', { a: 'giua', co: hep ? .82 : .94 });
  });
  svg.setAttribute('viewBox', `0 0 ${f(W)} ${f(H)}`); svg.style.height = f(H) + 'px'; svg.innerHTML = b.s;
}
/* vừa làm xong bài rồi quay về trang chủ thì dầm nhẹ bớt từ từ, từ số bài lúc trước tới số bài bây giờ */
HK.veTuan = (svg, dau) => {
  const tuan = svg.duLieu, lai = tuan.find(n => n.nay).lai, tu = dau && truoc?.ngay === new Date().getDate() ? Math.max(0, truoc.lai - lai) : 0; truoc = { ngay: new Date().getDate(), lai };
  if (!tu || matchMedia('(prefers-reduced-motion: reduce)').matches) return dam(svg, tuan, 0);
  let t0 = 0; dam(svg, tuan, tu); const b = t => { t0 ||= t; const s = Math.min(1, (t - t0) / 700); dam(svg, tuan, tu * (1 - s) ** 3); if (s < 1 && svg.isConnected) requestAnimationFrame(b); }; setTimeout(() => requestAnimationFrame(b), 250);
};

/* ---------- cả trang ----------
   tua, phu: tiêu đề và dòng dưới tiêu đề (HTML)
   viec: [{ loai, ten, tre, lyDo, nut, href, xong }], theo thứ tự nên làm
   tuan: 7 ngày từ thứ 2, mỗi ngày { ten, nay, mai, sau, lop: [{ ma, gio, qua }], lai: số bài cần làm lại }
   coLich: đã nhập thời khóa biểu chưa
   mon: [{ href, ten, xong, tong, loi, chuong: [{ so, href, tong, xong, dang }] }], môn chưa có bài thì chuong trống
   nhac, luuNhac: xem HK.oNhac, không có thì không hiện dòng nhắc */
HK.trangChu = o => {
  const g = document.createDocumentFragment(), dau = o.viec.findIndex(v => !v.xong);
  const nay = the('section', `<div class="tua"><h1>${o.tua}</h1>${o.phu ? `<p class="phu">${o.phu}</p>` : ''}</div>${o.viec.length ? `<ol class="nay">${o.viec.map((v, i) => `<li${v.xong ? ' class="xong"' : ''}><span class="loai">${v.loai}</span><div><div class="ten">${md(v.ten)}</div><div class="ly">${v.tre && !v.xong ? `<strong>${v.tre}</strong> ` : ''}${md(v.lyDo)}</div></div>${v.xong ? `<span class="da">${DAU}Đã xong</span>` : `<a class="nut${i === dau ? ' chinh' : ''}" href="#${v.href}">${v.nut}</a>`}</li>`).join('')}</ol>` : ''}`);
  if (o.nhac) nay.append(HK.oNhac(o.nhac, o.luuNhac, true)); g.append(nay);
  const sau = o.tuan.filter(n => n.sau && (n.lop.length || n.lai)), nhap = o.coLich ? '<a href="#lich">Sửa thời khóa biểu</a>' : '<a href="#lich">Nhập thời khóa biểu</a>';
  const t = the('section', `<h2>${o.coLich || sau.length ? 'Phần còn lại của tuần' : 'Tuần này'}</h2><svg class="tuan" role="img" aria-label="Tuần học vẽ thành cây dầm: mũi tên là buổi học, mỗi khối là một bài cần làm lại"></svg>${sau.length ? `<div class="ngay">${sau.map(n => `<div><strong>${n.mai ? 'Ngày mai' : n.ten}</strong><div>${n.lop.map(l => `<span class="k-p">${l.ma} lúc ${l.gio}</span>`).join('')}${n.lai ? `<span>${n.lai} bài làm lại</span>` : ''}</div></div>`).join('')}</div>` : ''}<p class="phu">${o.coLich ? 'Mũi tên là buổi học, mỗi khối là một bài cần làm lại. Làm xong một bài thì dầm nhẹ bớt.' : 'Chưa có buổi học nào. Nhập thời khóa biểu thì mỗi buổi thành một mũi tên ấn lên cây dầm này.'} ${nhap}</p>`);
  t.querySelector('.tuan').duLieu = o.tuan; g.append(t);
  g.append(the('section', `<h2>Năm môn học kỳ này</h2><div class="mon">${o.mon.map(m => m.chuong.length ? `<div><div class="dau3"><a href="#${m.href}"><strong>${m.ten}</strong></a><span class="tt">${m.xong}/${m.tong} bài</span></div><div class="thanh">${m.chuong.map(c => `<a href="#${c.href}" style="flex-grow:${c.tong}"${c.dang ? ' class="dang"' : ''} aria-label="Chương ${c.so}: đã học ${c.xong} trên ${c.tong} bài"><i><i style="width:${Math.round(c.xong / c.tong * 100)}%"></i></i>${c.so}</a>`).join('')}</div><p class="phu">${m.loi}</p></div>` : `<div><div class="dau3"><a href="#${m.href}">${m.ten}</a><span class="tt">Chưa có bài</span></div></div>`).join('')}</div>`));
  return g;
};
})();
