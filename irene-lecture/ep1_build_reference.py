import re, subprocess, os, shutil
from PIL import Image, ImageDraw, ImageFont
W,H=1920,1080
FB='/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'; FR='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
def f(s,b=True): return ImageFont.truetype(FB if b else FR,s,index=1)
CYAN=(120,230,230); YEL=(255,214,0); WHITE=(255,255,255); ORANGE=(255,150,80)
for d in ('v6frames','v6clips','scenes6'): os.makedirs(d,exist_ok=True)
LOGO=Image.open('/home/claude/appdev/revenue/lv1_launch/ending/logo_ai_nomad.png').convert('RGBA')
m=Image.new('L',LOGO.size,0); ImageDraw.Draw(m).ellipse([10,10,LOGO.width-10,LOGO.height-10],fill=255); LOGO.putalpha(m)
def bg():
    im=Image.new('RGB',(W,H)); d=ImageDraw.Draw(im)
    for y in range(H): t=y/H; d.line([(0,y),(W,y)],fill=(int(8+10*t),int(18+30*t),int(38+40*t)))
    return im
def logo(im): lg=LOGO.resize((140,140)); im.paste(lg,(W-190,40),lg); return im
def fit(p):
    im=Image.open(p).convert('RGB'); r=max(W/im.width,H/im.height); im=im.resize((int(im.width*r),int(im.height*r)))
    x=(im.width-W)//2; y=(im.height-H)//2; return im.crop((x,y,x+W,y+H))
def framed(p,caption):
    b=bg(); im=Image.open(p).convert('RGB'); r=min(1700/im.width,820/im.height); im=im.resize((int(im.width*r),int(im.height*r)))
    d=ImageDraw.Draw(b); x=(W-im.width)//2; y=170
    d.rounded_rectangle([x-12,y-12,x+im.width+12,y+im.height+12],radius=18,fill=(30,50,80)); b.paste(im,(x,y))
    d.text((120,60),caption,font=f(60),fill=YEL); return logo(b)
def slide(title,lines,sub=None):
    im=bg(); d=ImageDraw.Draw(im); d.text((140,110),title,font=f(78),fill=YEL)
    y=280
    for ln in lines:
        col=CYAN if ln.startswith('→') else WHITE; d.text((170,y),ln,font=f(54,False),fill=col); y+=95
    if sub: d.text((170,y+20),sub,font=f(40,False),fill=(170,190,210))
    return logo(im)
def placeholder(title,what):
    im=bg(); d=ImageDraw.Draw(im)
    d.rounded_rectangle([200,220,1720,860],radius=30,outline=ORANGE,width=8)
    d.text((280,300),'[보스 캡처 필요]',font=f(70),fill=ORANGE)
    d.text((280,430),title,font=f(60),fill=WHITE)
    d.text((280,560),what,font=f(44,False),fill=CYAN)
    return im
def diagram():
    im=bg(); d=ImageDraw.Draw(im); d.text((140,80),'AI 직원 운영 구조',font=f(72),fill=YEL)
    def box(x,y,w,h,t,c):
        d.rounded_rectangle([x,y,x+w,y+h],radius=24,outline=c,width=5,fill=(16,32,60))
        tw=d.textlength(t,font=f(40)); d.text((x+(w-tw)/2,y+h/2-28),t,font=f(40),fill=WHITE)
    box(760,190,400,100,'보스 (방향·확인)',YEL); box(760,340,400,100,'Claude 기획실장',CYAN)
    box(260,490,420,100,'Gemini 영상',CYAN); box(1240,490,420,100,'ChatGPT 썸네일',CYAN)
    box(700,490,520,100,'GitHub 기록 한 곳',ORANGE); box(560,640,800,100,'유튜브 · 인스타 · 블로그',WHITE); box(660,790,600,100,'굿비에스몰',YEL)
    for a,b in [((960,290),(960,340)),((960,440),(960,490)),((760,410),(470,490)),((1160,410),(1450,490)),((960,590),(960,640)),((960,740),(960,790))]: d.line([a,b],fill=CYAN,width=5)
    return logo(im)

V={
 'final':fit('thumb_final.png'),'B':fit('irene.png'),'ending':Image.open('ending.png').convert('RGB'),
 'start':slide('1주차 · 지금 수익',['0원에서 시작합니다','→ 매주 실제 숫자를 그대로 공개']),
 'why':slide('왜 지금 AI 직원인가',['기획 · 디자인 · 영상 · 글쓰기','예전: 전부 직접 하거나 사람을 고용','지금: 시간이 드는 일은 AI에게','→ 핵심은 많이 쓰기가 아니라 역할 나누기']),
 'team':slide('딱 두 명으로 시작',['Claude — 기획실장 (기획·문서·관리)','Gemini — 콘텐츠 팀장 (영상·슬라이드)','ChatGPT — 썸네일 · 한국어 문구','→ 사람은 방향과 최종 확인만']),
 'diagram':diagram(),
 'gh_rev':framed('cap_github_revenue.jpg','실제 GitHub 기록 — 하룻밤에 쌓인 파일들'),
 'gh_priv':framed('cap_github_private.jpg','구매자 전용 비공개 저장소'),
 'v1':framed('thumb_v1.png','썸네일 시안 1 — "너무 AI만 나오는 것 같은데"'),
 'v2':slide('썸네일 시안 2',['김교수님 사진을 그대로 넣음','→ 늘 쓰던 팔짱 사진이라 새로운 느낌이 없음']),
 'final_c':framed('thumb_final.png','썸네일 시안 3 — 최종 확정'),
 'capcut':framed('cap_capcut.jpg','지금 이 영상 — CapCut 편집 화면'),
 'asset':slide('따라 하기 ① 내 자산 점검',['지식 · 경험 · 강의 이력','블로그 · SNS · 유튜브 · 쇼핑몰','→ AI에게: "내 경험과 채널로 팔 수 있는','   작은 상품 3가지를 제안해 줘"'],'없는 걸 만드는 게 아니라, 있는 걸 묶는다'),
 'ladder':slide('따라 하기 ② 가격 사다리',['Lv.1  가이드북 + 비공개 GitHub   22,000원','Lv.2  녹화 강의 3편               44,000원','구축  업무 자동화 대행          390,000원','→ 첫 상품은 돈보다 신뢰를 버는 상품']),
 'calc':slide('따라 하기 ③ 거꾸로 계산 (가정)',['AI 직원 월급(구독료)  약 175,000원 / 월','가이드북 1권 → 수수료 빼고 약 21,100원','→ 9권 = 겨우 본전','100만 원 예: 가이드북 20 + 강의 8 + 대행 1'],'※ 수익은 보장되지 않습니다. 매주 실제 숫자를 공개합니다'),
 'limit':slide('AI가 못 한 일 · 흔한 실수',['못 한 일: 내 목소리 복제 · 로그인 · 결제','실수 1  아이디어만 많고 팔 물건이 없다','실수 2  AI를 너무 많이 써서 복잡해진다','실수 3  AI 결과를 확인 없이 내보낸다','→ 판단과 결정은 결국 사람의 몫']),
 'kit':slide('GitHub 자료에 들어 있는 것',['① AI 직원 역할 분담표','② 실제로 쓴 지시문 12개','③ 끊기지 않는 기록 폴더 구조 · 인수인계 양식','④ 100만 원 거꾸로 계산 시트','+ 처음부터 순서대로 설명한 가이드북']),
 'shop_ph':placeholder('굿비에스몰 상품 화면','상품 등록 후 상품 페이지를 캡처해 EP1 폴더에 올려 주세요'),
 'how':slide('받는 방법 — 22,000원',['① 설명란 링크 → 굿비에스몰 결제','② 주문 메모에 이메일 + GitHub 아이디','③ GitHub 있으면 → 비공개 저장소 초대','③ GitHub 없으면 → 같은 자료를 이메일로'],'※ 수익은 보장되지 않습니다'),
}
_b=Image.open('irene.png').convert('RGB');_w,_h=_b.size;V['B_close']=_b.crop((600,0,1603,564)).resize((1920,1080))
V['RECV']=object.__new__(object) if False else Image.new('RGB',(1,1));RO=[2.0]
V.update({f'gh{i}':Image.open(f'gh_{i}.png').convert('RGB') for i in range(6)})
plan={1:['final','start'],2:['why','team'],3:['B','RECV','B_close','team','RECV','diagram'],4:['diagram','gh0','gh1','gh3'],5:['gh_rev','v1','v2','final_c','capcut'],
      6:['asset'],7:['ladder'],8:['calc'],9:['limit'],10:['gh0','gh1','gh2','gh3','gh4','gh5','how'],11:['start','ending']}
txt=open('/home/claude/appdev/revenue/lv1_launch/NARRATION_EP1_LONG_v2.md').read()
sc={int(m.group(1)):' '.join(l.strip() for l in m.group(2).splitlines() if l.strip() and not l.strip().startswith('[')) for m in re.finditer(r'## \[장면 (\d+)\][^\n]*\n(.*?)(?=\n## |\Z)',txt,re.S)}
enc=['-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-r','30','-c:a','aac','-ar','48000','-ac','2']
def still(img,dur,out,zoom=False):
    p=out.replace('.mp4','.png'); img.save(p); n=int(dur*30)
    vf=(f"scale=2304:1296,zoompan=z='min(zoom+0.0006,1.15)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1920x1080:fps=30,format=yuv420p" if zoom else 'format=yuv420p')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-loop','1','-framerate','30','-i',p,'-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-vf',vf,'-t',f'{dur:.2f}',*enc,'-shortest',out+'.tmp.mp4'],check=True)
    os.rename(out+'.tmp.mp4',out)
BADGE=Image.open('irene_badge.png').convert('RGBA'); BADGE=BADGE.resize((240,232))
for k in list(V):
    if k in ('final','B','B_close','ending','RECV') or k.startswith('gh'): continue
    im=V[k].copy(); im.paste(BADGE,(24,H-262),BADGE); V[k]=im

import json,textwrap
CH=json.load(open('chunks.json'))
def card(text):
    im=bg(); d=ImageDraw.Draw(im)
    lines=textwrap.wrap(text,18)[:4]
    y=H//2-len(lines)*70
    for ln in lines:
        d.text((W//2,y),ln,font=f(84),fill=WHITE,anchor='mm'); y+=140
    d.rectangle((W//2-120,y-40,W//2+120,y-30),fill=YEL)
    im=logo(im); im.paste(BADGE,(24,H-262),BADGE); return im
def sents(t): return [x for x in re.split(r'(?<=[.?!])\s+',t) if x.strip()]
MAXS=5.5
report=[]; total=0
import sys
for s in ([int(x) for x in sys.argv[1:]] or range(1,12)):
    wav=f'narr/s{s:02}.wav'
    narr=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',wav],capture_output=True,text=True).stdout)+0.8
    ss=sum([sents(c['text']) for c in CH if c['scene']==s],[])
    tot=sum(len(x) for x in ss)
    keys=[k for k in plan[s] if k!='REC']
    parts=[]; vi=0; n=0
    for j,se in enumerate(ss):
        d=narr*len(se)/tot
        k=max(1,int(d//MAXS)+(1 if d%MAXS>0.5 else 0)); seg=d/k
        for q in range(k):
            # alternate: scene visual, then sentence card (first piece of a long sentence), visual...
            if (s==3 and n%2==1) or (s!=3 and q==0 and j%2==1 and len(se)>12): img=card(se.split(',')[0][:60])
            else: img=V[keys[vi%len(keys)]]; vi+=1
            o=f'v6clips/s{s:02}_{n:03}.mp4'
            if img is V.get('RECV'):
                subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{RO[0]:.2f}','-t',f'{seg:.2f}','-i','rec.mp4','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-map','0:v','-map','1:a','-shortest',*enc,o],check=True); RO[0]+=seg+4
            else: still(img,seg,o)
            parts.append(o); n+=1
    if 'REC' in plan[s] and s!=3:
        o=f'v6clips/s{s:02}_rec.mp4'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i','rec.mp4',*enc,o],check=True); parts.append(o)
    open('l.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
    out=f'scenes6/S{s:02}.mp4'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','l.txt','-c','copy',out],check=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',out,'-i',wav,'-filter_complex','[1:a]adelay=300|300[n];[0:a][n]amix=inputs=2:duration=first:normalize=0[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-ar','48000','-ac','2',out+'.mix.mp4'],check=True); os.replace(out+'.mix.mp4',out)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout)
    total+=d; report.append(f'S{s:02} {d:6.1f}s cuts={n}')
print('\n'.join(report)); print('TOTAL',round(total/60,2))
