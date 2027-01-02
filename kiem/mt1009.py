"""Giải lại bài MT1009 bằng cách khác với web. giai(q, b): đáp số từng bước. SO: (tên, số tính lại, số ghi trong bài)."""
import math


def nghiem(f, a, b):
    """Nghiệm rất sát đúng, tìm bằng phương pháp cát tuyến có giữ đoạn, không đi qua các điểm giữa."""
    fa, fb = f(a), f(b)
    assert fa * fb < 0
    for _ in range(500):
        c = b - fb * (b - a) / (fb - fa); fc = f(c)
        if abs(fc) < 1e-13: return c
        if fa * fc < 0: b, fb, fa = c, fc, fa / 2
        else: a, fa, fb = c, fc, fb / 2
    return c


def chia_doi(r, a, b, n):
    """x_n là tâm của ô chứa nghiệm khi cắt [a, b] thành 2^n ô bằng nhau."""
    h = (b - a) / 2 ** n
    return a + (math.floor((r - a) / h) + .5) * h


def giai(q, b):
    if q == 'mt-c2-b1':
        r = nghiem(lambda x: x ** 3 + b['p'] * x - b['q'], b['a'], b['b']); x = [chia_doi(r, b['a'], b['b'], n) for n in range(4)]
        return x + [abs(x[3] - x[2])]  # hai điểm giữa liền nhau cách nhau đúng nửa đoạn của x_3


_f = lambda x: x * x * (x + 1) - 4; _r = nghiem(_f, 1, 2); _x = [chia_doi(_r, 1, 2, n) for n in range(4)]
SO = [('f(1)', _f(1), -2), ('f(2)', _f(2), 8), ('x0', _x[0], 1.5), ('x1', _x[1], 1.25), ('x2', _x[2], 1.375), ('x3', _x[3], 1.3125), ('f x0', _f(1.5), 1.625), ('f x1', _f(1.25), -.484), ('f x2', _f(1.375), .490), ('f x3', _f(1.3125), -.016),
      ('sai số', abs(_x[3] - _x[2]), .0625), ('nghiệm vẽ trong hình', _r, 1.314596)]
