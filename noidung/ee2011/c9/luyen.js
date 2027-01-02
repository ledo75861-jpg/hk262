/* Câu luyện tập chương 9 của EE2011. bo: các bộ số đã kiểm bằng kiem/ee2011.py */
(() => {
const so = HK.soViet, P = b => b.Vm - .7, V = b => .318 * P(b), I = b => 1000 * V(b) / b.R;
HK.cau['ee-c9-b1'] = { id: 'ee-c9-b1', loai: 'buoc', ten: 'Chỉnh lưu bằng một diode', bo: [{ Vm: 15, R: 220 }, { Vm: 20, R: 150 }, { Vm: 12, R: 330 }], cuoi: [[1, '*V*_{dc}'], [2, '*I*_{dc}']],
  de: b => `Nguồn xoay chiều có biên độ {v:*V*_{m} = ${b.Vm} V} nối với tải *R* = ${b.R} Ω qua một diode silic. Tính điện áp trung bình *V*_{dc} và dòng điện trung bình *I*_{dc} trên tải.`,
  hinh: b => ({ so: 'của đề', chuThich: 'Nguồn xoay chiều, diode và tải.', khung: [0, 0, 600, 244], p0: {}, ve(k) { HK.ee.diodeDe(k, { Vm: `*V*_{m} = ${b.Vm} V`, R: `*R* = ${b.R} Ω` }); } }),
  buoc: [
    { hoi: 'Đỉnh của điện áp ra bằng bao nhiêu?', viSao: 'Khi dẫn, diode silic giữ lại 0.7 V.', dap: P, dv: 'V', ct: '*V*_{p} = *V*_{m} − 0.7', the: b => `*V*_{p} = ${b.Vm} − 0.7`, nham: [{ gt: b => b.Vm + .7, vi: () => 'Bạn cộng thêm 0.7 V. Diode lấy bớt điện áp, không thêm vào.' }, { gt: b => b.Vm, vi: () => 'Đây là đỉnh của điện áp vào. Còn 0.7 V nằm trên diode.' }] },
    { hoi: 'Điện áp trung bình trên tải bằng bao nhiêu?', viSao: 'Mạch chỉ giữ lại một nửa chu kỳ, nên dàn đều nửa hình sin ra cả chu kỳ.', dap: V, dv: 'V', ct: '*V*_{dc} = 0.318 · *V*_{p}', the: b => `*V*_{dc} = 0.318 · ${so(P(b))}`, nham: [{ gt: b => P(b) / 2, vi: () => 'Bạn chia đôi đỉnh. Nửa hình sin chỉ chạm đỉnh trong chốc lát, nên trung bình thấp hơn một nửa.' }, { gt: P, vi: () => 'Đây là đỉnh của điện áp ra, chưa phải giá trị trung bình.' }, { gt: b => .318 * b.Vm, vi: () => 'Bạn dùng đỉnh của điện áp vào. Cần trừ 0.7 V trên diode trước.' }] },
    { hoi: 'Dòng điện trung bình qua tải bằng bao nhiêu?', viSao: 'Biết điện áp trung bình trên tải thì dùng định luật Ôm cho tải.', dap: I, dv: 'mA', ct: '*I*_{dc} = [[*V*_{dc}|*R*]]', the: b => `*I*_{dc} = [[${so(V(b))}|${b.R}]] · 1000`, nham: [{ gt: b => 1000 * P(b) / b.R, vi: () => 'Đây là dòng điện lúc điện áp ra ở đỉnh. Dòng trung bình tính từ *V*_{dc}.' }, { gt: b => V(b) / b.R, vi: () => 'Kết quả này tính bằng A. Nhân 1000 để ra mA.' }] }],
  ket: b => `Tải nhận ${so(V(b))} V một chiều tính trung bình, dù nguồn lên tới ${b.Vm} V.` };
})();
