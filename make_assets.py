#!/usr/bin/env python3
"""달빛콩 타로 — og.png(1200×630) · 앱 아이콘 생성 (PIL)
   실행: python3 make_assets.py
"""
import math, os, pathlib, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = pathlib.Path(__file__).parent
ICONS = ROOT / "icons"
ICONS.mkdir(exist_ok=True)

SERIF_B = "/workspace/fonts/GowunBatang-Bold.ttf"
SERIF_R = "/workspace/fonts/GowunBatang-Regular.ttf"
SANS_R = "/workspace/fonts/NanumGothic-Regular.ttf"
SANS_B = "/workspace/fonts/NanumGothic-Bold.ttf"

GOLD = (242, 214, 156)
GOLD_D = (232, 197, 127)
CREAM = (255, 246, 232)


def font(path, size):
    for p in (path, SANS_B if "Bold" in path else SANS_R):
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def vgrad(size, stops):
    """stops: [(pos0~1, (r,g,b)), ...] 세로 그라데이션"""
    w, h = size
    im = Image.new("RGB", (1, h))
    px = im.load()
    for y in range(h):
        t = y / max(1, h - 1)
        for i in range(len(stops) - 1):
            p0, c0 = stops[i]
            p1, c1 = stops[i + 1]
            if p0 <= t <= p1:
                k = (t - p0) / max(1e-6, p1 - p0)
                px[0, y] = tuple(int(c0[j] + (c1[j] - c0[j]) * k) for j in range(3))
                break
        else:
            px[0, y] = stops[-1][1]
    return im.resize((w, h), Image.BILINEAR)


def glow(size, spot, color, alpha=150, radius=1.0):
    """부드러운 방사형 빛 (RGBA) — 같은 크기 캔버스에 붙여 씀"""
    w, h = size
    g = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(g)
    cx, cy = spot
    r = int(max(w, h) * radius)
    steps = 46
    for i in range(steps):
        k = i / steps
        rr = int(r * (1 - k))
        a = int(alpha * (k ** 2.2))
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=a)
    g = g.filter(ImageFilter.GaussianBlur(30))
    layer = Image.new("RGBA", (w, h), color + (0,))
    layer.putalpha(g)
    return layer


def stars(d, w, h, n=90, seed=7):
    rnd = random.Random(seed)
    for _ in range(n):
        x, y = rnd.random() * w, rnd.random() * h
        # 글자 영역(왼쪽 텍스트 블록)에는 별을 찍지 않아요
        if x < 700 and 70 < y < 540:
            continue
        r = rnd.choice([0.9, 1.1, 1.4, 1.7, 2.1])
        a = rnd.randint(60, 210)
        d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 243, 214, a))


def crescent(size, fill, bg=None, cut=0.30):
    """초승달 RGBA 이미지 (마스크로 깎아냄)"""
    from PIL import ImageChops
    w, h = size
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, w + 1, h + 1], fill=255)
    cutm = Image.new("L", (w, h), 0)
    ImageDraw.Draw(cutm).ellipse([int(w * cut), int(-h * 0.12), int(w * (cut + 0.96)), int(h * 0.88)], fill=255)
    mask = ImageChops.subtract(mask, cutm)
    im = Image.new("RGBA", (w, h), fill + (255,))
    im.putalpha(mask)
    return im


def small_star(d, cx, cy, r, fill):
    pts = []
    for i in range(8):
        a = -math.pi / 2 + i * math.pi / 4
        rr = r if i % 2 == 0 else r * 0.36
        pts.append((cx + math.cos(a) * rr, cy + math.sin(a) * rr))
    d.polygon(pts, fill=fill)


def tarot_card(w, h, art_draw=None):
    """카드 한 장 RGBA (그림 포함)"""
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    pad = 2
    d.rounded_rectangle([pad, pad, w - pad - 1, h - pad - 1], radius=int(w * 0.09),
                        fill=(38, 30, 64, 255), outline=GOLD + (200,), width=2)
    # 안쪽 이중 테두리
    d.rounded_rectangle([pad + 9, pad + 9, w - pad - 10, h - pad - 10], radius=int(w * 0.06),
                        outline=GOLD + (90,), width=1)
    # 카드 안 별
    rnd = random.Random(int(w + h))
    for _ in range(14):
        x = rnd.uniform(w * 0.1, w * 0.9)
        y = rnd.uniform(h * 0.06, h * 0.94)
        r = rnd.choice([0.8, 1.1, 1.4])
        d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 243, 214, 120))
    if art_draw:
        art_draw(im, d, w, h)
    else:
        mw = int(w * 0.44)
        moon = crescent((mw, mw), GOLD)
        im.alpha_composite(moon, (int(w * 0.44), int(h * 0.30)))
        small_star(d, int(w * 0.33), int(h * 0.36), int(w * 0.055), GOLD + (230,))
        small_star(d, int(w * 0.66), int(h * 0.60), int(w * 0.04), GOLD + (170,))
    return im


def make_og():
    W, H = 1200, 630
    bg = vgrad((W, H), [(0, (26, 19, 54)), (0.5, (18, 13, 36)), (1, (11, 8, 23))]).convert("RGBA")
    bg.alpha_composite(glow((W, H), (600, -40), (126, 98, 180), 190, 0.75))
    bg.alpha_composite(glow((W, H), (1150, 90), GOLD, 70, 0.55))
    bg.alpha_composite(glow((W, H), (60, 660), (74, 60, 107), 150, 0.7))
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    stars(ImageDraw.Draw(layer), W, H, 110)
    bg.alpha_composite(layer)

    d = ImageDraw.Draw(bg)

    # 오른쪽 카드 3장
    cw, ch = 196, 314
    glow_c = glow((620, 560), (310, 280), GOLD, 120, 0.62)
    bg.alpha_composite(glow_c, (700, 30))

    cards = []
    for ang in (-15, 0, 15):
        c = tarot_card(cw, ch)
        cards.append(c.rotate(ang, resample=Image.BICUBIC, expand=True))
    # 가운데가 위로 오도록
    bg.alpha_composite(cards[0], (678, 190))
    bg.alpha_composite(cards[2], (930, 194))
    bg.alpha_composite(cards[1], (804, 156))

    # 왼쪽 텍스트
    x = 76
    f_kick = font(SANS_B, 15)
    f_title = font(SERIF_B, 72)
    f_sub = font(SANS_R, 22)
    f_pill = font(SANS_R, 16)
    f_url = font(SANS_R, 16)

    d.text((x, 92), "2026 · 오늘의 운세", font=f_kick, fill=GOLD_D + (255,))
    d.text((x, 122), "달빛콩 타로", font=f_title, fill=(255, 248, 236, 255))
    d.text((x, 208), "오늘의 카드 한 장", font=f_title, fill=GOLD + (255,))

    d.text((x, 316), "총운 · 재물운 · 연애운 중 골라서,", font=f_sub, fill=(255, 246, 232, 190))
    d.text((x, 352), "마음이 끌리는 카드를 뒤집어 보세요.", font=f_sub, fill=(255, 246, 232, 190))

    # 알약(pill)은 반투명 오버레이로 따로 그려 합성
    pill_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    pd = ImageDraw.Draw(pill_layer)
    pills = ["22장 메이저 아르카나", "행운 컬러 · 행운 아이템", "개인정보 없음"]
    px = x
    for t in pills:
        tw = d.textlength(t, font=f_pill)
        pd.rounded_rectangle([px, 414, px + tw + 32, 452], radius=19,
                             fill=(242, 214, 156, 22), outline=(242, 214, 156, 110), width=1)
        pd.text((px + 16, 423), t, font=f_pill, fill=GOLD + (240,))
        px += tw + 32 + 10
    bg.alpha_composite(pill_layer)

    d.text((x, 496), "dandankong95.github.io/dandan-tarot", font=f_url, fill=(255, 246, 232, 110))

    bg.convert("RGB").save(ROOT / "og.png", optimize=True)
    print("og.png", bg.size)


def make_icon(size, maskable=False):
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0)).convert("RGB")
    im = vgrad((size, size), [(0, (59, 46, 94)), (0.55, (27, 21, 51)), (1, (14, 11, 28))]).convert("RGBA")
    im.alpha_composite(glow((size, size), (size * 0.5, size * 0.16), (150, 120, 210), 200, 0.7))
    d = ImageDraw.Draw(im)
    r = int(size * 0.235)
    if not maskable:
        d.rounded_rectangle([size * 0.045, size * 0.045, size * 0.955, size * 0.955],
                            radius=r, outline=GOLD + (90,), width=max(1, size // 200))
    scale = 0.40 if maskable else 0.60
    mw = int(size * scale)
    moon = crescent((mw, mw), GOLD, cut=0.24)
    im.alpha_composite(moon, (int((size - mw) / 2 + mw * 0.10), int((size - mw) / 2)))
    d = ImageDraw.Draw(im)
    small_star(d, size * 0.76, size * 0.30, size * (0.040 if not maskable else 0.028), GOLD + (225,))

    return im


def main():
    make_og()
    for name, size, mask in [("icon-512.png", 512, False),
                             ("icon-192.png", 192, False),
                             ("icon-maskable-512.png", 512, True)]:
        make_icon(size, mask).convert("RGB").save(ICONS / name, optimize=True)
        print("icons/" + name)
    make_icon(180, False).convert("RGB").save(ROOT / "apple-touch-icon.png", optimize=True)
    print("apple-touch-icon.png")


if __name__ == "__main__":
    main()
