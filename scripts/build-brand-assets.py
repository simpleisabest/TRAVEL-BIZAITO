#!/usr/bin/env python3
"""
비자이토 트립 브랜드 자산 생성.

대표님이 주신 지구본+나침반 이미지(흰 배경 JPG)에서 바깥 흰 여백만 투명하게 따고,
파비콘·PWA 아이콘·헤더 로고를 만든다. 새로 그리는 요소는 없다.

- 바깥 흰 배경: 테두리에서 이어진 흰색만 지운다(플러드필).
  나침반 안쪽 흰 판·지구본 하이라이트는 물체 안쪽이라 그대로 남는다.
- 가장자리: 흰색과의 차이를 알파로 바꿔 계단 없이 부드럽게.

원본: attachments/2026-12-08/1000150544-394852adb504454a977035eaa1b2bd44.jpg
"""
from __future__ import annotations

import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT.parent / "attachments/2026-12-08/1000150544-394852adb504454a977035eaa1b2bd44.jpg"
PUBLIC = ROOT / "public"

# 배경으로 볼 흰색 허용 오차(JPEG 잡음 포함)
BG_TOLERANCE = 18
# 가장자리 알파를 키울 거리(px)
FEATHER = 1.6


def cutout(path: Path) -> Image.Image:
    rgb = np.asarray(Image.open(path).convert("RGB")).astype(np.int16)
    h, w, _ = rgb.shape

    # 1) 테두리에서 이어진 '흰색'만 배경으로 표시한다.
    dist_from_white = 255 - rgb.min(axis=2)  # 흰색이면 0, 진한 색이면 큼
    near_white = dist_from_white <= BG_TOLERANCE
    bg = np.zeros((h, w), dtype=bool)
    queue: deque[tuple[int, int]] = deque()
    for x in range(w):
        for y in (0, h - 1):
            if near_white[y, x] and not bg[y, x]:
                bg[y, x] = True
                queue.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if near_white[y, x] and not bg[y, x]:
                bg[y, x] = True
                queue.append((y, x))
    while queue:
        y, x = queue.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and near_white[ny, nx] and not bg[ny, nx]:
                bg[ny, nx] = True
                queue.append((ny, nx))

    # 2) 배경과 맞닿은 띠에서만 알파를 부드럽게 만든다.
    bg_img = Image.fromarray((bg * 255).astype(np.uint8))
    band = np.asarray(bg_img.filter(ImageFilter.MaxFilter(9))) > 0
    # 흰색과의 차이를 0~255 알파로: 완전 흰색 0, 충분히 진하면 255
    alpha_soft = np.clip(dist_from_white.astype(np.float32) / (BG_TOLERANCE * 3.0), 0.0, 1.0) * 255.0
    alpha = np.full((h, w), 255.0, dtype=np.float32)
    alpha[bg] = 0.0
    edge = band & ~bg
    alpha[edge] = alpha_soft[edge]

    # 3) 가장자리 한 번 더 부드럽게(계단 제거) — 안쪽은 건드리지 않는다.
    alpha_img = Image.fromarray(alpha.astype(np.uint8)).filter(ImageFilter.GaussianBlur(FEATHER))
    alpha = np.minimum(np.asarray(alpha_img).astype(np.float32), alpha + 40.0)
    alpha[bg] = 0.0

    out = np.dstack([rgb.astype(np.uint8), alpha.astype(np.uint8)])
    img = Image.fromarray(out, mode="RGBA")

    # 4) 투명 여백을 잘라 물체에 딱 맞춘다(여백 2%).
    bbox = img.split()[3].point(lambda v: 255 if v > 8 else 0).getbbox()
    if bbox:
        img = img.crop(bbox)
        pad = max(4, int(max(img.size) * 0.02))
        canvas = Image.new("RGBA", (img.width + pad * 2, img.height + pad * 2), (0, 0, 0, 0))
        canvas.paste(img, (pad, pad), img)
        img = canvas
    return img


def square(img: Image.Image, size: int, fill: float = 0.9, background=None) -> Image.Image:
    """정사각 캔버스 가운데에 fill 비율로 앉힌다."""
    canvas = Image.new("RGBA", (size, size), background or (0, 0, 0, 0))
    target = int(size * fill)
    scale = min(target / img.width, target / img.height)
    resized = img.resize((max(1, round(img.width * scale)), max(1, round(img.height * scale))), Image.LANCZOS)
    canvas.paste(resized, ((size - resized.width) // 2, (size - resized.height) // 2), resized)
    return canvas


def main() -> int:
    if not SRC.exists():
        print(f"원본을 찾을 수 없습니다: {SRC}", file=sys.stderr)
        return 1

    mark = cutout(SRC)
    (PUBLIC / "logo").mkdir(parents=True, exist_ok=True)
    (PUBLIC / "icons").mkdir(parents=True, exist_ok=True)

    # 큰 로고(원본 비율 유지)
    big = mark.copy()
    big.thumbnail((1024, 1024), Image.LANCZOS)
    big.save(PUBLIC / "logo/trip-mark.png", optimize=True)

    # 헤더·카드용 512 정사각 투명
    square(mark, 512, 0.94).save(PUBLIC / "logo/trip-mark-512.png", optimize=True)
    # 파비콘 소스
    square(mark, 256, 0.96).save(PUBLIC / "logo/trip-mark-256.png", optimize=True)

    # PWA 아이콘
    square(mark, 192, 0.9).save(PUBLIC / "icons/icon-192.png", optimize=True)
    square(mark, 512, 0.9).save(PUBLIC / "icons/icon-512.png", optimize=True)
    # maskable: 안전 영역(가운데 80%) 안에만 그린다
    square(mark, 512, 0.72).save(PUBLIC / "icons/icon-maskable-512.png", optimize=True)
    # apple-touch-icon은 투명을 지원하지 않는다 → 브랜드 종이색 배경
    apple_bg = Image.new("RGBA", (180, 180), (251, 247, 241, 255))
    apple = square(mark, 180, 0.82)
    apple_bg.paste(apple, (0, 0), apple)
    apple_bg.convert("RGB").save(PUBLIC / "icons/apple-touch-icon.png", optimize=True)

    # favicon.ico (16/32/48)
    ico = square(mark, 48, 0.96)
    ico.save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

    # OG 이미지(1200×630) — 종이색 바탕에 로고 + 이름은 Next의 opengraph-image가 담당하므로
    # 여기서는 소셜 공유용 정사각 로고만 남긴다.
    square(mark, 630, 0.86).save(PUBLIC / "logo/trip-og.png", optimize=True)

    print("생성 완료:", sorted(p.name for p in (PUBLIC / "icons").iterdir()))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
