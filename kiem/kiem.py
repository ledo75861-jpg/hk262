"""Giải lại mọi bài từ đề, bằng công thức viết riêng, rồi so với đáp số trong web."""
import json, math, re, subprocess, sys
D = json.loads(subprocess.check_output(['node', 'kiem/xuat.mjs'])); loi = []; dem = 0
CO = [16, 18, 20, 22, 25, 28, 32]
def r2(d): return math.pi * (d / 2) ** 2
def giai(q, b):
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
gan = lambda a, b, t=.012: abs(a - b) <= max(abs(b) * t, 1e-9)
for q in D['cau']:
    if q['loai'] == 'buoc':
        for x in q['bo']:
            dung = giai(q['id'], x['b'])
            if len(dung) != len(x['buoc']): loi.append((q['id'], 'số bước'))
            for i, (s, d) in enumerate(zip(x['buoc'], dung)):
                dem += 1
                if not gan(s['dap'], d, .002): loi.append((q['id'], x['b'], i + 1, s['dap'], d))
                for j, (v, vi) in enumerate(s['nham']):
                    if gan(v, s['dap']): loi.append((q['id'], x['b'], i + 1, 'cách nhầm trùng đáp số', v, vi[:40]))
                    for v2, vi2 in s['nham'][:j]:
                        if gan(v, v2) and vi != vi2: loi.append((q['id'], x['b'], i + 1, 'hai cách nhầm trùng số', v, vi[:40], vi2[:40]))
    else:
        dem += 1
        if sum(a['d'] for a in q['pa']) != 1: loi.append((q['id'], 'số phương án đúng khác 1'))
ch = [q for q in D['cau'] if q['loai'] == 'chon']; dai = [q['id'] for q in ch if max(q['pa'], key=lambda a: len(a['t']))['d']]
if len(dai) > len(ch) / 2: loi.append(('phương án đúng dài nhất ở', dai))
if D['hinhLoi']: loi.append(('hình lỗi', D['hinhLoi']))
if D['thieu']: loi.append(('thiếu', D['thieu']))
# số trong bài mẫu và phần dễ nhầm
P = math.pi
for ten, a, b in [('σAB', 50000 / 1000, 50), ('σBC', 30000 / 300, 100), ('A20', r2(20), 314), ('4A20', P * 400, 1257), ('A16', r2(16), 201.1), ('τ1', 20000 / r2(16), 99.5), ('τ2', 10000 / r2(16), 49.7), ('σcp', 240 / 1.6, 150), ('A', 50000 / 150, 333.3), ('d', math.sqrt(4 * 50000 / 150 / P), 20.6), ('A22', r2(22), 380.1), ('σ22', 50000 / r2(22), 131.5), ('σ20', 50000 / r2(20), 159.2), ('δ', 6 * 2 / 3, 4), ('γ', 2 / 50, .04), ('θ', P / 2 - .04, 1.531), ('θ độ', math.degrees(P / 2 - .04), 87.7), ('γ độ', math.degrees(.04), 2.29), ('tan', math.tan(.04), .04002), ('ts1', 60000 / 800, 75), ('ts2 A', r2(18), 254.5), ('ts2', 20000 / r2(18), 78.6), ('ts3 A', 70000 / 150, 466.7), ('ts3 d', math.sqrt(4 * 70000 / 150 / P), 24.4), ('ts3 22', 70000 / r2(22), 184), ('đứt mảnh', 80000 / 200, 400)]:
    dem += 1
    if abs(a - b) > 10 ** -(len(str(b).split('.')[1]) if '.' in str(b) else 0) * .51: loi.append(('bài mẫu', ten, a, b))
print(f'{dem} phép kiểm, {len(loi)} lỗi'); [print(' ', x) for x in loi]; sys.exit(bool(loi))
