"""Shrinks any oversized image in image/ so the site stays fast.
Runs automatically on GitHub after you upload images. Keeps the same
file names, so nothing else needs changing."""
import glob, os
from PIL import Image, ImageOps

MAX = 2000            # longest side in pixels
BIG = 1_000_000       # bytes; images smaller than this (and <= MAX) are left alone

for p in sorted(glob.glob('image/**/*', recursive=True)):
    low = p.lower()
    if not low.endswith(('.jpg', '.jpeg', '.png')):
        continue
    before = os.path.getsize(p)
    im = Image.open(p)
    if max(im.size) <= MAX and before <= BIG:
        continue
    icc = im.info.get('icc_profile')
    im = ImageOps.exif_transpose(im)
    if max(im.size) > MAX:
        im.thumbnail((MAX, MAX), Image.LANCZOS)
    tmp = p + '.tmp'
    if low.endswith('.png'):
        im.save(tmp, 'PNG', optimize=True, icc_profile=icc)
    else:
        im.convert('RGB').save(tmp, 'JPEG', quality=82, optimize=True,
                               progressive=True, icc_profile=icc)
    if os.path.getsize(tmp) < before * 0.8:   # only keep it if it's clearly smaller
        os.replace(tmp, p)
        print(f'shrunk {p}: {before/1e6:.1f} MB -> {os.path.getsize(p)/1e6:.2f} MB')
    else:
        os.remove(tmp)
