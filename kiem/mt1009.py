"""Giải lại bài MT1009 bằng cách khác với web. giai(q, b): đáp số từng bước. SO: (tên, số tính lại, số ghi trong bài)."""
import math
from decimal import Decimal, ROUND_HALF_UP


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


def xa_nhat(a, d, le):
    """Khoảng cách xa nhất từ số đã làm tròn tới hai đầu đoạn chứa số thật. Trả về (số đã làm tròn, khoảng cách)."""
    t = float(Decimal(str(a)).quantize(Decimal(1).scaleb(-le), ROUND_HALF_UP)); return t, max(abs(t - (a - d)), abs(t - (a + d)))


def giai(q, b):
    if q == 'mt-c1-b1':
        d = b['a'] * (1 + b['d'] / 100) - b['a']; t, x = xa_nhat(b['a'], d, 1); return [d, x - d, x, 100 - 100 * (t - x) / t]
    if q == 'mt-c2-b1':
        r = nghiem(lambda x: x ** 3 + b['p'] * x - b['q'], b['a'], b['b']); return [chia_doi(r, b['a'], b['b'], n) for n in range(4)]
    if q == 'mt-c2-b2':
        d = [(b['b'] - b['a']) / 2]  # chia từng lần một, không dùng công thức lũy thừa
        while d[-1] > b['e'] + 1e-12 or len(d) <= b['k']: d.append(d[-1] / 2)
        n = next(i for i, v in enumerate(d) if v <= b['e'] + 1e-12); return [d[b['k']], 2 ** (n + 1) * d[n] / b['e'], n]
    if q == 'mt-c5-b2':
        y = b['y']; h = b['L'] / (len(y) - 1); x = [h * k for k in range(len(y))]; return [h, sum(y) - y[0] - y[-1], da_giac(x, y)]
    if q == 'mt-c5-b3':
        h = (b['b'] - b['a']) / b['n']; M = cong_nhat(lambda x: 1 / x ** 2, b['a'], b['b']); return [h, M, b['n'] * khe(M, h)]


def da_giac(x, y):
    """Diện tích dưới đường gấp khúc qua các điểm (x, y), tính bằng công thức toạ độ đỉnh của đa giác."""
    d = [(x[0], 0)] + list(zip(x, y)) + [(x[-1], 0)]
    return abs(sum(a[0] * c[1] - c[0] * a[1] for a, c in zip(d, d[1:] + d[:1]))) / 2


def cong_nhat(f, a, b, e=1e-4):
    """Giá trị lớn nhất của |f''|, lấy sai phân ở 2001 chỗ trên [a, b]."""
    return max(abs(f(x + e) - 2 * f(x) + f(x - e)) / e ** 2 for x in (a + (b - a) * k / 2000 for k in range(2001)))


def khe(M, h, n=2000):
    """Diện tích giữa parabol có độ cong M và dây cung của nó trên đoạn rộng h, cộng từng dải nhỏ."""
    return sum(M / 2 * t * (h - t) for t in (h * (k + .5) / n for k in range(n))) * h / n


_f = lambda x: x * x * (x + 1) - 4; _r = nghiem(_f, 1, 2); _x = [chia_doi(_r, 1, 2, n) for n in range(4)]; _len = lambda v: math.ceil(v * 1e4 - 1e-6) / 1e4  # làm tròn lên
SO = [('f(1)', _f(1), -2), ('f(2)', _f(2), 8), ('x0', _x[0], 1.5), ('x1', _x[1], 1.25), ('x2', _x[2], 1.375), ('x3', _x[3], 1.3125), ('nghiệm vẽ trong hình', _r, 1.314596), ('dấu ở x0', _f(1.5) > 0, True), ('dấu ở x1', _f(1.25) < 0, True), ('dấu ở x2', _f(1.375) > 0, True),
      ('sai số x3', abs(_x[3] - _x[2]), .0625), ('số lần chia', giai('mt-c2-b2', {'a': 1, 'b': 2, 'e': .001, 'k': 3})[2], 9), ('sai số sau 9 lần', giai('mt-c2-b2', {'a': 1, 'b': 2, 'e': .001, 'k': 9})[0], 1 / 1024)]
_g = lambda x: 1 / x; _t = lambda n: da_giac([1 + 2 * k / n for k in range(n + 1)], [_g(1 + 2 * k / n) for k in range(n + 1)])
SO += [('M2', cong_nhat(_g, 1, 3), 2), ('cong ở 3', cong_nhat(_g, 2.9999, 3), .0741), ('sai số n = 4', _len(4 * khe(2, .5)), .0834), ('sai số khi lấy x = 3', 4 * khe(2 / 27, .5), .0031), ('khe 2 đoạn', _t(2) - math.log(3), .068), ('khe 4 đoạn', _t(4) - math.log(3), .018)]
_c = lambda x: math.sqrt(1 + x ** 3); _x = lambda n: [2 * k / n for k in range(n + 1)]; _I = lambda n: da_giac(_x(n), [_c(x) for x in _x(n)])
_cau = 2 / 6000 * sum(_c(2 * (k + .5) / 1000 + d) * w for k in range(1000) for d, w in ((-.001, 1), (0, 4), (.001, 1)))  # tích phân bằng công thức Simpson, khác với hình thang
SO += [('tích phân', _cau, 3.2413), ('2 hình thang', _I(2), 3.4142), ('4 hình thang', _I(4), 3.2833), ('quên chia 2', _I(4) + .25 * (_c(0) + _c(2)), 4.2833)] + [('f tại mốc', _c(x), v) for x, v in zip(_x(4), (1, 1.0607, 1.4142, 2.0917, 3))]
_t, _d = xa_nhat(3.476, .003, 2)
SO += [('a đã làm tròn', _t, 3.48), ('sai số sau khi làm tròn', _d, .007), ('tương đối, %', _len(100 * _d / _t), .2012), ('bu lông, %', 100 * .007 / .028, 25)]
