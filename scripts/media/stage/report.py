"""The first page of the exported report as an image. usage: report.py <pdf> <png>"""
import sys
import pymupdf
from PIL import Image
doc = pymupdf.open(sys.argv[1]); pages = []
for p in list(doc)[:1]:
    q = p.get_pixmap(dpi=170); pages.append(Image.frombytes("RGB", (q.width, q.height), q.samples))
out = Image.new("RGB", (pages[0].width, sum(p.height for p in pages)), "white"); y = 0
for p in pages: out.paste(p, (0, y)); y += p.height
out.save(sys.argv[2]); print(out.size)
