#!/usr/bin/env python3
"""비자이토 트립 대표 OG 이미지(1200×630) 생성.

레이더 허브·시도·장소(spot) 페이지처럼 장소 실사 사진이 없는 페이지가
카카오톡·문자 공유 카드에 쓸 대표 이미지다.

출력: public/logo/trip-og-1200x630.png
사용: python3 scripts/make-og-wide.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
MARK = ROOT / "public/logo/trip-mark.png"
OUT = ROOT / "public/logo/trip-og-1200x630.png"
FONT = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf"

W, H = 1200, 630
PAPER = "#fbf9f5"
INK = "#14181d"
MUTED = "#6c675e"
LINE = "#e3ddd2"
GOLD = "#9d7024"
SEA_SOFT = "#e6eff6"
WHITE = "#ffffff"


def rgb(value: str):
    value = value.lstrip("#")
    return tuple(int(value[i : i + 2], 16) for i in (0, 2, 4))


def font(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT, size)


def text(img, xy, value, size, color, bold=0, anchor="la"):
    d = ImageDraw.Draw(img)
    fill = rgb(color)
    d.text(xy, value, font=font(size), fill=fill, stroke_width=bold, stroke_fill=fill, anchor=anchor)


def main() -> int:
    if not MARK.exists():
        raise SystemExit(f"로고 원본을 찾을 수 없습니다: {MARK}")

    img = Image.new("RGB", (W, H), rgb(PAPER))
    d = ImageDraw.Draw(img)

    # 얇은 잉크 괘선 프레임 — 매거진 표지 느낌.
    d.rectangle([28, 28, W - 28, H - 28], outline=rgb(LINE), width=2)

    # 오른쪽 로고 뒤 은은한 바다색 원.
    cx, cy, radius = 946, 312, 214
    d.ellipse([cx - radius, cy - radius, cx + radius, cy + radius], fill=rgb(SEA_SOFT))

    # 공식 로고(글로브+나침반) 그대로.
    mark = Image.open(MARK).convert("RGBA")
    mark = mark.crop(mark.getbbox())
    target = 316
    ratio = target / max(mark.size)
    mark = mark.resize((round(mark.width * ratio), round(mark.height * ratio)), Image.LANCZOS)
    img.paste(mark, (cx - mark.width // 2, cy - mark.height // 2), mark)

    # 왼쪽 텍스트 블록.
    x = 84
    text(img, (x, 92), "BIZAITO TRIP", 22, GOLD, bold=1)
    text(img, (x, 126), "비자이토 트립", 84, INK, bold=3)
    d.rectangle([x, 250, x + 72, 255], fill=rgb(GOLD))

    text(img, (x, 284), "어디로 갈지부터,", 42, INK, bold=1)
    text(img, (x, 340), "얼마 쓸지까지 한 화면에서.", 42, INK, bold=1)

    text(img, (x, 424), "축제 · 산 · 사찰 · 해수욕장 · 박물관 전국 여행 데이터", 22, MUTED)

    # 하단 주소.
    d.line([(x, 516), (W - 84, 516)], fill=rgb(LINE), width=2)
    text(img, (x, 540), "travel.bizaito.com", 24, MUTED, bold=1)
    text(img, (W - 84, 540), "11개국 여행 가이드 · 예산 계산 · 일정", 20, MUTED, anchor="ra")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, optimize=True)
    print("생성:", OUT, img.size)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
