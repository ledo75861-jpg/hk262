"""EE2011: giải lại từ đề bằng cách khác với web."""


def hai_den(E, U2, I):
    # đi ngược dòng điện từ cực âm: qua đèn 2 tới b, rồi tìm điện áp đèn 1 để tổng công suất hai đèn bằng công suất ắc quy
    Vb = 0 + U2; return [Vb, (E * I - U2 * I) / I, I]


def giai(q, b):
    if q == 'ee-c1-b1': return hai_den(b['E'], b['U2'], b['I'])
    raise KeyError(q)


SO = [('c1 b1 Ubc', (12 * 2 - 4 * 2) / 2, 8), ('c1 b1 Vb', hai_den(12, 8, 2)[0], 8), ('c1 b1 Uab', hai_den(12, 8, 2)[1], 4)]
