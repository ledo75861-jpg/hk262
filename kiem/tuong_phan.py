"""Độ tương phản của mọi màu chữ trên các nền mà chữ đó nằm lên."""
import re, sys
css = open('css/web.css', encoding='utf-8').read(); loi = 0
def L(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; c = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in c]; return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]
def tp(a, b): a, b = sorted((L(a), L(b)), reverse=True); return (a + .05) / (b + .05)
for ten, khoi in (('sáng', re.search(r':root\{([^}]+)\}', css)[1]), ('tối', re.search(r':root\[data-nen=toi\]\{([^}]+)\}', css)[1])):
    m = dict(re.findall(r'--(\w+):(#\w{6})', khoi)); m0 = m if ten == 'sáng' else {**m0, **m}; ds = [(c, n) for c in ('ink', 'mut', 'p', 'v', 'm', 'n', 's', 't', 'e', 'c') for n in ('bg', 'panel')] + [('ink', x) for x in ('vat', 'vat2', 'mt', 'nt', 'st', 'vt', 'tt', 'et', 'ct')] + [(c, n) for c in ('ink', 'p', 'v', 'm', 'n', 's', 't', 'e', 'c', 'dung', 'sai') for n in ('dungt', 'sait')]
    kem = [(c, n, round(tp(m0[c], m0[n]), 2)) for c, n in ds if tp(m0[c], m0[n]) < 4.5]; loi += len(kem); print(ten, 'thấp nhất', round(min(tp(m0[c], m0[n]) for c, n in ds), 2), kem)
    tone = ('tr2005', 'ee2011', 'mt1009', 'sp1031', 'en1003'); kt = [(c, n, round(tp(m0[c], m0[n]), 2)) for c in tone for n in ('bg', 'panel')]
    kem = [x for x in kt if x[2] < 4.5]; loi += len(kem); print(ten, 'tone môn thấp nhất', min(x[2] for x in kt), kem)
# dải đầu trang: chữ trắng trên tone của nền sáng, ở cả hai nền
dai = dict(re.findall(r'\[data-mon=(\w+)\]\{--mon:var\(--\w+\);--dai:(#\w{6})\}', css)); kem = [(k, round(tp('#FFFFFF', v), 2)) for k, v in dai.items() if tp('#FFFFFF', v) < 4.5]
if len(dai) != 5: kem.append(('thiếu dải đầu trang', len(dai)))
loi += len(kem); print('dải đầu trang thấp nhất', round(min(tp('#FFFFFF', v) for v in dai.values()), 2), kem)
sys.exit(bool(loi))
