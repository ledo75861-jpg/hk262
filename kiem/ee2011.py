"""EE2011: giải lại từ đề bằng cách khác với web."""
import math


def hai_den(E, U2, I):
    # đi ngược dòng điện từ cực âm: qua đèn 2 tới b, rồi tìm điện áp đèn 1 để tổng công suất hai đèn bằng công suất ắc quy
    Vb = 0 + U2; return [Vb, (E * I - U2 * I) / I, I]


def sac(E1, E2, R1, R2):
    # cân bằng công suất: bộ sạc phát = mất trên R1 + đèn + ắc quy nhận, tìm dòng bộ sạc bằng chia đôi khoảng theo điện thế ở b
    a, c = 0, E1 / R1
    for _ in range(100):
        m = (a + c) / 2; a, c = (m, c) if E1 - R1 * m > E2 else (a, m)
    P = E1 * a - R1 * a * a - E2 ** 2 / R2; return [a, E2 / R2, P / E2, P]


def chong_chat(E1, E2, R1, R2, R3):
    # cho từng nguồn tác động riêng rồi cộng lại, không viết phương trình nút
    ss = lambda x, y: x * y / (x + y); V = E1 * ss(R2, R3) / (R1 + ss(R2, R3)) + E2 * ss(R1, R3) / (R2 + ss(R1, R3)); return [V, (E1 - V) / R1, (E2 - V) / R2]


def mat_luoi(E1, E2, R1, R2, R3):
    # giải bằng điện thế nút (nguồn 2 có cực dương ở dưới nên là −E2), rồi đọc ra dòng hai nhánh ngoài và nhánh giữa
    V, I1, Ic = chong_chat(E1, -E2, R1, R3, R2); return [I1, -Ic, V / R2]


def noi_tiep(U, R1, R2):
    # chia áp theo tỉ số điện trở trước, rồi mới suy ra dòng điện; công suất đèn 1 bằng công suất nguồn trừ công suất đèn 2
    U2 = U / (1 + R1 / R2); I = (U - U2) / R1; return [I, U2, U * I - U2 ** 2 / R2]


def quay_tb(N, B, S, t):
    # cộng dồn suất điện động tức thời trong một phần tư vòng rồi lấy trung bình theo thời gian
    n = 20000; w = math.pi / 2 / (t / 1000); dt = t / 1000 / n
    return [-B * S, sum(N * B * S * w * math.sin(w * (i + .5) * dt) * dt for i in range(n)) / (t / 1000)]


def khung_quay(n, N, B, S):
    # lần theo góc quay trong 1 giây, lấy hiệu từ thông chia thời gian, đếm số lần từ thông đổi từ âm sang dương
    buoc = 400000; dt = 1 / buoc; phi = [B * S * math.cos(math.radians(n * 360 / 60 * i * dt)) for i in range(buoc + 1)]
    e = max(N * (a - c) / dt for a, c in zip(phi, phi[1:])); f = sum(a < 0 <= c for a, c in zip(phi, phi[1:])); return [max(phi), f, e]


def pin_diode(E, R):
    # tìm dòng điện I sao cho 0.7 + R·I = E bằng chia đôi khoảng; đảo pin thì I = 0 nên cả E nằm giữa hai đầu diode
    a, b = 0, E / R
    for _ in range(100):
        m = (a + b) / 2; a, b = (a, m) if .7 + R * m > E else (m, b)
    return [R * b, b, E - R * 0]


def mot_diode(Vm, R):
    # chia một chu kỳ thành nhiều khoảng, diode dẫn suốt nửa dương, cộng dồn điện áp của đèn rồi chia đều
    n = 200000; dinh = max(Vm * math.sin(2 * math.pi * i / n) for i in range(n // 2)) - .7
    tb = sum(dinh * max(0, math.sin(2 * math.pi * (i + .5) / n)) for i in range(n)) / n; return [dinh, tb, tb / R * 1000]


def pin_sac(E, I, R1, R2):
    # coi ắc quy là nguồn có điện trở trong rất nhỏ, giải hệ hai điện thế nút bằng định thức rồi suy ra các dòng điện
    r = 1e-9; a, b, c, d = 1 / R1, -1 / R1, -1 / R1, 1 / R1 + 1 / R2 + 1 / r; D = a * d - b * c
    Va, Vb = (I * d - b * E / r) / D, (a * E / r - c * I) / D; Id = Vb / R2; return [Va - Vb, Va, Id, I - Id]


def giai(q, b):
    if q == 'ee-c1-b6': return pin_sac(b['E'], b['I'], b['R1'], b['R2'])
    if q == 'ee-c1-b7':
        # ắc quy phát đúng phần còn thiếu để tổng công suất phát bằng tổng công suất tiêu thụ
        _, U, Id, _ = pin_sac(b['E'], b['I'], b['R1'], b['R2']); P = U * b['I']; return [U, P, Id - b['I'], b['R1'] * b['I'] ** 2 + b['R2'] * Id ** 2 - P]
    if q == 'ee-c1-b1': return hai_den(b['E'], b['U2'], b['I'])
    if q == 'ee-c1-b3': return sac(b['E1'], b['E2'], b['R1'], b['R2'])
    if q == 'ee-c1-b4': return chong_chat(b['E1'], b['E2'], b['R1'], b['R2'], b['R3'])
    if q == 'ee-c1-b5': return mat_luoi(b['E1'], b['E2'], b['R1'], b['R2'], b['R3'])
    if q == 'ee-c1-b2': return noi_tiep(b['U'], b['R1'], b['R2'])
    if q == 'ee-c7-b1': return quay_tb(b['N'], b['B'], b['S'], b['t'])
    if q == 'ee-c7-b2': p, f, e = khung_quay(b['n'], b['N'], b['B'], b['S']); return [p, f, 60000 / b['n'], e]
    if q == 'ee-c9-b1': return pin_diode(b['E'], b['R'])
    if q == 'ee-c9-b2': return mot_diode(b['Vm'], b['R'])
    raise KeyError(q)


SO = [('c1 b1 Ubc', (12 * 2 - 4 * 2) / 2, 8), ('c1 b1 Vb', hai_den(12, 8, 2)[0], 8), ('c1 b1 Uab', hai_den(12, 8, 2)[1], 4),
      *zip(('c1 b2 I', 'c1 b2 U2', 'c1 b2 P1'), noi_tiep(12, 3, 5), (1.5, 7.5, 6.75)), ('c1 b2 P2', 12 * 1.5 - 6.75, 11.25),
      *zip(('c1 b3 Iab', 'c1 b3 Id', 'c1 b3 In', 'c1 b3 P'), sac(15, 12, .3, 4.8), (10, 2.5, 7.5, 90)),
      *zip(('c1 b4 Vb', 'c1 b4 Iab', 'c1 b4 Icb'), chong_chat(24, 12, 2, 5, 10), (18, 3, -1.2)),
      *zip(('c1 b5 I1', 'c1 b5 I2', 'c1 b5 I'), mat_luoi(21, 11, 3, 6, 8), (4, 2.5, 1.5)), ('c1 b5 chưa nối nguồn 2', mat_luoi(21, 0, 3, 6, 1e12)[2], 2.33),
      *zip(('c7 b1 Φm', 'c7 b1 e tb'), quay_tb(100, .4, .1 * .2, 5), (-.008, 160)),
      *zip(('c1 b6 Uab', 'c1 b6 U', 'c1 b6 Id', 'c1 b6 In'), pin_sac(12, 5, .8, 4), (4, 16, 3, 2)),
      *zip(('c1 b7 tối U', 'c1 b7 tối In'), pin_sac(12, 1, .8, 4)[1::2], (12.8, -2)), ('c1 b7 tổng trưa', .8 * 5 ** 2 + 4 * 3 ** 2 + 12 * 2, 80), ('c1 b7 tổng tối', .8 + 36, 12.8 + 24),
      *zip(('c7 b2 Φm', 'c7 b2 f', 'c7 b2 Em', 'c7 b2 chu kỳ ms'), (*(_k := khung_quay(3000, 100, .4, .1 * .2)), 1000 / _k[1]), (.008, 50, 251, 20)),
      *zip(('c9 b1 VR', 'c9 b1 i', 'c9 b1 đảo'), pin_diode(3, 10), (2.3, .23, 3)),
      *zip(('c9 b2 Vp', 'c9 b2 Vdc', 'c9 b2 Idc'), mot_diode(10, 100), (9.3, 2.96, 29.6))]
