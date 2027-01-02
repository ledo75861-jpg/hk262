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
    if q == 'mt-c5-b2':
        B, n = b['b'], b['n']; f = lambda x: math.exp(x * x / 2); x = [B * k / n for k in range(n + 1)]
        I, M = gap_khuc(f, x), cong_nhat(f, 0, B)
        return [x[1], (I - gap_khuc(f, [0, x[1]]) - gap_khuc(f, x[-2:]) + x[1] * (f(x[1]) + f(x[-2])) / 2) / x[1], I, M, n * khe(M, x[1])]


def gap_khuc(f, x):
    """Diện tích dưới đường gấp khúc, tính bằng công thức toạ độ đỉnh của đa giác."""
    d = [(x[0], 0)] + [(t, f(t)) for t in x] + [(x[-1], 0)]
    return abs(sum(a[0] * c[1] - c[0] * a[1] for a, c in zip(d, d[1:] + d[:1]))) / 2


def cong_nhat(f, a, b, e=1e-4):
    """Giá trị lớn nhất của |f''|, lấy sai phân ở 2001 chỗ trên [a, b]."""
    return max(abs(f(x + e) - 2 * f(x) + f(x - e)) / e ** 2 for x in (a + (b - a) * k / 2000 for k in range(2001)))


def khe(M, h, n=2000):
    """Diện tích giữa parabol có độ cong M và dây cung của nó trên đoạn rộng h, cộng từng dải nhỏ."""
    return sum(M / 2 * t * (h - t) for t in (h * (k + .5) / n for k in range(n))) * h / n


_f = lambda x: x * x * (x + 1) - 4; _r = nghiem(_f, 1, 2); _x = [chia_doi(_r, 1, 2, n) for n in range(4)]
SO = [('f(1)', _f(1), -2), ('f(2)', _f(2), 8), ('x0', _x[0], 1.5), ('x1', _x[1], 1.25), ('x2', _x[2], 1.375), ('x3', _x[3], 1.3125), ('f x0', _f(1.5), 1.625), ('f x1', _f(1.25), -.484), ('f x2', _f(1.375), .490), ('f x3', _f(1.3125), -.016),
      ('sai số', abs(_x[3] - _x[2]), .0625), ('nghiệm vẽ trong hình', _r, 1.314596)]
_m = lambda x: 4 * math.exp(-x * x / 8); _chia = lambda n: [-2 + 4 * k / n for k in range(n + 1)]; _t = {n: gap_khuc(_m, _chia(n)) for n in (2, 4, 8, 1000)}
_dung = sum(4 * (-1) ** k / 8 ** k / math.factorial(k) * 2 * 2 ** (2 * k + 1) / (2 * k + 1) for k in range(30))  # cộng chuỗi của e mũ
_len = lambda v: math.ceil(v * 1e4 - 1e-6) / 1e4  # làm tròn lên
SO += [('tường ' + str(n), _t[n], v) for n, v in ((2, 12.8522), (4, 13.4861), (8, 13.6393), (1000, 13.6900))] + [('tường đúng', _dung, 13.6900), ('khe 2', _len(_dung - _t[2]), .8378), ('khe 4', _len(_dung - _t[4]), .2039), ('khe 8', _len(_dung - _t[8]), .0507),
       ('cao ở mép', _m(2), 2.4261), ('cao ở 1', _m(1), 3.5300), ('cong nhất', cong_nhat(_m, -2, 2), 1), ('sai số 4 đoạn', _len(4 * khe(1, 1)), .3334), ('quên chia 2', _t[4] + _m(2), 15.9122)]
