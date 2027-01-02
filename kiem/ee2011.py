"""EE2011: giải lại từ đề bằng cách khác với web."""
import math


def do(f, a, b):
    # chia đôi khoảng, f tăng dần, tìm chỗ f bằng 0
    for _ in range(200):
        m = (a + b) / 2; a, b = (a, m) if f(m) > 0 else (m, b)
    return b


def noi_tiep(E, R):
    # tìm điện thế b để dòng vào b bằng dòng ra khỏi b, rồi suy ra dòng và hai điện áp
    R1, R2 = R; v = do(lambda x: x / R2 - (E - x) / R1, 0, E); return [(E - v) / R1, E - v, v]


def khung_quay(n, N, B, S):
    # lần theo góc quay trong 1 giây, lấy hiệu từ thông chia thời gian, đếm số lần từ thông đổi từ âm sang dương
    buoc = 400000; dt = 1 / buoc; phi = [B * S * math.cos(math.radians(n * 360 / 60 * i * dt)) for i in range(buoc + 1)]
    e = max(N * (a - c) / dt for a, c in zip(phi, phi[1:])); f = sum(a < 0 <= c for a, c in zip(phi, phi[1:])); return [max(phi), f, e]


def mot_diode(Vm, R):
    # chia một chu kỳ thành nhiều khoảng, diode dẫn suốt nửa dương, cộng dồn điện áp trên tải rồi chia đều
    n = 200000; dinh = max(Vm * math.sin(2 * math.pi * i / n) for i in range(n // 2)) - .7
    tb = sum(dinh * max(0, math.sin(2 * math.pi * (i + .5) / n)) for i in range(n)) / n; return [dinh, tb, tb / R * 1000]


def giai(q, b):
    if q == 'ee-c9-b1': return mot_diode(b['Vm'], b['R'])
    if q == 'ee-c7-b1': return khung_quay(b['n'], b['N'], b['B'], b['S'])
    if q == 'ee-c1-b1': return noi_tiep(b['E'], (b['R1'], b['R2']))
    raise KeyError(q)


_a = noi_tiep(12, (2, 4))
SO = [('c1 b1 I', _a[0], 2), ('c1 b1 U1', _a[1], 4), ('c1 b1 U2', _a[2], 8), ('c1 b1 nhầm', 12 / 2, 6), ('c1 b1 % sau đèn 1', _a[2] / 12 * 100, 67),
      *zip(('c7 b1 Φm', 'c7 b1 f', 'c7 b1 Em', 'c7 b1 chu kỳ ms'), (*(_k := khung_quay(3000, 100, .5, .1 * .2)), 1000 / _k[1]), (.01, 50, 314, 20)),
      *zip(('c9 b1 Vp', 'c9 b1 Vdc', 'c9 b1 Idc'), mot_diode(10, 100), (9.3, 2.96, 29.6))]
