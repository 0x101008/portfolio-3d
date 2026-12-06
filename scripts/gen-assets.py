import os, random, math
from PIL import Image, ImageDraw, ImageFilter, ImageChops

ROOT='/srv/work/gh/itom/public'
PAPER=(247,245,240)

def noise(img, amount=10, density=0.06):
    px=img.load(); W,H=img.size
    for _ in range(int(W*H*density)):
        x,y=random.randrange(W),random.randrange(H)
        r,g,b=px[x,y]; k=random.randint(-amount,amount)
        px[x,y]=(max(0,min(255,r+k)),max(0,min(255,g+k)),max(0,min(255,b+k)))
    return img

def hatch(d, W, H, count, color=(70,66,62), alpha_dark=False, skew=0.35, width=(1,2)):
    for _ in range(count):
        x=random.uniform(-W*0.2, W*1.2); y=random.uniform(-H*0.2, H*1.2)
        ln=random.uniform(24, 120)
        dx,dy=ln*math.cos(skew), ln*math.sin(skew)
        d.line((x,y,x+dx,y+dy), fill=color, width=random.randint(*width))

def contour(d, W, H, inset=6, color=(60,56,52), width=2, wob=3):
    """手绘外框：点抖动"""
    pts=[]
    steps=28
    for i in range(steps):
        t=i/steps*2*math.pi
        pass
    # 四条边分别画抖动线
    def wline(p1,p2,n=26,amp=wob):
        x1,y1=p1; x2,y2=p2
        for i in range(n):
            t0,t1=i/n,(i+1)/n
            a=(x1+(x2-x1)*t0+random.uniform(-amp,amp), y1+(y2-y1)*t0+random.uniform(-amp,amp))
            b=(x1+(x2-x1)*t1+random.uniform(-amp,amp), y1+(y2-y1)*t1+random.uniform(-amp,amp))
            d.line((a,b), fill=color, width=width)
    wline((inset,inset),(W-inset,inset)); wline((W-inset,inset),(W-inset,H-inset))
    wline((W-inset,H-inset),(inset,H-inset)); wline((inset,H-inset),(inset,inset))

def base(W,H,tint=(0,0,0)):
    img=Image.new('RGB',(W,H),PAPER)
    ov=Image.new('RGB',(W,H),(PAPER[0]+tint[0],PAPER[1]+tint[1],PAPER[2]+tint[2]))
    return Image.blend(img, ov, 0.65)

def wall(W,H,tint):
    img=base(W,H,tint); d=ImageDraw.Draw(img)
    hatch(d,W,H,int(W*H/2600),(96,90,84),skew=0.12)
    hatch(d,W,H,int(W*H/5200),(58,54,50),skew=1.35)
    contour(d,W,H,inset=5,color=(120,114,106),width=1)
    return img

def wood(W,H,tint):
    img=base(W,H,(14,8,0)); d=ImageDraw.Draw(img)
    plank=H//6
    for i in range(6):
        y=i*plank
        d.line((0,y,W,y), fill=(96,84,70), width=2)
        for _ in range(70):
            x=random.uniform(0,W); yy=y+random.uniform(2,plank-2)
            d.line((x,yy,x+random.uniform(8,52),yy+random.uniform(-1.2,1.2)), fill=(132,116,98), width=1)
        for _ in range(3):
            cx,cy=random.uniform(0,W), y+random.uniform(3,plank-3)
            r=random.uniform(2,5); d.ellipse((cx-r,cy-r*0.6,cx+r,cy+r*0.6), outline=(98,84,68))
    hatch(d,W,H,int(W*H/6000),(88,76,62),skew=0.02)
    return img

def door(W,H,tint):
    img=base(W,H,(6,4,0)); d=ImageDraw.Draw(img)
    m=int(W*0.14)
    contour(d,W,H,inset=int(W*0.09),color=(58,54,50),width=3,wob=4)
    # 门板内框
    d.rectangle((m,m,W-m,H-m), outline=(84,78,72), width=3)
    for i in range(int(W/5)):
        hatch(d,W,H,1,(120,112,104),skew=1.2)
    # 把手
    cx,cy=W-m*0.8, H*0.52
    r=W*0.035
    d.ellipse((cx-r,cy-r,cx+r,cy+r), outline=(40,38,36), width=3)
    d.line((cx-r*0.4,cy,cx+r*0.9,cy), fill=(40,38,36), width=3)
    return img

def stone(W,H,tint):
    img=base(W,H,(0,2,4)); d=ImageDraw.Draw(img)
    for _ in range(int(W*H/9000)):
        x,y=random.uniform(0,W),random.uniform(0,H)
        rx,ry=random.uniform(18,54),random.uniform(12,40)
        d.ellipse((x-rx,y-ry,x+rx,y+ry), outline=(108,104,98), width=2)
    hatch(d,W,H,int(W*H/3000),(92,88,82),skew=0.5)
    return img

def framed(W,H,tint):
    img=base(W,H,(0,0,0)); d=ImageDraw.Draw(img)
    b=int(min(W,H)*0.08)
    contour(d,W,H,inset=b//2,color=(46,44,42),width=4,wob=2)
    d.rectangle((b,b,W-b,H-b), fill=(255,255,255))
    d.rectangle((b,b,W-b,H-b), outline=(70,66,62), width=2)
    # 内部淡铅笔淡彩
    for _ in range(6):
        x,y=random.uniform(b,W-b),random.uniform(b,H-b)
        d.ellipse((x-30,y-20,x+30,y+20), outline=(150,140,128), width=1)
    return img

def paper_tex(W,H,tint):
    img=base(W,H,tint); d=ImageDraw.Draw(img)
    for _ in range(int(W*H/7000)):
        x,y=random.uniform(0,W),random.uniform(0,H)
        d.line((x,y,x+random.uniform(6,30),y+random.uniform(-2,2)), fill=(200,194,184), width=1)
    return img

def classify(path):
    p=path.lower()
    if 'door' in p or 'drzwi' in p or 'handle' in p or 'klamk' in p: return door
    if 'floor' in p or 'podlog' in p or 'drewn' in p or 'wood' in p: return wood
    if 'wall' in p or 'scian' in p or 'brick' in p or 'cegl' in p: return wall
    if 'stone' in p or 'kamien' in p or 'rock' in p: return stone
    if 'ramk' in p or 'frame' in p or 'obraz' in p or 'picture' in p or 'photo' in p: return framed
    if 'painted' in p: return paper_tex
    return paper_tex

def render(path):
    fp=os.path.join(ROOT, path.lstrip('/'))
    random.seed(sum(path.encode())%100003)
    W=H=512
    fn=classify(path)
    tint=(random.randint(-4,6), random.randint(-3,5), random.randint(-8,2))
    if fn is door: W,H=384,768
    if 'tv' in path.lower() or 'monitor' in path.lower(): W,H=768,432
    img=fn(W,H,tint)
    img=noise(img, 8, 0.05)
    img=img.filter(ImageFilter.GaussianBlur(0.35))
    ext=os.path.splitext(fp)[1].lower()
    os.makedirs(os.path.dirname(fp), exist_ok=True)
    if ext=='.webp': img.save(fp,'WEBP',quality=82,method=6)
    elif ext=='.png': img.save(fp,'PNG',optimize=True)
    else: img.save(fp,'JPEG',quality=88)

paths=[]
for root,_,files in os.walk(os.path.join(ROOT,'textures')):
    for f in files:
        if f.lower().endswith(('.webp','.png','.jpg','.jpeg')):
            p=os.path.join(root,f)[len(ROOT):]
            paths.append(p)
for p in paths: render(p)
print('rendered', len(paths))
