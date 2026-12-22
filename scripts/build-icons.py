#!/usr/bin/env python3
"""Hasilkan icons/*.png dari icons/icons.b64.json.

Ikon disimpan di repo sebagai teks base64 (repo ini hanya berisi file teks),
lalu di-decode menjadi PNG saat deploy GitHub Pages atau saat menjalankan
PWA secara lokal:

    python3 scripts/build-icons.py
"""

import base64
import hashlib
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCE = ROOT / "icons" / "icons.b64.json"


def main() -> int:
    data = json.loads(SOURCE.read_text(encoding="utf-8"))
    for name, entry in sorted(data["icons"].items()):
        raw = base64.b64decode(entry["base64"])
        digest = hashlib.sha256(raw).hexdigest()
        expected = entry.get("sha256")
        if expected and digest != expected:
            print(f"GAGAL {name}: sha256 tidak cocok", file=sys.stderr)
            return 1
        target = ROOT / "icons" / name
        target.write_bytes(raw)
        print(f"OK icons/{name} ({len(raw)} byte, sha256 {digest[:12]}...)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
