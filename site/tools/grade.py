"""Grade the figure still for a black gallery: lift shadows, add rim light, fade at the waist."""
import sys
from PIL import Image, ImageChops, ImageFilter

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGBA').crop((0, 120, 900, 1060))
alpha = im.getchannel('A')
w, h = im.size
rgb = im.convert('RGB').point(lambda v: int(18 + (v / 255) ** 0.82 * 237))


def rim(dx, dy, color, strength, blur):
    shifted = Image.new('L', (w, h), 0)
    shifted.paste(alpha, (dx, dy))
    edge = ImageChops.subtract(alpha, shifted).filter(ImageFilter.GaussianBlur(blur))
    edge = ImageChops.multiply(edge, alpha).point(lambda v: min(255, int(v * strength)))
    return Image.new('RGB', (w, h), color), edge


for layer, mask in (rim(7, 3, (237, 235, 230), 1.5, 2.2), rim(-4, 1, (120, 140, 150), 0.9, 2.0)):
    rgb = Image.composite(layer, rgb, mask)

fade = Image.new('L', (1, h))
for y in range(h):
    t = max(0.0, (y - h * 0.68) / (h * 0.30))
    fade.putpixel((0, y), int(255 * max(0.0, 1 - t) ** 1.5))
alpha = ImageChops.multiply(alpha, fade.resize((w, h)))
rgb.putalpha(alpha)
rgb.save(out, 'WEBP', quality=88, method=6)
print(out, rgb.size)
