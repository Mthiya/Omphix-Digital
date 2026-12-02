"""Generate Omphix Digital brand assets (logo tile, favicon, social preview).

Run from the project root: python3 assets-src/make_brand_assets.py
"""

from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "client" / "public"
PUBLIC.mkdir(parents=True, exist_ok=True)

NAVY = (5, 11, 36)
INK = (10, 20, 56)
VIOLET = (91, 27, 255)
VIOLET_BRIGHT = (110, 43, 255)
CYAN = (0, 184, 255)
WHITE = (247, 248, 252)
MIST = (174, 182, 204)

SPACE_GROTESK = str(ROOT / "assets-src" / "SpaceGrotesk.ttf")
INTER = str(ROOT / "assets-src" / "Inter.ttf")


def lerp(a: tuple[int, int, int], b: tuple[int, int, int], t: float) -> tuple[int, int, int]:
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))  # type: ignore[return-value]


def gradient(size: int) -> Image.Image:
    small = Image.new("RGB", (64, 64))
    pixels = small.load()
    for y in range(64):
        for x in range(64):
            t = (x + y) / 126
            pixels[x, y] = lerp(VIOLET_BRIGHT, CYAN, t)
    return small.resize((size, size), Image.Resampling.BICUBIC)


def ring_mask(size: int, inset: int, width: int, gap_start: int = 45, gap_end: int = 315) -> Image.Image:
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    box = (inset, inset, size - inset, size - inset)
    draw.arc(box, start=gap_start, end=gap_end, width=width, fill=255)

    radius = (size - 2 * inset) / 2
    center = size / 2
    for angle in (gap_start, gap_end):
        rad = math.radians(angle)
        x = center + radius * math.cos(rad)
        y = center + radius * math.sin(rad)
        draw.ellipse(
            (x - width / 2, y - width / 2, x + width / 2, y + width / 2),
            fill=255,
        )
    return mask


def draw_mark(canvas: Image.Image, box: tuple[int, int, int, int]) -> None:
    """Draw the Omphix mark (gradient ring, cyan node prism) into a box."""
    x0, y0, x1, y1 = box
    size = min(x1 - x0, y1 - y0)
    x0 = x0 + (x1 - x0 - size) // 2
    y0 = y0 + (y1 - y0 - size) // 2

    mark = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    mask = ring_mask(size, inset=round(size * 0.19), width=round(size * 0.105))
    grad = gradient(size).convert("RGBA")
    mark.paste(grad, (0, 0), mask)

    draw = ImageDraw.Draw(mark)
    c = size / 2
    d = size * 0.16
    prism = [(c, c - d), (c + d, c), (c, c + d), (c - d, c)]
    draw.line(prism + [prism[0]], fill=CYAN + (255,), width=round(size * 0.028), joint="curve")

    node_r = size * 0.052
    nx = c + (size / 2 - size * 0.19) * math.cos(0)
    ny = c + (size / 2 - size * 0.19) * math.sin(0)
    draw.ellipse((nx - node_r, ny - node_r, nx + node_r, ny + node_r), fill=CYAN + (255,))

    canvas.alpha_composite(mark, (x0, y0))


def rounded_tile(size: int) -> Image.Image:
    tile = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    shape = Image.new("L", (size, size), 0)
    ImageDraw.Draw(shape).rounded_rectangle((0, 0, size - 1, size - 1), radius=round(size * 0.22), fill=255)

    base = Image.new("RGBA", (size, size), NAVY + (255,))
    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    gdraw.ellipse(
        (size * 0.45, size * 0.45, size * 1.15, size * 1.15),
        fill=VIOLET + (120,),
    )
    glow = glow.filter(ImageFilter.GaussianBlur(size * 0.18))
    base.alpha_composite(glow)
    tile.paste(base, (0, 0), shape)

    draw_mark(tile, (round(size * 0.2), round(size * 0.2), round(size * 0.8), round(size * 0.8)))
    return tile


def save_logo() -> None:
    tile = rounded_tile(512)
    tile.save(PUBLIC / "logo-mark.png")
    tile.resize((128, 128), Image.Resampling.LANCZOS).save(PUBLIC / "favicon.png")


def text_mask(text: str, font: ImageFont.FreeTypeFont, size: tuple[int, int]) -> Image.Image:
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).text((0, 0), text, font=font, fill=255)
    return mask


def paste_gradient_text(
    canvas: Image.Image,
    xy: tuple[int, int],
    text: str,
    font: ImageFont.FreeTypeFont,
) -> None:
    left, top = xy
    bbox = font.getbbox(text)
    width = bbox[2] - bbox[0] + 8
    height = bbox[3] - bbox[1] + 8
    mask = Image.new("L", (width, height), 0)
    ImageDraw.Draw(mask).text((4 - bbox[0], 4 - bbox[1]), text, font=font, fill=255)
    grad = gradient(max(width, height)).resize((width, height), Image.Resampling.BICUBIC).convert("RGBA")
    canvas.paste(grad, (left - 4, top - 4), mask)


def save_og() -> None:
    width, height = 1200, 630
    img = Image.new("RGBA", (width, height), NAVY + (255,))

    # Soft brand glows.
    glow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    gdraw.ellipse((760, -220, 1420, 440), fill=VIOLET + (110,))
    gdraw.ellipse((-260, 360, 420, 900), fill=CYAN + (60,))
    glow = glow.filter(ImageFilter.GaussianBlur(110))
    img.alpha_composite(glow)

    # Technical grid.
    grid = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    for x in range(0, width, 48):
        gd.line((x, 0, x, height), fill=(255, 255, 255, 10), width=1)
    for y in range(0, height, 48):
        gd.line((0, y, width, y), fill=(255, 255, 255, 10), width=1)
    img.alpha_composite(grid)

    # Logo lockup.
    tile = rounded_tile(88)
    img.alpha_composite(tile, (80, 56))
    wordmark_font = ImageFont.truetype(SPACE_GROTESK, 34)
    draw = ImageDraw.Draw(img)
    draw.text((188, 76), "omphix", font=wordmark_font, fill=WHITE)
    omphix_width = draw.textlength("omphix", font=wordmark_font)
    draw.text((188 + omphix_width + 10, 84), "digital", font=ImageFont.truetype(INTER, 22), fill=CYAN)

    # Headline.
    headline = ImageFont.truetype(SPACE_GROTESK, 76)
    draw.text((80, 220), "Built to hold.", font=headline, fill=WHITE)
    paste_gradient_text(img, (80, 312), "Engineered to move.", headline)

    # Subline + footer line.
    sub = ImageFont.truetype(INTER, 27)
    draw.text((84, 446), "IT Managed Services  ·  Cloud Services  ·  AI & Data", font=sub, fill=MIST)
    draw.line((84, 520, 1116, 520), fill=(255, 255, 255, 34), width=1)
    foot = ImageFont.truetype(INTER, 23)
    draw.text((84, 546), "Omphix Digital — Johannesburg, South Africa", font=foot, fill=MIST)
    draw.text((930, 546), "omphixdigital.co.za", font=foot, fill=CYAN)

    img.convert("RGB").save(PUBLIC / "og-image.png", quality=92)


if __name__ == "__main__":
    save_logo()
    save_og()
    print("Wrote", PUBLIC / "logo-mark.png", PUBLIC / "favicon.png", PUBLIC / "og-image.png")
