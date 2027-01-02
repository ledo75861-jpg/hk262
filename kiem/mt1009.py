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
    if q == 'mt-c2-b10':  # nghiệm đúng theo góc gãy: sin = giá trên bờ / giá dưới biển
        w, L, c, d = (b[k] for k in 'wLcd'); r = w * math.tan(math.asin(c / d)); gia = lambda x: L * c - x * c + d * abs(complex(w, x)); e = 1e-5
        return [gia(L / 2), (gia(L / 2 + e) - gia(L / 2 - e)) / 2 / e, *[chia_doi(r, 0, L, n) for n in (1, 2, 3)]]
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

    if q.startswith(('mt-c1-d', 'mt-c2-d')): return theo_dang(q[3:], b)


def tin(a, d):
    """Xét từng chữ số của a từ trái sang phải. Trả về (số chữ số đáng tin, số mũ k của hàng cuối còn đáng tin)."""
    chu, n, cuoi, d = str(a), 0, None, Decimal(repr(d)); k = chu.index('.') - 1
    for c in chu:
        if c == '.': continue
        if d > Decimal(5).scaleb(k - 1): break
        n, cuoi, k = n + 1, k, k - 1
    return n, cuoi


def nhieu_nhat(dk, tren):
    """Số lớn nhất trong (0, tren) còn thỏa dk, dk đúng rồi mới sai."""
    u, v = 0, tren
    for _ in range(80):
        m = (u + v) / 2; u, v = (m, v) if dk(m) else (u, m)
    return u


def canh(f, a, b, ham):
    """Giá trị lớn nhất (max) hoặc nhỏ nhất (min) của |f'| trên [a, b], dò trên lưới."""
    return ham(doc(f, a + (b - a) * k / 400) for k in range(401))


def cong_don(d, q):
    """Tổng các bước nhảy còn lại khi mỗi bước co q lần, bước vừa xong dài d."""
    return sum(d * q ** i for i in range(1, 400))


def cat(f, x):
    """Chỗ tiếp tuyến tại x cắt trục hoành, độ dốc lấy bằng sai phân."""
    return x - f(x) * 2e-6 / (f(x + 1e-6) - f(x - 1e-6))


def theo_dang(q, b):
    """Câu luyện tập theo dạng. Câu có chữ a, b ở cuối mã là câu hỏi một đáp số khác của cùng đề."""
    goc = q.rstrip('ab'); phu = q != goc
    if goc == 'c1-d1-1': d = b['a'] * (1 + b['d'] / 100) - b['a']; x = xa_nhat(b['a'], d, 2)[1]; return [d, x - d, x]
    if goc == 'c1-d1-2': t, x = xa_nhat(b['L'], b['d'], 1); return [x - b['d'], x, 100 - 100 * (t - x) / t][:2 if phu else 3]
    if goc == 'c1-d1-3': d = nhieu_nhat(lambda z: xa_nhat(b['m'], z, 2)[1] <= b['E'], b['E']); return [b['E'] - d, d, 100 * (1 + d / b['m']) - 100][:2 if phu else 3]
    if goc == 'c1-d1-4':
        lo, S, hi = (sum(b[x] + s * b[p] for x, p in ('xp', 'yq', 'zr')) for s in (-1, 0, 1)); t = round(round(S, 6) + 1e-9, 1); D = max(abs(t - lo), abs(t - hi)); return [S, hi - S, D - (hi - S), D, 100 * D / t][:4 if phu else 5]
    if goc == 'c1-d2-1': n, k = tin(b['a'], b['d']); return [k, n]
    if goc == 'c1-d2-2': d = b['a'] * (1 + b['e'] / 100) - b['a']; n, k = tin(b['a'], d); return [d, k, n]
    if goc == 'c1-d2-3':
        k = next(k for k in range(5, -9, -1) if tin(b['a'], 5 * 10 ** (k - 1))[0] >= b['n']); d = nhieu_nhat(lambda z: tin(b['a'], z)[0] >= b['n'], 50); return [k, d, 100 * (1 + d / b['a']) - 100][:2 if phu else 3]
    if goc == 'c1-d2-4':
        n0, k0 = tin(b['a'], b['d']); k = next(k for k in range(k0, 9) if xa_nhat(b['a'], b['d'], -k)[1] <= .5 * 10 ** k)
        return [n0, xa_nhat(b['a'], b['d'], -k0)[1], n0 - (k - k0), xa_nhat(b['a'], b['d'], -k)[1]][:3 if phu else 4]
    if goc == 'c1-d3-1': m = doc(lambda x: 2 * x ** 3 - 5 * x, b['x']); return [m, m * b['e']]
    if goc == 'c1-d3-2':
        V = lambda p, r, h: p * r * r * h; r, h = b['r'], b['h']; x = [doc(lambda p: V(p, r, h), 3.14) * .0016, doc(lambda t: V(3.14, t, h), r) * .02, doc(lambda t: V(3.14, r, t), h) * .05]; return [*x, sum(x), 100 * sum(x) / V(3.14, r, h)][:4 if phu else 5]
    if goc == 'c1-d3-3':
        F = lambda x, y: x * (x * x + y) - 2 * y * y; x, y = b['x'], b['y']; e = 1e-5; X = (F(x + e, y) - F(x - e, y)) / 2 / e; Y = (F(x, y + e) - F(x, y - e)) / 2 / e
        D = max(abs(X * s * .003 + Y * t * .005) for s in (-1, 1) for t in (-1, 1)); return [X, Y, D, D / abs(F(x, y))][:3 if phu else 4]
    if goc == 'c1-d3-4':
        I = lambda p, u, v: v - p * u
        if phu: return [I(3.14, b['u'], b['v'])]
        T = doc(lambda p: I(p, b['u'], b['v']), 3.14) * .0016 + doc(lambda u: I(3.14, u, b['v']), b['u']) * b['p']; return [T, T + b['q']]
    # chương 2, dạng 1: hàm f, đoạn, nghiệm gần đúng
    if goc.startswith('c2-d1'):
        f, hi = {'1': (lambda x: x * (x * x + b['p']) - b['q'], 2), '2': (lambda x: x * (x * (x - 3) + b['p']) - b['q'], 2), '3': (lambda x: math.exp(x) + b['p'] * x - b['q'], 1), '4': (lambda x: math.cos(x) - b['p'] * x + b['q'], 1)}[goc[-1]]; lo = 1 if goc[-1] == '1' else 0
        m = canh(f, lo, hi, min)
        if phu: return [m, nhieu_nhat(lambda y: y / m <= b['e'], 9)]
        D = abs(f(b['s'])) / m; return {'1': [m, abs(f(b['s'])), D], '2': [min(range(401), key=lambda k: doc(f, k / 200)) / 200, m, D]}.get(goc[-1], [m, D])
    if goc == 'c2-d2-1': return [(b['b'] - b['a']) / 2 / 2 / 2 / 2]
    if goc.startswith('c2-d2'):
        f = {'2': lambda x: b['p'] * x - math.cos(x) - b['q'], '3': lambda x: x ** 3 - b['M'] * math.sin(x), '4': lambda x: x * math.exp(x) - b['q']}[goc[-1]]; n = 3 if goc[-1] == '4' else 4
        r = nghiem(f, b['a'], b['b']); x = [chia_doi(r, b['a'], b['b'], k) for k in range(n + 1)]
        if phu or goc[-1] == '2': return x
        if goc[-1] == '3': return x + [x[-1] ** 3]
        h = (b['b'] - b['a']) / 16; m = canh(f, x[-1] - h, x[-1] + h, min); return x + [m, abs(f(x[-1])) / m]
    if goc.startswith('c2-d3'):
        g, x0, lo, hi = {'1': (lambda x: math.exp(math.log(4 * x + b['c']) / 3), b.get('x'), 2, 3), '2': (lambda x: b['k'] * x ** -2 + 2, b.get('x'), 2.5, 3), '3': (lambda x: (b['c'] - x * x * x) / b['p'], .5, 0, 1), '4': (lambda x: b['k'] * (4 + x) ** -1, b.get('M'), 1, b.get('M'))}[goc[-1]]
        k = canh(g, lo, hi, max); x = lap(g, x0, 3)
        return {'c2-d3-1': [k, x[1], cong_don(k * abs(x[1] - x0), k)], 'c2-d3-1a': x[1:3], 'c2-d3-2': [k, *x[1:], cong_don(abs(x[3] - x[2]), k)], 'c2-d3-2a': x[1:], 'c2-d3-3': [k, *x[1:]], 'c2-d3-3a': [k],
                'c2-d3-4': [k, *x[1:], cong_don(abs(x[3] - x[2]), k)], 'c2-d3-4a': [k, x[1], cong_don(k * k * abs(x[1] - x0), k)], 'c2-d3-4b': x[1:]}[q]
    if goc.startswith('c2-d4'):
        chia = lambda L, e: next(n for n in range(99) if L / math.prod([2] * (n + 1)) < e)
        if goc == 'c2-d4-1': L = b['b'] - b['a']; return [nghiem(lambda t: L * math.exp(-t * math.log(2)) - b['e'], 0, 60), chia(L, b['e'])]
        if phu: return [chia(2, b['e'])]
        if goc == 'c2-d4-4':
            x = lap(lambda t: b['a'] + math.exp(-t), b['x'], 40); return [x[1], x[2], abs(x[2] - x[1]), next(n for n in range(1, 40) if abs(x[n] - x[n - 1]) <= b['e'])]
        g, x0, lo, hi, e = (lambda x: math.exp(math.log(9 * x + b['c']) / 3), b['x'], 3, 4, 1e-8) if goc == 'c2-d4-2' else (lambda x: b['k'] / (5 + x), 1, 0, 2, b['e'])
        k = canh(g, lo, hi, max); d = abs(g(x0) - x0); ss = lambda n: d * k ** n / (1 - k); return [k, g(x0), nghiem(lambda t: math.log(ss(t) / e), 0, 60), next(n for n in range(99) if ss(n) < e)]
    if goc == 'c2-d5-1': f = lambda x: x * (2 * x * x - b['p']) - b['q']; x = lap(lambda t: cat(f, t), b['x'], 2); return [doc(f, b['x']), *x[1:2 if phu else 3]]
    if goc == 'c2-d5-3': f = lambda x: x ** 3 - b['A']; x = lap(lambda t: cat(f, t), b['x'], 2)[1:]; return x[:1] if q[-1] == 'b' else x if phu else x + [abs(x[1] - math.exp(math.log(b['A']) / 3))]
    if goc == 'c2-d6-1': R = b['R']; f = lambda h: 3.14 * h * h * (3 * R - h) - 3 * b['V']; x = lap(lambda t: cat(f, t), R, 2); return [f(R), doc(f, R), *x[1:]]
    if goc == 'c2-d6-4':  # cân bằng quãng đường: vật rơi chậm hơn 20 m/s một đoạn 40(1 − e^(−t/2))
        t = lap(lambda u: (b['H'] - 40 * math.expm1(-u / 2)) / 20, b['H'] / 20, 3); return t[1:] if phu else t[1:] + [-20 * math.expm1(-t[3] / 2)]
    if goc.startswith('c2-d6'):  # đạo hàm lấy bằng sai phân của chi phí
        w, L, c, d = b['w'], b['L'], b['c'], b['d']; tren = (lambda x: L - x) if goc[-1] == '2' else (lambda x: abs(complex(b['p'], x))); ngang = (lambda x: x) if goc[-1] == '2' else (lambda x: L - x)
        C = lambda x: c * tren(x) + d * abs(complex(w, ngang(x))); dC = lambda x: (C(x + 1e-5) - C(x - 1e-5)) / 2e-5; hi = b['b']; r = nghiem(dC, 1e-4, hi); x = [chia_doi(r, 0, hi, k) for k in range(5)]
        return [dC(hi / 2), *x[1:]] + ([] if phu or goc[-1] == '2' else [C(x[4])])
    f, lo, hi = (lambda x: x * x * (x + b['p']) + b['q'], b['a'], b['b']) if goc == 'c2-d5-2' else (lambda x: b['M'] - 1.2 * x * math.exp(x), .5, 1.5)
    r = nghiem(f, lo, hi); x0 = next(x for x in (lo, hi) if (cat(f, x) - r) * (x - r) > 0); x = lap(lambda t: cat(f, t), x0, 1 if goc == 'c2-d5-2' else 2); m = canh(f, lo, hi, min); return x if phu else x + [m, abs(f(x[-1])) / m]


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
