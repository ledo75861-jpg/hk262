"""EE2011: giải lại từ đề bằng cách khác với web."""


def do(f, a, b):
    # chia đôi khoảng, f tăng dần, tìm chỗ f bằng 0
    for _ in range(200):
        m = (a + b) / 2; a, b = (a, m) if f(m) > 0 else (m, b)
    return b


def noi_tiep(E, R):
    # tìm điện thế b để dòng vào b bằng dòng ra khỏi b, rồi suy ra dòng và hai điện áp
    R1, R2 = R; v = do(lambda x: x / R2 - (E - x) / R1, 0, E); return [(E - v) / R1, E - v, v]


def giai(q, b):
    if q == 'ee-c1-b1': return noi_tiep(b['E'], (b['R1'], b['R2']))
    raise KeyError(q)


_a = noi_tiep(12, (2, 4))
SO = [('c1 b1 I', _a[0], 2), ('c1 b1 U1', _a[1], 4), ('c1 b1 U2', _a[2], 8), ('c1 b1 nhầm', 12 / 2, 6), ('c1 b1 % sau đèn 1', _a[2] / 12 * 100, 67)]
