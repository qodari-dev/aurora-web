"""E5 v2: el humo no se detiene. Cambia a 7,5 cuadros por segundo durante todo
el bucle; mientras el logo se arma se agregan cuadros intermedios (15 por
segundo) en los que solo se mueve el logo."""
import sys, os
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
import humo

FRAMES = 240
LOGO = (148, 214)
SMOKE_STEP = int(os.environ.get("SMOKE_STEP", 4))
logo_dir, out_dir = sys.argv[1], sys.argv[2]
os.makedirs(out_dir, exist_ok=True)
idx = []; f = 0
while f < FRAMES:
    idx.append(f); f += 2 if LOGO[0] <= f < LOGO[1] else SMOKE_STEP
cache, lines = {}, []
for i, f in enumerate(idx):
    st = (f // SMOKE_STEP) * SMOKE_STEP
    if st not in cache:
        cache[st] = Image.fromarray(humo.frame(st / FRAMES)).convert("RGBA")
    bg = cache[st].copy()
    bg.alpha_composite(Image.open(f"{logo_dir}/element-{f:03d}.png").convert("RGBA"))
    p = f"{out_dir}/c{f:03d}.png"; bg.convert("RGB").save(p)
    nxt = idx[i + 1] if i + 1 < len(idx) else FRAMES
    lines.append(f"file '{os.path.abspath(p)}'\nduration {(nxt - f) / 30:.4f}\n")
lines.append(f"file '{os.path.abspath(p)}'\n")
open(f"{out_dir}/list.txt", "w").write("".join(lines))
print(len(idx), "frames,", len(cache), "smoke states")
