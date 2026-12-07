import re, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1920, 1080
F = '/usr/share/fonts/opentype/noto/NotoSansCJK-{}.ttc'
def font(w, s): return ImageFont.truetype(F.format(w), s)
BG = (9, 17, 34); GRID = (20, 34, 58); CY = (72, 214, 255); WH = (240, 245, 252); GR = (140, 158, 186); CARD = (18, 32, 58)
SRC = '1교시_대본.md'; OUT = 'slides_1교시'; HEAD = '클로드 입문 3일 과정 · 1일차 1교시'
os.makedirs(OUT, exist_ok=True)
badge = Image.open('/home/claude/ep1long/irene_badge.png').convert('RGBA') if os.path.exists('/home/claude/ep1long/irene_badge.png') else None
irene = Image.open('/home/claude/ep1long/irene.png').convert('RGBA')

scenes = re.findall(r'## \[(S\d+)\] (.+)\n- 화면: (.+)\n', open(SRC, encoding='utf-8').read())
N = len(scenes)

def base(i, title):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    for x in range(0, W, 64): d.line([(x, 0), (x, H)], GRID)
    for y in range(0, H, 64): d.line([(0, y), (W, y)], GRID)
    d.rectangle([0, 0, W, 8], CY)
    d.text((100, 66), HEAD, font=font('Bold', 34), fill=CY)
    d.text((W - 100, 66), f'{i}/{N}', font=font('Bold', 34), fill=GR, anchor='ra')
    if title:
        d.text((100, 150), title, font=font('Black', 76), fill=WH)
        d.rectangle([100, 262, 220, 270], CY)
    if badge and i > 1:
        b = badge.copy(); b.thumbnail((170, 200)); im.paste(b, (W - 100 - b.width, H - 60 - b.height), b)
    return im, d

def wrap(d, text, f, maxw):
    lines, cur = [], ''
    for ch in text:
        if d.textlength(cur + ch, font=f) > maxw and cur:
            cut = cur.rfind(' ')
            if cut > len(cur) * 0.5: lines.append(cur[:cut]); cur = cur[cut + 1:] + ch
            else: lines.append(cur); cur = ch
        else: cur += ch
    if cur: lines.append(cur)
    return lines

def bullets(d, items, y=340, size=58, maxw=1500):
    f = font('Bold', size)
    gap = 34 if len(items) <= 4 else 22
    for it in items:
        d.ellipse([110, y + size * 0.42, 130, y + size * 0.42 + 20], CY)
        for ln in wrap(d, it, f, maxw):
            d.text((160, y), ln, font=f, fill=WH); y += int(size * 1.45)
        y += gap

for idx, (sid, title, scr) in enumerate(scenes, 1):
    items = [s.strip() for s in scr.split(' / ')]
    if sid == 'S11': items = [s.strip() for s in scr.split(' · ')]
    if sid == 'S01':
        im, d = base(idx, None)
        ir = irene.crop((700, 0, 1600, 1080)); ir.thumbnail((800, 940)); im.paste(ir, (W - ir.width - 60, H - ir.height), ir)
        d.text((100, 300), '1일차 · 1교시', font=font('Bold', 52), fill=CY)
        d.text((100, 390), '팀장님 말투 그대로', font=font('Black', 104), fill=WH)
        d.text((100, 530), '프롬프트 & 스킬', font=font('Black', 88), fill=CY)
        d.text((100, 700), '강사 아이린 · 한국스마트미디어협회 AI 책임연구원', font=font('Regular', 38), fill=GR)
        d.text((100, 760), '※ 아이린은 협회의 AI 캐릭터입니다', font=font('Regular', 30), fill=GR)
    elif sid in ('S02', 'S11'):
        im, d = base(idx, title)
        n = len(items); cw = (W - 200 - 40 * (n - 1)) // n
        for k, it in enumerate(items):
            x = 100 + k * (cw + 40)
            d.rounded_rectangle([x, 360, x + cw, 780], 28, fill=CARD, outline=CY, width=3)
            if sid == 'S11':
                d.text((x + cw // 2, 470), str(k + 1), font=font('Black', 110), fill=CY, anchor='mm')
                d.text((x + cw // 2, 640), it, font=font('Black', 62), fill=WH, anchor='mm')
            else:
                num, txt = it.split(' ', 1)
                d.text((x + 40, 400), num, font=font('Black', 90), fill=CY)
                yy = 560
                for ln in wrap(d, txt, font('Bold', 46), cw - 80):
                    d.text((x + 40, yy), ln, font=font('Bold', 46), fill=WH); yy += 66
    elif sid == 'S12':
        im, d = base(idx, title)
        d.rounded_rectangle([100, 320, 760, 900], 28, fill=CARD, outline=GR, width=3)
        d.text((140, 350), 'Before', font=font('Black', 56), fill=GR)
        d.text((140, 470), '"이번 주', font=font('Bold', 56), fill=WH)
        d.text((140, 550), ' 주간보고 써줘."', font=font('Bold', 56), fill=WH)
        d.text((140, 720), '→ 숫자를 지어낼 수 있음', font=font('Regular', 38), fill=GR)
        d.rounded_rectangle([820, 320, 1600, 900], 28, fill=CARD, outline=CY, width=3)
        d.text((860, 350), 'After · 4요소', font=font('Black', 56), fill=CY)
        rows = [('역할', '생산관리팀 담당자'), ('맥락', '금요일 팀장 보고 + 메모'), ('제약', 'A4 반 장 · 없는 숫자 금지'), ('', '모르면 "확인 필요"'), ('형식', '실적·이슈·계획·요청 + 표')]
        yy = 460
        for a, b in rows:
            d.text((860, yy), a, font=font('Black', 40), fill=CY); d.text((990, yy), b, font=font('Bold', 40), fill=WH); yy += 82
    else:
        im, d = base(idx, title)
        bullets(d, items)
    im.save(f'{OUT}/{sid}.png')
print(N, 'slides')
