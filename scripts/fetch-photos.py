#!/usr/bin/env python3
"""
블로그·여행지 사진 수집 — Wikimedia Commons 에서 '퍼블릭 도메인 / CC0' 실사만 받는다.

- 저작권 리스크 0: LicenseShortName 이 CC0 또는 Public domain 인 파일만 통과시킨다.
- 출처·라이선스는 public/blog-images/credits.json 에 남긴다.
- 결과는 public/blog-images/{key}-{n}.jpg 로 저장(로컬 서빙, 외부 요청 없음).
"""
from __future__ import annotations

import json
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/blog-images"
API = "https://commons.wikimedia.org/w/api.php"
UA = "BizaitoTrip/1.0 (https://travel.bizaito.com; support@travel.bizaito.com)"

OK_LICENSES = ("cc0", "public domain", "pd-", "pd ", "no restrictions", "copyrighted free use")


def api(params: dict) -> dict:
    params = {**params, "format": "json", "formatversion": "2"}
    url = f"{API}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as res:
        return json.loads(res.read().decode("utf-8"))


def license_ok(meta: dict) -> bool:
    short = (meta.get("LicenseShortName", {}).get("value") or "").strip().lower()
    lic = (meta.get("License", {}).get("value") or "").strip().lower()
    blob = f"{short} {lic}"
    return any(token in blob for token in OK_LICENSES) and "by-sa" not in blob and "by-nc" not in blob


def search(term: str, want: int) -> list[dict]:
    data = api(
        {
            "action": "query",
            "generator": "search",
            "gsrsearch": f"{term} filetype:bitmap",
            "gsrnamespace": "6",
            "gsrlimit": "40",
            "prop": "imageinfo",
            "iiprop": "url|size|extmetadata",
            "iiurlwidth": "1600",
        }
    )
    pages = data.get("query", {}).get("pages", [])
    picked = []
    for page in pages:
        info = (page.get("imageinfo") or [{}])[0]
        meta = info.get("extmetadata") or {}
        if not license_ok(meta):
            continue
        if info.get("width", 0) < 1200 or info.get("height", 0) < 800:
            continue
        # 세로 사진은 카드에 넣기 어렵다 → 가로 우선
        if info.get("height", 0) > info.get("width", 0):
            continue
        picked.append(
            {
                "title": page.get("title", ""),
                "thumb": info.get("thumburl") or info.get("url"),
                "page": info.get("descriptionurl"),
                "width": info.get("thumbwidth"),
                "height": info.get("thumbheight"),
                "license": meta.get("LicenseShortName", {}).get("value", ""),
                "artist": (meta.get("Artist", {}).get("value") or "").replace("\n", " ")[:160],
            }
        )
        if len(picked) >= want:
            break
    return picked


def download(url: str, dest: Path) -> bool:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=60) as res:
            data = res.read()
    except Exception as exc:  # noqa: BLE001
        print(f"  ! 내려받기 실패 {url}: {exc}", file=sys.stderr)
        return False
    if len(data) < 30_000:
        return False
    dest.write_bytes(data)
    return True


def main() -> int:
    spec = json.loads((ROOT / "scripts/photo-sources.json").read_text(encoding="utf-8"))
    OUT.mkdir(parents=True, exist_ok=True)
    credits_path = OUT / "credits.json"
    credits: dict[str, list[dict]] = (
        json.loads(credits_path.read_text(encoding="utf-8")) if credits_path.exists() else {}
    )

    for key, cfg in spec.items():
        if key.startswith("_"):
            continue
        want = cfg["count"]
        have = len(credits.get(key, []))
        if have >= want:
            continue
        print(f"[{key}] '{cfg['terms'][0]}' 검색 (필요 {want}, 보유 {have})")
        seen_titles = {item["title"] for item in credits.get(key, [])}
        for term in cfg["terms"]:
            for cand in search(term, want * 2):
                if len(credits.get(key, [])) >= want:
                    break
                if cand["title"] in seen_titles:
                    continue
                index = len(credits.get(key, [])) + 1
                dest = OUT / f"{key}-{index}.jpg"
                if not download(cand["thumb"], dest):
                    continue
                seen_titles.add(cand["title"])
                credits.setdefault(key, []).append(
                    {
                        "file": dest.name,
                        "title": cand["title"],
                        "page": cand["page"],
                        "license": cand["license"],
                        "artist": cand["artist"],
                        "term": term,
                    }
                )
                print(f"  + {dest.name} ({cand['license']})")
                time.sleep(0.5)
            if len(credits.get(key, [])) >= want:
                break
        credits_path.write_text(json.dumps(credits, ensure_ascii=False, indent=2), encoding="utf-8")

    missing = {k: len(v) for k, v in credits.items()}
    print("완료:", missing)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
