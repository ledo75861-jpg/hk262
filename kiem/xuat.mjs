// Đọc mọi câu luyện tập và mọi bài, xuất ra JSON để kiem.py soát
import fs from 'node:fs'; import vm from 'node:vm';
const html = fs.readFileSync('index.html', 'utf8'), g = { matchMedia: () => ({ matches: true }), console }; g.window = g; vm.createContext(g);
for (const [, f] of html.matchAll(/<script src="([^"]+)"/g)) if (!f.endsWith('khung.js')) vm.runInContext(fs.readFileSync(f, 'utf8'), g, { filename: f });
const HK = g.HK, cau = Object.values(HK.cau).map(q => q.loai === 'buoc' ? { id: q.id, loai: q.loai, bo: q.bo.map(b => ({ b, de: q.de(b), buoc: q.buoc.map(s => ({ dap: s.dap(b), dv: s.dv, the: s.the(b), nham: (s.nham || []).map(n => [n.gt(b), n.vi(b)]) })) })) } : { id: q.id, loai: q.loai, pa: (q.pa || q.dong).map(a => ({ t: HK.md(a.t).replace(/<[^>]+>/g, ''), d: !!(a.dung || a.sai), vi: a.vi })) });
const hinhLoi = []; for (const [id, b] of Object.entries(HK.bai)) for (const k of b.khoi) if (k.hinh) { let c = { ...k.hinh.p0 }; for (const s of k.hinh.canh || [{ buoc: [] }]) { s.buoc.forEach(x => { c = { ...c, ...x[1] }; }); const t = new HK.But(); k.hinh.ve(t, c); if (/NaN|undefined/.test(t.s)) hinhLoi.push([id, k.hinh.so]); } }
for (const q of Object.values(HK.cau)) for (const h of [...(q.hinh ? (q.bo || [0]).map(b => q.hinh(b)) : []), ...(q.pa || []).filter(a => a.ve)]) { const t = new HK.But(); h.ve(t, h.p0 || {}); if (/NaN|undefined/.test(t.s)) hinhLoi.push([q.id]); }
const thieuCuoi = Object.entries(HK.bai).filter(([, b]) => !b.khoi.at(-1).cau).map(([id]) => id);
const mon = HK.mon.flatMap(m => m.chuong.flatMap(c => [...(c.bai || []).filter(b => !HK.bai[b]), ...(c.luyen || []).filter(q => !HK.cau[q])]));
const dungTrongBai = Object.values(HK.bai).flatMap(b => b.khoi.filter(k => k.cau).map(k => k.cau)).filter(q => !HK.cau[q]);
/* chữ còn sót ký hiệu đánh dấu sau khi dựng, như dấu * hay _{..}. Đi qua mọi bài, mọi câu ở mọi bộ số, và chữ trong hình */
const sot = []; let soChu = 0; const xet = (cho, t) => { soChu++; if (/\*|_\{|\{[a-z]:|\[\[|\]\]|#\{|undefined|NaN/.test(t)) sot.push([cho, t.slice(0, 90)]); };
const chu = (cho, x) => { if (typeof x === 'string') xet(cho, HK.md(x).replace(/<[^>]+>/g, '')); else if (Array.isArray(x)) x.forEach(y => chu(cho, y)); else if (x && typeof x === 'object') for (const k in x) chu(cho, x[k]); };
const ve = (cho, f) => { const t = new HK.But(); f(t); for (const [, d] of t.s.matchAll(/<text[^>]*>(.*?)<\/text>/g)) xet(cho, d.replace(/<[^>]+>/g, '')); };
const quet = (id, ds) => ds.forEach(k => { if (k.hinh) { let c = { ...k.hinh.p0 }; for (const s of k.hinh.canh || [{ buoc: [] }]) { s.buoc.forEach(x => { c = { ...c, ...x[1] }; }); ve(id, t => k.hinh.ve(t, c)); if (s.keo) chu(id, s.keo.so(c)); } } if (k.doi) k.doi.forEach(o => o.hinh && ve(id, t => o.hinh(t))); if (k.them) quet(id, k.nd); });
for (const [id, b] of Object.entries(HK.bai)) { chu(id, [b.ten, b.khoi]); quet(id, b.khoi); }
for (const q of Object.values(HK.cau)) { chu(q.id, [q.ten, q.hoi, q.pa, q.dong, q.sua, (q.buoc || []).map(s => [s.hoi, s.ct, s.dv])]); for (const b of q.bo || []) chu(q.id, [q.de(b), q.ket?.(b), q.buoc.map(s => [s.the(b), s.goi?.(b), (s.nham || []).map(n => n.vi(b))])]); if (!q.bo) chu(q.id, q.de); for (const h of [...(q.hinh ? (q.bo || [0]).map(b => q.hinh(b)) : []), ...(q.pa || []).filter(a => a.ve)]) ve(q.id, t => h.ve(t, h.p0 || {})); }
chu('sổ công thức', HK.so);
console.log(JSON.stringify({ cau, hinhLoi, thieuCuoi, thieu: [...mon, ...dungTrongBai], sot, soChu }));
