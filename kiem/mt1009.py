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


def doc(f, x, e=1e-6):
    """Độ lớn của đạo hàm, lấy sai phân hai phía."""
    return abs(f(x + e) - f(x - e)) / 2 / e


def lap(g, x, n):
    """[x_0, …, x_n] với x_k = g(x_(k-1))."""
    o = [x]
    for _ in range(n): o.append(g(o[-1]))
    return o


def xa_nhat(a, d, le):
    """Khoảng cách xa nhất từ số đã làm tròn tới hai đầu đoạn chứa số thật. Trả về (số đã làm tròn, khoảng cách)."""
    t = float(Decimal(str(a)).quantize(Decimal(1).scaleb(-le), ROUND_HALF_UP)); return t, max(abs(t - (a - d)), abs(t - (a + d)))


def giai(q, b):
    if q == 'mt-c1-b1':
        d = b['a'] * (1 + b['d'] / 100) - b['a']; t, x = xa_nhat(b['a'], d, 1); return [d, x - d, x, 100 - 100 * (t - x) / t]
    if q == 'mt-c1-b2':
        d = Decimal(str(b['a'])) * Decimal(str(b['d'])) / 100; chu = str(b['a']); n, nua = 0, Decimal(0)
        for c, h in [(c, i) for i, c in enumerate(chu) if c != '.']:  # xét từng chữ số từ trái sang
            k = chu.index('.') - 1 - h + (h > chu.index('.')); w = Decimal(5).scaleb(k - 1)
            if d > w: break
            n, nua = n + 1, w
        return [float(d), float(nua), n]
    if q == 'mt-c1-b3':
        f = lambda x: x ** 3; m = doc(f, b['x']); return [m, m * b['e'], 100 * m * b['e'] / f(b['x'])]
    if q == 'mt-c1-b4':
        p = lambda u, r: u * u / r; x = doc(lambda u: p(u, b['r']), b['u']) * b['du']; y = doc(lambda r: p(b['u'], r), b['r']) * b['dr']; return [x, y, x + y, 100 * (x + y) / p(b['u'], b['r'])]
    if q == 'mt-c2-b1':
        r = nghiem(lambda x: x ** 3 + b['p'] * x - b['q'], b['a'], b['b']); return [chia_doi(r, b['a'], b['b'], n) for n in range(4)]
    if q == 'mt-c2-b2':
        d = [(b['b'] - b['a']) / 2]  # chia từng lần một, không dùng công thức lũy thừa
        while d[-1] > b['e'] + 1e-12 or len(d) <= b['k']: d.append(d[-1] / 2)
        n = next(i for i, v in enumerate(d) if v <= b['e'] + 1e-12); return [d[b['k']], 2 ** (n + 1) * d[n] / b['e'], n]
    if q == 'mt-c2-b3':
        f = lambda x: x * (x * x + b['p']) - b['q']; m = min(doc(f, b['a'] + (b['b'] - b['a']) * k / 400) for k in range(401)); return [m, abs(f(b['s'])), abs(f(b['s'])) / m]
    if q == 'mt-c2-b4': return lap(lambda x: b['c'] * (x * x + b['p']) ** -1, b['x'], 3)[1:]
    if q == 'mt-c2-b5':
        g = lambda x: math.exp(math.log(b['p'] * x + b['c']) / 3); return [max(doc(g, b['a'] + (b['b'] - b['a']) * k / 400) for k in range(401)), g(b['a']), g(b['b'])]
    if q == 'mt-c2-b6':
        g = lambda x: math.exp(math.log(b['p'] * x + b['c']) / 3); k = max(doc(g, b['a'] + (b['b'] - b['a']) * i / 400) for i in range(401)); x = lap(g, b['b'], 2); con = lambda d: sum(d * k ** i for i in range(1, 80))  # cộng từng bước nhảy còn lại
        return [k, x[1], x[2], con(abs(x[2] - x[1])), con(k * abs(x[1] - x[0]))]
    if q == 'mt-c2-b7':
        d = abs(b['y'] - b['x']); ss = lambda n: d * b['q'] ** n / (1 - b['q']); n = next(n for n in range(1, 99) if ss(n) <= b['e']); return [b['e'] / ss(0), nghiem(lambda t: ss(t) - b['e'], 0, 60), n]
    if q in ('mt-c2-b8', 'mt-c2-b9'):
        f = (lambda x: x * x * (x + b['p']) - b['q']) if q == 'mt-c2-b8' else [lambda x: x ** 3 + 2 * x - 7, lambda x: 9 - 4 * x - x ** 3, lambda x: 12 / x / x - x - 1][b['k']]
        dd = lambda x: (f(x + 1e-6) - f(x - 1e-6)) / 2e-6; tt = lambda x: x - f(x) / dd(x)
        if q == 'mt-c2-b8': return [dd(b['x']), tt(b['x']), tt(tt(b['x']))]
        r = nghiem(f, b['a'], b['b']); x = next(x for x in (b['a'], b['b']) if (tt(x) - r) * (x - r) > 0)  # đầu mà tiếp tuyến không vượt qua nghiệm
        return [x, dd(x), tt(x)]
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
_t, _d = xa_nhat(13.46, .15, 1)
SO += [('a đã làm tròn', _t, 13.5), ('sai số sau khi làm tròn', _d, .19), ('tương đối, %', _len(100 * _d / _t), 1.4075), ('viên bi, %', 100 * .19 / .4, 47.5), ('ba lần bấm cách số thật không quá 0.15', max(abs(v - 13.43) for v in (13.39, 13.46, 13.58)) <= .1501, True)]
_vt = lambda s, t: s / t; _ps = doc(lambda s: _vt(s, 13.46), 100) * 2; _pt = doc(lambda t: _vt(100, t), 13.46) * .15; _vv = _vt(100, 13.46)
SO += [('0.5% của 13.462', _len(.005 * 13.462), .0674), ('vận tốc', _vv, 7.4294), ('dốc theo t', _pt / .15, .5520), ('dốc theo s', _ps / 2, .0743), ('phần của s', _ps, .1486), ('phần của t', _pt, .0828), ('δ một số đo, %', _len(100 * _pt / _vv), 1.1145), ('sai số hai số đo', _len(_ps + _pt), .2314), ('δ hai số đo, %', _len(100 * (_ps + _pt) / _vv), 3.1145), ('trừ nhau', _ps - _pt, .0658)]
_g1 = lambda x: 2 * (x + 1) ** -.5; _g2 = lambda x: (4 - x ** 3) ** .5; _p = lap(_g1, 1.5, 9); _h = lap(_g2, 1.5, 2)
SO += [('|f(1.3)|', abs(_f(1.3)), .113), ('m', min(doc(_f, 1 + k / 500) for k in range(501)), 5), ('dốc lớn nhất', doc(_f, 2), 16), ('sai số x*', _len(abs(_f(1.3)) / 5), .0226), ('chia cho 16', _len(abs(_f(1.3)) / 16), .0071), ('nghiệm trong 0.0226', .0071 < _r - 1.3 < .0226, True)]
SO += [(f'lặp từ 1.5, lần {k}', _p[k], v) for k, v in ((1, 1.2649), (2, 1.3289), (3, 1.3105), (4, 1.3157), (7, 1.3146), (8, 1.3146), (9, 1.3146))] + [('lần 6 chưa đứng yên', round(_p[6], 4) != 1.3146, True)] + [(f'lặp từ 1, lần {k}', v, w) for k, (v, w) in enumerate(zip(lap(_g1, 1, 3)[1:], (1.4142, 1.2872, 1.3224)))]
SO += [('g2 lần 1', _h[1], .7906), ('g2 lần 2', _h[2], 1.8724), ('g2 báo lỗi', _h[2] ** 3 > 4, True), ('q', doc(_g1, 1), .3536), ("g'(1.5)", doc(_g1, 1.5), .2530), ('g(1)', _g1(1), 1.4142), ('g(1.5)', _g1(1.5), 1.2649)]
_q = doc(_g1, 1); _c6 = lambda d: sum(d * _q ** i for i in range(1, 80)); _ss = lambda n: _c6(abs(_p[1] - _p[0])) * _q ** (n - 1)
SO += [('bước nhảy 1', abs(_p[1] - _p[0]), .2351), ('bước nhảy 3', abs(_p[3] - _p[2]), .0184), ('hậu nghiệm', _len(_c6(abs(_p[3] - _p[2]))), .0101), ('tiên nghiệm', _len(_ss(3)), .0161), ('nhầm bước nhảy', _len(_ss(1)), .1286), ('Δ7', math.ceil(_ss(7) * 1e6) / 1e6, .000252), ('Δ8 đủ nhỏ', _ss(8) <= 1e-4 < _ss(7), True), ('logarit', nghiem(lambda t: _ss(t) - 1e-4, 1, 20), 7.89), ('vế phải', 1e-4 / _ss(0), .000275)]
_nt = lambda x: x - _f(x) * 2e-6 / (_f(x + 1e-6) - _f(x - 1e-6)); _w = lap(_nt, 2, 3)
SO += [('Newton 1', _w[1], 1.5), ('Newton 2', _w[2], 1.3333), ('3 lần đủ 0.001', abs(_f(_w[3])) / 5 < .001, True), ('sai số Newton 2', _len(abs(_f(_w[2])) / 5), .0297), ("giữ f'(2)", 1.5 - _f(1.5) / 16, 1.3984), ('từ 0.2', _nt(.2), 7.8), ('f(0.2)', _f(.2), -3.952)]
