import sys
from PIL import Image
src, out, f, t = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
im = Image.open(src).convert('RGBA')
w, h = im.size
if f < 100:
    t = max(t, f)
    col = []
    for y in range(h):
        p = y / h * 100
        a = 1.0 if p <= f else (0.0 if p >= t or t == f else 1 - (p - f) / (t - f))
        col.append(int(a * 255))
    mask = Image.new('L', (1, h)); mask.putdata(col); mask = mask.resize((w, h))
    r, g, b, al = im.split()
    al = Image.composite(al, Image.new('L', (w, h), 0), mask)
    im = Image.merge('RGBA', (r, g, b, al))
im.save(out, optimize=True)
print(out, im.size)
