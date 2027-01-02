"""EE2011: giải lại từ đề bằng cách khác với web."""


def hai_den(E, U2, I):
    # đi ngược dòng điện từ cực âm: qua đèn 2 tới b, rồi tìm điện áp đèn 1 để tổng công suất hai đèn bằng công suất ắc quy
    Vb = 0 + U2; return [Vb, (E * I - U2 * I) / I, I]


def doi_ac_quy(U1, I1, U2, I3):
    # dùng độ dẫn G = I/U thay cho điện trở
    G = I1 / U1; return [1 / G, G * U2, I3 / G]


def noi_tiep(U, R1, R2):
    # chia áp theo tỉ số điện trở trước, rồi mới suy ra dòng điện; công suất đèn 1 bằng công suất nguồn trừ công suất đèn 2
    U2 = U / (1 + R1 / R2); I = (U - U2) / R1; return [I, U2, U * I - U2 ** 2 / R2]


def giai(q, b):
    if q == 'ee-c1-b1': return hai_den(b['E'], b['U2'], b['I'])
    if q == 'ee-c1-b2': return doi_ac_quy(b['U1'], b['I1'], b['U2'], b['I3'])
    if q == 'ee-c1-b3': return noi_tiep(b['U'], b['R1'], b['R2'])
    raise KeyError(q)


SO = [('c1 b1 Ubc', (12 * 2 - 4 * 2) / 2, 8), ('c1 b1 Vb', hai_den(12, 8, 2)[0], 8), ('c1 b1 Uab', hai_den(12, 8, 2)[1], 4),
      *[(f'c1 b2 {t}', x, y) for t, x, y in zip('RIU', doi_ac_quy(12, 2, 9, .5), (6, 1.5, 3))],
      *[(f'c1 b3 {t}', x, y) for t, x, y in zip(('I', 'U2', 'P1'), noi_tiep(12, 2, 4), (2, 8, 8))], ('c1 b3 P2', 12 * 2 - 8, 16)]
