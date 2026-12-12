"""The role loops on the home page: a fictional person practising, beside the app they practise with.
One 16:9 file, one 4:5 file for phones and a poster of each, 12 seconds, no sound, seamless.
usage: role.py <work dir> <out dir> [role...]"""
import glob, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter

work, out, *names = sys.argv[1:]
FPS, N, SCORE = 30, 360, 8.6
# Where the face is across and down the generated frame; the phone crop is built around it.
FACE = {"developer": (0.27, 0.33), "sales": (0.27, 0.33), "nurse": (0.27, 0.33), "teacher": (0.27, 0.33), "finance": (0.27, 0.33)}
ease = lambda k: 1 - (1 - min(1, max(0, k))) ** 3

def window(path, width):
    im = Image.open(path).convert("RGB")
    return im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)

def shell(size, at, frame, r=14):
    """Shadow and rounded mask for a window of this size at this place."""
    W, H = frame
    shade = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shade).rounded_rectangle((at[0], at[1] + 14, at[0] + size[0], at[1] + size[1] + 14), r, fill=150)
    shade = shade.filter(ImageFilter.GaussianBlur(26))
    mask = Image.new("L", (size[0] * 2, size[1] * 2), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size[0] * 2 - 1, size[1] * 2 - 1), r * 2, fill=255)
    glow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(glow).rounded_rectangle((at[0] - 3, at[1] - 3, at[0] + size[0] + 3, at[1] + size[1] + 3), r + 3, fill=235)
    glow = Image.blend(glow.filter(ImageFilter.GaussianBlur(7)), glow.filter(ImageFilter.GaussianBlur(26)), 0.5)
    return shade, glow, mask.resize(size, Image.LANCZOS)

def person(files, i):
    # Forwards then backwards, so the last frame meets the first.
    k = 1 - abs(1 - 2 * i / N)
    return Image.open(files[min(len(files) - 1, round(k * (len(files) - 1)))]).convert("RGB")

def render(role, phone):
    files = sorted(glob.glob(f"{work}/clip/r_{role}/*.jpg"))
    rec = f"{work}/rec/role-{role}"
    W, H = (720, 900) if phone else (1600, 900)
    width = 680 if phone else 800
    words = [window(p, width) for p in sorted(glob.glob(f"{rec}/a[0-9][0-9].png"))]
    score = window(f"{rec}/score.png", width)
    at = (20, H - score.height - 20) if phone else (W - width - 44, (H - score.height) // 2)
    shade, glow, mask = shell(score.size, at, (W, H))
    fx, fy = FACE[role]
    file = f"{out}/{role}{'-mobile' if phone else ''}"
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-an", "-pix_fmt", "yuv420p", "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-profile:v", "high", "-movflags", "+faststart", f"{file}.mp4"], stdin=subprocess.PIPE)
    for i in range(N):
        t = i / FPS
        im = person(files, i)
        if phone:
            h = H - score.height + 40
            s = max(h / im.height, 1.0 * 720 / im.width) * 1.06
            im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
            x = min(max(0, round(im.width * fx - W / 2)), im.width - W); y = min(max(0, round(im.height * fy - h * 0.42)), im.height - h)
            base = Image.new("RGB", (W, H), (10, 10, 11)); base.paste(im.crop((x, y, x + W, y + h)), (0, 0))
        else:
            base = im.resize((W, H), Image.LANCZOS)
        base.paste((0, 0, 0), (0, 0), shade)
        base.paste((255, 140, 45), (0, 0), glow)
        k = min(1, max(0, (t - 0.5) / 7.2))
        ui = words[round(k * (len(words) - 1))]
        if t > SCORE: ui = Image.blend(ui, score, ease((t - SCORE) / 0.5))
        if t > 11.6: ui = Image.blend(score, words[0], ease((t - 11.6) / 0.4))
        base.paste(ui, at, mask)
        ImageDraw.Draw(base).rounded_rectangle((at[0], at[1], at[0] + ui.width - 1, at[1] + ui.height - 1), 14, outline=(255, 165, 80), width=2)
        if i == int(10.5 * FPS): base.save(f"{file}.webp", quality=84)
        ff.stdin.write(base.tobytes())
    ff.stdin.close()
    if ff.wait(): sys.exit(f"{file}: ffmpeg failed")

for role in names or FACE:
    for phone in (False, True): render(role, phone)
    print(role, flush=True)
