"""Giải lại mọi bài từ đề, bằng công thức viết riêng, rồi so với đáp số trong web."""
import importlib.util, json, math, os, re, subprocess, sys
from decimal import Decimal, ROUND_CEILING, ROUND_FLOOR, ROUND_HALF_UP
D = json.loads(subprocess.check_output(['node', 'kiem/xuat.mjs'])); loi = []; dem = 0
# TR2005 giải lại ngay trong file này. Môn khác mỗi môn một file kiem/<môn>.py, gồm giai(q, b) trả về đáp số từng bước, và SO = [(tên, số tính lại, số ghi trong bài)].
# Ghi thêm tên môn thì chỉ kiểm môn đó: python3 kiem/kiem.py ee2011
MON = {'ee': 'ee2011', 'mt': 'mt1009', 'sp': 'sp1031'}; CHI = sys.argv[1] if len(sys.argv) > 1 else ''; maMon = lambda q: MON.get(q.split('-')[0], 'tr2005'); RIENG = {}
for m in MON.values():
    if os.path.exists(f'kiem/{m}.py') and CHI in ('', m): s = importlib.util.spec_from_file_location(m, f'kiem/{m}.py'); RIENG[m] = importlib.util.module_from_spec(s); s.loader.exec_module(RIENG[m])
if CHI: D['cau'] = [q for q in D['cau'] if maMon(q['id']) == CHI]
CO = [16, 18, 20, 22, 25, 28, 32]
def r2(d): return math.pi * (d / 2) ** 2
GOC = {'c1-b3': 'c1-doi', 'c1-b4': 'c1-dk', 'c1-b5': 'c1-day', 'c1-b6': 'c1-goc', 'c2-b3': 'c2-du', 'c2-b4': 'c2-cp', 'c2-b5': 'c2-poat', 'c2-b6': 'c2-dem', 'c3-b2': 'c3-cap', 'c3-b4': 'c3-cot', 'c3-b5': 'c3-nhiet', 'c3-b6': 'c3-lo'}  # câu cuối bài cùng dạng, khác bộ số
def giai(q, b):
    q = GOC.get(q, q)
    if q == 'c1-b1': R = b['F1'] + b['F2']; return [R - b['F1'], R]  # đi từ tường ra
    if q == 'c1-b2': return [b['F'], r2(b['d']), b['F'] / (math.pi * (b['d'] / 2e3) ** 2) / 1e3]
    if q == 'c1-den':
        # tam giác lực đóng kín, dùng định lý sin: mỗi lực tỉ lệ với sin của góc giữa hai lực kia
        a, c = math.radians(b['a']), math.radians(b['c']); ab = b['W'] * math.sin(math.pi / 2 + c) / math.sin(math.pi - a - c); bc = b['W'] * math.sin(math.pi / 2 + a) / math.sin(math.pi - a - c)
        assert abs(ab * math.cos(a) - bc * math.cos(c)) < 1e-9 * ab and abs(ab * math.sin(a) + bc * math.sin(c) - b['W']) < 1e-9 * ab
        return [bc / ab, ab, bc, ab / r2(b['d1']), bc / r2(b['d2'])]
    if q == 'c1-chot':
        # tìm phản lực ở khớp A bằng mô men quanh C, rồi cộng lực theo phương đứng
        A = b['P'] * (b['L'] - b['c']) / b['c']; T = A + b['P']; return [T, T * 1e3 / r2(b['D']), T / 2, T * 1e3 / (2 * r2(b['d']))]
    if q in ('c1-do1', 'c1-do2', 'c1-thanh'):
        # cân bằng cả thanh trước: tường kéo lại R; đi từ tường ra, qua B thì bớt lực F1
        R = b['F1'] + b['F2']; nab = R; nbc = R - b['F1']; return [nbc, nab, nab / (b['A1'] * 1e-6) * 1e3 / 1e6, nbc / (b['A2'] * 1e-6) * 1e3 / 1e6]
    if q == 'c1-don': return [b['F'], r2(b['d']), b['F'] * 1e3 / r2(b['d'])]
    if q == 'c1-doi': return [b['F'] / 2, r2(b['d']), b['F'] * 1e3 / (2 * r2(b['d']))]
    if q == 'c1-dk':
        cp = b['sf'] / b['fs']; d = next(x / 1000 for x in range(1, 100000) if b['N'] * 1e3 / r2(x / 1000) <= cp)  # dò dần đường kính
        chon = min(c for c in CO if b['N'] * 1e3 / r2(c) <= cp); return [cp, r2(d), d, chon]
    if q == 'c1-day':
        g = b['h'] / (b['L'] * 1000); dl = g * b['c'] * 1000; return [dl, dl / (b['l'] * 1000)]
    if q == 'c1-goc': g = math.atan(b['s'] / b['h']); return [g, math.pi / 2 - g]
    return giai_moi(q, b)
def do(f, a, b):
    # chia đôi khoảng, f tăng dần, tìm chỗ f đổi từ sai sang đúng
    for _ in range(80):
        m = (a + b) / 2; a, b = (a, m) if f(m) else (m, b)
    return b
def giai_moi(q, b):
    # câu soạn thêm của chương 1: cân bằng lấy quanh điểm khác, tăng dần tải hoặc kích thước tới lúc chạm mức, góc tính từ tọa độ
    g = lambda k: math.radians(b[k]); duong = lambda N, s: do(lambda d: N * 1e3 / r2(d) <= s, .01, 1000)
    if q == 'c1-d1-2':
        # đi từ đầu D về A, luôn giữ phần bên phải
        P = next(x / 100 for x in range(100000) if abs(b['FA'] + x / 100 - b['FB'] - b['FC']) < 1e-9); cd = -P; bc = cd + b['FC']; ab = bc + b['FB']
        s = [n / (math.pi * (d / 2e3) ** 2) / 1e3 for n, d in ((ab, b['d1']), (bc, b['d2']), (cd, b['d3']))]; return [P, ab, bc, cd, max(s, key=abs)]
    if q == 'c1-d1-3':
        # nền đẩy lên tổng các tải; diện tích ống bằng chu vi giữa nhân bề dày
        R = b['P1'] + 2 * b['P2']; A = math.pi * (b['D'] + b['d']) / 2 * (b['D'] - b['d']) / 2; return [R - 2 * b['P2'], R, b['P1'] * 1e3 / r2(b['d1']), A, R * 1e3 / A]
    if q == 'c1-d1-4':
        tran = b['sAB'] * 1e6 * b['A1'] * 1e-6 / 1e3; P = tran + b['FC'] - b['FB']; bc = tran - b['FB']; return [tran, P, bc, bc * 1e3 / b['A2'], P * 1e3 / b['A3']]
    if q == 'c1-d2-3':
        # mô men quanh B trước
        A = (b['W'] * (b['L'] - b['a']) + b['G'] * b['L'] / 2) / b['L']; B = b['W'] + b['G'] - A; return [B, A, A * 1e3 / r2(b['dA']), B * 1e3 / r2(b['dB'])]
    if q == 'c1-d2-4':
        # thanh AC chịu ba lực nên đường của lực ở A đi qua giao điểm của thanh chống và đường của P
        y = (b['L'] - b['a']) * math.tan(g('al')); Dy = b['a'] * math.tan(g('al')); Ax = b['P'] * b['L'] / Dy; Ay = Ax * y / b['L']  # mô men quanh D
        N = math.hypot(Ax, Ay + b['P']); F = Ax / math.cos(math.atan2(y, b['L'])); return [N, Ax, Ay, F, N * 1e3 / b['b'] / b['b'], F * 1e3 / (2 * r2(b['d']))]
    if q == 'c1-d3-3': A = r2(b['d']); return [b['F'] / 4 / 2, A, b['F'] * 1e3 / (8 * A)]
    if q == 'c1-d3-4': tong = b['b'] * (b['L'] - b['g']); return [b['F'] / 2, tong / 2, b['F'] * 1e3 / tong]  # bốn mảng keo, mỗi bên chỗ nối hai mảng
    if q == 'c1-d3-5':
        # công trong một góc quay nhỏ: lực dây và lực trên then sinh công bằng nhau
        t = 1e-3; M = (b['F1'] - b['F2']) * b['R'] * t / t; V = M * t / (b['D'] / 2 * t); return [M, V, b['l'] * b['b'], V * 1e3 / b['l'] / b['b']]
    if q == 'c1-d4-2':
        tc = b['tf'] / b['FS']; l = do(lambda x: b['F'] * 1e3 / (b['b'] * x) <= tc, .01, 1000); return [tc, l * b['b'], l, next(x for x in range(5, 1000, 5) if b['F'] * 1e3 / (b['b'] * x) <= tc)]
    if q == 'c1-d4-3':
        # định lý sin cho ba lực đồng quy
        a, c = g('al'), g('be'); k = b['W'] / math.sin(a - c); AB, BC = k * math.cos(c), k * math.cos(a); cp = b['sf'] / b['FS']; return [BC / AB, AB, BC, cp, duong(AB, cp), duong(BC, cp)]
    if q == 'c1-d4-4':
        # phần ngang của lực kéo từ mô men quanh D
        Ax = b['P'] * b['L'] / (b['c'] * math.tan(g('al'))); N = Ax / math.cos(g('al')); s, t = b['sf'] / b['FS'], b['tf'] / b['FS']; return [N, s, duong(N, s), t, duong(N / 2, t)]
    if q == 'c1-d5-1':
        rA = lambda P: P * (b['L'] - b['a']) / b['L']; rB = lambda P: P - rA(P); s1, s2 = b['s1'] / b['FS'], b['s2'] / b['FS']
        P1 = do(lambda P: rA(P) * 1e3 / b['A1'] >= s1, 0, 9999); P2 = do(lambda P: rB(P) * 1e3 / b['A2'] >= s2, 0, 9999); return [rA(1), rB(1), P1, P2, do(lambda P: rA(P) * 1e3 / b['A1'] >= s1 or rB(P) * 1e3 / b['A2'] >= s2, 0, 9999)]
    if q == 'c1-d5-2':
        N = lambda P: P * b['a'] / (b['L'] * math.tan(g('al'))) / math.cos(g('al')); s, t = b['sf'] / b['FS'], b['tf'] / b['FS']
        k1 = lambda P: N(P) * 1e3 / r2(b['D']) >= s; k2 = lambda P: N(P) * 500 / r2(b['d']) >= t; return [N(1), s, do(k1, 0, 9999), t, do(k2, 0, 9999), do(lambda P: k1(P) or k2(P), 0, 9999)]
    if q == 'c1-d5-3':
        AB = lambda W: W * math.hypot(1, 1 / math.tan(g('al'))); BC = lambda W: W * math.tan(math.pi / 2 - g('al'))
        k1 = lambda W: AB(W) / r2(b['d1']) >= b['s']; k2 = lambda W: BC(W) / r2(b['d2']) >= b['s']; return [AB(1), BC(1), do(k1, 0, 1e5), do(k2, 0, 1e5), do(lambda W: k1(W) or k2(W), 0, 1e5)]
    if q == 'c1-d5-4':
        A = sum(b['t'] * x for x in [b['b'] / 2 - b['d']] * 2); k1 = lambda P: P * 1e3 / A >= b['s']; k2 = lambda P: P * 500 / r2(b['d']) >= b['ta']; return [A, do(k1, 0, 9999), do(k2, 0, 9999), do(lambda P: k1(P) or k2(P), 0, 9999)]
    if q == 'c1-d6-2':
        t = b['s'] / b['c']; A, E = t * b['a'], t * b['e']; return [A, (b['l'] + A) / b['l'] - 1, E, (b['h'] - E) / b['h'] - 1]
    if q == 'c1-d6-3':
        n = b['L'] / 2; t = math.atan2(b['h'], n); AC = n / math.cos(t); return [AC, AC - n, 1 / math.cos(t) - 1]
    if q == 'c1-d6-4':
        t = math.atan2(b['h'], b['b']); L0 = b['b'] / math.cos(t); m = b['h'] / math.sin(math.atan2(b['h'], b['b'] + b['s'])); return [L0, m - L0, m / L0 - 1]
    if q == 'c1-d7-2':
        # góc còn lại giữa hai cạnh, tính từ tọa độ
        B, Dg = (b['b'], b['Bd']), (b['Dd'], b['h']); con = math.atan2(Dg[1], Dg[0]) - math.atan2(B[1], B[0]); return [math.atan(b['Bd'] / b['b']), math.atan(b['Dd'] / b['h']), math.pi / 2 - con]
    if q == 'c1-d7-3':
        t = math.asin(b['s'] / b['c']); x = b['a'] * math.sin(t); return [x, math.atan(x / b['h'])]
def giai2(q, b):
    q = GOC.get(q, q)
    if q == 'c2-b1': s = b['F'] * 1e3 / b['A']; return [s, b['F'] * b['Y'] / s, b['F'] * b['U'] / s]  # lực và ứng suất tăng cùng số lần
    if q == 'c2-b2': k = b['E'] * 1e3 * b['A'] / b['L']; d = b['F'] * 1e3 / k; assert b['F'] * 1e3 / b['A'] < b['Y']; return [k * d / b['A'], d / b['L'], d]
    # chương 2: giải bằng đường khác với web (năng lượng, độ cứng lò xo, đơn vị SI, dò dần)
    if q in ('c2-do1', 'c2-do2', 'c2-thanh'):
        # mỗi đoạn như một lò xo k = EA/L; độ giãn cả thanh kiểm bằng công của hai lực ngoài
        E = b['E'] * 1e9; k1 = E * b['A1'] * 1e-6 / (b['L1'] / 1e3); k2 = E * b['A2'] * 1e-6 / (b['L2'] / 1e3); n1, n2 = b['N1'] * 1e3, b['N2'] * 1e3
        uB = n1 / k1; uC = uB + n2 / k2; cong = .5 * (n1 - n2) * uB + .5 * n2 * uC; the = n1 ** 2 / 2 / k1 + n2 ** 2 / 2 / k2
        assert abs(cong - the) < 1e-9 * the and max(n1 / b['A1'], n2 / b['A2']) < b['Y'], (q, b)
        return [k1 * uB / b['A1'], k2 * (uC - uB) / b['A2'], uB * 1e3, (uC - uB) * 1e3, uC * 1e3]
    if q == 'c2-E':
        k = b['F'] * 1e3 / (b['dl'] / 1e3); A = r2(b['d'] / 1e3); E = k * (b['L'] / 1e3) / A; e = b['dl'] / b['L']; return [E * e / 1e6, e, E / 1e9]
    if q == 'c2-du':
        # chiều dài lúc kéo, rồi bỏ bớt ứng suất từng nấc nhỏ và cho thanh co lại
        dai = b['L'] * (1 + b['e']); n = 1000
        for _ in range(n): dai -= b['L'] * (b['s'] / n) / (b['E'] * 1e3)
        du = dai - b['L']; assert b['s'] > b['Y']; return [b['e'] - du / b['L'], du / b['L'], du]
    if q == 'c2-cp':
        pt = 100 * b['Lf'] / b['L'] - 100; h = b.get('Y') if pt >= 5 else b['U']; return [pt, h, h / b['fs']]
    if q == 'c2-poat':
        # E = 2G(1 + v): tính đường kính mới rồi trừ
        s = b['F'] * 1e3 / r2(b['d']); G = b['E'] * 1e3 / 2 / (1 + b['nu']); e = s / (2 * G * (1 + b['nu'])); lat = (b['E'] * 1e3 / 2 / G - 1) * -e; assert s < 200; return [s, e, b['d'] - b['d'] * (1 + lat)]
    if q == 'c2-nu':
        e = b['dl'] / b['L']; t = 1 - (b['d'] - b['dd']) / b['d']; s = b['E'] * e  # góc trượt lớn nhất = e + t, ứng suất cắt lớn nhất = s/2
        assert 0 < t / e < .5; return [e, t, t / e, (s / 2) / (e + t)]
    if q == 'c2-dem':
        k = b['G'] * 1e6 * (b['a'] / 1e3) * (b['w'] / 1e3) / (b['h'] / 1e3); F = k * b['s'] / 1e3; t = F / (b['a'] * b['w']); return [math.atan(b['s'] / b['h']), t, F]
    if q == 'c2-dk':
        dat = lambda d, gh: b['N'] * 1e3 / r2(d) <= gh; gian = lambda d: b['N'] * 1e3 * b['L'] / (b['E'] * 1e3 * r2(d)) <= b['dl']
        do = lambda f: next(x / 1000 for x in range(1, 100000) if f(x / 1000)); d1 = do(lambda d: dat(d, b['Y'] / b['fs'])); d2 = do(gian); d = max(d1, d2)
        return [b['N'] * 1e3 / r2(d1), b['N'] * 1e3 / r2(d2), b['N'] * 1e3 / r2(d), d]
    return giai2_moi(q, b)
def giai2_moi(q, b):
    # câu soạn thêm của chương 2: dò tới khi khớp số đo, công trong một góc quay nhỏ, tọa độ, độ cứng lò xo
    duong = lambda N, s: do(lambda d: N * 1e3 / r2(d) <= s, .01, 1000); M = 1e3
    if q == 'c2-d1-3':
        A = r2(b['d']); E = do(lambda E: b['F'] * M * b['L'] / (E * A) <= b['dl'], 1, 1e6); nu = do(lambda v: b['d'] * v * b['dl'] / b['L'] >= b['dd'], 0, 1)
        # ô vuông cắt thuần túy: kéo σ một phương, nén σ phương kia, đường chéo giãn e thì γ = 2e
        e = (1 + nu) / E; return [b['F'] * M / A, 1 - (b['L'] - b['dl']) / b['L'], E / M, (b['d'] + b['dd']) / b['d'] - 1, nu, 1 / (2 * e) / M]
    if q == 'c2-d1-4':
        t = b['s'] / (b['L'] * M); dl = t * b['c'] * M; N = b['P'] * b['s'] / dl; A = r2(b['d'])  # công của P bằng công của dây
        E = do(lambda E: N * b['l'] * M / (E * A) <= dl, 1, 1e6); return [N, N / A, dl, dl / b['l'] / M, E / M]
    if q == 'c2-d2-3':
        C, D = (0, b['c']), (-b['e'], 0); l = math.dist(C, D); u = ((D[0] - C[0]) / l, (D[1] - C[1]) / l); N = -b['P'] * b['L'] / (u[0] * C[1] - u[1] * C[0]); A = r2(b['d']); assert N * M / A < b['Y']
        return [l, N, N * M / A, sum(N * M * (l * M / 1000) / (b['E'] * M * A) for _ in range(1000))]
    if q == 'c2-d2-4':
        k = b['E'] * M * r2(b['d']) / (b['L'] * M); N = k * b['dl']; assert N / r2(b['d']) < b['Y']; return [b['dl'] / b['L'] / M, N / r2(b['d']), N, N / 9.81]
    if q == 'c2-d3-2':
        s = b['F'] * M / r2(b['d']); assert s > b['Y']; e = b['L'] / b['L0'] - 1; x = e; n = 1000
        for _ in range(n): x -= s / n / (b['E'] * M)
        return [s, e, e - x, x, b['L0'] * (1 + x) - b['L0']]
    if q == 'c2-d3-3':
        assert b['s'] > b['Y']; k = b['E'] * M / b['L0']; co = b['s'] / k; return [co / b['L0'], co, do(lambda x: x - b['s'] / k >= b['dp'], 0, 99)]
    if q == 'c2-d4-3':
        t = math.atan2(b['h'], b['a']); AB = b['P'] / math.sin(t); CB = AB * math.cos(t); k, n = b['uk'] / b['FS'], b['un'] / b['FS']; return [AB, CB, k, n, do(lambda A: AB * M / A <= k, 1, 1e5), do(lambda A: CB * M / A <= n, 1, 1e5)]
    if q == 'c2-d4-4':
        pt = 100 * b['Lf'] / b['L0'] - 100; h = b.get('Y') if pt >= 5 else b['U']; assert (pt >= 5) == ('Y' in b); return [pt, h, h / b['FS'], do(lambda d: b['F'] * M * b['FS'] / r2(d) <= h, .01, 1000)]
    if q == 'c2-d5-2':
        k = lambda F: F * M / r2(b['d']) / (b['E'] * M); F = do(lambda F: b['d'] * (1 + b['nu'] * k(F)) >= b['D'], 0, 1e4); return [b['D'] / b['d'] - 1, k(F), F * M / r2(b['d']), F, b['h'] * k(F)]
    if q == 'c2-d5-3':
        A = b['b'] * b['t']; k = lambda F: F * M / A / (b['E'] * M); F = do(lambda F: b['b'] * b['nu'] * k(F) >= b['db'], 0, 1e4); return [b['nu'] * k(F), k(F), F * M / A, F, b['t'] - b['t'] * (1 - b['nu'] * k(F))]
    if q == 'c2-d5-4':
        N = b['P'] - b['P'] * (b['L'] - b['a']) / b['L']; s = N * M / r2(b['d']); e = s / (b['E'] * M); return [N, s, e, b['nu'] * e, b['d'] * (1 + b['nu'] * e) - b['d']]
    if q == 'c2-d6-2':
        k = 2 * b['G'] * b['a'] * b['b'] / b['t']; x = b['P'] / k; return [k / 2 * x, k / 2 * x / b['a'] / b['b'], x / b['t'], x]
    if q == 'c2-d6-3':
        t = 1e-3; V = b['F'] * b['c'] * t / (b['a'] * t); k = b['G'] * b['l'] * b['b'] / b['h']; x = V / k; return [V, V / b['l'] / b['b'], x / b['h'], x]
    if q == 'c2-d6-4':
        h = do(lambda h: b['F'] * M / (4 * b['G'] * b['a'] * b['b'] / h) >= b['s'], .01, 1000); return [b['F'] * M / 4, b['F'] * M / (4 * b['a'] * b['b']), b['s'] / h, h]
def giai3(q, b):
    # chương 3: giải bằng đường khác với web (công, độ cứng nút, cộng dồn từng đoạn nhỏ, dò dần)
    q = GOC.get(q, q)
    if q in ('c3-do1', 'c3-do2', 'c3-thanh', 'c3-b1'):
        # hai nút B, C; độ cứng từng đoạn; giải hệ K u = F bằng định thức
        E = b['E'] * 1e3; k1 = E * b['A1'] / b['L1']; k2 = E * b['A2'] / b['L2']; fB, fC = -b['F1'] * 1e3, b['F2'] * 1e3; D = (k1 + k2) * k2 - k2 * k2
        uB = (fB * k2 + k2 * fC) / D; uC = ((k1 + k2) * fC + k2 * fB) / D; nab, nbc = k1 * uB / 1e3, k2 * (uC - uB) / 1e3
        assert max(abs(nab) / b['A1'], abs(nbc) / b['A2']) * 1e3 < 240, (q, b); return [nbc, nab, uB, uC - uB, uC]
    if q == 'c3-cap':
        # cộng dồn từ đầu dưới lên, mỗi đoạn một phần nghìn chiều dài
        n = 1000; h = b['L'] / n; N = b['P'] * 1e3; s = d = 0
        for _ in range(n): m = N + b['w'] * h / 2; s += m * h; d += m * h * 1e3 / (b['A'] * 2e5); N += b['w'] * h
        assert N / b['A'] < 240; return [b['P'], N / 1e3, s / 1e3, d]
    if q == 'c3-treo':
        # lực ở A lấy từ mô men quanh B; độ hạ của D lấy từ công của lực P
        a = b['P'] * (b['L'] - b['x']) / b['L']; t = b['P'] - a; dA = a * 1e3 * b['h'] / (b['A1'] * 2e5); dB = t * 1e3 * b['h'] / (b['A2'] * 7e4); assert max(a / b['A1'], t / b['A2']) < .24
        return [t, a, dA, dB, (a * dA + t * dB) / b['P']]
    if q in ('c3-hai', 'c3-b3'):
        # điểm B dời đi u, hai đoạn như hai lò xo cùng giữ B
        A1, A2 = b.get('A1', b.get('A')), b.get('A2', b.get('A')); k1, k2 = 2e5 * A1 / b['L1'], 2e5 * A2 / b['L2']; u = b['F'] * 1e3 / (k1 + k2); ra, rc = k1 * u / 1e3, k2 * u / 1e3; assert max(ra / A1, rc / A2) < .24
        return [ra / rc, rc, ra, u] if q == 'c3-b3' else [ra / rc, rc, ra, ra * 1e3 / A1, rc * 1e3 / A2]
    if q == 'c3-cot':
        e = b['P'] * 1e3 / (2e5 * b['As'] + b['Ec'] * 1e3 * b['Ac']); ss, sc = 2e5 * e, b['Ec'] * 1e3 * e; assert ss < 240 and sc < 25  # cùng một biến dạng dài
        return [sc * b['Ac'] / (ss * b['As']), ss * b['As'] / 1e3, sc * b['Ac'] / 1e3, ss, sc]
    if q == 'c3-tc':
        # góc quay g của thanh cứng: dây tại x kéo k g x, công ảo quanh A
        g = b['P'] * b['L'] / (b['b'] ** 2 + b['c'] ** 2); assert g * b['c'] * 1e3 / b['A'] < 240; return [(g * b['c']) / (g * b['b']), g * b['b'], g * b['c'], g * b['c'] * 1e3 / b['A']]
    if q == 'c3-nhiet':
        # chiều dài cuối bằng chiều dài đầu cộng khe hở: biến dạng do lực = tổng biến dạng trừ biến dạng nhiệt
        et = b['a'] / 1e6 * b['T']; ef = b['k'] / b['L'] - et; s = -b['E'] * 1e3 * ef; assert ef < 0 and s < 240; return [et * b['L'], -ef * b['L'], s * b['A'] / 1e3, s]
    if q == 'c3-lo':
        A = 2 * ((b['w'] - b['d']) / 2 * b['t']); s = b['N'] / A * 1e3; assert abs(b['K'] - 2 - (1 - b['d'] / b['w']) ** 3) < .013 and b['K'] * s < 250; return [A, s, s * b['K']]
    if q == 'c3-tai':
        assert abs(b['K'] - 2 - (1 - b['d'] / b['w']) ** 3) < .006; A = b['w'] * b['t'] - b['d'] * b['t']; F = 0; gh = b['Y'] / b['fs']
        while b['K'] * (F + .01) * 1e3 / A <= gh: F += .01  # tăng lực dần tới khi mép lỗ chạm mức cho phép
        return [gh, F * 1e3 / A, F]
    return giai3_moi(q, b)
def giai3_moi(q, b):
    # câu soạn thêm của chương 3: độ cứng lò xo, công, góc quay, cộng dồn từng khúc ngắn, dò tới khi khớp
    M = 1e3; k = lambda A, E, L: A * E * M / L  # N/mm khi L tính bằng mm
    if q == 'c3-d1-2':
        R = b['P1'] + 2 * b['P2']; tren = R - 2 * b['P2']; a = tren * M / k(b['A1'], b['E'], b['h1'] * M); c = R * M / k(b['A2'], b['E'], b['h2'] * M)
        return [tren, R, a, c, a + c]
    if q == 'c3-d1-3':
        assert b['FA'] + b['FC'] == b['FB'] + b['FD']; N = [b['FD'] - b['FC'] + b['FB'], b['FD'] - b['FC'], b['FD']]; d = [N[i] * M / k(b[f'A{i+1}'], b[f'E{i+1}'], b[f'L{i+1}']) for i in range(3)]; return N + d + [sum(d)]
    if q == 'c3-d1-4':
        A2 = math.pi * (b['Do'] - b['Di']) * (b['Do'] + b['Di']) / 4; a = b['P'] * M / k(r2(b['d']), b['E1'], b['L1']); c = b['P'] * M / k(A2, b['E2'], b['L2']); return [a, A2, c, a + c]
    def khuc(N, L, A, E, n=2000):  # N(x) kN, x tính bằng m: cộng diện tích từng khúc, rồi độ giãn
        S = sum(N(L * (i + .5) / n) for i in range(n)) * L / n; return S, S * 1e6 / (A * E * M)
    if q == 'c3-d2-2':
        R = b['P'] - b['q'] * b['L']; S, d = khuc(lambda x: R + b['q'] * x, b['L'], b['A'], b['E']); return [R, S, d]
    if q == 'c3-d2-3':
        N2 = lambda x: b['W'] + b['q2'] * x / M; N1 = lambda x: N2(b['L2']) + b['q1'] * x / M; c, a = khuc(N2, b['L2'], b['A2'], b['E'])[1], khuc(N1, b['L1'], b['A1'], b['E'])[1]
        return [N2(b['L2']), N1(b['L1']), c, a, a + c, max([N2(b['L2'] * i / 50) * M / b['A2'] for i in range(51)] + [N1(b['L1'] * i / 50) * M / b['A1'] for i in range(51)])]
    if q == 'c3-d2-4':
        m = b['a'] / M; W = b['γ'] * m * m * b['L']; N = lambda x: b['P'] + W * x / b['L']; return [W / b['L'], N(b['L']), khuc(N, b['L'], b['a'] ** 2, b['E'])[1], N(b['L']) / m / m / M]
    if q == 'c3-d3-2':
        kk = k(r2(b['d']), b['E'], b['l'] * M); t = b['P'] * M * b['e'] / (kk * b['c'] ** 2); return [kk * b['c'] * t / M, b['c'] * t, b['L'] * t]  # t: góc quay, mm trên mỗi m
    if q == 'c3-d3-3':
        n1 = b['P'] * (b['L'] - b['a']) / b['L']; n2 = b['P'] - n1; k1, k2, k3 = (k(b['A1'], b['E'], b['l1'] * M), k(b['A2'], b['E'], b['l1'] * M), k(b['A3'], b['E'], b['l3'] * M))
        cong = lambda ds: sum((n * M) ** 2 / kk for n, kk in ds) / (b['P'] * M)  # công của P bằng công kéo giãn các thanh
        return [n2, n1, n1 * M / k1, n2 * M / k2, cong([(n1, k1), (n2, k2)]), cong([(n1, k1), (n2, k2), (b['P'], k3)])]
    if q == 'c3-d3-4':
        kA, kB = k(b['A1'], b['E'], b['h']), k(b['A2'], b['E'], b['h']); u = 1 - b['a'] / b['L']; w = 1 - u; c = u * u * M / kA + w * w * M / kB
        return [u, w, u * M / kA, w * M / kB, c, do(lambda P: P * c >= b['s'], 0, 1e5)]
    if q == 'c3-d4-2':
        A, C = r2(b['d1']), r2(b['d2']); k1, k2 = k(A, b['E1'], b['L1']), k(C, b['E2'], b['L2']); u = b['F'] * M / (k1 + k2); return [k1 / k2, k2 * u / M, k1 * u / M, k1 * u / A, k2 * u / C]
    if q == 'c3-d4-3':
        k1, k2 = k(b['A1'], b['E'], b['L1']), k(b['A2'], b['E'], b['L2']); assert b['F'] * M / k1 > b['g']
        u = do(lambda u: k1 * u + k2 * (u - b['g']) >= b['F'] * M, b['g'], 99); rc = k2 * (u - b['g']); return [b['F'] * M / k1, rc / M, k1 * u / M, k1 * u / b['A1'], rc / b['A2']]
    if q == 'c3-d4-4':
        k1, k2, k3 = (k(b['A'], b['E'], b[f'L{i}']) for i in (1, 2, 3)); D = (k1 + k2) * (k2 + k3) - k2 * k2; F1, F2 = b['F1'] * M, b['F2'] * M
        uB, uC = (F1 * (k2 + k3) + F2 * k2) / D, (F2 * (k1 + k2) + F1 * k2) / D; N = [k1 * uB, k2 * (uC - uB), -k3 * uC]; return [F1 / k1 + F2 / k1 + F2 / k2, k3 * uC / M, k1 * uB / M, max(N, key=abs) / b['A']]
    if q == 'c3-d5-3':
        As, Aa = r2(b['d']), r2(b['D']) - r2(b['d']); P = lambda e: e * (As * b['Est'] + Aa * b['Eal']); e1, e2 = b['σst'] / (b['Est'] * M), b['σal'] / (b['Eal'] * M); return [Aa * b['Eal'] / (As * b['Est']), P(e1), P(e2), P(min(e1, e2))]
    if q == 'c3-d5-4':
        A, C = r2(b['d1']), r2(b['d2']); e = b['P'] / (2 * A * b['E1'] + C * b['E2']); return [C * b['E2'] / (A * b['E1']), e * A * b['E1'], e * C * b['E2'], e * b['E1'] * M, e * b['E2'] * M]
    if q == 'c3-d5-5':
        k1, k2 = k(b['A1'], b['E1'], b['l1'] * M), k(b['A2'], b['E2'], b['l2'] * M); t = b['P'] * M * b['c'] / (k1 * b['a'] ** 2 + k2 * b['b'] ** 2); n1, n2 = k1 * b['a'] * t, k2 * b['b'] * t; return [b['a'] / b['b'], n1 / n2, n2 / M, n1 / M, n1 / b['A1'], n2 / b['A2']]
    if q == 'c3-d6-2':
        dai = lambda F: sum(b[f'L{i}'] * (1 + b[f'α{i}'] * b['ΔT'] - F / (b[f'A{i}'] * b[f'E{i}'] * M)) for i in (1, 2)); L = b['L1'] + b['L2']; F = do(lambda F: dai(F) <= L + b['g'], 0, 1e8); return [dai(0) - L, dai(0) - L - b['g'], F / M, F / b['A1'], F / b['A2']]
    if q == 'c3-d6-3':
        L = b['L1'] + b['L2']; F = lambda T: b['α'] * T * L / (1 / k(b['A1'], b['E'], b['L1']) + 1 / k(b['A2'], b['E'], b['L2'])); T = do(lambda T: max(F(T) / b['A1'], F(T) / b['A2']) >= b['Y'], 0, 1e4); return [F(T) / M, b['α'] * T * L, T]
    if q == 'c3-d6-4':
        A1, A2 = r2(b['d']), r2(b['Do']) - r2(b['Di']); k1, k2 = k(A1, b['E1'], b['L']), k(A2, b['E2'], b['L']); d1, d2 = b['α1'] * b['ΔT'] * b['L'], b['α2'] * b['ΔT'] * b['L']; x = (k1 * d1 + k2 * d2) / (k1 + k2); F = k1 * (x - d1); return [d1, d2, F / M, F / A1, k2 * (d2 - x) / A2]
    if q == 'c3-d7-3':
        N = b['P'] - b['P'] * (b['L'] - b['a']) / b['L']; lo = b['K1'] * N * M / (b['w'] * b['t'] - b['d'] * b['t']); bo = b['K2'] * N * M / b['h'] / b['t']; return [N, lo, bo, lo if lo > bo else bo]
def vanh4(do, di, T, n=20000):
    """Trục tròn: chia mặt cắt thành các vành mỏng, ứng suất tỉ lệ với khoảng cách tới tâm, chỉnh cho tổng mô men bằng T (N·mm). Trả về ứng suất ở mặt ngoài (MPa)."""
    h = (do - di) / 2 / n; M = 0
    for i in range(n): r = di / 2 + (i + .5) * h; M += (r / (do / 2)) * 2 * math.pi * r * h * r
    return T / M
def tu4(do, di=0):
    # J theo bán kính, trừ phần lỗ, để không lặp lại công thức đường kính của web
    return math.pi / 2 * ((do / 2) ** 4 - (di / 2) ** 4)
def dai4(f, a, b):
    # tìm nghiệm bằng cách chia đôi khoảng, f tăng
    for _ in range(80):
        m = (a + b) / 2
        if f(m) > 0: b = m
        else: a = m
    return a
def giai4(q, b):
    # chương 4: giải bằng đường khác với web (đi từ tường ra, cộng từng vành, ma trận độ cứng, công mỗi vòng quay, dò dần)
    q = {'c4-do1': 'c4-truc', 'c4-do2': 'c4-truc', 'c4-b6': 'c4-goc'}.get(q, q)
    if q == 'c4-truc':
        w = b['B'] - b['C']; t1 = -w; t2 = t1 + b['B']  # tường giữ w, qua B thì cộng mô men ở B
        r = [t2, t1, vanh4(b['d2'], 0, t2 * 1e3), vanh4(b['d1'], 0, -t1 * 1e3)]; assert max(r[2:]) < 140 and max(r[2:]) > 1.05 * min(r[2:]), (q, b, r); return r
    if q == 'c4-b1': w = -(b['B'] + b['C'] + b['D']); t = [-w]; t.append(t[0] - b['B']); t.append(t[1] - b['C']); assert abs(t[2] - b['D']) < 1e-9; return t[::-1]
    if q in ('c4-b2', 'c4-ban'):
        m = b['M']; ra = [x for i, x in enumerate(m) if i != b['i'] and x is not None]; D = m[b['i']] - sum(ra); v = [(-x if i == b['i'] else x) if x is not None else D for i, x in enumerate(m)]; assert abs(sum(v)) < 1e-9 and D > 0
        T = [-sum(v[k:]) for k in (1, 2, 3)]  # giữ phần bên phải
        return [D, *T] if q == 'c4-b2' else [D, max(map(abs, T)), vanh4(b['d'], 0, max(map(abs, T)) * 1e3)]
    if q == 'c4-b3': t = vanh4(b['d'], 0, b['T'] * 1e3); assert t < 140; return [tu4(b['d']), t, t * b['r'] / (b['d'] / 2)]
    if q == 'c4-b4': t = vanh4(b['o'], b['t'], b['T'] * 1e3); assert t < b['k']; return [tu4(b['o'], b['t']), t, dai4(lambda d: b['k'] - b['T'] * 1e3 * (d / 2) / tu4(d), 1, 500)]
    if q == 'c4-ong': T = dai4(lambda T: vanh4(b['o'], b['t'], T, 2000) - b['k'], 1, 1e8); return [tu4(b['o'], b['t']), T / 1e3, T * b['t'] / 2 / tu4(b['o'], b['t'])]
    if q in ('c4-b5', 'c4-cs'):
        # mỗi vòng quay, mô men T sinh công 2πT; mỗi giây quay n/60 vòng
        T = b['P'] * 1e3 / (b['n'] / 60) / (2 * math.pi); w = math.radians(360 * b['n'] / 60)
        return [w, T, vanh4(b['d'], 0, T * 1e3)] if q == 'c4-b5' else [w, T, dai4(lambda d: b['k'] - T * 1e3 * (d / 2) / tu4(d), 1, 900)]
    if q == 'c4-goc':
        # hai nút B, C, hệ độ cứng xoắn; góc tính bằng rad
        G = b['G'] * 1e3; k1 = G * tu4(b['d1']) / b['L1']; k2 = G * tu4(b['d2']) / b['L2']; mB, mC = -b['B'] * 1e3, b['C'] * 1e3; D = (k1 + k2) * k2 - k2 * k2; B = (mB * k2 + k2 * mC) / D; C = ((k1 + k2) * mC + k2 * mB) / D
        assert max(vanh4(b['d1'], 0, abs(k1 * B)), vanh4(b['d2'], 0, abs(k2 * (C - B)))) < (140 if b['G'] == 80 else 90), (q, b); return [k1 * B / 1e3, B, C - B, C, math.degrees(C)]
    if q in ('c4-hai', 'c4-b7'):
        k1 = 8e4 * tu4(b['d1']) / b['L1']; k2 = 8e4 * tu4(b['d2']) / b['L2']; g = b['M'] * 1e3 / (k1 + k2); a, c = k1 * g, k2 * g; s = [vanh4(b['d1'], 0, a), vanh4(b['d2'], 0, c)]; assert max(s) < 140 and (q == 'c4-b7' or max(s) > 1.05 * min(s)), (q, b, s)  # hai đoạn chênh nhau rõ thì mới kết luận được đoạn nào nguy hiểm
        return [a / c, c / 1e3, a / 1e3, *(s if q == 'c4-hai' else [g])]
    if q == 'c4-dai': T = b['F1'] * b['r'] - b['F2'] * b['r']; return [T / 1e3, tu4(b['d']), vanh4(b['d'], 0, T)]
    if q == 'c4-rang':
        # hai trục cùng công suất, tốc độ quay tỉ lệ nghịch với bán kính bánh răng
        t2 = b['T'] / (b['r1'] / b['r2']); s = vanh4(b['d'], 0, t2 * 1e3); assert s < 140; return [t2 * 1e3 / b['r2'], t2, s]
    return giai4_moi(q, b)
def giai4_moi(q, b):
    # câu soạn thêm của chương 4: cộng mô men từ đầu bên phải, chia vành mỏng, lò xo xoắn, công mỗi vòng quay, dò dần
    K = lambda G, do, di, L: G * 1e3 * tu4(do, di) / L; ben = lambda d, t: dai4(lambda T: vanh4(d, 0, T, 1500) - t, 1, 1e8) / 1e3  # N·m mà trục đặc d chịu được ở mức t
    dk = lambda T, t: dai4(lambda d: t - T * 1e3 * (d / 2) / tu4(d), 1, 900); tt = lambda d, T, di=0: vanh4(d, di, abs(T) * 1e3, 4000)
    if q == 'c4-d1-5':
        D = b['MB'] - (b['MA'] + b['MC']); v = [-b['MA'], b['MB'], -b['MC'], -D]; assert abs(sum(v)) < 1e-9; T = [sum(v[k:]) for k in (1, 2, 3)]; return [D, *T, max(tt(b['d1'], T[0]), tt(b['d1'], T[1]), tt(b['d2'], T[2]))]
    if q == 'c4-d1-6':
        w = b['MB'] - b['MC'] + b['MD']; AB = w; BC = AB - b['MB']; CD = BC + b['MC']; return [CD, BC, AB, tu4(b['do'], b['di']), tt(b['do'], AB, b['di']), max(tt(b['d'], BC), tt(b['d'], CD))]
    if q == 'c4-d2-3':
        k = abs(1 - b['k']); f = lambda M: max(vanh4(b['d2'], 0, M, 1500), vanh4(b['d1'], 0, k * M, 1500)); M = dai4(lambda M: f(M) - b['τallow'], 1, 1e8) / 1e3; return [k, ben(b['d2'], b['τallow']), ben(b['d1'], b['τallow']) / k, M]
    if q == 'c4-d2-4':
        D = b['MA'] - b['MB'] + b['MC']; v = [b['MA'], -b['MB'], b['MC'], -D]; T = [sum(v[k:]) for k in (1, 2, 3)]; m = max(map(abs, T)); d = dk(m, b['τallow']); c = 5
        while c < d: c += 5
        return [D, T[0], T[1], m, d, c]
    if q == 'c4-d2-5':
        g = math.radians(b['φ']); d1 = dk(b['T'], b['τallow']); d2 = dai4(lambda d: g - b['T'] * 1e3 / K(b['G'], d, 0, b['L']), 1, 900); return [d1, g, tu4(d2), d2, dai4(lambda d: min(b['τallow'] - b['T'] * 1e3 * d / 2 / tu4(d), (g - b['T'] * 1e3 / K(b['G'], d, 0, b['L'])) * 1e4), 1, 900)]
    if q == 'c4-d3-3':
        vq = lambda p: p * 1e3 * 60 / b['n'] / (2 * math.pi); dc = b['PA'] + b['PC'] + b['PD']; T = [vq(b['PA']), vq(dc) - vq(b['PA']), vq(dc) - vq(b['PA']) - vq(b['PC'])]; return [math.radians(6 * b['n']), *T, max(tt(b['d'], t) for t in T)]
    if q == 'c4-d3-4':
        T = dai4(lambda T: vanh4(b['do'], b['di'], T, 1500) - b['τallow'], 1, 1e8) / 1e3; n = dai4(lambda n: T - b['P'] * 1e3 * 60 / n / (2 * math.pi), 1, 1e5); return [tu4(b['do'], b['di']), T, math.radians(6 * n), n]
    if q == 'c4-d4-2':
        D = b['MB'] + b['MC'] - b['MA']; v = [-b['MA'], b['MB'], b['MC'], -D]; T = [sum(v[k:]) for k in (1, 2, 3)]; g = sum(t * 1e3 / K(b['G'], b['d'], 0, b[f'L{i+1}']) for i, t in enumerate(T)); return [*T, tu4(b['d']), abs(g), abs(math.degrees(g))]
    if q == 'c4-d4-3':
        # góc quay của C là tổng góc do từng mô men gây ra riêng
        k1, k2 = K(b['G1'], b['do'], b['di'], b['L1']), K(b['G2'], b['d'], 0, b['L2']); B, C = b['MB'] * 1e3, b['MC'] * 1e3; g = B / k1 + C * (1 / k1 + 1 / k2); return [(B + C) / 1e3, tu4(b['do'], b['di']), tu4(b['d']), (B + C) / k1, C / k2, math.degrees(g)]
    if q == 'c4-d4-4':
        u = (100 - b['p']) / 100; k1, k2 = K(b['G'], b['d'], 0, b['L1']), K(b['G'], b['d'], 0, b['L2']); return [math.radians(b['φ']), u, tu4(b['d']), dai4(lambda M: math.degrees(M / k1 + u * M / k2) - b['φ'], 1, 1e8) / 1e3]
    if q in ('c4-d5-2', 'c4-d5-4', 'c4-d5-5'):
        if q == 'c4-d5-4': k1, k2 = K(80, b['do'], b['di'], b['L1']), K(80, b['d'], 0, b['L2'])
        else: k1, k2 = K(b['G1'], b['d1'], 0, b['L1']), K(b['G2'], b['d2'], 0, b['L2'])
        if q == 'c4-d5-5':
            M1, M2 = (ben(b['d1'], b['τ1']) * (k1 + k2) / k1, ben(b['d2'], b['τ2']) * (k1 + k2) / k2); P = dai4(lambda P: max(vanh4(b['d1'], 0, 2 * P * b['a'] * 1e3 * k1 / (k1 + k2), 1500) / b['τ1'], vanh4(b['d2'], 0, 2 * P * b['a'] * 1e3 * k2 / (k1 + k2), 1500) / b['τ2']) - 1, .001, 1e3); return [k1 / k2, M1, M2, P]
        g = b['M'] * 1e3 / (k1 + k2); A, C = k1 * g / 1e3, k2 * g / 1e3
        return [k1 / k2, C, A, tt(b['d1'], A), tt(b['d2'], C)] if q == 'c4-d5-2' else [tu4(b['do'], b['di']), k1 / k2, C, A, tt(b['do'], A, b['di']), tt(b['d'], C)]
    if q == 'c4-d5-3':
        k1, k2, k3 = (K(80, b['d'], 0, b[f'L{i}']) for i in (1, 2, 3)); D = (k1 + k2) * (k2 + k3) - k2 * k2; B = (b['M1'] * (k2 + k3) + b['M2'] * k2) * 1e3 / D; C = (b['M2'] * (k1 + k2) + b['M1'] * k2) * 1e3 / D; T = [k1 * B / 1e3, k2 * (C - B) / 1e3, -k3 * C / 1e3]
        return [-T[2], T[0], abs(T[1]), max(tt(b['d'], t) for t in T)]
def dam5(L, P=(), w=(), mo=(), goi=None):
    """Giải dầm bằng cách chia nhỏ: tải phân bố thành nhiều lực nhỏ, phản lực lấy từ phần bên PHẢI hoặc quanh A, V và M tính từ bên phải mặt cắt (web tính từ bên trái)."""
    n = 6000; h = L / n; F = [(x, p) for x, p in P] + [((i + .5) * h, q * h) for a, c, q in w for i in range(n) if a < (i + .5) * h < c]
    if goi: a, c = goi; Rb = (sum(p * (x - a) for x, p in F) + sum(m for _, m in mo)) / (c - a); Ra = sum(p for _, p in F) - Rb; R = [(a, Ra), (c, Rb)]; Ma = 0
    else: R = [(0, sum(p for _, p in F))]; Ma = sum(p * x for x, p in F)
    V = lambda x: sum(p for u, p in F if u > x) - sum(r for u, r in R if u > x)
    M = lambda x: sum(r * (u - x) for u, r in R if u > x) - sum(p * (u - x) for u, p in F if u > x) - sum(m for u, m in mo if u > x)
    return R[0][1], (R[1][1] if goi else 0), Ma, V, M
def giai5(q, b):
    q = {'c5-do1': 'c5-1', 'c5-b1': 'c5-1', 'c5-b3': 'c5-1', 'c5-b5': 'c5-gop', 'c5-b7': 'c5-mo'}.get(q, q) + (':' + q if q in ('c5-b1', 'c5-b3') else ''); L = b.get('L'); e = 1e-6
    dinh = lambda M, L: max(M(L * i / 2000 + 1e-7) for i in range(2000))  # dò M lớn nhất trên cả dầm
    if q.startswith('c5-1'):
        A, B, _, V, M = dam5(L, [(b['a'], b['P'])], goi=(0, L)); r = [A, B, V(b['a'] + e), dinh(M, L)]; return r[:2] if q.endswith('b1') else [r[0], *r[2:]] if q.endswith('b3') else r
    if q == 'c5-b2': _, _, _, V, M = dam5(L, [(b['a'], b['P'])], goi=(0, L)); return [V(b['x']), M(b['x'])]
    if q == 'c5-hai': A, _, _, V, M = dam5(L, [(b['a'], b['P']), (b['c'], b['Q'])], goi=(0, L)); return [A, V((b['a'] + b['c']) / 2), M(b['a']), M(b['c']), dinh(M, L)]
    if q in ('c5-do2', 'c5-b4', 'c5-phan'):
        A, _, _, V, M = dam5(L, w=[(0, b.get('a', L), b['w'])], goi=(0, L)); x0 = next(L * i / 20000 for i in range(1, 20000) if V(L * i / 20000) <= 1e-9) if q != 'c5-b4' else 0
        return [A, V(b['x']), M(b['x'])] if q == 'c5-b4' else [A, x0, M(x0)] if q == 'c5-do2' else [L - b['a'] + b['a'] / 2, A, x0, M(x0)]
    if q == 'c5-gop': A, _, _, V, M = dam5(L, [(b['a'], b['P'])], [(0, L, b['w'])], goi=(0, L)); return [A, V(b['a'] - e), M(b['a']), V(b['a'] + e), dinh(M, L)]
    if q == 'c5-b6': A, _, Ma, V, M = dam5(L, [(b['a'], b['P']), (L, b['Q'])]); return [Ma, V(b['a'] / 2), M(b['a'])]
    if q == 'c5-tuong': A, _, Ma, V, M = dam5(L, [(L, b['P'])], [(0, L, b['w'])]); return [A, Ma, V(L - e), M(e)]
    if q == 'c5-chia': A, B, _, V, M = dam5(b['l'] + b['e'], [(b['a'], b['P']), (b['l'] + b['e'], b['Q'])], goi=(0, b['l'])); return [A, B, M(b['a']), M(b['l'])]
    if q == 'c5-mo': A, _, _, V, M = dam5(L, mo=[(b['a'], b['M'])], goi=(0, L)); return [A, M(b['a'] - e), M(b['a'] + e)]
    return giai5_moi(q, b)
def giai5_moi(q, b):
    # câu soạn thêm của chương 5: giải cả dầm bằng dam5 rồi đọc V, M ở hai phía, dò chỗ V đổi dấu, dò độ lớn lớn nhất của M trên cả dầm
    e = 1e-7; L = b.get('L') or b.get('c', 0) + b.get('l', 0) + b.get('e', 0) + b.get('d', 0); x0 = lambda V, a, c: dai4(lambda x: -V(x), a + e, c - e)
    do = lambda M, L: max(abs(M(min(L * i / 6000 + s, L))) for i in range(6001) for s in (-e, e) if 0 < L * i / 6000 + s < L)
    if q == 'c5-d1-3':  # lật gương: tường về bên trái, V đổi dấu, M giữ nguyên
        _, _, _, V, M = dam5(L, w=[(L - b['b'], L, b['w'])]); v, m = -V(b['e']), M(b['e']); return [-v, m / v, v, m]
    if q == 'c5-d1-4': A, _, _, V, M = dam5(L, [(L, b['P'])], [(b['a'], b['l'], b['w'])], goi=(0, b['l'])); return [A, V(b['a']) - V(b['x']), V(b['x']), M(b['x'])]
    if q == 'c5-d3-3':
        T = math.sqrt(b['T'] ** 2 - (b['T'] * math.cos(math.radians(b['α']))) ** 2); A, _, _, V, M = dam5(L, [(L, -T)], [(0, L, b['w'])]); x = x0(V, 0, L); return [T, M(e), A, x, M(x), do(M, L)]
    if q == 'c5-d3-4': A, _, _, V, M = dam5(L, [(L, b['W'])], [(0, L, b['w'])], mo=[(L, b['W'] * b['c'])]); return [-M(L - e), M(e), A, M(L - e)]
    if q == 'c5-d4-2': A, _, _, V, M = dam5(L, [(b['a'], b['P'])], [(b['l'], L, b['w'])], goi=(0, b['l'])); return [A, M(b['a']), M(b['l']), do(M, L)]
    if q == 'c5-d4-3': A, _, _, V, M = dam5(L, w=[(0, L, b['w'])], goi=(0, b['l'])); x = x0(V, 0, b['l']); return [A, x, M(x), M(b['l'])]
    if q == 'c5-d4-4': A, _, _, V, M = dam5(L, [(0, b['P1']), (L, b['P2'])], goi=(b['c'], b['c'] + b['l'])); return [A, V(b['c'] + b['l'] / 2), M(b['c']), M(b['c'] + b['l']), do(M, L)]
    if q == 'c5-d4-5': _, _, _, V, M = dam5(L, [(b['c'] + b['a'], b['P'])], [(0, b['c'], b['w'])], goi=(b['c'], L)); return [M(b['c']), M(b['c'] + b['a'])]
    if q == 'c5-d5-2': A, _, _, V, M = dam5(L, w=[(0, L, b['w'])], mo=[(0, b['M0'])], goi=(0, L)); return [A, M(e), x0(V, 0, L), do(M, L)]
    if q == 'c5-d5-3': A, _, _, V, M = dam5(L, [(b['a'], b['P'])], mo=[(b['b'], b['M0'])], goi=(0, L)); return [A, M(b['a']), M(b['b'] - e), M(b['b'] + e), do(M, L)]
    if q == 'c5-d5-4': A, _, _, V, M = dam5(L, [(b['a'], b['W'])], mo=[(b['a'], b['W'] * b['c'])], goi=(0, L)); return [M(b['a'] + e) - M(b['a'] - e), A, M(b['a'] - e), do(M, L)]
def cat6(mieng, M=0, n=6000):
    """Chia mặt cắt thành n lát mỏng rồi cộng dồn: trọng tâm, I, ứng suất hai mép. mieng: hàm bề rộng theo chiều cao, H"""
    be, H = mieng; h = H / n; ys = [(i + .5) * h for i in range(n)]; dA = [be(y) * h for y in ys]; g = sum(y * a for y, a in zip(ys, dA)) / sum(dA); I = sum((y - g) ** 2 * a for y, a in zip(ys, dA))
    return g, I, M * 1e6 * g / I, M * 1e6 * (H - g) / I, ys, dA
def truot6(mieng, V, y0):
    """Lực trượt trên mỗi mm tại mức y0: lấy hai mặt cắt cách nhau 1 mm, cộng lực pháp chênh nhau trên phần nằm phía dưới y0"""
    g, I, _, _, ys, dA = cat6(mieng); dM = V * 1e3 * 1; return abs(sum(dM * (y - g) / I * a for y, a in zip(ys, dA) if y < y0))
def cn6(b, h): return (lambda y: b), h
def T6(b): return (lambda y: b['w'] if y < b['h'] else b['B']), b['h'] + b['t']
def giai6(q, b):
    e = 1e-6; L = b.get('L'); dd = lambda M: max(abs(M(L * i / 2000 + 1e-7)) for i in range(2000))
    def dam():
        if q in ('c6-tuong', 'c6-b8'): return dam5(L, [(L, b['P'])])
        if q in ('c6-rai', 'c6-chon'): return dam5(L, w=[(0, L, b['w'])], goi=(0, L))
        return dam5(L, [(b.get('a', (L or 0) / 2), b['P'])], goi=(0, L))
    if q == 'c6-b1': y = abs(b['a'] - b['h'] / 2); return [y, b['s'] - (b['a'] / (b['h'] / 2)) * b['s']]  # giảm đều từ mép vào trục trung hòa
    if q == 'c6-b2': d, n = cat6(cn6(b['b'], b['h']))[1], cat6(cn6(b['h'], b['b']))[1]; return [d / 1e6, n / 1e6, d / n]
    if q in ('c6-do1', 'c6-b3', 'c6-tuong', 'c6-rai', 'c6-b5'):
        A, B, _, V, M = dam(); m = dd(M); Vm = max(abs(V(e)), abs(V(L - e))); s = cn6(b['b'], b['h']); g, I, du, tr, _, _ = cat6(s, m); t = truot6(s, Vm, b['h'] / 2) / b['b']
        return {'c6-do1': [A, m, I / 1e6, du], 'c6-b3': [A, m, I / 1e6, du], 'c6-tuong': [m, I / 1e6, tr, t], 'c6-rai': [m, I / 1e6, du, t], 'c6-b5': [Vm, t]}[q]
    if q in ('c6-do2', 'c6-b4'): g, I, du, tr, _, _ = cat6(T6(b), b['M']); return [g, I / 1e6, du, tr]
    if q == 'c6-chuT': A, _, _, _, M = dam(); m = dd(M); g, I, du, _, _, _ = cat6(T6(b), m); return [A, m, g, I / 1e6, du]
    if q == 'c6-hop': _, _, _, _, M = dam(); m = dd(M); _, I, du, _, _, _ = cat6(((lambda y: b['B'] if y < b['t'] or y > b['H'] - b['t'] else 2 * b['t']), b['H']), m); return [m, I / 1e6, du]
    if q == 'c6-b6': s = T6(b); g, I, *_ = cat6(s); qq = truot6(s, b['V'], b['h']); return [qq * I / b['V'] / 1e6, qq / b['w'], max(truot6(s, b['V'], b['h'] * i / 40) for i in range(20, 41)) / b['w']]  # dò τ lớn nhất trong bụng
    if q in ('c6-b7', 'c6-dinh'):
        V = b.get('V') or max(dam()[:2]); s = T6(b); qq = truot6(s, V, b['h']); I = cat6(s)[1]; Q = qq * I / (V * 1e3); sd = next(x / 50 for x in range(1, 10 ** 6) if qq * x / 50 >= b['F'] * 1e3)  # nới dần khoảng cách đinh
        return [Q / 1e3, qq, sd] if q == 'c6-b7' else [V, Q / 1e3, qq, sd]
    if q in ('c6-b8', 'c6-chon'):
        _, _, _, V, M = dam(); m = dd(M); us = lambda x: m * 1e6 * (b['k'] * x / 2) / (x * (b['k'] * x) ** 3 / 12); x = next(i / 100 for i in range(100, 10 ** 6) if us(i / 100) <= b['s'])  # tăng dần bề rộng tới khi đủ bền
        c = next(i for i in range(10, 5000, 10) if us(i) <= b['s']); t = truot6(cn6(c, b['k'] * c), abs(V(e)), b['k'] * c / 2) / c; assert t <= b['ta'], (q, b, t); return [m, m * 1e3 / b['s'], x, t]
    if q == 'c6-tai':
        P = 1000.; g, I, du, _, _, _ = cat6(cn6(b['b'], b['h']), dam5(L, [(L / 2, P)], goi=(0, L))[4](L / 2)); P *= b['s'] / du; return [I / g / 1e3, P / 2 * L / 2, P]  # thử một tải rồi nhân theo tỉ lệ
    return giai6_moi(q, b)
def giai6_moi(q, b):
    # câu soạn thêm của chương 6: nội lực lấy từ dam5, mặt cắt chia lát bằng cat6, ứng suất cắt lấy từ lực trượt giữa hai mặt cắt (truot6). Tải lớn nhất: đặt tải 1 kN rồi nhân theo tỉ lệ
    e = 1e-7; g_ = b.get; L = g_('L') or g_('l', 0) + g_('e', 0); do = lambda f, L: max(abs(f(min(L * i / 6000 + s, L))) for i in range(6001) for s in (-e, e) if 0 < L * i / 6000 + s < L)
    def chI(h, tf): return (lambda y: b['b'] if y < tf or y > h - tf else b['tw']), h
    def chT(): return (lambda y: b['tw'] if y < b['h'] else b['b']), b['h'] + b['tf']
    def hop(h, tn, td): return (lambda y: b['b'] if y < tn or y > h - tn else 2 * td), h
    def mot(P): return dam5(L, [(b['a'], P)], goi=(0, L))
    if q == 'c6-d1-5': A, _, _, V, M = dam5(L, [(L, b['P'])], [(0, b['l'], b['w'])], goi=(0, b['l'])); m = do(M, L); _, I, du, *_ = cat6(chI(b['h'], b['tf']), m); return [A, max(M(b['l'] * i / 6000) for i in range(6000)), M(b['l']), m, I / 1e6, du]
    if q == 'c6-d2-3': _, _, _, V, M = dam5(L, w=[(0, L, b['w'])]); m = do(M, L); g, I, du, tr, *_ = cat6(((lambda y: 2 * b['tw'] if y < b['h'] else b['b']), b['h'] + b['tf']), m); return [m, g, I / 1e6, tr, du]
    if q == 'c6-d2-4': _, _, _, V, M = dam5(L, [(b['a'], b['P']), (L, b['Q'])], goi=(0, b['l'])); D, B = M(b['a']), M(b['l']); g, I, d1, t1, *_ = cat6(chT(), D); d2, t2 = cat6(chT(), B)[2:4]; return [D, B, g, I / 1e6, d1, -t2, max(d1, -t2)]
    if q == 'c6-d3-3': A, _, _, V, M = dam5(L, [(b['a'], b['P'])], [(b['l'], L, b['w'])], goi=(0, b['l'])); v = abs(V((b['a'] + b['l']) / 2)); s = cn6(b['b'], b['h']); t = lambda y: truot6(s, v, y) / b['b']; return [A, v, cat6(s)[1] / 1e6, t(b['h'] - b['y1']), t(b['h'] / 2), t(b['y2'])]
    if q == 'c6-d3-4': A = dam5(L, [(L, b['P'])], [(0, L, b['w'])])[0]; s = chI(b['h'], b['tf']); I = cat6(s)[1]; a, c = (truot6(s, A, y) for y in (b['h'] - b['tf'], b['h'] / 2)); return [A, I / 1e6, a * I / A / 1e6, a / b['b'], a / b['tw'], c * I / A / 1e6, c / b['tw']]
    if q == 'c6-d3-5': A = dam5(L, w=[(0, L, b['w'])], goi=(0, L))[0]; s = hop(b['h'], b['t'], b['t']); I = cat6(s)[1]; c = truot6(s, A, b['h'] / 2); return [A, I / 1e6, c * I / A / 1e6, c / b['t'] / 2]
    if q == 'c6-d4-3': _, _, _, V, M = mot(b['P']); v = do(V, L); H = b['h'] + 2 * b['tf']; s = hop(H, b['tf'], b['tw']); I = cat6(s)[1]; c = truot6(s, v, H - b['tf']); return [v, I / 1e6, c * I / v / 1e6, c, next(x / 100 for x in range(1, 10 ** 6) if c * x / 100 / 2 >= b['F'] - 1e-6)]
    if q == 'c6-d4-4': _, _, _, V, M = dam5(L, [(L / 2, b['P'])], goi=(0, L)); v = do(V, L); s = cn6(b['b'], b['n'] * b['t']); I = cat6(s)[1]; c = truot6(s, v, (b['n'] - 1) * b['t']); return [v, I / 1e6, c * I / v / 1e6, c / b['b']]
    if q in ('c6-d5-3', 'c6-d5-4'):
        if q == 'c6-d5-3': A, _, _, V, M = mot(b['P']); m, v = do(M, L), do(V, L); u = lambda h: m * 1e6 * (h / 2) / (b['b'] * h ** 3 / 12); t = lambda h: v * 1e3 * (b['b'] * h / 2 * h / 4) / (b['b'] * h ** 3 / 12) / b['b']
        else: A, _, _, V, M = dam5(L, [(b['a'], b['P']), (L, b['Q'])], goi=(0, b['l'])); m, v = do(M, L), do(V, L); u = lambda d: m * (d / 2) / (math.pi * (d / 2) ** 4 / 4); t = lambda d: v * (2 * (d / 2) ** 3 / 3) / (math.pi * (d / 2) ** 4 / 4) / d
        x, y = dai4(lambda z: b['cp'] - u(z), 2, 2000), dai4(lambda z: b['ta'] - t(z), 2, 2000); return [v, m, x, y, max(x, y)] if q == 'c6-d5-3' else [M(b['a']) / 1e3, M(b['l']) / 1e3, x, v, y, max(x, y)]
    _, _, _, V, M = mot(1.0); m, v = do(M, L), do(V, L)
    if q == 'c6-d6-2': s = cn6(b['b'], b['h']); x, y = b['cp'] / cat6(s, m)[2], b['ta'] / (truot6(s, v, b['h'] / 2) / b['b']); return [m, v, x, y, min(x, y)]
    if q == 'c6-d6-3': g, I, du, tr, *_ = cat6(((lambda y: b['b'] if y < b['tf'] else b['tw']), b['h'] + b['tf']), m); x, y = b['sk'] / du, b['sn'] / tr; return [g, I / 1e6, x * m, y * m, min(x, y)]
    if q == 'c6-d6-4': H = b['h'] + 2 * b['tf']; s = chI(H, b['tf']); _, I, du, *_ = cat6(s, m); x, y, z = b['cp'] / du, b['ta'] / (truot6(s, v, H / 2) / b['tw']), b['F'] / (truot6(s, v, H - b['tf']) * b['s']); return [m, v, I / 1e6, x, y, z, min(x, y, z)]
def dam8(L, P=(), w=0, giu=(), them=()):
    """Độ võng bằng phần tử hữu hạn (ma trận độ cứng), web thì tích phân M. Trả về EIv, EIθ tại các nút và phản lực tại chỗ giữ. giu: [(x, 0 giữ v | 1 giữ θ)]"""
    X = sorted({0, L, *(p[0] for p in P), *(g[0] for g in giu), *them}); n = 2 * len(X); K = [[0.0] * n for _ in range(n)]; F = [0.0] * n
    for i in range(len(X) - 1):
        l = X[i + 1] - X[i]; k = [[12, 6 * l, -12, 6 * l], [6 * l, 4 * l * l, -6 * l, 2 * l * l], [-12, -6 * l, 12, -6 * l], [6 * l, 2 * l * l, -6 * l, 4 * l * l]]
        for a in range(4):
            F[2 * i + a] -= w * [l / 2, l * l / 12, l / 2, -l * l / 12][a]
            for c in range(4): K[2 * i + a][2 * i + c] += k[a][c] / l ** 3
    for x, p in P: F[2 * X.index(x)] -= p
    A = [r[:] + [f] for r, f in zip(K, F)]
    for x, j in giu: d = 2 * X.index(x) + j; A[d] = [float(m == d) for m in range(n)] + [0.0]
    for i in range(n):
        m = max(range(i, n), key=lambda r: abs(A[r][i])); A[i], A[m] = A[m], A[i]
        for r in range(n):
            if r != i and A[r][i]: t = A[r][i] / A[i][i]; A[r] = [u - t * v for u, v in zip(A[r], A[i])]
    u = [A[i][n] / A[i][i] for i in range(n)]; R = [sum(K[i][j] * u[j] for j in range(n)) - F[i] for i in range(n)]
    return (lambda x: u[2 * X.index(x)]), (lambda x: u[2 * X.index(x) + 1]), (lambda x, j=0: R[2 * X.index(x) + j])
def nghieng7(sx, sy, txy, t):
    # chương 7: nhân ma trận ứng suất với pháp tuyến của mặt cắt, rồi chiếu lên pháp tuyến và lên phương dọc mặt cắt. Trục y hướng lên, t ngược chiều kim đồng hồ
    n = (math.cos(math.radians(t)), math.sin(math.radians(t))); T = (sx * n[0] + txy * n[1], txy * n[0] + sy * n[1]); return T[0] * n[0] + T[1] * n[1], T[0] * n[1] - T[1] * n[0]  # τ dương khi làm phần được giữ lại quay xuôi chiều kim đồng hồ
def giai7(q, b):
    P = math.pi
    if q == 'c7-b1': S = b['F'] / b['A'] * 1e3; s, t = nghieng7(S, 0, 0, b['t']); assert t > 0; return [S, s, t]
    if q == 'c7-b2':
        # ứng suất cắt lớn nhất dò trên mọi mặt cắt, lực lớn nhất dò bằng chia đôi
        lon = lambda F: max(nghieng7(F * 1e3 / b['A'], 0, 0, i / 10)[1] for i in range(0, 901)); a, c = 0, 1000
        for _ in range(40): m = (a + c) / 2; a, c = (m, c) if lon(m) < b['g'] else (a, m)
        assert lon(b['F']) < b['g']; return [b['F'] / b['A'] * 1e3, lon(b['F']), a]
    if q == 'c7-b4': r = b['d'] / 2; n = 2000; tp = sum(2 * P * ((i + .5) * r / n) ** 3 for i in range(n)) * r / n; return [b['N'] * 1e3 / r2(b['d']), b['T'] * 1e3 * r / tp]  # J cộng từng vành
    if 'x' in b and 't' in b:
        # dò mọi mặt cắt của ô vuông: ứng suất chính là số lớn nhất và nhỏ nhất, góc là chỗ hết ứng suất cắt
        D = [(i / 200, *nghieng7(b['x'], b['y'], b['t'], i / 200)) for i in range(-18000, 18000)]; c1 = max(D, key=lambda p: p[1]); s2 = min(p[1] for p in D); s1 = c1[1]; m, r = (s1 + s2) / 2, (s1 - s2) / 2
        if q == 'c7-b5': return [m, abs(b['x'] - m), r]
        if q == 'c7-b6': return [r, s1, s2, c1[0]]
        if q == 'c7-do1': return [m, abs(b['x'] - m), r, s1, s2]
        if q == 'c7-fs': assert s2 < 0 < s1; return [r, s1, s2, 2 * r, b['Y'] / (2 * r)]  # đường kính, vì hai ứng suất chính trái dấu
        if q == 'c7-gang': return [r, s1, b['u'] / s1]
    if q == 'c7-b7':
        # von Mises từ công thức ba ứng suất chính, Tresca từ hiệu lớn nhất trong ba hiệu
        S = [b['s1'], b['s2'], 0]; tr = max(S) - min(S); vm = math.sqrt(sum((S[i] - S[i - 1]) ** 2 for i in range(3)) / 2); return [tr, b['Y'] / tr, vm, b['Y'] / vm]
    if q in ('c7-b8', 'c7-do2', 'c7-tai'):
        # I chia dải, J chia vành, rồi dò vòng tròn Mohr của điểm ở mép trên
        r = b['d'] / 2; n = 4000; I = sum(2 * math.sqrt(r * r - y * y) * y * y for y in [-r + (i + .5) * 2 * r / n for i in range(n)]) * 2 * r / n; Jz = sum(2 * P * ((i + .5) * r / n) ** 3 for i in range(n)) * r / n
        M, T = b.get('M') or b['P'] * b['L'], b.get('T') or b['P'] * b['r']; sg, ta = M * 1e3 * r / I, T * 1e3 * r / Jz; D = [nghieng7(sg, 0, ta, i / 50)[0] for i in range(9000)]; tdg = max(D) - min(D)
        if q == 'c7-do2': return [sg, ta, tdg]
        return [M, T, sg, ta, tdg, b['Y'] / tdg] if q == 'c7-b8' else [M, T, tdg, b['Y'] / tdg, b['P'] * (b['Y'] / b['n']) / tdg]
    if q == 'c7-tho': k = nghieng7(1, 0, 0, b['t'])[1]; return [b['g'] / k, b['g'] / k * b['A'] / 1e3]
    if q == 'c7-nen': S = -b['F'] * 1e3 / b['a'] / b['a']; x = nghieng7(S, 0, 0, b['t']); return [S, x[0], abs(x[1])]
    if q == 'c7-xoan': r = b['d'] / 2; n = 4000; ta = b['T'] * 1e3 * r / (sum(2 * P * ((i + .5) * r / n) ** 3 for i in range(n)) * r / n); s1 = max(nghieng7(0, 0, ta, i / 50)[0] for i in range(9000)); return [ta, s1, b['u'] / s1]
    if q == 'c7-b3':
        # tâm và bán kính dò từ rất nhiều mặt cắt, góc đo quanh tâm
        P = [nghieng7(b['S'], 0, 0, i / 10) for i in range(1800)]; tam = (max(p[0] for p in P) + min(p[0] for p in P)) / 2; s, t = nghieng7(b['S'], 0, 0, b['t']); return [max(p[1] for p in P), math.degrees(math.atan2(t, s - tam)), s, t]
    return giai7_moi(q, b)
def giai7_moi(q, b):
    # câu soạn thêm của chương 7: nội lực lấy từ dam5, mặt cắt dầm chia lát (cat6, truot6), mặt cắt tròn chia vành, ứng suất trên mặt nghiêng nhân ma trận (nghieng7), ứng suất chính lấy từ trị riêng
    g_ = b.get; e = 1e-7; deg = math.degrees
    def rieng(x, y, t): u = x + y; w = x * y - t * t; k = math.sqrt(u * u - 4 * w); return (u + k) / 2, (u - k) / 2  # nghiệm của phương trình đặc trưng
    def vanh(do, di=0, mu=2, n=4000): h = (do - di) / 2 / n; return sum(2 * math.pi * (di / 2 + (i + .5) * h) ** (mu + 1) * h for i in range(n))
    if q == 'c7-d1-5':
        # phản lực ở A khử bằng hai phương trình: thử lực thanh chống rồi dò cho hết mô men quanh A
        C = (b['c'], 0); D = (0, -b['c'] * math.tan(math.radians(b['α']))); l = math.dist(C, D); u = ((C[0] - D[0]) / l, (C[1] - D[1]) / l); N = dai4(lambda n: n * (C[0] * u[1] - C[1] * u[0]) - b['P'] * b['L'], 0, 1e4); S = -N * 1e3 / b['a'] ** 2; x = nghieng7(S, 0, 0, b['β'] - 90); return [N, S, 90 - b['β'], x[0], abs(x[1])]
    if q == 'c7-d2-2':
        s1, s2 = rieng(b['p'], -b['q'], -b['t']); return [(s1 + s2) / 2, (s1 - s2) / 2, s1, s2, deg(math.atan((s1 - b['p']) / -b['t']))]  # phương của trị riêng s1
    if q == 'c7-d2-3': t = dai4(lambda t: rieng(b['σx'], b['σy'], t)[0] - b['cp'], 0, 1e3); s1, s2 = rieng(b['σx'], b['σy'], t); m = (s1 + s2) / 2; return [m, s1 - m, b['σx'] - m, t]
    if q == 'c7-d2-4': s1, s2 = rieng(0, -b['q'], b['t']); return [(s1 + s2) / 2, (s1 - s2) / 2, s1, s2]
    if q == 'c7-d3-1': x = nghieng7(b['σx'], b['σy'], 0, 90 - b['β']); return [(b['σx'] + b['σy']) / 2, 90 - b['β'], x[0], abs(x[1])]
    if q == 'c7-d3-2': s1, s2 = rieng(b['σx'], 0, b['τxy']); x = nghieng7(b['σx'], 0, b['τxy'], b['θ']); return [(s1 - s2) / 2, 2 * deg(math.atan2(s1 - b['σx'], b['τxy'])), x[0], abs(x[1])]
    if q in ('c7-d3-3', 'c7-d4-1', 'c7-d4-2', 'c7-d4-4'):
        # nội lực tại mặt cắt qua K, rồi σ theo tỉ lệ từ mép, τ từ lực trượt
        if q == 'c7-d3-3': V, M = dam5(b['L'], [(b['a'], b['P'])], goi=(0, b['L']))[3:]; V, M = V(b['x'] + e), M(b['x']); s, kep = cn6(b['b'], b['h']), 1
        if q == 'c7-d4-1': L = b['L'] / 1e3; V, M = dam5(L, [(L, b['P'])], [(0, L, b['w'])])[3:]; V, M = V(e), M(0); s, kep = cn6(b['b'], b['h']), -1
        if q == 'c7-d4-2': V, M = dam5(b['L'], [(b['a'], b['P'])], goi=(0, b['L']))[3:]; V, M = V(b['a'] - e), M(b['a']); s, kep = ((lambda y: b['b'] if y < b['tf'] or y > b['h'] - b['tf'] else b['tw']), b['h']), 1
        if q == 'c7-d4-4': L = b['l'] + b['e']; V, M = dam5(L, [(b['a'], b['P']), (L, b['Q'])], [(b['l'], L, b['w'])], goi=(0, b['l']))[3:]; V, M = V(b['l'] + e), M(b['l']); s, kep = cn6(b['b'], b['h']), -1
        assert M * kep > 0; yk = b['tf'] if q == 'c7-d4-2' else b['yK']; M, V = abs(M), abs(V); du = cat6(s, M)[2]; sg = du * (1 - 2 * yk / b['h']); ta = truot6(s, V, yk) / b.get('tw', b['b']); s1, s2 = rieng(sg, 0, ta); R = (s1 - s2) / 2
        if q == 'c7-d3-3': x = nghieng7(sg, 0, -ta, b['β'] - 90); return [M, sg, ta, R, deg(math.atan2(ta, sg / 2)), x[0], abs(x[1])]  # dầm: V dương thì τ trên mặt bên phải hướng xuống
        return [M, sg, ta, R, s1] + ([] if q == 'c7-d4-2' else [s2])
    if q in ('c7-d3-4', 'c7-d4-3'):
        sg = b['N'] * 1e3 / vanh(b['do'], b['di'], 0); ta = b['T'] * 1e3 * b['do'] / 2 / vanh(b['do'], b['di'])
        if q == 'c7-d4-3': s1, s2 = rieng(0, -sg, ta); return [-sg, ta, (s1 - s2) / 2, s1, s2]
        s1, s2 = rieng(sg, 0, ta); x = nghieng7(sg, 0, ta, b['β'] - 90); return [sg, ta, (s1 - s2) / 2, 2 * deg(math.atan2(s1 - sg, ta)), x[0], abs(x[1])]
    if q == 'c7-d5-5': x, y = b['Fx'] / (b['b'] * b['t']) * 1e3, b['Fy'] / (b['a'] * b['t']) * 1e3; S = [x, y, 0]; tr = max(S) - min(S); vm = math.sqrt(sum((S[i] - S[i - 1]) ** 2 for i in range(3)) / 2); return [x, y, tr, b['Y'] / tr, vm, b['Y'] / vm]
    if q == 'c7-d6-3': L = b['L'] / 1e3; M = dam5(L, [(b['a'] / 1e3, b['F1'] + b['F2'])], goi=(0, L))[4](b['a'] / 1e3); T = b['F1'] * b['r'] / 1e3 - b['F2'] * b['r'] / 1e3
    if q == 'c7-d6-4': M, T = b['F'] * b['L'] / 1e3 + b['F'] * b['e'] / 1e3, b['F'] * b['r'] / 1e3
    def ung(d): J = vanh(d); return M * 1e3 * d / 2 / (J / 2), T * 1e3 * d / 2 / J
    if q == 'c7-d6-3': sg, ta = ung(b['d']); s1, s2 = rieng(sg, 0, ta); vm = math.sqrt(((s1 - s2) ** 2 + s1 ** 2 + s2 ** 2) / 2); return [M, T, sg, ta, vm, b['Y'] / vm]
    if q == 'c7-d6-4':
        cp = b['Y'] / b['FS']
        def tre(d): a = rieng(ung(d)[0], 0, ung(d)[1]); return a[0] - a[1]
        return [M, T, cp, dai4(lambda d: cp - tre(d), 2, 300)]
def giai8(q, b):
    q = {'c8-do1': 'c8-b3', 'c8-do2': 'c8-b4'}.get(q, q); L = b.get('L'); goi = [(0, 0), (L, 0)]; ng = [(0, 0), (0, 1)]; EI = b.get('EI')
    if 'h' in b: n = 20000; dy = b['h'] / n; In = 2 * sum(b['b'] * dy * ((i + .5) * dy) ** 2 for i in range(n // 2)); EI = b['E'] * 1e9 * In * 1e-12 / 1e3  # I: cộng từng lớp mỏng
    if q == 'c8-b1':  # đi dọc CB từng mm
        v = -b['v']
        for _ in range(int(b['l'] * 1000)): v += -b['t'] / 1000
        return [-b['t'] / 1000, v]
    if q == 'c8-b2': return [In / 1e6, EI, 1 / (b['M'] / EI)]
    if q == 'c8-b3': v, t, R = dam8(L, [(L, b['P'])], giu=ng); return [-R(0, 1), t(L) / EI, v(L) / EI * 1e3]
    if q == 'c8-b4': v, t, R = dam8(L, w=b['w'], giu=goi, them=[L / 2]); return [R(0), t(0), t(0) / EI, v(L / 2) / EI * 1e3]
    if q in ('c8-b5', 'c8-tai'):
        v, t, R = dam8(L, [(b['a'], b['P'])], giu=goi); r = [R(0), t(0)]
        if q == 'c8-b5': return r + [v(b['a']) / EI * 1e3]
        lo, hi = 0.01, b['a'] - .001
        for _ in range(50): m = (lo + hi) / 2; lo, hi = (m, hi) if dam8(L, [(b['a'], b['P'])], giu=goi, them=[m])[1](m) < 0 else (lo, m)
        return r + [lo, dam8(L, [(b['a'], b['P'])], giu=goi, them=[lo])[0](lo) / EI * 1e3]
    if q == 'c8-b6': f = lambda P, w: -dam8(L, P, w, ng)[0](L) / EI * 1e3; return [f([], b['w']), f([(L, b['P'])], 0), f([(L, b['P'])], b['w'])]
    if q == 'c8-ghep': v, t, R = dam8(L, [(b['a'], b['P'])], giu=ng); return [t(b['a']) / EI, v(b['a']) / EI * 1e3, v(L) / EI * 1e3]
    if q == 'c8-chong': f = lambda P, w: -dam8(L, P, w, goi, [L / 2])[0](L / 2) / EI * 1e3; return [In / 1e6, EI, f([], b['w']), f([(L / 2, b['P'])], 0), f([(L / 2, b['P'])], b['w'])]
    if q == 'c8-treo':
        # tổng độ võng kiểm bằng năng lượng: P·v = N²l/(EA) + P²L³/(48EI)
        v, t, R = dam8(L, [(L / 2, b['P'])], giu=goi); N = R(L); d = N * 1e3 / b['A'] / 2e5 * b['l'] * 1e3; u = -v(L / 2) / EI * 1e3
        tong = (N * d + b['P'] * u) / b['P']; return [N, d, tong - u, u, tong]
    if q == 'c8-b7': v, t, R = dam8(L, w=b['w'], giu=ng + [(L, 0)]); return [R(L), R(0), R(0, 1)]
    if q == 'c8-giua': v, t, R = dam8(L, w=b['w'], giu=goi + [(L / 2, 0)]); return [R(L / 2), R(0), R(0) * L / 2 - b['w'] * (L / 2) ** 2 / 2]
    return giai8_moi(q, b)
def giai8_moi(q, b):
    # câu soạn thêm của chương 8: cộng dồn độ cong từng lát rồi chỉnh hai hằng số theo chỗ giữ (web tích phân ra công thức), dầm siêu tĩnh giải bằng phần tử hữu hạn dam8
    L = b.get('L'); EI = b.get('EI'); e = 1e-9
    if 'h' in b: n = 20000; dy = b['h'] / n; In = 2 * sum(b['b'] * dy * ((i + .5) * dy) ** 2 for i in range(n // 2)) / 1e6; EI = b['E'] * In
    def cong(M, L, giu, n=6000):
        # giu: [x] là gắn chặt tại x, [x1, x2] là hai gối. Trả về EIv, EIθ
        h = L / n; t = z = 0; Z = [0]; T = [0]
        for i in range(n): k = M((i + .5) * h); z += t * h + k * h * h / 2; t += k * h; Z.append(z); T.append(t)
        v = lambda x: (lambda u: Z[int(u)] + (Z[min(n, int(u) + 1)] - Z[int(u)]) * (u - int(u)))(min(n, x / h)); g = lambda x: (lambda u: T[int(u)] + (T[min(n, int(u) + 1)] - T[int(u)]) * (u - int(u)))(min(n, x / h))
        c1 = -g(giu[0]) if len(giu) == 1 else -(v(giu[1]) - v(giu[0])) / (giu[1] - giu[0]); c2 = -v(giu[0]) - c1 * giu[0]
        return (lambda x: v(x) + c1 * x + c2), (lambda x: g(x) + c1)
    if q == 'c8-d1-2':
        A, _, _, V, M = dam5(L, [(b['a'], b['P']), (L - b['a'], b['P'])], goi=(0, L)); v = cong(M, L, [0, L])[0]; d = L / 20; return [A, M(L / 2), In, EI, EI / ((v(L / 2 + d) - 2 * v(L / 2) + v(L / 2 - d)) / d ** 2)]  # độ cong đo từ đường võng
    if q == 'c8-d1-3':
        # ứng suất lấy từ biến dạng: mặt ngoài dài hơn trục trung hòa
        R = b['D'] / 2; r = (R + R + b['t']) / 2; s = b['E'] * 1e3 * ((R + b['t']) / r - 1); n = 2000; y = [(-.5 + (i + .5) / n) * b['t'] for i in range(n)]; return [r, sum(b['b'] * b['t'] / n * u * u for u in y), sum(s * u / (b['t'] / 2) * u * b['b'] * b['t'] / n for u in y) / 1e3, s]
    if q == 'c8-d2-2': v, t, R = dam8(L, w=b['w'], giu=[(0, 0), (0, 1)]); return [R(0), -R(0, 1), EI, t(L) / EI, v(L) / EI * 1e3]
    if q == 'c8-d2-3': M = lambda x: b['P'] * (L - x) - b['M0']; v, t = cong(M, L, [0]); return [M(0), t(L) / EI, v(L) / EI * 1e3]
    if q == 'c8-d2-4': v, t, R = dam8(L, [(0, b['P'])], b['w'], [(L, 0), (L, 1)]); return [R(L, 1), t(0), v(0), t(0) / EI, v(0) / EI * 1e3]
    if q == 'c8-d3-4': v, t, R = dam8(L, [(b['a'], b['P1']), (b['b'], b['P2'])], giu=[(0, 0), (L, 0)], them=[L / 2]); return [R(0), t(0), v(L / 2) / EI * 1e3]
    if q == 'c8-d4-1': L = b['l'] + b['e']; A, _, _, V, M = dam5(L, [(b['a'], b['P'])], [(b['l'], L, b['w'])], goi=(0, b['l'])); v, t = cong(M, L, [0, b['l']]); return [A, V(b['l'] + e) - V(b['l'] - e), t(0), v(b['l'] + b['e'] / 2) / EI * 1e3]
    if q == 'c8-d4-2':
        L = b['l'] + b['e']; v, t, R = dam8(L, [(L, b['P'])], giu=[(0, 0), (b['l'], 0)]); f = lambda x: dam8(L, [(L, b['P'])], giu=[(0, 0), (b['l'], 0)], them=[x]); lo, hi = .01, b['l'] - .01
        for _ in range(50): m = (lo + hi) / 2; lo, hi = (m, hi) if f(m)[1](m) > 0 else (lo, m)
        return [R(0), t(0), lo, f(lo)[0](lo) / EI * 1e3, v(L) / EI * 1e3]
    if q == 'c8-d4-3': L = b['l'] + b['e']; v, t, R = dam8(L, [(b['a'], b['P'])], giu=[(0, 0), (b['l'], 0)]); return [R(0), t(0), t(b['l']) / EI, v(L) / EI * 1e3]
    if q == 'c8-d4-4': L = b['c'] + b['l']; v, t, R = dam8(L, [(0, b['P'])], giu=[(b['c'], 0), (L, 0)]); return [R(b['c']), t(0), v(0), v(0) / EI * 1e3]
    if q == 'c8-d4-5':
        L = b['l'] + b['e']; f = lambda w: dam8(L, w=w, giu=[(0, 0), (b['l'], 0)]); v, t, R = f(1); return [R(0), t(0), v(L), EI, dai4(lambda w: -f(w)[0](L) / EI * 1e3 - b['Δ'], 0, 100)]
    if q == 'c8-d5-5': f = lambda w, T: dam8(L, [(L, -T)], w, [(0, 0), (0, 1)])[0](L) / EI * 1e3; return [EI, -f(b['w'], 0), f(0, b['T']), f(b['w'], b['T'])]
    if q == 'c8-d6-3':
        P = [(b['a'], b['P'])]; v, t, R = dam8(L, P, giu=[(0, 0), (0, 1), (L, 0)]); M = lambda x: -R(0, 1) + R(0) * x - b['P'] * max(0, x - b['a']); return [-dam8(L, P, giu=[(0, 0), (0, 1)])[0](L), R(L), R(0, 1), M(b['a']), max(abs(M(L * i / 6000)) for i in range(6001))]
    if q == 'c8-d6-4':
        f = lambda B: -dam8(L, [(L, -B)], b['w'], [(0, 0), (0, 1)])[0](L) / EI * 1e3; B = dai4(lambda B: b['Δ'] - f(B), 0, 1e3); assert f(0) > b['Δ']; return [f(0), f(0) - f(B), B, dam8(L, [(L, -B)], b['w'], [(0, 0), (0, 1)])[2](0, 1)]
def cung9(nut, thanh, giu, P, A):
    """Giàn giải bằng ma trận độ cứng (web cân bằng nút rồi lấy đạo hàm). Trả về lực dọc kN và độ dời mm."""
    N = list(nut); n = 2 * len(N); K = [[0] * n for _ in range(n)]; f = [0] * n
    for t in thanh:
        (x, y), (u, v) = nut[t[0]], nut[t[1]]; L = math.hypot(u - x, v - y); k = 200 * (A[t] if isinstance(A, dict) else A) / (L * 1e3); g = [(2 * N.index(t[0]), (x - u) / L), (2 * N.index(t[0]) + 1, (y - v) / L), (2 * N.index(t[1]), (u - x) / L), (2 * N.index(t[1]) + 1, (v - y) / L)]
        for i, a in g:
            for j, b in g: K[i][j] += k * a * b
    for c, (a, b) in P.items(): f[2 * N.index(c)] += a; f[2 * N.index(c) + 1] += b
    for c, tr in giu:
        i = 2 * N.index(c) + tr; K[i] = [0] * n; K[i][i] = 1; f[i] = 0
    for i in range(n):  # khử Gauss
        m = max(range(i, n), key=lambda r: abs(K[r][i])); K[i], K[m], f[i], f[m] = K[m], K[i], f[m], f[i]
        for r in range(n):
            if r != i:
                q = K[r][i] / K[i][i]; K[r] = [a - q * b for a, b in zip(K[r], K[i])]; f[r] -= q * f[i]
    u = [f[i] / K[i][i] for i in range(n)]; d = {c: (u[2 * i], u[2 * i + 1]) for i, c in enumerate(N)}; luc = {}
    for t in thanh:
        (x, y), (p, q) = nut[t[0]], nut[t[1]]; L = math.hypot(p - x, q - y); luc[t] = 200 * (A[t] if isinstance(A, dict) else A) / (L * 1e3) * ((d[t[1]][0] - d[t[0]][0]) * (p - x) + (d[t[1]][1] - d[t[0]][1]) * (q - y)) / L
    return luc, d
def tam9(b, F=0, P=None): return cung9({'A': (0, 0), 'B': (2 * b['s'], 0), 'C': (b['s'], b['h']), 'D': (b['s'], 0)}, ['AC', 'CB', 'AD', 'DB', 'CD'], [('A', 0), ('A', 1), ('B', 1)], {'D': (0, -(b['P'] if P is None else P)), 'C': (0, -F)}, b.get('A', 1000))
def tuong9(b): return cung9({'A': (0, b['h']), 'B': (0, 0), 'C': (b['s'], b['h']), 'D': (b['s'], 0)}, ['AC', 'BC', 'BD', 'CD'], [('A', 0), ('A', 1), ('B', 0), ('B', 1)], {'D': (0, -b['P']), 'C': (0, -b.get('F', 0))}, b['A'])
def vong9(M, L, EI, goi=None, n=4000):
    """Độ hạ (m) và góc xoay của dầm, cộng dồn độ cong hai lần từ đầu trái. goi: vị trí hai gối, không có thì gắn tường ở x = 0."""
    h = L / n; t = z = 0; Z = [0]; T = [0]
    for i in range(n): k = M((i + .5) * h) / EI; z += t * h + k * h * h / 2; t += k * h; Z.append(z); T.append(t)
    c = -(Z[round(goi[1] / h)] / goi[1]) if goi else 0
    return (lambda x: -(Z[round(x / h)] + c * x)), (lambda x: -(T[round(x / h)] + c))
def giai9_moi(q, b):
    # câu soạn thêm của chương 9: giàn giải bằng ma trận độ cứng, đạo hàm lấy bằng cách tăng lực thêm 1 kN rồi trừ (web cân bằng nút và lấy đạo hàm chữ). Dầm cộng dồn độ cong từng lát
    s, h, H, F, P, A, a = (b.get(k) for k in ('s', 'h', 'H', 'F', 'P', 'A', 'a')); co = lambda *c: [(c[0], 0), (c[0], 1), *[(x, i) for x in c[1:] for i in (0, 1)]]
    if q in ('c9-d1-2', 'c9-d4-3'):
        nut = {'A': (0, 0), 'B': (2 * s, 0), 'C': (0, h), 'D': (s, h), 'E': (0, H)}; T = ['AB', 'AC', 'CE', 'CD', 'AD', 'DB', 'DE']; giu = co('A') + [('B', 1)]; l = math.hypot(s, h); g = lambda Q, A: cung9(nut, T, giu, {'E': (F, 0), 'D': (0, -Q)}, A)
        if q == 'c9-d1-2': n, _ = g(0, A); return [-n['DB'] * h / l, n['DB'], n['AB'], n['DE'], n['CE'], n['AD'], max(map(abs, n.values())) / A * 1e3]
        B = {t: (b['A2'] if t in ('CD', 'DE', 'DB') else b['A1']) * b['E'] / 200 for t in T}; n, d = g(0, B); m, _ = g(1, B); assert max(abs(n[t]) / B[t] for t in T) < .24 * 200 / b['E']
        return [-n['DB'] * h / l, n['DB'], n['AB'], n['AD'], m['DB'] - n['DB'], m['AB'] - n['AB'], n['AD'] * (m['AD'] - n['AD']) * l * 5 / B['AD'], -d['D'][1]]
    if q == 'c9-d1-3': n, _ = cung9({'A': (0, h), 'B': (0, 0), 'C': (a, 0), 'D': (a, h), 'E': (a + b['b'], 0)}, ['AD', 'BD', 'BC', 'CD', 'CE', 'DE'], co('A', 'B'), {'E': (0, -P), 'C': (0, -F)}, A); return [n['DE'], n['CE'], n['CD'], n['BD'], n['AD'], n['AD'] / A * 1e3, n['BD'] / A * 1e3]
    if q == 'c9-d1-4': n, _ = cung9({'A': (0, 0), 'C': (2 * a, 0), 'B': (4 * a, 0), 'D': (a, h), 'E': (3 * a, h)}, ['AC', 'CB', 'AD', 'DC', 'DE', 'CE', 'EB'], co('A') + [('B', 1)], {'D': (0, -b['P1']), 'E': (0, -b['P2'])}, 1000); return [-n['AD'] * h / math.hypot(a, h), n['AD'], n['AC'], n['DC'], n['DE']]
    if q == 'c9-d2-2': n, d = cung9({'A': (0, 0), 'B': (s, 0), 'C': (s, h), 'D': (0, H)}, ['CD', 'AD', 'AC', 'BC'], co('A', 'B'), {'D': (F, 0)}, A); assert max(map(abs, n.values())) / A < .24; return [n['CD'], n['AD'], n['AC'], n['BC'], F * d['D'][0] / 2, d['D'][0]]
    if q == 'c9-d2-3':
        K = {'AC': b['A1'], 'BC': b['A2'] * 70 / 200}; n, d = cung9({'A': (-a, h), 'B': (b['b'], h), 'C': (0, 0)}, list(K), co('A', 'B'), {'C': (0, -P)}, K); U = [n[t] ** 2 * L * 1e3 / (2 * 200 * K[t]) for t, L in (('AC', math.hypot(a, h)), ('BC', math.hypot(b['b'], h)))]; return [n['AC'], n['BC'], *U, -d['C'][1]]
    if q == 'c9-d2-4': n, d = cung9({'A': (0, h), 'B': (0, 0), 'C': (a, 0), 'D': (a, h), 'E': (a + b['b'], h)}, ['AD', 'DE', 'BC', 'AC', 'CD', 'CE'], co('A', 'B'), {'E': (0, -P)}, A); assert max(map(abs, n.values())) / A < .24; return [n['CE'], n['DE'], n['AC'], n['BC'], -P * d['E'][1] / 2, -d['E'][1]]
    if q == 'c9-d3-4':
        g = lambda P: cung9({'A': (0, 0), 'B': (s, 0), 'D': (0, H), 'E': (0, h), 'C': (s * (H - h) / H, h)}, ['DE', 'EA', 'EC', 'DC', 'CB', 'AC'], co('A', 'B'), {'D': (P, 0), 'E': (F, 0)}, A); n, d = g(P); m, _ = g(P + 1); assert max(map(abs, n.values())) / A < .24
        return [n['DC'], n['DE'], n['CB'], m['CB'] - n['CB'], m['DE'] - n['DE'], d['D'][0] * A / 5, d['D'][0]]
    if q == 'c9-d4-4':
        nut = {c: (i * s, 0) for i, c in enumerate('ABCDE')} | {c: (i * s, h) for i, c in enumerate('FGH', 1)}; g = lambda Q: cung9(nut, 'AB BC CD DE AF FG GH HE BF CG DH BG DG'.split(), co('A') + [('E', 1)], {'B': (0, -b['P1']), 'C': (0, -b['P2']), 'D': (0, -b['P1']), 'G': (0, -Q)}, A); n, d = g(0); m, _ = g(1); assert max(map(abs, n.values())) / A < .24
        return [-n['AF'] * h / math.hypot(s, h), n['AF'], n['BG'], n['BC'], m['AF'] - n['AF'], m['BC'] - n['BC'], -d['G'][1] * A / 5, -d['G'][1]]
    if q == 'c9-d4-5':
        g = lambda Q: cung9({'A': (0, h), 'B': (0, 0), 'C': (b['c'], b['k'])}, ['AC', 'BC', 'AB'], co('A') + [('B', 0)], {'C': (Q, -P)}, A); n, d = g(0); m, _ = g(1); assert max(map(abs, n.values())) / A < .24; T = ('AC', 'BC', 'AB'); return [*[n[t] for t in T], *[m[t] - n[t] for t in T], d['C'][0] * A / 5, d['C'][0]]
    L = b.get('L') or b['l'] + b['e']; N = round(L * 1e3)
    def dam(l, P=(), w=(), m0=0):  # dầm gối ở 0 và l, mô men ảo m0 xuôi chiều kim đồng hồ ở đầu trái; M tính từ bên phải mặt cắt
        keo = [(c - d, w_, d, c) for d, c, w_ in w]; By = (sum(p * x for x, p in P) + sum(w_ * k * (d + c) / 2 for k, w_, d, c in keo) + m0) / l; Ay = sum(p for _, p in P) + sum(w_ * k for k, w_, _, _ in keo) - By
        return Ay, By, lambda x: (By * (l - x) if x < l else 0) - sum(p * (u - x) for u, p in P if u > x) - sum(w_ * (c - max(d, x)) * ((c + max(d, x)) / 2 - x) for _, w_, d, c in keo if c > x)
    if q == 'c9-d5-3':
        I = b['b'] * h ** 3 / 12e6; EI = 200 * I; Ay, By, M = dam(L, [(a, P)]); y, _ = vong9(M, L, EI, (0, L), N); S = math.pi * b['d'] ** 2 / 4; e = By * b['e'] * 1e3 / (200 * S); assert By / S < .24 and P * a * (L - a) / L * h / 2 / I / 1e3 < 240; return [By, Ay, EI, P * y(a) * 1e3 / 2, By * e / 2, y(a) * 1e3 + e * a / L]
    if q == 'c9-d5-4':
        I = math.pi * (b['D'] ** 4 - b['d'] ** 4) / 64e6; EI = 200 * I; y, _ = vong9(lambda x: -(L - x), L, EI, None, N); u = y(L) * 1e3; W = b['Δ'] / u; assert W * L * b['D'] / 2 / I / 1e3 < 240; return [EI, u / 2, u, W, W * b['Δ'] / 2]
    if q == 'c9-d6-4': EI = b['E'] * b['b'] * h ** 3 / 12e6; _, By, M = dam(L, w=[(0, L, b['w'])]); _, t = vong9(M, L, EI, (0, L), N); return [EI, By, dam(L, w=[(0, L, b['w'])], m0=1)[1] - By, t(0) * EI, t(0)]
    l, e, w, EI = b['l'], b['e'], b['w'], b['EI']
    if q == 'c9-d6-5': Ay, _, M = dam(l, w=[(0, l, w)]); y, t = vong9(M, L, EI, (0, l), N); return [Ay, dam(l, [(L, 1)], [(0, l, w)])[0] - Ay, y(L) * EI, y(L) * 1e3, dam(l, w=[(0, l, w)], m0=1)[0] - Ay, t(L)]
    tai = [(a, P)], [(l, L, w)]; Ay, _, M = dam(l, *tai); A1, _, M1 = dam(l, tai[0] + [(l + e / 2, 1)], tai[1]); tp = lambda u, v: sum(M(x) * (M1(x) - M(x)) for x in (u + (i + .5) * (v - u) / 4000 for i in range(4000))) * (v - u) / 4000; y, _ = vong9(M, L, EI, (0, l), N)
    return [Ay, A1 - Ay, tp(0, a), tp(a, l), tp(l, l + e / 2), y(l + e / 2) * 1e3]
def giai9(q, b):
    # chương 9: giàn giải bằng ma trận độ cứng, dầm giải bằng cộng dồn độ cong; năng lượng lấy từ công của tải
    if 'l' in b and 's' in b: assert abs(math.hypot(b['s'], b['h']) - b['l']) < 1e-9
    if re.match(r'c9-d\d-', q): return giai9_moi(q, b)
    if q == 'c9-b1':
        k1, k2 = 200 * b['A1'] / b['L1'], 200 * b['A2'] / b['L2']; N = b['F1'] + b['F2']; e1, e2 = N / k1, b['F2'] / k2; assert max(N / b['A1'], b['F2'] / b['A2']) < .24; U = b['F1'] * e1 / 2 + b['F2'] * (e1 + e2) / 2; return [N, N * e1 / 2, b['F2'] * e2 / 2, U]
    if q == 'c9-b2': n, _ = tam9(b); return [-n['AC'] * b['h'] / b['l'], n['AC'], n['AD'], n['CD']]
    if q in ('c9-do1', 'c9-do2', 'c9-b3'):
        n, d = tam9(b); assert max(map(abs, n.values())) / b['A'] < .24; return [n['AC'], n['AD'], n['AC'] ** 2 / (200 * b['A'] / (b['l'] * 1e3)) / 2, -b['P'] * d['D'][1] / 2, -d['D'][1]]
    if q in ('c9-b4', 'c9-dinh'):
        n, d = tam9(b, b['F']); m, _ = tam9(b, b['F'], b['P'] + 1) if q == 'c9-b4' else tam9(b, b['F'] + 1); k = 'D' if q == 'c9-b4' else 'C'; x = -d[k][1]; assert max(map(abs, n.values())) / b['A'] < .24
        return [n['AC'], n['AD'], m['AC'] - n['AC'], *([] if q == 'c9-b4' else [round(m['CD'] - n['CD'], 9)]), x * b['A'] / 5, x]
    if q == 'c9-b5': n, d = tam9(b); x = d['B'][0]; assert max(map(abs, n.values())) / b['A'] < .24; return [n['AC'], n['AD'], 1, x * b['A'] / 5, x]
    if q in ('c9-tuong', 'c9-ao'):
        n, d = tuong9(b); x = -d['D' if q == 'c9-tuong' else 'C'][1]; assert max(map(abs, n.values())) / b['A'] < .24; return [round(n['BD'], 9), n['BC'], n['AC'], x * b['A'] / 5, x] if q == 'c9-tuong' else [n['BC'], n['AC'], n['BC'] / b['P'], x * b['A'] / 5, x]
    if q == 'c9-b6':
        EI = b['I'] * 1e-6 * 200e6; A, _, _, _, M = dam5(b['L'], [(b['a'], b['P'])], goi=(0, b['L'])); y, _ = vong9(M, b['L'], EI, (0, b['L'])); x = y(b['a']); n = 2000; tp = lambda u, v: sum(M(u + (i + .5) * (v - u) / n) ** 2 for i in range(n)) * (v - u) / n; return [EI, A, tp(0, b['a']), tp(b['a'], b['L']), b['P'] * x * 500, x * 1e3]
    if q == 'c9-chia':
        EI = b['I'] * 200; L = b['l'] + b['e']; _, _, _, _, M = dam5(L, [(L, b['P'])], goi=(0, b['l'])); y, _ = vong9(M, L, EI, (0, b['l']), 6000); x = y(L); n = 2000; tp = lambda u, v: sum(M(u + (i + .5) * (v - u) / n) ** 2 for i in range(n)) * (v - u) / n; return [EI, -M(b['l']), tp(b['l'], L), tp(0, b['l']), b['P'] * x * 500, x * 1e3]
    L, EI = b['L'], b['EI']; _, _, Ma, _, M = dam5(L, [(b.get('a', L), b['P'])] if 'P' in b else [], [(0, L, b['w'])] if 'w' in b else [])
    if 'w' in b: M = lambda x: -b['w'] * (L - x) ** 2 / 2
    y, t = vong9(M, L, EI); x, g = y(L), t(L); return [-Ma, -L, x * EI, x * 1e3] if q == 'c9-xa' else [x * EI, x * 1e3, g * EI, g]
gan = lambda a, b, t=.012: abs(a - b) <= max(abs(b) * t, 1e-9)
def viet(v, so, lam=''):
    """Môn khai báo so: số sau khi làm tròn, một đơn vị ở chữ số cuối, chữ hiện ra. Tính bằng số thập phân, không theo cách của web."""
    x = Decimal(repr(float(v))); x = x.quantize(Decimal(1).scaleb(x.adjusted() - 9)) if x else x  # bỏ phần lẻ do máy tính
    tron = {'len': ROUND_CEILING, 'xuong': ROUND_FLOOR}.get(lam, ROUND_HALF_UP); dau = '−' if x < 0 else ''
    if lam == 'nguyen': n = x.quantize(Decimal(1), ROUND_HALF_UP); return n, Decimal(1), ('−' if n < 0 else '') + viet_ng(int(abs(n)))
    if x and abs(x) < Decimal('.001'):
        dv = Decimal(1).scaleb(x.adjusted() - 2); n = x.quantize(dv, tron); mu = n.adjusted()
        return n, dv, f"{dau}{abs(n).scaleb(-mu):.2f}·10{str(mu).translate(str.maketrans('-0123456789', '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'))}"
    dv = Decimal(1).scaleb(-so['le']); n = x.quantize(dv, tron); a, b = f"{abs(n):f}".split('.'); return n, dv, ('−' if n < 0 else '') + viet_ng(int(a)) + '.' + b
viet_ng = lambda n: f'{n:,}'.replace(',', '\u00a0') if n >= 10000 else str(n)
def du_xa(a, b, so, lam=''):
    """Hai đáp án có đủ xa nhau không: số nguyên chỉ cần khác, số thập phân lệch ít nhất so['cach'] đơn vị ở chữ số cuối."""
    x, y = viet(a, so, lam), viet(b, so, lam); return x[0] != y[0] if lam == 'nguyen' else abs(x[0] - y[0]) >= so['cach'] * max(x[1], y[1])
# cách viết số và bộ lọc đáp án gần nhau: môn nào có so thì theo so, môn khác theo mức 3%
for m in D['thuSo']:
    for r in m['ra']:
        for v, chu in r['so']:
            dem += 1
            if m.get('so') and chu != viet(v, m['so'], r['lam'])[2]: loi.append((m['mon'], 'viết số', r['lam'], v, chu, viet(v, m['so'], r['lam'])[2]))
        for a, b, giu in r['cap']:
            dem += 1; nen = du_xa(a, b, m['so'], r['lam']) if m.get('so') else abs(a - b) > .03 * max(a, b)
            if bool(giu) != nen: loi.append((m['mon'], 'bộ lọc đáp án gần nhau', r['lam'], a, b, giu))
if D['thieuDuoi']: loi.append(('câu thiếu dòng dặn cách làm tròn dưới đề (duoi)', D['thieuDuoi']))
trung = lambda a, b, so, lam: not du_xa(a, b, so, lam) if so else gan(a, b)
for q in D['cau']:
    if q['loai'] == 'buoc':
        for x in q['bo']:
            dung = {'c1': giai, 'c2': giai2, 'c3': giai3, 'c4': giai4, 'c5': giai5, 'c6': giai6, 'c7': giai7, 'c8': giai8, 'c9': giai9}[q['id'][:2]](q['id'], x['b']) if maMon(q['id']) == 'tr2005' else RIENG[maMon(q['id'])].giai(q['id'], x['b'])
            if len(dung) != len(x['buoc']): loi.append((q['id'], 'số bước'))
            for i, (s, d) in enumerate(zip(x['buoc'], dung)):
                dem += 1
                if not gan(s['dap'], d, .008 if q['id'] in ('c1-d7-2', 'c1-d7-3') else .002): loi.append((q['id'], x['b'], i + 1, s['dap'], d))
                s['nham'] = [n for n in s['nham'] if n[0] is not None]  # cách nhầm chỉ có ở vài bộ số thì web trả về NaN
                for j, (v, vi) in enumerate(s['nham']):
                    if trung(v, s['dap'], q.get('so'), s.get('lam', '')): loi.append((q['id'], x['b'], i + 1, 'cách nhầm trùng đáp số', v, vi[:40]))
                    for v2, vi2 in s['nham'][:j]:
                        if trung(v, v2, q.get('so'), s.get('lam', '')) and vi != vi2: loi.append((q['id'], x['b'], i + 1, 'hai cách nhầm trùng số', v, vi[:40], vi2[:40]))
    else:
        dem += 1
        if sum(a['d'] for a in q['pa']) != 1: loi.append((q['id'], 'số phương án đúng khác 1'))
        if q.get('b'):  # câu chọn biểu đồ có nhiều bộ số: chỉ phương án đúng khớp với số giải lại
            that = giai5_moi(q['id'], q['b']); dem += len(q['pa'])
            for a in q['pa']:
                if all(gan(x, y) for x, y in zip(a['so'], that)) != a['d']: loi.append((q['id'], q['b'], 'biểu đồ', a['so'], that))
ch = [q for q in D['cau'] if q['loai'] == 'chon']; dai = [q['id'] for q in ch if max(q['pa'], key=lambda a: len(a['t']))['d']]
if len(dai) > len(ch) / 2: loi.append(('phương án đúng dài nhất ở', dai))
# câu cuối bài không trùng bộ số với câu khác cùng dạng
bo = {q['id']: [json.dumps(x['b'], sort_keys=True) for x in q['bo']] for q in D['cau'] if q['loai'] == 'buoc'}; 
# câu có chữ a, b ở cuối mã (mt-c1-d1-2a) hỏi một đáp số khác của cùng một đề, nên được dùng chung bộ số với câu gốc
tat = [x for k, v in bo.items() for x in v if not (re.search(r'-d\d+-\d+[a-z]$', k) and x in {y for k2, v2 in bo.items() if k2 != k and k2.startswith(k[:-1]) for y in v2})]; dem += len(tat); loi += [('trùng bộ số', x) for x in set(tat) if tat.count(x) > 1]
# câu có ô đáp số cuối: hai bộ số bất kỳ của một bài lệch nhau trên 5% ở ít nhất một đáp số cuối, để nhập lại đáp số lần trước không được báo đúng.
# Hai câu cùng đề, chỉ khác số thì tính là một bài (chung), nên so cả bộ số của câu này với câu kia
bat = {q['id']: q for q in D['cau'] if q.get('cuoi')}; khuon = lambda q: {re.sub(r'\d+(\.\d+)?', '#', x['de']) for x in q['bo']}
nhom = {}
for q in bat.values(): nhom.setdefault(q.get('chung') or q['id'], []).extend((q['id'], k + 1, [x['buoc'][j]['dap'] for j in q['cuoi']]) for k, x in enumerate(q['bo']))
for ds in nhom.values():
    for i, (q1, k1, a) in enumerate(ds):
        for q2, k2, b in ds[:i]:
            dem += 1
            if all(abs(u - v) <= .05 * max(abs(u), abs(v)) for u, v in zip(a, b)): loi.append(('hai bộ số có đáp số cuối gần như nhau', q2, k2, b, q1, k1, a))
for q in bat.values():
    if q.get('onO') and (q['onO'] not in bat or bat[q['onO']].get('onO') or bat[q['onO']].get('chung') or len(q['bo'][0]['buoc']) > len(bat[q['onO']]['bo'][0]['buoc'])): loi.append(('onO trỏ sai câu', q['id']))
    if q.get('chung') and (q['chung'] not in bat or q['cuoi'] != bat[q['chung']]['cuoi'] or len(q['bo'][0]['buoc']) != len(bat[q['chung']]['bo'][0]['buoc'])): loi.append(('chung trỏ sai câu', q['id']))
    # bài làm dở (san) cố ý lặp lại đề để tăng dần số bước tự điền, nên không gộp
    for p in bat.values():
        if p['id'] < q['id'] and not p.get('san') and not q.get('san') and (p.get('chung') or p['id']) != (q.get('chung') or q['id']) and khuon(p) & khuon(q): loi.append(('hai câu cùng đề mà chưa khai báo chung', p['id'], q['id']))
if D['thieuDai']: loi.append(('chương chưa khai báo đúng số giờ và độ khó ở HK.doDai', D['thieuDai']))
if D['thieuCuoi']: loi.append(('bài chưa có câu luyện tập ở cuối', D['thieuCuoi']))
# mức tối đa của một bài ở các môn mới. TR2005 viết trước khi có mức này
MUC = {'tu': (600, 'từ'), 'moi': (4, 'tên gọi mới'), 'hinh': (4, 'hình'), 'buoc': (5, 'bước bấm')}
for b in D['doDai']:
    if b['mon'] == 'tr2005': continue
    dem += len(MUC)
    if b.get('moi') is None: loi.append((b['id'], 'chưa khai báo moi, danh sách tên gọi và đại lượng mới của bài')); continue
    if b['la']: loi.append((b['id'], 'tên gọi trong moi không có trong bài', b['la']))
    for k, (muc, ten) in MUC.items():
        co = len(b[k]) if k == 'moi' else b[k]
        if co > muc: loi.append((b['id'], f'{co} {ten}, mức tối đa là {muc}: tách bài'))
if D['hinhLoi']: loi.append(('hình lỗi', D['hinhLoi']))
if D['thieu']: loi.append(('thiếu', D['thieu']))
dem += D['soTN']
if D['tnLoi']: loi.append(('trắc nghiệm', D['tnLoi']))
if D['dangLoi']: loi.append(('dạng bài khai báo sai', D['dangLoi']))
if D['thieuDang']: loi.append(('câu tính chưa có dạng và mức trong dang.js', D['thieuDang']))
if D['thieuViSao']: loi.append(('bước chưa có dòng vì sao', D['thieuViSao']))
if D['docLoi']: loi.append(('ô đáp số đọc sai cách gõ', D['docLoi']))
if D['thieuMuc1']: loi.append(('dạng chưa có câu mức 1', D['thieuMuc1']))
if D['thieuLink']: loi.append(('câu luyện tập thiếu link về bài giảng, hoặc link thừa', D['thieuLink']))
if D['cuoiLoi']: loi.append(('câu có ô đáp số cuối bị khai báo sai, hoặc đề không có câu hỏi', D['cuoiLoi']))
dem += D['soChu']
if D['sot']: loi.append(('chữ còn sót ký hiệu đánh dấu', D['sot'][:6]))
# số trong bài giảng của các môn khác: so tới chữ số cuối cùng được ghi
for m, r in RIENG.items():
    for ten, a, b in r.SO:
        dem += 1
        if abs(a - b) > 10 ** -(len(str(b).split('.')[1]) if '.' in str(b) else 0) * .51: loi.append((m, ten, a, b))
if CHI and CHI != 'tr2005': print(f'{CHI}: {dem} phép kiểm, {len(loi)} lỗi'); [print(' ', x) for x in loi]; sys.exit(bool(loi))
# số trong bài mẫu và phần dễ nhầm
P = math.pi
# chương 5: bài giảng, giải bằng cách chia nhỏ
_c = dam5(6, [(2, 12)], goi=(0, 6)); _r = dam5(6, w=[(0, 6, 2)], goi=(0, 6)); _g = dam5(6, [(2, 6)], [(0, 6, 4)], goi=(0, 6)); _n = dam5(3, [(3, 4)]); _h = dam5(6, [(2, 12), (6, 5)], goi=(0, 4)); _m = dam5(6, mo=[(2, 12)], goi=(0, 6)); _s1 = dam5(8, [(3, 16)], goi=(0, 8)); _s2 = dam5(6, w=[(0, 6, 4)], goi=(0, 6)); _s3 = dam5(5, [(2, 10), (5, 8)], goi=(0, 4)); _v = dam5(6, [(2, 9), (4, 6)], goi=(0, 6)); _k = dam5(4, w=[(0, 2, 6)], goi=(0, 4)); _d = dam5(6, [(3, 12)], goi=(0, 6))
for ten, a, b in [('Ay', _c[0], 8), ('By', _c[1], 4), ('V3', _c[3](3), -4), ('M3', _c[4](3), 12), ('MC', _c[4](2), 16), ('V1', _c[3](1), 8), ('rải A', _r[0], 6), ('rải M4', _r[4](4), 8), ('rải M3', _r[4](3), 9), ('dồn M3', _d[4](3), 18), ('gộp A', _g[0], 16), ('gộp B', _g[1], 14), ('gộp V2-', _g[3](1.99999), 8), ('gộp V2+', _g[3](2.00001), 2), ('gộp MC', _g[4](2), 24), ('gộp MD', _g[4](2.5), 24.5), ('gộp VD', _g[3](2.5), 0), ('tường A', _n[0], 4), ('tường MA', _n[2], 12), ('tường M0', _n[4](1e-7), -12), ('chìa A', _h[0], 3.5), ('chìa M2', _h[4](2), 7), ('chìa MB', _h[4](4), -10), ('vặn A', _m[0], -2), ('vặn B', _m[1], 2), ('vặn trước', _m[4](1.999999), -4), ('vặn sau', _m[4](2.000001), 8), ('ts1 A', _s1[0], 10), ('ts1', _s1[4](5), 18), ('ts2', _s2[4](3), 18), ('ts3 A', _s3[0], 3), ('ts3 M', _s3[4](2), 6), ('ts3 MB', _s3[4](4), -8), ('bdv A', _v[0], 8), ('bdv CD', _v[3](3), -1), ('bdv DB', _v[3](5), -7), ('bdm A', _k[0], 9), ('bdm B', _k[1], 3), ('bdm 1.5', _k[4](1.5), 6.75), ('bdm C', _k[4](2), 6)]:
    dem += 1
    if abs(a - b) > .002: loi.append(('chương 5', ten, a, b))
# chương 4: bài giảng
for ten, a, b in [('J40', tu4(40), 251327), ('τ40', vanh4(40, 0, 6e5), 47.7), ('τ giữa', vanh4(40, 0, 6e5) / 2, 23.9), ('nhầm c', 6e5 * 40 / tu4(40), 95.5), ('J rỗng', tu4(50, 30), 534071), ('τ rỗng', vanh4(50, 30, 6e5), 28.1), ('d³', 16 * 6e5 / math.pi / 60, 50930), ('d', dai4(lambda d: 60 - vanh4(d, 0, 6e5, 500), 1, 99), 37.1), ('J nhầm', tu4(20), 15708), ('nhẹ hơn', vanh4(40, 0, 6e5) / vanh4(50, 30, 6e5), 1.7), ('góc rỗng', tu4(40) / tu4(50, 30), .47),
    ('ω', 1450 / 60 * 2 * math.pi, 151.8), ('T1', 15000 / (1450 / 60) / 2 / math.pi, 98.8), ('J25', tu4(25), 38350), ('τ25', vanh4(25, 0, 98800), 32.2), ('T2', 15000 / (290 / 60) / 2 / math.pi, 494), ('nhầm rpm', 15000 / 1450, 10.3), ('gấp rưỡi', 1 / 1.5 ** 4, .2),
    ('J30', tu4(30), 79522), ('φAB', -2e5 * 400 / 8e4 / tu4(30), -.0126), ('φBC', 3e5 * 500 / 8e4 / tu4(30), .0236), ('φC', (3e5 * 900 - 5e5 * 400) / 8e4 / tu4(30), .0110), ('độ', math.degrees(.0110), .63), ('τ30', vanh4(30, 0, 3e5), 56.6), ('TC', 900 * 400 / 1200, 300), ('TA', 900 * 800 / 1200, 600),
    ('ts1 J', tu4(60, 40), 1021018), ('ts1', vanh4(60, 40, 1.2e6), 35.3), ('ts2 ω', 50 * math.pi, 157.1), ('ts2 T', 7500 / 50 / math.pi, 47.7), ('ts2 J', tu4(20), 15708), ('ts2', vanh4(20, 0, 7.5e6 / 50 / math.pi), 30.4), ('ts3 J', tu4(35), 147324), ('ts3 AB', -4e5 * 600 / 8e4 / tu4(35), -.0204), ('ts3 BC', 2.5e5 * 500 / 8e4 / tu4(35), .0106), ('ts3', (2.5e5 * 500 - 4e5 * 600) / 8e4 / tu4(35), -.0098)]:
    dem += 1
    if abs(a - b) > max(10 ** -(len(str(b).split('.')[1]) if '.' in str(b) else 0) * .51, abs(b) * 2e-6): loi.append(('chương 4', ten, a, b))
# chương 6: bài giảng, cộng từng lát mỏng
_T = {'B': 150, 't': 30, 'w': 30, 'h': 150}; _a = cat6(cn6(60, 200), 16); _b = cat6(T6(_T), 16); _x = cat6(cn6(200, 60)); _t = {'B': 100, 't': 20, 'w': 20, 'h': 100}; _y = cat6(T6(_t)); _z = cat6(cn6(40, 120), 8)
for ten, a, b in [('I đứng', _a[1] / 1e6, 40), ('I nằm', _x[1] / 1e6, 3.6), ('lần', _a[1] / _x[1], 11.1), ('σ C', _a[2], 40), ('K', _a[2] * 70 / 100, 28), ('K nhầm', 40 * 30 / 100, 12), ('ȳ', _b[0], 120), ('I T', _b[1] / 1e6, 27), ('cánh', (150 * 30 ** 3 / 12 + 4500 * 45 ** 2) / 1e6, 9.45), ('bụng', (30 * 150 ** 3 / 12 + 4500 * 45 ** 2) / 1e6, 17.55), ('σ dưới', _b[2], 71.1), ('σ trên', _b[3], 35.6), ('nhầm 90', 16e6 * 90 / _b[1], 53.3),
    ('τ cn', truot6(cn6(60, 200), 8, 100) / 60, 1), ('V/A', 8000 / 12000, .67), ('q', truot6(T6(_T), 8, 150), 60), ('τ nối', truot6(T6(_T), 8, 150) / 30, 2), ('τ cánh', truot6(T6(_T), 8, 150) / 150, .4), ('τ tth', truot6(T6(_T), 8, 120) / 30, 2.13), ('s', 3000 / truot6(T6(_T), 8, 150), 50), ('S 60x200', _a[1] / 100 / 1e3, 400), ('S 100x120', cat6(cn6(100, 120))[1] / 60 / 1e3, 240), ('S nằm', _x[1] / 30 / 1e3, 120),
    ('b', next(i / 100 for i in range(1, 99999) if 16e6 * (i / 100) / (i / 100 * (i / 50) ** 3 / 12) <= 10), 133.9), ('140', cat6(cn6(140, 280), 16)[2], 8.75), ('130', cat6(cn6(130, 260), 16)[2], 10.9), ('τ 140', truot6(cn6(140, 280), 8, 140) / 140, .31), ('ts1', _z[2], 83.3), ('ts1 I', _z[1] / 1e6, 5.76), ('ts2 y', _y[0], 80), ('ts2', _y[1] / 1e6, 5.33), ('ts2 thiếu', (100 * 20 ** 3 + 20 * 100 ** 3) / 12e6, 1.73), ('ts3', truot6(T6(_t), 4, 100) / 20, 2.25)]:
    dem += 1
    if abs(a - b) > 10 ** -(len(str(b).split('.')[1]) if '.' in str(b) else 0) * .51: loi.append(('chương 6', ten, a, b))
# chương 8: bài giảng, giải bằng phần tử hữu hạn
_ng = [(0, 0), (0, 1)]; _hg = [(0, 0), (6, 0)]; _a = dam8(3, [(2, 12)], giu=_ng); _b3 = dam8(3, [(3, 4)], giu=_ng); _b4 = dam8(6, w=4, giu=_hg, them=[3]); _b5 = dam8(6, [(2, 12)], giu=_hg, them=[2.734, 3]); _p = dam8(6, [(3, 12)], giu=_hg); _b7 = dam8(3, w=8, giu=_ng + [(3, 0)]); _t1 = dam8(4, [(4, 6)], giu=_ng); _t2 = dam8(4, w=6, giu=[(0, 0), (4, 0)]); _t3 = dam8(2, w=3, giu=_ng); _t4 = dam8(2, [(2, 2)], giu=_ng)
for ten, a, b, ss in [('b1 vC', _a[0](2) / 8, -4, .001), ('b1 θC', _a[1](2) / 8000, -.003, 1e-7), ('b1 vB', _a[0](3) / 8, -7, .001), ('b2 I', 60 * 200 ** 3 / 12e6, 40, .001), ('b2 I nhầm', 200 * 60 ** 3 / 12e6, 3.6, .001), ('b2 ρ', 8000 / 16, 500, .1), ('b3 θ', _b3[1](3) / 8000, -.00225, 1e-7), ('b3 v', _b3[0](3) / 8, -4.5, .001), ('b3 nhầm', 4 * 27 / 6 / 8, 2.25, .001), ('b4 C1', _b4[1](0), -36, .001), ('b4 EIv', _b4[0](3), -67.5, .001), ('b4 v', _b4[0](3) / 8, -8.44, .005), ('b4 θA', _b4[1](0) / 8000, -.0045, 1e-7), ('b4 nhầm', (2 * 216 - 6 ** 4 / 6) / 8, 27, .001),
    ('b5 C1', _b5[1](0), -26.67, .005), ('b5 EIvC', _b5[0](2), -42.67, .005), ('b5 vC', _b5[0](2) / 8, -5.33, .005), ('b5 θC', _b5[1](2), -10.67, .005), ('b5 θD', _b5[1](2.734), 0, .01), ('b5 EIvD', _b5[0](2.734), -46.45, .005), ('b5 vD', _b5[0](2.734) / 8, -5.81, .005), ('b6 v2', _p[0](3) / 8, -6.75, .001), ('b6 tổng', (_p[0](3) + _b4[0](3)) / 8, -15.19, .005), ('b6 giữa', _b5[0](3) / 8, -5.75, .001), ('b6 đúng', (_b5[0](3) + _b4[0](3)) / 8, -14.19, .005), ('b6 nhầm', 8.44 + 5.33, 13.77, .001),
    ('b7 B', _b7[2](3), 9, .001), ('b7 A', _b7[2](0), 15, .001), ('b7 MA', _b7[2](0, 1), 9, .001), ('b7 M max', max(-9 + 15 * i / 1000 - 4 * (i / 1000) ** 2 for i in range(3000)), 5.06, .005), ('ts1', _t1[0](4) / 8, -16, .001), ('ts2 C1', _t2[1](0), -16, .001), ('ts3 v1', -_t3[0](2) / 1.152, 5.21, .005), ('ts3 v2', -_t4[0](2) / 1.152, 4.63, .005), ('ts3 tổng', -(_t3[0](2) + _t4[0](2)) / 1.152, 9.84, .005), ('ts3 sai', 2 * 8 / 48 / 1.152, .29, .005)]:
    dem += 1
    if abs(a - b) > ss: loi.append(('chương 8', ten, a, b))
# chương 7: bài giảng
_n7 = nghieng7(100, 0, 0, 30)
for ten, a, b in [('σ30', _n7[0], 75), ('τ30', _n7[1], 43.3), ('N', 40 * math.cos(math.radians(30)), 34.6), ('A nghiêng', 400 / math.cos(math.radians(30)), 462), ('chia đúng', 40e3 * math.cos(math.radians(30)) / (400 / math.cos(math.radians(30))), 75), ('nhầm A', 40e3 * math.cos(math.radians(30)) / 400, 86.6), ('τ max', max(nghieng7(100, 0, 0, i / 10)[1] for i in range(1800)), 50), ('τ 45', nghieng7(100, 0, 0, 45)[1], 50), ('τ −45', nghieng7(100, 0, 0, -45)[1], -50), ('σ60', nghieng7(100, 0, 0, 60)[0], 25), ('τ60', nghieng7(100, 0, 0, 60)[1], 43.3), ('σ −90', nghieng7(100, 0, 0, -90)[0], 0), ('nhầm góc', nghieng7(100, 0, 0, 15)[0], 93.3), ('τ −60', nghieng7(100, 0, 0, -60)[1], -43.3), ('F lớn nhất', 2 * 60 * 400 / 1e3, 48), ('b4 σ', 1e5 / r2(40), 79.6), ('b4 A', r2(40), 1257), ('b4 J', tu4(40), 251327), ('b4 τ', vanh4(40, 0, 375e3), 29.8), ('σ1', max(nghieng7(80, 0, 30, i / 50)[0] for i in range(9000)), 90), ('σ2', min(nghieng7(80, 0, 30, i / 50)[0] for i in range(9000)), -10), ('θp hết τ', nghieng7(80, 0, 30, math.degrees(math.atan(.75)) / 2)[1], 0), ('θp', math.degrees(math.atan(.75)) / 2, 18.4), ('mặt phải', nghieng7(80, 0, 30, 0)[1], -30), ('mặt trên', nghieng7(80, 0, 30, 90)[1], 30), ('Mises', math.sqrt((100 ** 2 + 10 ** 2 + 90 ** 2) / 2), 95.4), ('FS Mises', 240 / math.sqrt(9100), 2.52), ('FS nhầm', 240 / 90, 2.67), ('chảy khi xoắn, Mises', next(i / 10 for i in range(3000) if math.sqrt(((2 * i / 10) ** 2 + 2 * (i / 10) ** 2) / 2) >= 240), 139), ('chảy khi xoắn, Tresca', next(i / 10 for i in range(3000) if 2 * i / 10 >= 240), 120), ('tải gấp', 240 / (90 + 10), 2.4), ('Mises xoắn', 1 / math.sqrt(3), .58), ('chấm ngoài cùng', 40 + math.hypot(40, 30), 90),
    ('b8 I', math.pi * 40 ** 4 / 64, 125664), ('b8 σ', 5e5 * 20 / (math.pi * 40 ** 4 / 64), 79.6), ('b8 tđ', math.hypot(79.577, 2 * 29.842), 99.5), ('b8 FS', 240 / math.hypot(79.577, 2 * 29.842), 2.41), ('b8 nhầm', 79.6 + 29.8, 109), ('ts1', 40 + math.hypot(30, 40), 90), ('ts2', nghieng7(60, 0, 0, 30)[0], 45), ('ts3 I', math.pi * 50 ** 4 / 64, 306796), ('ts3 σ', 9e5 * 25 / (math.pi * 50 ** 4 / 64), 73.3), ('ts3 nhầm', 6e5 * 25 / (math.pi * 50 ** 4 / 64), 48.9), ('ts3 J', tu4(50), 613592), ('ts3 τ', vanh4(50, 0, 6e5), 24.4), ('ts3', math.hypot(73.339, 2 * 24.446), 88.1), ('ch1 nhầm', math.hypot(80, 30), 85.4)]:
    dem += 1
    if abs(a - b) > 10 ** -(len(str(b).split('.')[1]) if '.' in str(b) else 0) * .51: loi.append(('chương 7', ten, a, b))
# chương 9: bài giảng
_t = dict(s=4, h=3, l=5, P=60, A=1000); _n9, _d9 = tam9(_t); _n8, _d8 = tam9(_t, 30); _y, _ = vong9(_c[4], 6, 8000, (0, 6)); _q, _qt = vong9(lambda x: -4 * (3 - x), 3, 8000); _x, _ = vong9(lambda x: -4 * max(0, 2 - x), 3, 8000); _w, _ = vong9(lambda x: -1.5 * (4 - x) ** 2, 4, 8000); _s1 = tam9({**_t, 'P': 48, 'A': 500}); _s2 = tam9({**_t, 'P': 30}, 30)
_gf = cung9({'A': (0, 0), 'B': (8, 0), 'C': (4, 3), 'D': (4, 0)}, ['AC', 'CB', 'AD', 'DB', 'CD'], [('A', 0), ('A', 1), ('B', 1)], {'C': (30, 0)}, 1000)[0]; _ga = cung9({'A': (0, 0), 'B': (8, 0), 'C': (4, 3), 'D': (4, 0)}, ['AC', 'CB', 'AD', 'DB', 'CD'], [('A', 0), ('A', 1), ('B', 1)], {'D': (0, -60)}, {'AC': 1000, 'CB': 1000, 'AD': 1000, 'DB': 500, 'CD': 1000})[1]
_tp = lambda f, L: sum(f((i + .5) * L / 4000) for i in range(4000)) * L / 4000
for ten, a, b in [('ngang By', -_gf['CB'] * 3 / 5, 11.25), ('ngang Ay', _gf['AC'] * 3 / 5, 11.25), ('ngang Ax', _gf['AD'] + _gf['AC'] * 4 / 5, 30), ('DB mảnh', _ga['B'][0], 2.4), ('U thanh', 4 * (4 * 2e3 / (200 * 100)) / 2, .8), ('treo U', 32 + .8, 32.8), ('treo δC', _y(2) * 1e3 + 4 * 2e3 / 2e4 * 2 / 6, 5.47), ('θA', vong9(_c[4], 6, 8000, (0, 6))[1](0), .00333), ('θA BC', _tp(lambda x: 4 * x * x / 6, 4), 14.222), ('θA AC', _tp(lambda x: 8 * x * (1 - x / 6), 2), 12.444), ('U AB', 50 * .1 / 2, 2.5), ('U BC', 30 * .15 / 2, 2.25), ('U', 20 * .1 / 2 + 30 * .25 / 2, 4.75), ('nhầm', 30 * .15, 4.5), ('N AC', _n9['AC'], -50), ('N AD', _n9['AD'], 40), ('N CD', _n9['CD'], 60), ('nhầm phần đứng', -30 * 5 / 4, -37.5), ('nhầm 22.5', 37.5 * .6, 22.5), ('U AC', 50 * 1.25 / 2, 31.25), ('U AD', 40 * .8 / 2, 16), ('U CD', 60 * .9 / 2, 27), ('U giàn', -60 * _d9['D'][1] / 2, 121.5), ('δD', -_d9['D'][1], 4.05), ('cộng độ giãn', 2 * _n9['AC'] / 40 + 2 * _n9['AD'] / 50 + _n9['CD'] / (200 / 3), 0), ('δB', _d9['B'][0], 1.6), ('δC', -_d9['C'][1], 3.15), ('hai tải AC', _n8['AC'], -75), ('hai tải AD', _n8['AD'], 60), ('hai tải δD', -_d8['D'][1], 5.625), ('dầm δC', _y(2) * 1e3, 5.33), ('dầm U', 12 * _y(2) * 500, 32.0), ('M²', 2 * 8000 * .032, 512), ('gấp 3', 256 * 6 / 512, 3), ('δ đầu', _q(3) * 1e3, 4.5), ('θ đầu', _qt(3), .00225), ('xa B', _x(3) * 1e3, 2.33), ('xa C', _x(2) * 1e3, 1.33), ('phân bố', _w(4) * 1e3, 12),
    ('ts1 AC', _s1[0]['AC'], -40), ('ts1 AD', _s1[0]['AD'], 32), ('ts1 U AC', 40 ** 2 * 5e3 / (2 * 200 * 500), 40), ('ts1 U AD', 32 ** 2 * 4e3 / 2e5, 20.48), ('ts1 U CD', 48 ** 2 * 3e3 / 2e5, 34.56), ('ts1 U', 80 + 40.96 + 34.56, 155.52), ('ts1 sai', -80 + 40.96 + 34.56, -4.48), ('ts1 δ', -_s1[1]['D'][1], 6.48), ('ts2 AC', _s2[0]['AC'], -50), ('ts2 AD', _s2[0]['AD'], 40), ('ts2 δ', -_s2[1]['D'][1], 3.6), ('ts3', vong9(lambda x: -9 * (2 - x), 2, 6000)[1](2), .003)]:
    dem += 1
    if abs(a - b) > max(10 ** -(len(str(b).split('.')[1]) if '.' in str(b) else 3) * .51, 1e-6): loi.append(('chương 9', ten, a, b))
for ten, a, b in [('σAB', 50000 / 1000, 50), ('σBC', 30000 / 300, 100), ('A20', r2(20), 314), ('4A20', P * 400, 1257), ('A16', r2(16), 201.1), ('τ1', 20000 / r2(16), 99.5), ('τ2', 10000 / r2(16), 49.7), ('σcp', 240 / 1.6, 150), ('A', 50000 / 150, 333.3), ('d', math.sqrt(4 * 50000 / 150 / P), 20.6), ('A22', r2(22), 380.1), ('σ22', 50000 / r2(22), 131.5), ('σ20', 50000 / r2(20), 159.2), ('δ', 6 * 2 / 3, 4), ('γ', 2 / 50, .04), ('θ', P / 2 - .04, 1.531), ('θ độ', math.degrees(P / 2 - .04), 87.7), ('γ độ', math.degrees(.04), 2.29), ('tan', math.tan(.04), .04002), ('ts1', 60000 / 800, 75), ('ts2 A', r2(18), 254.5), ('ts2', 20000 / r2(18), 78.6), ('ts3 A', 70000 / 150, 466.7), ('ts3 d', math.sqrt(4 * 70000 / 150 / P), 24.4), ('ts3 22', 70000 / r2(22), 184), ('đứt mảnh', 80000 / 200, 400),
    ('biểu đồ AB', 45 - 20, 25), ('nhầm dấu', 45 + 20, 65), ('ε nhầm', 4 / 1, 4), ('dài 5 lần', 1000 * (1 + 4), 5000), ('2.29 rad', math.degrees(2.29), 131),
    ('ống', math.pi * 45 * 5, 706.9), ('chéo', math.hypot(6, 8), 10), ('thanh treo', 150 * r2(16) / 1000, 30.2), ('chốt 12', r2(12), 113.1), ('chốt treo', 2 * 90 * r2(12) / 1000, 20.4), ('dây lệch', 300 / math.cos(math.atan(80 / 300)), 310.48), ('giãn lệch', math.hypot(300, 80) - 300, 10.48), ('ε lệch', math.hypot(300, 80) / 300 - 1, .035),
    # chương 2
    ('chảy lần', 240 / (30000 / 300), 2.4), ('chảy B', 240 * 300 / 30000 * 20, 48), ('chảy C', 240 * 300 / 1000, 72), ('chảy AB', (48000 + 72000) / 1000, 120), ('δAB', 50e3 * 400 / (200e3 * 1000), .10), ('δBC', 30e3 * 300 / (200e3 * 300), .15), ('δ', 50e3 * 400 / 2e8 + 30e3 * 300 / 6e7, .25), ('nhầm GPa', 300 * 1.5, 450), ('εe', 240 / 2e5, .0012), ('εp', .01 - 240 / 2e5, .0088), ('dư', 300 * .01 - 240 * 300 / 2e5, 2.64),
    ('thép cp', 240 / 2, 120), ('gang cp', 180 / 2, 90), ('240/1.6', 240 / 1.6, 150), ('400/1.6', 400 / 1.6, 250), ('lat', .3 * 100 / 2e5, .00015), ('Δd', .3 * 100 / 2e5 * 20, .003), ('Δd nhầm', .3 * 100 / 2e5 * 300, .045), ('đệm τ', .6 * 2 / 50, .024), ('đệm F', .6e6 * .02 * .002 / .05, 480), ('G', 200 / 2.6, 76.9), ('γ', 100 / 76900, .0013), ('γ nhầm', 100 / 2e5, .0005), ('E/G', 2 * 1.3, 2.6),
    ('ts1 σ', 56000 / 400, 140), ('ts1 δ', 56000 * 1500 / (2e5 * 400), 1.05), ('ts2 e', 320 / 2e5, .0016), ('ts2 δ', 500 * .018 - 320 * 500 / 2e5, 8.2), ('ts3 long', 105 / 7e4, .0015), ('ts3 lat', .33 * 105 / 7e4, .000495), ('ts3 sai', .000495 * 200, .099), ('ts3', .33 * 105 / 7e4 * 30, .0149),
    # chương 3
    ('b1 δAB', -50e3 * 400 / 2e8, -.10), ('b1 δBC', 30e3 * 300 / 6e7, .15), ('b1 δC', 30e3 * (400 / 2e8 + 300 / 6e7) - 80e3 * 400 / 2e8, .05), ('b2 q', 240 / 6, 40), ('b2 S', sum(40 * (i + .5) * .006 * .006 for i in range(1000)), 720), ('b2 δ', 240e3 * 6000 / 2 / (3000 * 2e5), 1.2), ('b2 nhầm', 240e3 * 6000 / (3000 * 2e5), 2.4), ('b2 σ', 240e3 / 3000, 80),
    ('b3 RC', 50 * 400 / 1000, 20), ('b3 RA', 50 * 600 / 1000, 30), ('b3 δ', 30e3 * 400 / 6e7, .2), ('b3 δ2', 20e3 * 600 / 6e7, .2), ('b3 nhầm1', 25e3 * 400 / 6e7, .167), ('b3 nhầm2', 25e3 * 600 / 6e7, .25), ('b3 bỏ tường', 50e3 * 400 / 6e7, .33),
    ('b4 ε', 800e3 / (2000 * 2e5 + 48000 * 25e3), .0005), ('b4 st', 800e3 / 1.6e9 * 2e5, 100), ('b4 con', 800e3 / 1.6e9 * 25e3, 12.5), ('b4 δ', 800e3 / 1.6e9 * 600, .3), ('b4 chia A', 800 * 2 / 50, 32), ('b4 chia A bt', 800 * 48 / 50, 768), ('b4 nhầm st', 32e3 * 600 / (2000 * 2e5), .048), ('b4 nhầm con', 768e3 * 600 / (48000 * 25e3), .384),
    ('b5 δT', 12e-6 * 50 * 1000, .6), ('b5 nhôm', 24e-6 * 50 * 1000, 1.2), ('b5 σ', 2e5 * (.6 - .2) / 1000, 80), ('b5 F', 2e5 * .4 / 1000 * 500 / 1000, 40), ('b5 nhầm', 2e5 * 12e-6 * 50, 120), ('b6 avg', 60e3 / 800, 75), ('b6 K', 2 + .8 ** 3, 2.5), ('b6 max', 2.5 * 75, 187.5), ('b6 nhầm', 2.5 * 60, 150),
    ('c3 ts1 AB', -60e3 * 500 / 1.6e8, -.1875), ('c3 ts1 BC', 40e3 * 400 / 8e7, .2), ('c3 ts1', .2 - .1875, .0125), ('c3 dây B', 40 / (1 + 9), 4), ('c3 dây C', 3 * 4, 12), ('c3 ts2', 90 * 300 / 900, 30), ('c3 ts3', 2e5 * (12e-6 * 60 - .5 / 2000), 94)]:
    dem += 1
    if abs(a - b) > 10 ** -(len(str(b).split('.')[1]) if '.' in str(b) else 0) * .51: loi.append(('bài mẫu', ten, a, b))
print(f'{dem} phép kiểm, {len(loi)} lỗi'); [print(' ', x) for x in loi]; sys.exit(bool(loi))
