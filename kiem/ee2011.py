"""EE2011: giải lại từ đề bằng cách khác với web."""
import math


def hai_den(E, U2, I):
    # đi ngược dòng điện từ cực âm: qua đèn 2 tới b, rồi tìm điện áp đèn 1 để tổng công suất hai đèn bằng công suất ắc quy
    Vb = 0 + U2; return [Vb, (E * I - U2 * I) / I, I]


def doi_ac_quy(U1, I1, U2, I3):
    # dùng độ dẫn G = I/U thay cho điện trở
    G = I1 / U1; return [1 / G, G * U2, I3 / G]


def noi_tiep(U, R1, R2):
    # chia áp theo tỉ số điện trở trước, rồi mới suy ra dòng điện; công suất đèn 1 bằng công suất nguồn trừ công suất đèn 2
    U2 = U / (1 + R1 / R2); I = (U - U2) / R1; return [I, U2, U * I - U2 ** 2 / R2]


def quay_tb(N, B, S, t):
    # cộng dồn sức điện động tức thời trong một phần tư vòng rồi lấy trung bình theo thời gian
    n = 20000; w = math.pi / 2 / (t / 1000); dt = t / 1000 / n
    return [B * S, sum(N * B * S * w * math.sin(w * (i + .5) * dt) * dt for i in range(n)) / (t / 1000)]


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


def giai(q, b):
    if q == 'ee-c1-b1': return hai_den(b['E'], b['U2'], b['I'])
    if q == 'ee-c1-b2': return doi_ac_quy(b['U1'], b['I1'], b['U2'], b['I3'])
    if q == 'ee-c1-b3': return noi_tiep(b['U'], b['R1'], b['R2'])
    if q == 'ee-c7-b1': return quay_tb(b['N'], b['B'], b['S'], b['t'])
    if q == 'ee-c7-b2': p, f, e = khung_quay(b['n'], b['N'], b['B'], b['S']); return [p, f, 60000 / b['n'], e]
    if q == 'ee-c9-b1': return pin_diode(b['E'], b['R'])
    if q == 'ee-c9-b2': return mot_diode(b['Vm'], b['R'])
    raise KeyError(q)


SO = [('c1 b1 Ubc', (12 * 2 - 4 * 2) / 2, 8), ('c1 b1 Vb', hai_den(12, 8, 2)[0], 8), ('c1 b1 Uab', hai_den(12, 8, 2)[1], 4),
      *[(f'c1 b2 {t}', x, y) for t, x, y in zip('RIU', doi_ac_quy(12, 2, 9, .5), (6, 1.5, 3))],
      *[(f'c1 b3 {t}', x, y) for t, x, y in zip(('I', 'U2', 'P1'), noi_tiep(12, 2, 4), (2, 8, 8))], ('c1 b3 P2', 12 * 2 - 8, 16),
      *zip(('c7 b1 Φm', 'c7 b1 e tb'), quay_tb(100, .5, .1 * .2, 5), (.01, 200)),
      *zip(('c7 b2 Φm', 'c7 b2 f', 'c7 b2 Em', 'c7 b2 chu kỳ ms'), (*(_k := khung_quay(3000, 100, .5, .1 * .2)), 1000 / _k[1]), (.01, 50, 314, 20)),
      *zip(('c9 b1 VR', 'c9 b1 i', 'c9 b1 đảo'), pin_diode(3, 10), (2.3, .23, 3)),
      *zip(('c9 b2 Vp', 'c9 b2 Vdc', 'c9 b2 Idc'), mot_diode(10, 100), (9.3, 2.96, 29.6))]
