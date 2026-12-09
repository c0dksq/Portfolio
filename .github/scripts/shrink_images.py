"""Runs automatically on GitHub after you upload to image/.
1. Turns every PDF into one JPG per page:
     image/x/talk.pdf -> image/x/talk-p01.jpg, talk-p02.jpg, ...
   then removes the PDF (it stays in the repo's history).
2. Shrinks any oversized image so the site stays fast. Keeps the same
   file names, so nothing else needs changing."""
import glob, os
from PIL import Image, ImageOps

# ---- 1. PDFs -> JPG pages -------------------------------------------
PDF_WIDTH = 2000      # pixels wide for each page image
for pdf in sorted(glob.glob('image/**/*', recursive=True)):
    if not pdf.lower().endswith('.pdf'):
        continue
    import pymupdf
    doc = pymupdf.open(pdf)
    base = pdf[:-4]
    for i, page in enumerate(doc, start=1):
        zoom = PDF_WIDTH / page.rect.width
        pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
        img = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
        img.save(f'{base}-p{i:02d}.jpg', 'JPEG', quality=82, optimize=True, progressive=True)
    print(f'converted {pdf}: {len(doc)} page(s)')
    doc.close()
    os.remove(pdf)

# ---- 2. shrink oversized images -------------------------------------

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
