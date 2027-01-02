// In bảng đáp án của các câu trắc nghiệm để đọc lại bằng mắt: node kiem/xem-trac-nghiem.mjs c4, hoặc ghi mã câu: c4-d1-5 c4-b7
// Mỗi đáp án nhiễu in: số, {tên lỗi}, lời giải thích. Tên lỗi và lời giải thích cần nói về cùng một lỗi
import fs from 'node:fs'; import vm from 'node:vm';
const html = fs.readFileSync('index.html', 'utf8'), g = { matchMedia: () => ({ matches: true }), console }; g.window = g; vm.createContext(g);
for (const [, f] of html.matchAll(/<script src="([^"]+)"/g)) if (!f.endsWith('khung.js')) vm.runInContext(fs.readFileSync(f, 'utf8'), g, { filename: f });
const HK = g.HK, chu = s => HK.md(String(s ?? '')).replace(/<[^>]+>/g, ''), chon = process.argv.slice(2);
for (const id of Object.keys(HK.dsTN)) {
  if (chon.length && !chon.some(x => id === x || id.startsWith(x + '-'))) continue; const q = HK.cau[id], d = HK.dsTN[id];
  if (q.loai === 'buoc') { const k = d.b ?? (q.cuoi ? q.cuoi.at(-1)[0] : q.buoc.length - 1), dv = chu(d.dv ?? q.buoc[k].dv); console.log(`\n${id}  ${chu(q.de(q.bo[0]))}\n  hỏi: ${chu(HK.hoiTN(q)) || '(hỏi trong đề)'}\n  đúng: ${q.bo.map(b => HK.soCau(q, q.buoc[k], q.buoc[k].dap(b))).join(' / ')} ${dv}`); HK.nhieu(q, q.bo[0]).forEach(x => console.log(`  sai: ${HK.soCau(q, q.buoc[k], x.v)}  {${chu(x.ten)}}  ${chu(x.vi)}`)); }
  else { const b = q.bo?.[0], pa = b ? q.pa(b) : q.pa; console.log(`\n${id}  ${chu(b ? q.hoi(b) : q.hoi)}`); pa.forEach((p, i) => console.log(`  ${p.dung ? 'đúng' : 'sai'}: ${chu(p.moTa || p.t)}  ${p.dung ? '' : `{${chu(typeof d.ten === 'function' ? d.ten(p) : d.ten[i])}}  ${chu(p.vi)}`}`)); if (d.them) console.log(`  sai: ${chu(d.them[0])}  {${chu(d.them[2])}}  ${chu(d.them[1])}`); }
}
