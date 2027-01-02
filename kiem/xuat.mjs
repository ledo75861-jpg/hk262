// Đọc mọi câu luyện tập và mọi bài, xuất ra JSON để kiem.py soát
import fs from 'node:fs'; import vm from 'node:vm';
const html = fs.readFileSync('index.html', 'utf8'), g = { matchMedia: () => ({ matches: true }), console }; g.window = g; vm.createContext(g);
for (const [, f] of html.matchAll(/<script src="([^"]+)"/g)) if (!f.endsWith('khung.js')) vm.runInContext(fs.readFileSync(f, 'utf8'), g, { filename: f });
const HK = g.HK, soMon = id => HK.mon.find(m => m.chuong.some(c => c.luyen?.includes(id) || c.bai?.includes(HK.baiCuaCau(id))))?.so, paCua = (q, b) => typeof q.pa === 'function' ? q.pa(b) : q.pa || q.dong, cau = Object.values(HK.cau).flatMap(q => q.loai === 'buoc' ? { id: q.id, loai: q.loai, so: soMon(q.id), san: q.san, chung: q.chung, onO: q.onO, cuoi: q.cuoi?.map(c => c[0]), bo: q.bo.map(b => ({ b, de: q.de(b), buoc: q.buoc.map(s => ({ dap: s.dap(b), dv: s.dv, lam: s.lam, the: s.the(b), nham: (s.nham || []).map(n => [n.gt(b), n.vi(b)]) })) })) } 
  : (q.bo || [0]).map(b => ({ id: q.id, loai: q.loai, b, pa: paCua(q, b).map(a => ({ t: HK.md(a.t).replace(/<[^>]+>/g, ''), d: !!(a.dung || a.sai), vi: a.vi, so: a.so })) })));
/* câu có ô đáp số cuối thì soát cả hình lúc giải từng bước lẫn hình lúc chỉ có đề */
const hinhCua = q => q.hinh ? (q.bo || [0]).flatMap(b => q.cuoi ? [q.hinh(b), q.hinh(b, true)] : [q.hinh(b)]) : [];
const paVe = q => q.pa ? (q.bo || [0]).flatMap(b => paCua(q, b)).filter(a => a.ve) : [];
const hinhLoi = []; for (const [id, b] of Object.entries(HK.bai)) for (const k of b.khoi) if (k.hinh) { let c = { ...k.hinh.p0 }; for (const s of k.hinh.canh || [{ buoc: [] }]) { s.buoc.forEach(x => { c = { ...c, ...x[1] }; }); const t = new HK.But(); k.hinh.ve(t, c); if (/NaN|undefined/.test(t.s)) hinhLoi.push([id, k.hinh.so]); } }
for (const q of Object.values(HK.cau)) for (const h of [...hinhCua(q), ...paVe(q)]) { const t = new HK.But(); h.ve(t, h.p0 || {}); if (/NaN|undefined/.test(t.s)) hinhLoi.push([q.id]); }
const thieuCuoi = Object.entries(HK.bai).filter(([, b]) => !b.khoi.at(-1).cau).map(([id]) => id);
const mon = HK.mon.flatMap(m => m.chuong.flatMap(c => [...(c.bai || []).filter(b => !HK.bai[b]), ...(c.luyen || []).filter(q => !HK.cau[q])]));
/* môn có từ hai chương thì chương nào cũng cần độ dài trên thanh tiến trình: số giờ dương, độ khó 1 tới 3 */
const thieuDai = HK.mon.filter(m => m.chuong.length > 1).flatMap(m => m.chuong.filter(c => { const [g, k] = HK.doDai[m.id]?.[c.id] || []; return !(g > 0 && [1, 2, 3].includes(k)); }).map(c => `${m.id}-${c.id}`));
/* độ dài bài giảng: số từ kể cả lời của hình, không tính phần bấm mới mở, hàng điều khiển và câu luyện tập; số tên gọi mới (moi), số hình (một cặp dễ nhầm là một hình), số bước bấm */
const demTu = x => typeof x === 'string' ? HK.md(x).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(w => /\p{L}/u.test(w)).length : Array.isArray(x) ? x.reduce((a, y) => a + demTu(y), 0) : 0;
const tuCua = k => typeof k === 'string' ? demTu(k) : k.hinh ? demTu([k.hinh.chuThich, (k.hinh.canh || []).map(s => [s.ten, s.chu])]) : demTu([k.h, k.ct, k.khi, k.mau, k.doi?.map(o => o.t)]);
/* đổi từng chuỗi một: đổi cả khối dính liền thì dấu [[ của mảng lẫn với dấu mở phân số */
const chuCua = x => { const r = []; JSON.stringify(x, (_, v) => { if (typeof v === 'string') r.push(HK.md(v)); return v; }); return r.join(' ').replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ').toLowerCase(); };
const doDai = Object.entries(HK.bai).map(([id, b]) => ({ id, mon: b.mon, tu: demTu(b.ten) + b.khoi.reduce((a, k) => a + tuCua(k), 0), moi: b.moi, hinh: b.khoi.filter(k => k.hinh || k.doi).length, buoc: b.khoi.reduce((a, k) => a + (k.hinh?.canh?.length || 0), 0),
  la: (b.moi || []).filter(t => !chuCua(b.khoi).includes(t.toLowerCase())) }));
const dungTrongBai = Object.values(HK.bai).flatMap(b => b.khoi.filter(k => k.cau).map(k => k.cau)).filter(q => !HK.cau[q]);
/* chữ còn sót ký hiệu đánh dấu sau khi dựng, như dấu * hay _{..}. Đi qua mọi bài, mọi câu ở mọi bộ số, và chữ trong hình */
const sot = []; let soChu = 0; /* từ 10 000 trở lên mới có khoảng trắng ngăn hàng nghìn */
const xetSo = (cho, h) => { const t = h.replace(/<[^>]+>/g, '|'), m = t.match(/(?<![\d.][\s\u00a0]?)[1-9][\s\u00a0]\d{3}(?![\d]|[\s\u00a0]\d{3})|(?<![\d.])\d{5,}/); if (m) sot.push([cho, 'cách viết số: ' + t.slice(Math.max(0, m.index - 30), m.index + 30)]); };
const xet = (cho, t) => { soChu++; if (/[\x00-\x08]|\*|_\{|\{[a-z]:|\[\[|\]\]|#\{|undefined|NaN/.test(t)) sot.push([cho, t.slice(0, 90)]); };
const chu = (cho, x) => { if (typeof x === 'string') { xet(cho, HK.md(x).replace(/<[^>]+>/g, '')); xetSo(cho, HK.md(x)); } else if (Array.isArray(x)) x.forEach(y => chu(cho, y)); else if (x && typeof x === 'object') for (const k in x) chu(cho, x[k]); };
const ve = (cho, f) => { const t = new HK.But(); f(t); for (const [, d] of t.s.matchAll(/<text[^>]*>(.*?)<\/text>/g)) { xet(cho, d.replace(/<[^>]+>/g, '')); xetSo(cho, d); } };
const quet = (id, ds) => ds.forEach(k => { if (k.hinh) { let c = { ...k.hinh.p0 }; for (const s of k.hinh.canh || [{ buoc: [] }]) { s.buoc.forEach(x => { c = { ...c, ...x[1] }; }); ve(id, t => k.hinh.ve(t, c)); if (s.keo) chu(id, s.keo.so(c)); } } if (k.doi) k.doi.forEach(o => o.hinh && ve(id, t => o.hinh(t))); if (k.them) quet(id, k.nd); });
for (const [id, b] of Object.entries(HK.bai)) { chu(id, [b.ten, b.khoi]); quet(id, b.khoi); }
for (const q of Object.values(HK.cau)) { if (q.loai === 'chon' && q.bo) { for (const b of q.bo) chu(q.id, [q.ten, q.hoi(b), q.pa(b)]); for (const h of [...hinhCua(q), ...paVe(q)]) ve(q.id, t => h.ve(t, h.p0 || {})); continue; } chu(q.id, [q.ten, q.cuoi?.map(c => c[1]), q.hoi, q.duoi, q.pa, q.dong, q.sua, (q.buoc || []).map(s => [s.hoi, s.viSao, s.ct, s.dv])]); for (const b of q.bo || []) chu(q.id, [q.de(b), q.nhac?.(b), q.ket?.(b), q.buoc.map(s => [s.the(b), s.goi?.(b), (s.nham || []).map(n => n.vi(b))])]); if (!q.bo) chu(q.id, q.de); for (const h of [...hinhCua(q), ...paVe(q)]) ve(q.id, t => h.ve(t, h.p0 || {})); }
chu('sổ công thức', HK.so);
/* câu ở trang luyện tập nào cũng có link về một bài cùng chương */
const thieuLink = HK.mon.flatMap(m => m.chuong.flatMap(c => (c.luyen || []).filter(q => !c.bai.includes(HK.veBai[q])))), linkThua = Object.keys(HK.veBai).filter(q => !HK.cau[q]);
/* cuoi trỏ đúng bước, có bước cuối cùng. Chương nào đã bật thì mọi bài tính của chương đó đều có, và đề có câu hỏi */
/* chương của một mã câu: c1-d1-2 là c1 của TR2005, ee-c1-d1-1 là ee-c1 */
const chuongMa = id => id.match(/^(?:[a-z]+-)?c\d+/)[0];
const tinh = Object.values(HK.cau).filter(q => q.loai === 'buoc'), chuongCua = q => chuongMa(q.id), bat = new Set(tinh.filter(q => q.cuoi).map(chuongCua));
const cuoiLoi = tinh.filter(q => bat.has(chuongCua(q))).filter(q => !q.cuoi?.length || q.cuoi.some(([j, t]) => !q.buoc[j] || !t) || !q.cuoi.some(([j]) => j === q.buoc.length - 1) || q.bo.some(b => !/Tính|Tìm|Chọn|\?/.test(q.de(b)))).map(q => q.id);
/* ôn theo dạng: câu có thật, mỗi câu một dạng và một mức, dạng nào cũng có câu mức 1, kiểu lấy từ câu của dạng. Chương đã chia dạng thì bài tính nào cũng thuộc một dạng, trừ câu luyện một bước và bài làm dở */
const D = Object.entries(HK.dang || {}), tatCa = D.flatMap(([, d]) => d.cau), chia = new Set(tatCa.map(chuongMa));
const thieuDang = tinh.filter(q => chia.has(chuongCua(q)) && !q.chung && !q.onO && q.cuoi && q.buoc.length > 1 && !['c1-b2', 'c2-b1', 'c4-b1', 'c4-b2', 'c4-b3', 'c5-b1', 'c6-b1', 'c6-b2', 'c7-b3', 'c7-b4', 'c7-b5', 'c7-do2', 'c8-b1', 'c9-b1'].includes(q.id) && !D.some(([, d]) => d.muc.some(m => m.includes(q.id)))).map(q => q.id), thieuMuc1 = D.filter(([, d]) => !d.muc[0]?.length).map(x => x[0]);
const dangLoi = [...tatCa.filter((q, i) => !HK.cau[q] || HK.cau[q].chung || HK.cau[q].onO || tatCa.indexOf(q) !== i), ...D.filter(([, d]) => !d.nhan || !d.ten || d.muc.length > 3 || d.muc.some(m => !m.length) || (d.kieu || []).flat().some(q => !d.cau.includes(q))).map(x => x[0])];
/* chương đã chia dạng: câu mức 1, câu luyện một bước và câu cuối bài giảng thì bước nào cũng có dòng vì sao */
const cuoiBai = Object.values(HK.bai).map(b => b.khoi.at(-1).cau), thieuViSao = tinh.filter(q => chia.has(chuongCua(q)) && (cuoiBai.includes(q.id) || D.some(([, d]) => d.muc[0].includes(q.id)))).flatMap(q => q.buoc.flatMap((s, i) => s.viSao ? [] : [`${q.id} bước ${i + 1}`]));
/* cách gõ số ở ô đáp số, gồm kiểu của máy tính cầm tay */
const docLoi = [['3.99x10^-4', 399e-6], ['3.99*10^-4', 399e-6], ['3.99·10^-4', 399e-6], ['3.99.10^-4', 399e-6], ['3.99 × 10^−4', 399e-6], ['-3,99 . 10^-4', -399e-6], ['3.99e-4', 399e-6], ['12 619', 12619], ['12,5', 12.5], ['1.10', 1.1], ['abc', NaN]].filter(([t, v]) => !Object.is(HK.docSo(t), v) && !(Math.abs(HK.docSo(t) - v) < 1e-12)).map(x => x[0]);
for (const [id, d] of D) chu(id, [d.ten, d.nhan]);
/* trắc nghiệm: câu nào ở trang luyện tập hoặc thuộc một dạng cũng có 5 đáp án. Câu tính có ít nhất 3 đáp án nhiễu ở mọi bộ số, câu hiểu có 4 hoặc 5 phương án khác nhau, mỗi phương án sai có tên lỗi và lời giải thích */
const tnLoi = [], luyen = [...new Set([...HK.mon.flatMap(m => m.chuong.flatMap(c => c.luyen || [])), ...tatCa])], tron = t => HK.md(t).replace(/<[^>]+>/g, ''); let soTN = 0;
for (const id of luyen) {
  const q = HK.cau[id], d = HK.dsTN[id], bao = t => tnLoi.push([id, t]); if (q.loai === 'timsai') continue; if (!d) { bao('chưa có khai báo HK.tn'); continue; }
  if (q.loai === 'buoc') {
    const ten = new Set(); q.bo.forEach((b, i) => { const ds = HK.nhieu(q, b); soTN += ds.length; if (ds.length < 3) bao(`bộ số ${i + 1} chỉ có ${ds.length} đáp án nhiễu`); ds.forEach(x => { ten.add(x.j); if (!x.ten || !x.vi) bao('đáp án nhiễu thiếu tên lỗi hoặc lời giải thích'); if (/bước (này|trước|\d)/.test(x.vi)) bao('lời giải thích nhắc tới bước, mà trang luyện tập không có bước'); chu(id, [x.ten, x.vi, HK.soCau(q, q.buoc[d.b ?? (q.cuoi ? q.cuoi.at(-1)[0] : q.buoc.length - 1)], x.v)]); }); });
    d.sai.forEach((_, j) => { if (!ten.has(j)) bao(`đáp án nhiễu thứ ${j + 1} không dùng được ở bộ số nào`); }); chu(id, HK.hoiTN(q));
  } else for (const b of q.bo || [0]) {
    const pa = paCua(q, b), t = [...pa.map(a => a.moTa || a.t), ...(d.them ? [d.them[0]] : [])].map(tron); soTN += t.length;
    if (t.length < 4 || t.length > 5 || new Set(t).size !== t.length) bao('cần 4 hoặc 5 phương án khác nhau'); const tenCua = (a, j) => typeof d.ten === 'function' ? d.ten(a) : d.ten[j]; if (typeof d.ten !== 'function' && d.ten.length !== pa.length || pa.some((a, j) => !a.dung !== !!tenCua(a, j) || !a.dung && !a.vi)) bao('tên lỗi không khớp với phương án'); if (d.them && (!d.them[1] || !d.them[2])) bao('phương án thêm thiếu tên lỗi hoặc lời giải thích');
    chu(id, [d.ten, d.them]);
  }
}
for (const id in HK.dsTN) if (!luyen.includes(id)) tnLoi.push([id, 'có khai báo HK.tn nhưng không nằm ở trang luyện tập, cũng không thuộc dạng nào']);
/* môn khai báo so: câu tính nào cũng có dòng dặn cách làm tròn ở dưới đề */
const thieuDuoi = tinh.filter(q => soMon(q.id) && !q.duoi).map(q => q.id);
/* thử cách viết số và bộ lọc đáp án gần nhau trên một câu giả của từng môn, vì môn có cách riêng có thể chưa có câu nào. kiem.py tính lại */
const thuSo = HK.mon.map(m => {
  const c = m.chuong[0], cu = c.luyen, id = 'thu-so'; c.luyen = [...(cu || []), id];
  const SO = [2.125, 1.65625, .59375, 1.375, 1.3750000000001, 2, 20, 7.00004, .0013, .00130000000001, .0125, .01251, .0189131, .00012345, .000999999, .0009995, .00000512, -1.65625, -.00012345, 12345.67891, 0];
  const CAP = [[2.125, 2.1875], [2.125, 2.1251], [2.125, 2.1252], [2.125, 2.12514], [2.125, 2.12516], [.5219, .5223], [7, 8], [7, 7], [100, 103], [100, 104], [.00012, .000121], [.00012, .0001202], [.00012, .00012], [20, 20.0004], [.0013, .0014], [.0013, .0015]];
  const ra = [undefined, 'len', 'xuong', 'nguyen'].map(lam => { const q = HK.cau[id] = { id, loai: 'buoc', bo: [{}], de: () => '', buoc: [{ hoi: '', lam, dap: b => b.a }] }; HK.tn(id, { sai: [['', b => b.b, 'x']] });
    return { lam: lam || '', so: SO.map(v => [v, HK.soCau(q, q.buoc[0], v)]), cap: CAP.map(([a, b]) => [a, b, HK.nhieu(q, { a, b }).length]) }; });
  delete HK.cau[id]; delete HK.dsTN[id]; c.luyen = cu; return { mon: m.id, so: m.so, ra };
});
console.log(JSON.stringify({ doDai, thuSo, thieuDuoi, tnLoi, soTN, docLoi, dangLoi, thieuViSao, thieuDang, thieuMuc1, thieuLink: [...thieuLink, ...linkThua], cuoiLoi, cau, hinhLoi, thieuCuoi, thieuDai, thieu: [...mon, ...dungTrongBai], sot, soChu }));
