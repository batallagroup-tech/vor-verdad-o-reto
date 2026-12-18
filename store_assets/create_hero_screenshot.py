import os, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops

def create_hero_screenshot():
    W, H = 1080, 2400
    base = Image.new('RGBA', (W, H), (10, 3, 22, 255))
    
    # --- 1. Background Gradient ---
    bg_draw = ImageDraw.Draw(base)
    for y in range(H):
        t = y / H
        # Deep midnight indigo to rich dark violet-wine to deep black
        r = int(14 * (1 - t) + 48 * math.sin(t * math.pi) + 12 * t)
        g = int(3 * (1 - t) + 12 * math.sin(t * math.pi) + 4 * t)
        b = int(32 * (1 - t) + 70 * math.sin(t * math.pi) + 20 * t)
        bg_draw.line([(0, y), (W, y)], fill=(r, g, b, 255))
        
    # --- 2. Vibrant Glow Orbs ---
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    g_draw = ImageDraw.Draw(glow)
    
    # Neon Pink / Crimson glow behind phone center
    cx, cy = W // 2, 1350
    for r in range(550, 40, -30):
        alpha = int(45 * (1 - r / 550))
        g_draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(240, 30, 110, alpha))
        
    # Warm amber flame glow on bottom right
    cx2, cy2 = W - 150, 1900
    for r in range(400, 40, -25):
        alpha = int(35 * (1 - r / 400))
        g_draw.ellipse([cx2 - r, cy2 - r, cx2 + r, cy2 + r], fill=(255, 90, 0, alpha))

    # Electric violet glow top left
    cx3, cy3 = 180, 750
    for r in range(350, 40, -25):
        alpha = int(35 * (1 - r / 350))
        g_draw.ellipse([cx3 - r, cy3 - r, cx3 + r, cy3 + r], fill=(130, 40, 255, alpha))

    glow = glow.filter(ImageFilter.GaussianBlur(45))
    base = Image.alpha_composite(base, glow)

    # --- 3. Load Fonts ---
    font_heavy = ImageFont.truetype(r'C:\Windows\Fonts\ariblk.ttf', 92)
    font_subhead = ImageFont.truetype(r'C:\Windows\Fonts\ariblk.ttf', 96)
    font_tag = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 34)
    font_pill = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 36)
    font_badge = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 38)
    font_badge_sub = ImageFont.truetype(r'C:\Windows\Fonts\segoeui.ttf', 28)

    # --- 4. Top Tag Pill ---
    # Pill box: "EL JUEGO DE FIESTA Y PAREJAS #1"
    pill_text = "🔥 EL JUEGO MÁS ATREVIDO Y PICANTE"
    pill_w = 760
    pill_h = 66
    pill_x = (W - pill_w) // 2
    pill_y = 90
    
    pill_overlay = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    p_draw = ImageDraw.Draw(pill_overlay)
    # Background of pill: dark translucent magenta
    p_draw.rounded_rectangle([pill_x, pill_y, pill_x + pill_w, pill_y + pill_h], radius=33, fill=(240, 30, 110, 45), outline=(255, 60, 140, 180), width=3)
    
    # Center text inside pill
    bbox = p_draw.textbbox((0, 0), pill_text, font=font_tag)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    p_draw.text((pill_x + (pill_w - tw) // 2, pill_y + (pill_h - th) // 2 - 4), pill_text, fill=(255, 230, 245, 255), font=font_tag)
    base = Image.alpha_composite(base, pill_overlay)

    # --- 5. Main Catchphrase Headlines ---
    draw = ImageDraw.Draw(base)
    
    # Line 1: "¿QUÉ TAN LEJOS"
    line1 = "¿QUÉ TAN LEJOS"
    bbox1 = draw.textbbox((0, 0), line1, font=font_heavy)
    w1 = bbox1[2] - bbox1[0]
    x1 = (W - w1) // 2
    y1 = 185
    
    # Drop shadow for line 1
    for ox, oy in [(-3, -3), (3, 3), (-3, 3), (3, -3), (0, 6)]:
        draw.text((x1 + ox, y1 + oy), line1, fill=(0, 0, 0, 200), font=font_heavy)
    draw.text((x1, y1), line1, fill=(255, 255, 255, 255), font=font_heavy)

    # Line 2: "TE ATREVES A LLEGAR?" (Flame / Gold Gradient effect)
    line2 = "TE ATREVES A LLEGAR?"
    bbox2 = draw.textbbox((0, 0), line2, font=font_subhead)
    w2 = bbox2[2] - bbox2[0]
    x2 = (W - w2) // 2
    y2 = 295
    
    # Shadow for line 2
    for ox, oy in [(-3, -3), (3, 3), (-3, 3), (3, -3), (0, 7)]:
        draw.text((x2 + ox, y2 + oy), line2, fill=(0, 0, 0, 220), font=font_subhead)
    # Vibrant neon amber-gold
    draw.text((x2, y2), line2, fill=(255, 185, 20, 255), font=font_subhead)

    # Subtitle line: "PAREJAS • PREVIAS • +18 • 100% OFFLINE"
    sub_text = "🌶️ PAREJAS  •  FIESTA  •  +3,600 RETOS SIN CENSURA"
    bbox_sub = draw.textbbox((0, 0), sub_text, font=font_pill)
    w_sub = bbox_sub[2] - bbox_sub[0]
    x_sub = (W - w_sub) // 2
    y_sub = 425
    draw.text((x_sub + 2, y_sub + 3), sub_text, fill=(0, 0, 0, 180), font=font_pill)
    draw.text((x_sub, y_sub), sub_text, fill=(255, 220, 235, 255), font=font_pill)

    # --- 6. Phone Mockup with Gameplay Screenshot ---
    # Phone dimensions
    phone_w = 880
    phone_h = 1840
    phone_x = (W - phone_w) // 2
    phone_y = 520
    border_r = 75
    screen_padding = 16
    
    # Load raw gameplay screenshot (roulette)
    ss_path = r'C:\Proyectos\personal\vor-verdad-o-reto\store_assets\vor_screenshot_1_ruleta.jpg'
    raw_ss = Image.open(ss_path).convert('RGBA')
    
    # Screen inner dimensions
    sw = phone_w - screen_padding * 2
    sh = phone_h - screen_padding * 2
    screen_r = border_r - screen_padding
    
    # Resize screenshot to fill screen area
    ss_resized = raw_ss.resize((sw, sh), Image.Resampling.LANCZOS)
    
    # Create mask for rounded screen
    screen_mask = Image.new('L', (sw, sh), 0)
    s_mask_draw = ImageDraw.Draw(screen_mask)
    s_mask_draw.rounded_rectangle([0, 0, sw, sh], radius=screen_r, fill=255)
    
    # Screen with mask
    screen_img = Image.new('RGBA', (sw, sh), (0, 0, 0, 0))
    screen_img.paste(ss_resized, (0, 0), screen_mask)
    
    # Device Frame Layer (outer border + titanium bezel + glossy edge)
    device_layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d_draw = ImageDraw.Draw(device_layer)
    
    # Device outer shadow
    shadow_layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sh_draw = ImageDraw.Draw(shadow_layer)
    for s_expand in range(40, 0, -5):
        s_alpha = int(45 * (1 - s_expand / 40))
        sh_draw.rounded_rectangle(
            [phone_x - s_expand, phone_y - s_expand + 25, phone_x + phone_w + s_expand, phone_y + phone_h + s_expand + 25],
            radius=border_r + s_expand,
            fill=(0, 0, 0, s_alpha)
        )
    shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(25))
    base = Image.alpha_composite(base, shadow_layer)
    
    # Phone outer frame (Titanium dark border)
    d_draw.rounded_rectangle(
        [phone_x, phone_y, phone_x + phone_w, phone_y + phone_h],
        radius=border_r,
        fill=(22, 18, 30, 255),
        outline=(255, 60, 140, 180),
        width=4
    )
    # Inner metallic edge
    d_draw.rounded_rectangle(
        [phone_x + 6, phone_y + 6, phone_x + phone_w - 6, phone_y + phone_h - 6],
        radius=border_r - 6,
        outline=(70, 60, 95, 200),
        width=3
    )

    # Paste screen image inside device
    device_layer.paste(screen_img, (phone_x + screen_padding, phone_y + screen_padding), screen_mask)
    
    # Dynamic Island / Camera Notch at top of screen
    notch_w = 210
    notch_h = 44
    notch_x = phone_x + (phone_w - notch_w) // 2
    notch_y = phone_y + screen_padding + 16
    d_draw.rounded_rectangle([notch_x, notch_y, notch_x + notch_w, notch_y + notch_h], radius=22, fill=(0, 0, 0, 255))
    
    base = Image.alpha_composite(base, device_layer)

    # --- 7. Floating 3D Dare Card Mockup (Adds extreme curiosity & realism) ---
    # Card showing an actual intriguing dare that covers bottom-center
    card_w = 940
    card_h = 390
    card_x = (W - card_w) // 2
    card_y = 1880
    
    card_layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    c_draw = ImageDraw.Draw(card_layer)
    
    # Card drop shadow
    c_shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    c_sdraw = ImageDraw.Draw(c_shadow)
    for s_exp in range(35, 0, -4):
        s_a = int(65 * (1 - s_exp / 35))
        c_sdraw.rounded_rectangle(
            [card_x - s_exp, card_y - s_exp + 18, card_x + card_w + s_exp, card_y + card_h + s_exp + 18],
            radius=40 + s_exp,
            fill=(0, 0, 0, s_a)
        )
    c_shadow = c_shadow.filter(ImageFilter.GaussianBlur(18))
    base = Image.alpha_composite(base, c_shadow)
    
    # Card Background: Glassmorphism deep violet with vibrant neon border
    c_draw.rounded_rectangle(
        [card_x, card_y, card_x + card_w, card_y + card_h],
        radius=38,
        fill=(22, 10, 36, 245),
        outline=(255, 45, 120, 255),
        width=4
    )
    # Inner subtle glow line
    c_draw.rounded_rectangle(
        [card_x + 5, card_y + 5, card_x + card_w - 5, card_y + card_h - 5],
        radius=33,
        outline=(255, 160, 200, 100),
        width=2
    )

    # Card Tag Pill inside card
    card_tag_font = ImageFont.truetype(r'C:\Windows\Fonts\ariblk.ttf', 36)
    c_draw.rounded_rectangle(
        [card_x + 40, card_y + 32, card_x + 360, card_y + 88],
        radius=24,
        fill=(255, 40, 100, 255)
    )
    c_draw.text((card_x + 65, card_y + 40), "🔥 RETO PICANTE", fill=(255, 255, 255), font=card_tag_font)
    
    # Offline badge tag right
    off_font = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 32)
    c_draw.rounded_rectangle(
        [card_x + card_w - 360, card_y + 32, card_x + card_w - 40, card_y + 88],
        radius=24,
        fill=(40, 180, 100, 230)
    )
    c_draw.text((card_x + card_w - 340, card_y + 42), "⚡ 100% OFFLINE", fill=(255, 255, 255), font=off_font)

    # Dare Challenge Text
    dare_font = ImageFont.truetype(r'C:\Windows\Fonts\segoeuib.ttf', 44)
    dare_quote = '“Bésale el cuello apasionadamente a la persona a tu derecha durante 10 segundos o confiesa tu mayor fantasía...”'
    
    # Wrap dare text nicely
    import textwrap
    lines = textwrap.wrap(dare_quote, width=38)
    cur_y = card_y + 120
    for l in lines:
        c_draw.text((card_x + 45, cur_y), l, fill=(255, 255, 255, 255), font=dare_font)
        cur_y += 58

    # Bottom Buttons Mockup inside Dare Card ("CUMPLIDO" vs "PASAR CON COMODÍN")
    btn_w = 410
    btn_h = 75
    # Green Done Button
    c_draw.rounded_rectangle(
        [card_x + 40, card_y + card_h - 100, card_x + 40 + btn_w, card_y + card_h - 25],
        radius=22,
        fill=(35, 190, 85, 255)
    )
    btn_font = ImageFont.truetype(r'C:\Windows\Fonts\ariblk.ttf', 32)
    c_draw.text((card_x + 130, card_y + card_h - 82), "✔ ¡CUMPLIDO!", fill=(255, 255, 255), font=btn_font)

    # Red/Violet Pass Button
    c_draw.rounded_rectangle(
        [card_x + card_w - 40 - btn_w, card_y + card_h - 100, card_x + card_w - 40, card_y + card_h - 25],
        radius=22,
        fill=(140, 30, 80, 240),
        outline=(255, 60, 140, 160),
        width=2
    )
    c_draw.text((card_x + card_w - 40 - btn_w + 55, card_y + card_h - 82), "🃏 USAR COMODÍN", fill=(255, 240, 250), font=btn_font)

    base = Image.alpha_composite(base, card_layer)

    # Save final high-res screenshot
    out_dir = r'C:\Proyectos\personal\vor-verdad-o-reto\store_assets'
    out_path = os.path.join(out_dir, 'vor_hero_screenshot_1.png')
    base.convert('RGB').save(out_path, format='PNG', quality=100)
    print(f'Hero Screenshot generated successfully: {out_path} ({os.path.getsize(out_path)} bytes)')

if __name__ == '__main__':
    create_hero_screenshot()
