import os, textwrap
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1080, 1920  # Exact 9:16 Google Play featured promotion aspect ratio
FONT_ARIBLK = r'C:\Windows\Fonts\ariblk.ttf'
FONT_SEGOEUIB = r'C:\Windows\Fonts\segoeuib.ttf'

def get_fitted_font(font_path, text, max_w, max_size=72, min_size=32):
    size = max_size
    temp_img = Image.new('RGB', (10, 10))
    d = ImageDraw.Draw(temp_img)
    while size >= min_size:
        f = ImageFont.truetype(font_path, size)
        bb = d.textbbox((0, 0), text, font=f)
        if (bb[2] - bb[0]) <= max_w:
            return f, bb[2] - bb[0], bb[3] - bb[1]
        size -= 2
    f = ImageFont.truetype(font_path, min_size)
    bb = d.textbbox((0, 0), text, font=f)
    return f, bb[2] - bb[0], bb[3] - bb[1]

def create_background(theme_type):
    base = Image.new('RGBA', (W, H), (10, 3, 20, 255))
    draw = ImageDraw.Draw(base)
    
    if theme_type == 1: # Magenta / Flame
        top_c, mid_c, bot_c = (14, 4, 28), (42, 10, 56), (10, 2, 20)
        glow1_c, glow2_c = (245, 30, 115), (255, 120, 10)
    elif theme_type == 2: # Cyan / Violet
        top_c, mid_c, bot_c = (8, 6, 30), (20, 24, 70), (8, 4, 22)
        glow1_c, glow2_c = (0, 200, 255), (220, 30, 160)
    elif theme_type == 3: # Crimson / Fire
        top_c, mid_c, bot_c = (18, 3, 14), (58, 8, 28), (14, 2, 12)
        glow1_c, glow2_c = (255, 40, 60), (255, 150, 0)
    elif theme_type == 4: # Emerald / Gold
        top_c, mid_c, bot_c = (4, 18, 24), (10, 48, 52), (4, 14, 20)
        glow1_c, glow2_c = (0, 230, 140), (255, 190, 20)
    else: # Indigo / Neon Purple
        top_c, mid_c, bot_c = (12, 6, 32), (38, 14, 72), (10, 4, 24)
        glow1_c, glow2_c = (160, 40, 255), (0, 180, 255)
        
    for y in range(H):
        t = y / H
        if t < 0.5:
            f = t * 2
            r = int(top_c[0] * (1 - f) + mid_c[0] * f)
            g = int(top_c[1] * (1 - f) + mid_c[1] * f)
            b = int(top_c[2] * (1 - f) + mid_c[2] * f)
        else:
            f = (t - 0.5) * 2
            r = int(mid_c[0] * (1 - f) + bot_c[0] * f)
            g = int(mid_c[1] * (1 - f) + bot_c[1] * f)
            b = int(mid_c[2] * (1 - f) + bot_c[2] * f)
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))
        
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    g_draw = ImageDraw.Draw(glow)
    
    # Glow orb 1 center-bottom
    cx1, cy1 = W // 2, 1150
    for r in range(450, 40, -30):
        a = int(35 * (1 - r / 450))
        g_draw.ellipse([cx1 - r, cy1 - r, cx1 + r, cy1 + r], fill=(*glow1_c, a))
        
    # Glow orb 2 bottom right
    cx2, cy2 = W - 80, 1600
    for r in range(350, 40, -25):
        a = int(30 * (1 - r / 350))
        g_draw.ellipse([cx2 - r, cy2 - r, cx2 + r, cy2 + r], fill=(*glow2_c, a))
        
    glow = glow.filter(ImageFilter.GaussianBlur(45))
    return Image.alpha_composite(base, glow)

def render_screenshot(
    theme_type,
    pill_text,
    title1_text,
    title2_text,
    title2_color,
    subtitle_text,
    raw_screenshot_path,
    output_filename,
    is_hero=False,
    bottom_banner_text=None
):
    base = create_background(theme_type)
    draw = ImageDraw.Draw(base)
    
    # 1. Top Pill Badge (Safely centered, generous margins)
    font_pill = ImageFont.truetype(FONT_SEGOEUIB, 26)
    p_bb = draw.textbbox((0, 0), pill_text, font=font_pill)
    pw = p_bb[2] - p_bb[0] + 50
    ph = 50
    px = (W - pw) // 2
    py = 65
    
    pill_img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    p_draw = ImageDraw.Draw(pill_img)
    p_draw.rounded_rectangle([px, py, px + pw, py + ph], radius=25, fill=(255, 255, 255, 25), outline=(255, 255, 255, 130), width=2)
    p_draw.text((px + 25, py + 10), pill_text, fill=(255, 240, 250, 255), font=font_pill)
    base = Image.alpha_composite(base, pill_img)
    
    # 2. Headline 1 (White Bold, fitted within max 920px)
    draw = ImageDraw.Draw(base)
    f1, w1, h1 = get_fitted_font(FONT_ARIBLK, title1_text, max_w=920, max_size=64, min_size=34)
    bb1 = draw.textbbox((0, 0), title1_text, font=f1)
    x1 = (W - w1) // 2
    y1 = 128 - bb1[1]
    for ox, oy in [(-2, -2), (2, 2), (-2, 2), (2, -2), (0, 4)]:
        draw.text((x1 + ox, y1 + oy), title1_text, fill=(0, 0, 0, 220), font=f1)
    draw.text((x1, y1), title1_text, fill=(255, 255, 255, 255), font=f1)
    bottom1 = y1 + bb1[3]

    # 3. Headline 2 (Accent Color, fitted within max 920px)
    f2, w2, h2 = get_fitted_font(FONT_ARIBLK, title2_text, max_w=920, max_size=64, min_size=34)
    bb2 = draw.textbbox((0, 0), title2_text, font=f2)
    x2 = (W - w2) // 2
    y2 = bottom1 + 14 - bb2[1]
    for ox, oy in [(-2, -2), (2, 2), (-2, 2), (2, -2), (0, 4)]:
        draw.text((x2 + ox, y2 + oy), title2_text, fill=(0, 0, 0, 220), font=f2)
    draw.text((x2, y2), title2_text, fill=title2_color, font=f2)
    bottom2 = y2 + bb2[3]

    # 4. Subtitle (Generous breathing room below Headline 2, zero overlap)
    f_sub, w_sub, h_sub = get_fitted_font(FONT_SEGOEUIB, subtitle_text, max_w=940, max_size=28, min_size=20)
    bb_sub = draw.textbbox((0, 0), subtitle_text, font=f_sub)
    x_sub = (W - w_sub) // 2
    y_sub = bottom2 + 20 - bb_sub[1]
    draw.text((x_sub + 1, y_sub + 1), subtitle_text, fill=(0, 0, 0, 180), font=f_sub)
    draw.text((x_sub, y_sub), subtitle_text, fill=(230, 225, 240, 255), font=f_sub)

    # 5. Phone Mockup Framing (Clean margin below subtitle)
    phone_w = 760
    phone_h = 1480
    phone_x = (W - phone_w) // 2
    phone_y = 395
    border_r = 64
    padding = 14
    
    raw_ss = Image.open(raw_screenshot_path).convert('RGBA')
    sw = phone_w - padding * 2
    sh = phone_h - padding * 2
    screen_r = border_r - padding
    
    ss_resized = raw_ss.resize((sw, sh), Image.Resampling.LANCZOS)
    screen_mask = Image.new('L', (sw, sh), 0)
    s_mask_draw = ImageDraw.Draw(screen_mask)
    s_mask_draw.rounded_rectangle([0, 0, sw, sh], radius=screen_r, fill=255)
    
    screen_img = Image.new('RGBA', (sw, sh), (0, 0, 0, 0))
    screen_img.paste(ss_resized, (0, 0), screen_mask)
    
    # Drop shadow
    shadow_layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sh_draw = ImageDraw.Draw(shadow_layer)
    for s_exp in range(30, 0, -3):
        sh_draw.rounded_rectangle(
            [phone_x - s_exp, phone_y - s_exp + 18, phone_x + phone_w + s_exp, phone_y + phone_h + s_exp + 18],
            radius=border_r + s_exp,
            fill=(0, 0, 0, int(50 * (1 - s_exp / 30)))
        )
    shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(22))
    base = Image.alpha_composite(base, shadow_layer)
    
    # Phone body
    dev_layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d_draw = ImageDraw.Draw(dev_layer)
    d_draw.rounded_rectangle(
        [phone_x, phone_y, phone_x + phone_w, phone_y + phone_h],
        radius=border_r,
        fill=(18, 14, 26, 255),
        outline=(255, 255, 255, 75),
        width=3
    )
    dev_layer.paste(screen_img, (phone_x + padding, phone_y + padding), screen_mask)
    
    # Camera notch
    notch_w = 160
    notch_h = 32
    notch_x = phone_x + (phone_w - notch_w) // 2
    notch_y = phone_y + padding + 12
    d_draw.rounded_rectangle([notch_x, notch_y, notch_x + notch_w, notch_y + notch_h], radius=16, fill=(0, 0, 0, 255))
    base = Image.alpha_composite(base, dev_layer)
    
    # 6. Specific Overlays
    if is_hero:
        card_w = 880
        card_h = 360
        card_x = (W - card_w) // 2
        card_y = 1460  # finishes at 1820, leaving 100px safe bottom margin
        
        c_shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        cs_draw = ImageDraw.Draw(c_shadow)
        for s_exp in range(25, 0, -3):
            cs_draw.rounded_rectangle(
                [card_x - s_exp, card_y - s_exp + 12, card_x + card_w + s_exp, card_y + card_h + s_exp + 12],
                radius=32 + s_exp,
                fill=(0, 0, 0, int(70 * (1 - s_exp / 25)))
            )
        c_shadow = c_shadow.filter(ImageFilter.GaussianBlur(18))
        base = Image.alpha_composite(base, c_shadow)
        
        card_layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        cd_draw = ImageDraw.Draw(card_layer)
        cd_draw.rounded_rectangle(
            [card_x, card_y, card_x + card_w, card_y + card_h],
            radius=32,
            fill=(24, 12, 38, 250),
            outline=(255, 50, 130, 255),
            width=4
        )
        
        # Tags inside card
        tag_f = ImageFont.truetype(FONT_ARIBLK, 24)
        cd_draw.rounded_rectangle([card_x + 30, card_y + 24, card_x + 260, card_y + 68], radius=18, fill=(255, 35, 95, 255))
        cd_draw.text((card_x + 52, card_y + 32), "RETO PICANTE", fill=(255, 255, 255), font=tag_f)
        
        off_f = ImageFont.truetype(FONT_SEGOEUIB, 22)
        cd_draw.rounded_rectangle([card_x + card_w - 230, card_y + 24, card_x + card_w - 30, card_y + 68], radius=18, fill=(35, 175, 95, 240))
        cd_draw.text((card_x + card_w - 208, card_y + 34), "100% OFFLINE", fill=(255, 255, 255), font=off_f)
        
        # Dare Text
        dare_f = ImageFont.truetype(FONT_SEGOEUIB, 32)
        dare_text = '“Bésale el cuello apasionadamente a la persona a tu derecha o confiesa tu mayor secreto...”'
        lines = textwrap.wrap(dare_text, width=42)
        cur_ty = card_y + 95
        for l in lines:
            cd_draw.text((card_x + 35, cur_ty), l, fill=(255, 255, 255, 255), font=dare_f)
            cur_ty += 44
            
        # Action Buttons
        btn_w = 380
        btn_h = 64
        btn_y = card_y + card_h - 85
        # Done button
        cd_draw.rounded_rectangle([card_x + 30, btn_y, card_x + 30 + btn_w, btn_y + btn_h], radius=18, fill=(35, 185, 80, 255))
        btn_f = ImageFont.truetype(FONT_ARIBLK, 26)
        cd_draw.text((card_x + 125, btn_y + 16), "¡CUMPLIDO!", fill=(255, 255, 255), font=btn_f)
        
        # Pass button
        cd_draw.rounded_rectangle([card_x + card_w - 30 - btn_w, btn_y, card_x + card_w - 30, btn_y + btn_h], radius=18, fill=(130, 25, 75, 240), outline=(255, 70, 140, 180), width=2)
        cd_draw.text((card_x + card_w - 30 - btn_w + 90, btn_y + 16), "COMODÍN", fill=(255, 240, 250), font=btn_f)
        
        base = Image.alpha_composite(base, card_layer)
        
    elif bottom_banner_text:
        banner_w = 900
        banner_h = 88
        banner_x = (W - banner_w) // 2
        banner_y = 1770 # finishes at 1858, safe 62px bottom margin
        
        b_shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        bs_draw = ImageDraw.Draw(b_shadow)
        for s_exp in range(20, 0, -3):
            bs_draw.rounded_rectangle(
                [banner_x - s_exp, banner_y - s_exp + 8, banner_x + banner_w + s_exp, banner_y + banner_h + s_exp + 8],
                radius=26 + s_exp,
                fill=(0, 0, 0, int(65 * (1 - s_exp / 20)))
            )
        b_shadow = b_shadow.filter(ImageFilter.GaussianBlur(14))
        base = Image.alpha_composite(base, b_shadow)
        
        b_layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        bd_draw = ImageDraw.Draw(b_layer)
        bd_draw.rounded_rectangle(
            [banner_x, banner_y, banner_x + banner_w, banner_y + banner_h],
            radius=24,
            fill=(18, 14, 28, 245),
            outline=(255, 255, 255, 80),
            width=2
        )
        
        b_font, bw, bh = get_fitted_font(FONT_SEGOEUIB, bottom_banner_text, max_w=840, max_size=28, min_size=20)
        bd_draw.text((banner_x + (banner_w - bw) // 2, banner_y + (banner_h - bh) // 2 - 2), bottom_banner_text, fill=(255, 255, 255), font=b_font)
        base = Image.alpha_composite(base, b_layer)

    out_path = os.path.join(r'C:\Proyectos\personal\vor-verdad-o-reto\store_assets', output_filename)
    base.convert('RGB').save(out_path, format='PNG', quality=100)
    print(f"Generated 9:16: {output_filename} ({os.path.getsize(out_path):,} bytes)")

def main():
    store_dir = r'C:\Proyectos\personal\vor-verdad-o-reto\store_assets'
    
    # 1. Hero (Live Challenge Card)
    render_screenshot(
        theme_type=1,
        pill_text="EL JUEGO DE FIESTA Y PAREJAS #1",
        title1_text="¿QUÉ TAN LEJOS",
        title2_text="TE ATREVES A LLEGAR?",
        title2_color=(255, 185, 25, 255),
        subtitle_text="PAREJAS • FIESTA • +3,600 RETOS",
        raw_screenshot_path=os.path.join(store_dir, 'raw_challenge.png'),
        output_filename='master_9_16_1_hero.png',
        is_hero=False,
        bottom_banner_text="100% OFFLINE • COMODINES DE DEFENSA Y COMPARTIR"
    )

    # 2. Modos Picantes & Parejas
    render_screenshot(
        theme_type=2,
        pill_text="MODOS EXCLUSIVOS",
        title1_text="EL AMBIENTE PERFECTO",
        title2_text="PARA CADA MOMENTO",
        title2_color=(0, 225, 255, 255),
        subtitle_text="PAREJAS • PICANTE • FIESTA • EXTREMO",
        raw_screenshot_path=os.path.join(store_dir, 'raw_modes_18.png'),
        output_filename='master_9_16_2_modos.png',
        bottom_banner_text="13 MODOS: DESDE FAMILIAR HASTA EXTREMO SIN FILTRO"
    )

    # 3. Verdad o Reto (Turno & Mix de Modos)
    render_screenshot(
        theme_type=3,
        pill_text="MÁS DE 3,600 RETOS",
        title1_text="VERDADES ÍNTIMAS",
        title2_text="Y RETOS ATREVIDOS",
        title2_color=(255, 75, 105, 255),
        subtitle_text="ELIGE TU DESTINO EN CADA TURNO",
        raw_screenshot_path=os.path.join(store_dir, 'raw_turn.png'),
        output_filename='master_9_16_3_retos.png',
        bottom_banner_text="LA INTENSIDAD SUBE SOLA EN CADA RONDA"
    )

    # 4. Jugadores
    render_screenshot(
        theme_type=4,
        pill_text="GRUPOS Y PAREJAS",
        title1_text="AGREGA A TUS AMIGOS",
        title2_text="Y QUE EMPIECE LA FIESTA",
        title2_color=(0, 240, 160, 255),
        subtitle_text="TURNOS DINÁMICOS CON FILTRO DE GÉNERO",
        raw_screenshot_path=os.path.join(store_dir, 'raw_players.png'),
        output_filename='master_9_16_4_jugadores.png',
        bottom_banner_text="COMPATIBLE CON PAREJAS DE 2 O GRUPOS GRANDES"
    )

    # 5. Retos Personalizados (¡Ahora sí la pantalla real de Retos Personalizados!)
    render_screenshot(
        theme_type=5,
        pill_text="PERSONALIZABLE 100%",
        title1_text="CREA TUS PROPIOS RETOS",
        title2_text="Y SORPRENDE AL GRUPO",
        title2_color=(190, 120, 255, 255),
        subtitle_text="ELIGE FRECUENCIA • MODO • JUGADOR",
        raw_screenshot_path=os.path.join(store_dir, 'raw_custom.png'),
        output_filename='master_9_16_5_personalizado.png',
        bottom_banner_text="PRIVACIDAD TOTAL • SIN CUENTAS NI REGISTROS"
    )

    # 6. Castigos y Penitencias
    render_screenshot(
        theme_type=1,
        pill_text="SIN ESCAPATORIA",
        title1_text="¿NO TE ATREVES?",
        title2_text="CUMPLE EL CASTIGO",
        title2_color=(255, 60, 120, 255),
        subtitle_text="+150 PENITENCIAS PICANTES Y DIVERTIDAS",
        raw_screenshot_path=os.path.join(store_dir, 'raw_punishment.png'),
        output_filename='master_9_16_6_parejas.png',
        bottom_banner_text="COMODINES PARA PASAR, PROTEGERTE O DOBLE O NADA"
    )

    # 7. Modos Sociales y Familiares
    render_screenshot(
        theme_type=3,
        pill_text="PARA TODA OCASIÓN",
        title1_text="ANIMA CUALQUIER REUNIÓN",
        title2_text="RISAS GARANTIZADAS",
        title2_color=(255, 140, 20, 255),
        subtitle_text="FAMILIAR • FIESTA • ESCUELA • COLEGAS",
        raw_screenshot_path=os.path.join(store_dir, 'raw_modes_top.png'),
        output_filename='master_9_16_7_fiesta.png',
        bottom_banner_text="EL COMPAÑERO INFALTABLE PARA CADA PREVIA"
    )

    # 8. Intensidad Progresiva Offline
    render_screenshot(
        theme_type=4,
        pill_text="5 NIVELES DE INTENSIDAD",
        title1_text="100% SIN INTERNET",
        title2_text="DE SUAVE A EXTREMO",
        title2_color=(0, 230, 140, 255),
        subtitle_text="JUEGA EN VIAJES, CAMPAMENTOS O CASA",
        raw_screenshot_path=os.path.join(store_dir, 'raw_intensity.png'),
        output_filename='master_9_16_8_offline.png',
        bottom_banner_text="TUS PARTIDAS NUNCA SALEN DE TU CELULAR"
    )

if __name__ == '__main__':
    main()
