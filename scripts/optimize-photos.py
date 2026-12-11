#!/usr/bin/env python3
"""public/blog-images 의 실사를 웹 크기로 줄인다(정적 배포 용량·속도). 원본 비율 유지."""
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "public/blog-images"
MAX_W = 1400
QUALITY = 82

total_before = total_after = 0
for path in sorted(OUT.glob("*.jpg")):
    before = path.stat().st_size
    total_before += before
    if before < 120_000:
        total_after += before
        continue
    img = Image.open(path).convert("RGB")
    if img.width > MAX_W:
        ratio = MAX_W / img.width
        img = img.resize((MAX_W, round(img.height * ratio)), Image.LANCZOS)
    img.save(path, "JPEG", quality=QUALITY, optimize=True, progressive=True)
    after = path.stat().st_size
    total_after += after
    print(f"{path.name}: {before // 1024}KB → {after // 1024}KB")

print(f"합계 {total_before // 1024}KB → {total_after // 1024}KB")
