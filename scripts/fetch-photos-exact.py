#!/usr/bin/env python3
"""
photo-picks.json 에 적은 Wikimedia Commons 파일만 내려받는다.
- 라이선스를 한 번 더 확인해 CC0/Public domain 이 아니면 건너뛴다(저작권 리스크 0).
- 출처·라이선스·작가를 public/blog-images/credits.json 에 남긴다.
"""
from __future__ import annotations

import io
import json
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/blog-images"
API = "https://commons.wikimedia.org/w/api.php"
UA = "BizaitoTrip/1.0 (https://travel.bizaito.com; support@travel.bizaito.com)"
OK_LICENSES = ("cc0", "public domain", "no restrictions", "copyrighted free use")
BAD = ("by-sa", "by-nc", "by-sa", "kogl")


def info(title: str) -> dict | None:
    params = {
        "action": "query",
        "format": "json",
        "formatversion": "2",
        "titles": f"File:{title}",
        "prop": "imageinfo",
        "iiprop": "url|size|extmetadata",
        "iiurlwidth": "1600",
    }
    req = urllib.request.Request(f"{API}?{urllib.parse.urlencode(params)}", headers={"User-Agent": UA})
    data = json.loads(urllib.request.urlopen(req, timeout=30).read())
    pages = data.get("query", {}).get("pages", [])
    if not pages or "missing" in pages[0]:
        return None
    ii = (pages[0].get("imageinfo") or [{}])[0]
    return ii


def main() -> int:
    picks = json.loads((ROOT / "scripts/photo-picks.json").read_text(encoding="utf-8"))
    OUT.mkdir(parents=True, exist_ok=True)
    credits: dict[str, list[dict]] = {}

    for key, titles in picks.items():
        if key.startswith("_"):
            continue
        dests = []
        for i, title in enumerate(titles, start=1):
            ii = info(title)
            if not ii:
                print(f"  ! 없음: {title}", file=sys.stderr)
                continue
            meta = ii.get("extmetadata", {})
            lic = (meta.get("LicenseShortName", {}).get("value") or "")
            blob = (lic + " " + (meta.get("License", {}).get("value") or "")).lower()
            if not any(t in blob for t in OK_LICENSES) or any(b in blob for b in BAD):
                print(f"  ! 라이선스 제외({lic}): {title}", file=sys.stderr)
                continue
            dest = OUT / f"{key}-{len(dests) + 1}.jpg"
            req = urllib.request.Request(ii.get("thumburl") or ii["url"], headers={"User-Agent": UA})
            raw = urllib.request.urlopen(req, timeout=60).read()
            img = Image.open(io.BytesIO(raw)).convert("RGB")
            if img.width > 1400:
                img = img.resize((1400, round(img.height * 1400 / img.width)), Image.LANCZOS)
            img.save(dest, "JPEG", quality=82, optimize=True, progressive=True)
            dests.append(
                {
                    "file": dest.name,
                    "title": title,
                    "page": ii.get("descriptionurl"),
                    "license": lic,
                    "artist": (meta.get("Artist", {}).get("value") or "").replace("\n", " ")[:160],
                }
            )
            print(f"  + {dest.name} ← {title[:60]} ({lic})")
        credits[key] = dests

    (OUT / "credits.json").write_text(json.dumps(credits, ensure_ascii=False, indent=2), encoding="utf-8")
    print({k: len(v) for k, v in credits.items()})
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
