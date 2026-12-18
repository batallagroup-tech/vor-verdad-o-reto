import os
from PIL import Image, ImageDraw, ImageFont

def test_fonts():
    font_heavy = ImageFont.truetype(r'C:\Windows\Fonts\ariblk.ttf', 76)
    font_sub = ImageFont.truetype(r'C:\Windows\Fonts\ariblk.ttf', 76)
    font_pill = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 30)
    font_sub_pill = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 32)
    
    test_img = Image.new('RGB', (1080, 2400), (0,0,0))
    d = ImageDraw.Draw(test_img)
    
    texts = [
        ("EL JUEGO DE FIESTA Y PAREJAS #1", font_pill),
        ("¿QUÉ TAN LEJOS", font_heavy),
        ("TE ATREVES A LLEGAR?", font_sub),
        ("PAREJAS • PREVIAS • +3,600 RETOS", font_sub_pill),
        ("MODOS EXCLUSIVOS", font_pill),
        ("EL AMBIENTE PERFECTO", font_heavy),
        ("PARA CADA OCASIÓN", font_sub),
        ("VERDADES ÍNTIMAS", font_heavy),
        ("Y RETOS SIN CENSURA", font_sub),
        ("AGREGA A TUS AMIGOS", font_heavy),
        ("Y GIRA LA RULETA", font_sub),
        ("CREA TUS PROPIOS RETOS", font_heavy),
        ("JUEGA EN CUALQUIER LUGAR", font_sub),
    ]
    
    for t, f in texts:
        bb = d.textbbox((0, 0), t, font=f)
        w = bb[2] - bb[0]
        h = bb[3] - bb[1]
        print(f"'{t}': width={w}px, height={h}px (Margin left/right: {(1080-w)/2:.1f}px)")

test_fonts()
