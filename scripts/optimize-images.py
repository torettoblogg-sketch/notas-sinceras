"""Optimize only the temporary deployment copies; never commit changed originals."""
from pathlib import Path
from PIL import Image, ImageOps
from io import BytesIO

root = Path("images")
before = after = changed = 0
for p in root.rglob("*"):
    if not p.is_file() or p.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
        continue
    size = p.stat().st_size
    before += size
    after += size
    if size < 150_000:
        continue
    try:
        with Image.open(p) as original:
            if getattr(original, "is_animated", False):
                continue
            fmt = original.format
            if fmt not in {"JPEG", "PNG", "WEBP"}:
                continue
            image = ImageOps.exif_transpose(original)
            image.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
            options = {}
            if fmt == "JPEG":
                image = image.convert("RGB")
                options = {"quality": 85, "optimize": True, "progressive": True}
            elif fmt == "WEBP":
                options = {"quality": 85, "method": 4}
            else:
                options = {"optimize": True}
            if original.info.get("icc_profile"):
                options["icc_profile"] = original.info["icc_profile"]
            out = BytesIO()
            image.save(out, format=fmt, **options)
            data = out.getvalue()
            if len(data) < size:
                tmp = p.with_name(p.name + ".optimized")
                tmp.write_bytes(data)
                tmp.replace(p)
                after += len(data) - size
                changed += 1
    except Exception as exc:
        print(f"Skipped {p}: {exc}")
print(f"Optimized {changed} images: {before:,} -> {after:,} bytes")
