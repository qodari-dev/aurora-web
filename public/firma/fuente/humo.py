"""Fondo del banner E5: borde de planeta con humo volumétrico, inspirado en la
portada de la presentación del logotipo. Ruido fractal con deformación de
dominio (domain warping) para que el humo se enrolle, iluminado desde el arco.
Las texturas de ruido son periódicas y el desplazamiento recorre un círculo,
así el bucle empalma."""
import sys, os
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter
from PIL import Image

import os as _os
W = int(_os.environ.get("HUMO_W", 1120))
H = int(_os.environ.get("HUMO_H", 240))
K = H / 240.0                      # px per design unit
WD = W / K                         # width in design units
PLANET = dict(cx=WD + 210, cy=240 + 170, r=540)
rng = np.random.default_rng(42)


def tile_noise(n, beta, seed):
    r = np.random.default_rng(seed)
    f = np.fft.fftfreq(n)
    fx, fy = np.meshgrid(f, f)
    k = np.sqrt(fx ** 2 + fy ** 2); k[0, 0] = 1
    amp = 1 / k ** (beta / 2); amp[0, 0] = 0
    z = np.real(np.fft.ifft2(amp * np.exp(1j * r.uniform(0, 2 * np.pi, (n, n)))))
    z = (z - z.mean()) / z.std()
    return z


N = 512
BASE = tile_noise(N, 3.0, 1)      # main billows
DETAIL = tile_noise(N, 2.8, 2)    # fine wisps
WX = tile_noise(N, 3.4, 3)        # warp fields
WY = tile_noise(N, 3.4, 4)

yy, xx = (np.mgrid[0:H, 0:W].astype(np.float32) + 0.5) / K


def sample(tex, x, y):
    return map_coordinates(tex, [y % N, x % N], order=1, mode="wrap")


def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def hexrgb(h):
    return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255


# Distance to the rim (positive outside the planet)
dist = np.hypot(xx - PLANET["cx"], yy - PLANET["cy"]) - PLANET["r"]
outside = np.maximum(dist, 0)
inside = np.maximum(-dist, 0)


def frame(t):
    """t in [0,1): loop phase of the smoke."""
    a = 2 * np.pi * t
    s = 0.2  # texture scale: px -> noise units
    x0, y0 = xx * s, yy * s
    # slow circular drift + flow along the rim (upward)
    ox, oy = 9 * np.cos(a), 9 * np.sin(a)
    qx = sample(WX, x0 * 0.6 + ox, y0 * 0.6 + oy)
    qy = sample(WY, x0 * 0.6 - oy + 50, y0 * 0.6 + ox + 50)
    wx, wy = x0 + 16 * qx, y0 + 16 * qy
    b = sample(BASE, wx, wy)
    d = sample(DETAIL, wx * 2.6 + 6 * qy, wy * 2.6 - 6 * qx)
    dens = 0.84 * b + 0.16 * d
    dens = gaussian_filter(dens, 1.4 * K)
    dens = (dens - dens.min()) / (dens.max() - dens.min())

    # where smoke lives: hugging the rim, fading to the left, never inside
    reach = np.exp(-outside / 300.0) * smooth(WD - 690, WD - 400, xx)
    hug = np.exp(-outside / 90.0)
    cover = smooth(0.34, 0.80, dens + 0.44 * hug - 0.25 * (1 - reach))
    cover *= reach * (1 - smooth(0, 6, inside))

    # light: brighter close to the rim and on the denser cores
    light = 0.35 + 0.75 * np.exp(-outside / 130.0)
    shade = smooth(0.40, 0.92, dens)

    bg = hexrgb("#111111")
    deep = hexrgb("#0e2a25")
    mid = hexrgb("#2e7a6c")
    hi = hexrgb("#8fe6d6")
    col = bg[None, None, :] * np.ones((H, W, 1), np.float32)
    smoke_col = (deep[None, None] * (1 - shade[..., None]) + mid[None, None] * shade[..., None])
    smoke_col = smoke_col * (1 - (light * shade)[..., None] ** 2) + hi[None, None] * ((light * shade)[..., None] ** 2)
    col = col * (1 - cover[..., None]) + smoke_col * cover[..., None]

    # planet interior: dark petrol, lit near the rim
    pin = smooth(0, 1.5, inside)[..., None]
    inner = hexrgb("#071512")[None, None] + hexrgb("#1f6a5d")[None, None] * np.exp(-inside / 26.0)[..., None] * 0.9
    col = col * (1 - pin) + inner * pin

    # halo and rim; the rim fades toward the bottom like in the cover
    along = 0.55 + 0.45 * (1 - yy / 240)
    pulse = 0.92 + 0.08 * np.cos(a)
    out_mask = (dist > 0).astype(np.float32)
    halo = (0.8 * np.exp(-outside / 46.0) * out_mask + 0.3 * np.exp(-inside / 16.0) * (1 - out_mask)) * along * pulse
    col = col + hexrgb("#3fe9cf")[None, None] * halo[..., None] * 0.55
    rim = np.exp(-(dist * K / 1.4) ** 2) * along
    col = col * (1 - rim[..., None]) + hexrgb("#ecfffb")[None, None] * rim[..., None]

    return (np.clip(col, 0, 1) * 255).astype(np.uint8)


if __name__ == "__main__":
    od = sys.argv[1]
    os.makedirs(od, exist_ok=True)
    phases = [float(p) for p in sys.argv[2:]] or [0.0]
    for p in phases:
        Image.fromarray(frame(p)).save(f"{od}/bg_{p:.4f}.png")
