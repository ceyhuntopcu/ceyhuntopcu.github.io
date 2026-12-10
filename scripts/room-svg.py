"""Draws the isometric room used as the 2D scene (phones, reduced motion).

Run: python3 scripts/room-svg.py src/scene/room.svg
Colours that change with the time of day are CSS variables set in src/scene/room.css.
"""
import math, re, sys
S=40; W=740; H=720; CX=W/2; CY=290
def P(x,y,z): return (CX+(x-y)*0.866*S, CY+(x+y)*0.5*S-z*S)
def pts(l): return " ".join(f"{a:.1f},{b:.1f}" for a,b in l)
o=[]; pins={}
def paint(f,prop="fill"):
    return f' style="{prop}:{f}"' if f.startswith("var(") else f' {prop}="{f}"'
def fix(ex):
    return re.sub(r' stroke="(var\([^)]*\))"',r' style="stroke:\1"',ex)
def poly(l,f,ex=""): o.append(f'<polygon points="{pts(l)}"{paint(f)}{fix(ex)}/>')
def box(x,y,z,dx,dy,dz,t,fx,fy,ex=""):
    poly([P(x,y,z+dz),P(x+dx,y,z+dz),P(x+dx,y+dy,z+dz),P(x,y+dy,z+dz)],t,ex)
    poly([P(x+dx,y,z),P(x+dx,y+dy,z),P(x+dx,y+dy,z+dz),P(x+dx,y,z+dz)],fx,ex)
    poly([P(x,y+dy,z),P(x+dx,y+dy,z),P(x+dx,y+dy,z+dz),P(x,y+dy,z+dz)],fy,ex)
def wA(x0,x1,z0,z1,f,ex="",y=0.02): poly([P(x0,y,z0),P(x1,y,z0),P(x1,y,z1),P(x0,y,z1)],f,ex)
def wB(y0,y1,z0,z1,f,ex="",x=0.02): poly([P(x,y0,z0),P(x,y1,z0),P(x,y1,z1),P(x,y0,z1)],f,ex)
def pin(k,x,y,z):
    a,b=P(x,y,z); pins[k]=(round(a/W*100,1),round(b/H*100,1))
def circ(x,y,z,r,f,ex=""):
    a,b=P(x,y,z); o.append(f'<circle cx="{a:.1f}" cy="{b:.1f}" r="{r}"{paint(f)}{fix(ex)}/>')
def ell(x,y,z,rx,ry,f,ex=""):
    a,b=P(x,y,z); o.append(f'<ellipse cx="{a:.1f}" cy="{b:.1f}" rx="{rx:.1f}" ry="{ry:.1f}"{paint(f)}{fix(ex)}/>')
C=lambda k:"var(--r-"+k+")"
# walls
poly([P(0,0,7),P(10,0,7),P(10,0,0),P(0,0,0)],C("wallA"))
poly([P(0,0,7),P(0,10,7),P(0,10,0),P(0,0,0)],C("wallB"))
wA(0,10,0,2.2,C("wainA")); wB(0,10,0,2.2,C("wainB"))
wA(0,10,2.2,2.35,C("rail")); wB(0,10,2.2,2.35,C("rail"))
for i in range(1,20):
    a=P(i*0.5,0.02,0.3); b=P(i*0.5,0.02,2.15); o.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" style="stroke:var(--r-wainLine)" stroke-width="1"/>')
    a=P(0.02,i*0.5,0.3); b=P(0.02,i*0.5,2.15); o.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" style="stroke:var(--r-wainLine)" stroke-width="1"/>')
poly([P(0,0,0),P(10,0,0),P(10,10,0),P(0,10,0)],C("floor"))
for i in range(1,14):
    a=P(i*0.75,0,0); b=P(i*0.75,10,0); o.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" style="stroke:var(--r-plank)" stroke-width="1.2"/>')
# window on wall B y 6.4..9.2 z 2.8..6.0
wB(6.2,9.4,2.6,6.2,"#5a3a28"); wB(6.4,9.2,2.8,6.0,C("sky"))
for (y0,y1,h) in [(6.4,7.0,4.0),(7.0,7.5,4.7),(7.5,8.2,3.7),(8.2,8.7,4.4),(8.7,9.2,3.5)]:
    wB(y0,y1,2.8,h,C("city"))
for (y,z) in [(6.6,3.3),(6.75,3.6),(7.15,4.1),(7.25,3.5),(7.65,3.2),(7.95,3.4),(8.35,3.9),(8.45,3.3),(8.9,3.1)]:
    wB(y,y+0.1,z,z+0.14,C("lit"))
circ(0.02,8.6,5.4,9,C("orb"))
# snow bank on sill + falling snow
wB(6.4,9.2,2.8,3.0,"#ffffff",' opacity="0.85"')
o.append('<g class="snowfall">')
import random; random.seed(4)
for i in range(16):
    y=random.uniform(6.5,9.1); z=random.uniform(3.2,5.9); a,b=P(0.02,y,z)
    o.append(f'<circle class="flake f{i%4}" cx="{a:.1f}" cy="{b:.1f}" r="{random.choice([1.4,1.8,2.2])}" fill="#ffffff"/>')
o.append('</g>')
wB(7.78,7.82,2.8,6.0,"#5a3a28"); wB(6.4,9.2,4.38,4.42,"#5a3a28")
# curtains
wB(5.7,6.5,2.3,6.5,C("curtain"),x=0.06); wB(9.1,9.9,2.3,6.5,C("curtain"),x=0.06)
wB(5.5,10,6.45,6.6,"#3a2418",x=0.08)
pin("window",0,7.8,6.2)
# string lights along both walls
def sag(ax,ay,bx,by,z,n=6,d=0.35,tag=""):
    ptsl=[]
    for i in range(n+1):
        t=i/n; x=ax+(bx-ax)*t; y=ay+(by-ay)*t; zz=z-d*math.sin(math.pi*t)
        ptsl.append((x,y,zz))
    sp=[P(*p) for p in ptsl]
    o.append('<polyline points="'+pts(sp)+'" fill="none" stroke="#2a1a12" stroke-width="1.2"/>')
    for i,(x,y,zz) in enumerate(ptsl[1:-1]):
        a,b=P(x,y,zz-0.12)
        o.append(f'<circle class="bulb b{i%3}" cx="{a:.1f}" cy="{b:.1f}" r="11" style="fill:var(--r-bulbGlow)"/>')
        o.append(f'<circle cx="{a:.1f}" cy="{b:.1f}" r="3.2" style="fill:var(--r-bulb)"/>')
for (a,b) in [((0.3,0.02),(3.4,0.02)),((3.4,0.02),(6.6,0.02)),((6.6,0.02),(9.8,0.02))]:
    sag(a[0],a[1],b[0],b[1],6.7)
for (a,b) in [((0.02,0.3),(0.02,3.0)),((0.02,3.0),(0.02,5.6))]:
    sag(a[0],a[1],b[0],b[1],6.7)
# shelf on wall A above desk with books + trailing plant
box(2.2,0.02,5.0,3.0,0.6,0.14,"#7a5236","#5e3e28","#6b4630")
bx=2.35
for (w,h,col) in [(0.18,0.75,"#c9776a"),(0.15,0.85,"#e8c27a"),(0.2,0.7,"#8fb38f"),(0.14,0.9,"#d9a0a0"),(0.18,0.78,"#a7b4d6"),(0.16,0.66,"#e9dcc7")]:
    box(bx,0.08,5.14,w,0.45,h,col,col,col,' opacity="0.95"'); bx+=w+0.02
box(3.75,0.12,5.14,0.42,0.42,0.38,"#c58b5f","#9c6a45","#b07a52")
for (dx,dz) in [(0,0),(0.12,-0.35),(0.05,-0.7),(0.18,-1.0),(0.1,-1.3)]:
    circ(3.96+dx,0.4,5.55+dz,7,"#6f9e6a")
circ(4.0,0.33,5.65,11,"#7fb07a"); circ(3.85,0.33,5.62,8,"#5f8f5a")
box(4.4,0.08,5.14,0.6,0.45,0.12,"#e9dcc7","#cdbfa8","#dccfb8"); box(4.42,0.1,5.26,0.55,0.4,0.12,"#c9776a","#a65f55","#b86a60")
# corkboard with polaroids on wall A
wA(7.6,9.8,3.2,5.8,"#6b4630"); wA(7.72,9.68,3.32,5.68,"#b5875a")
for (x0,z0,col) in [(7.85,4.4,"#e8c27a"),(8.5,4.55,"#a7b4d6"),(9.1,4.2,"#8fb38f"),(8.05,3.5,"#d9a0a0")]:
    wA(x0,x0+0.5,z0,z0+0.72,"#fbf6ec",y=0.03); wA(x0+0.05,x0+0.45,z0+0.17,z0+0.67,col,y=0.04)
    circ(x0+0.25,0.04,z0+0.68,2.6,"#e05a4f")
pin("projects",8.7,0,6.0)
# tall bookshelf on wall B (x0..1, y0.4..2.8)
box(0.02,0.4,0,1.0,2.4,5.4,"#6b4630","#4f3322","#5e3e28")
for zz in [0.15,1.45,2.75,4.05]:
    poly([P(1.02,0.5,zz+1.2),P(1.02,2.7,zz+1.2),P(1.02,2.7,zz),P(1.02,0.5,zz)],"#3a2418")
    yy=0.55
    cols=["#c9776a","#e8c27a","#8fb38f","#d9a0a0","#a7b4d6","#e9dcc7","#c58b5f","#9cc5a1"]
    k=int(zz*3)
    while yy<2.55:
        w=0.16+((k*7)%5)*0.03; h=0.8+((k*3)%4)*0.09; col=cols[k%len(cols)]
        poly([P(1.02,yy,zz+h),P(1.02,min(yy+w,2.65),zz+h),P(1.02,min(yy+w,2.65),zz),P(1.02,yy,zz)],col)
        yy+=w+0.02; k+=1
# cabinet + turntable + crate (y 3.2..6.0)
box(0.02,3.2,0,1.9,2.6,2.0,"#7a5236","#5e3e28","#6b4630")
poly([P(1.92,3.4,1.7),P(1.92,4.4,1.7),P(1.92,4.4,0.3),P(1.92,3.4,0.3)],"#4f3322")
poly([P(1.92,4.6,1.7),P(1.92,5.6,1.7),P(1.92,5.6,0.3),P(1.92,4.6,0.3)],"#4f3322")
box(0.3,3.5,2.0,1.4,2.0,0.28,"#e9dcc7","#cdbfa8","#dccfb8")
ell(1.0,4.4,2.28,30,17,"#141010"); ell(1.0,4.4,2.28,21,12,"none",' stroke="#2a2420" stroke-width="1"')
o.append('<g class="spin">'); ell(1.0,4.4,2.29,7,4,"#e8c27a"); o.append('</g>')
box(1.2,5.0,2.28,0.15,0.15,0.25,"#9c8676","#7a6656","#8a7666")
# candle on cabinet
box(0.5,5.4,2.0,0.25,0.25,0.4,"#f3ead8","#d6c8b0","#e4d6be")
a,b=P(0.62,5.52,2.55); o.append(f'<circle class="flame" cx="{a:.1f}" cy="{b:.1f}" r="16" style="fill:var(--r-candleGlow)"/><ellipse class="flame" cx="{a:.1f}" cy="{b:.1f}" rx="2.6" ry="4.5" fill="#ffcf6a"/>')
pin("music",1.0,4.4,3.0)
# desk
box(2.0,0.02,0,0.25,2.6,2.4,"#5e3e28","#4a2f1e","#553722")
box(7.2,0.02,0,0.25,2.6,2.4,"#5e3e28","#4a2f1e","#553722")
box(2.0,0.02,2.4,5.45,2.6,0.2,"#8a5d3d","#6b4630","#7a5236")
# lamp
box(2.4,0.5,2.6,0.5,0.5,0.1,"#e9dcc7","#cdbfa8","#dccfb8")
box(2.6,0.7,2.7,0.1,0.1,1.2,"#e9dcc7","#cdbfa8","#dccfb8")
box(2.3,0.4,3.8,0.7,0.7,0.4,"#f5b461","#d98f3a","#e8a24a")
# monitor
box(4.5,0.4,2.6,0.6,0.4,0.1,"#2a1d18","#1f1512","#251915")
box(4.7,0.5,2.7,0.2,0.2,0.6,"#2a1d18","#1f1512","#251915")
box(3.4,0.5,3.2,3.0,0.15,1.8,"#2a1d18","#1f1512","#251915")
poly([P(3.52,0.66,3.3),P(6.28,0.66,3.3),P(6.28,0.66,4.9),P(3.52,0.66,4.9)],C("screen"))
for (x0,z0,x1,col) in [(3.7,4.45,5.2,"#c9776a"),(4.6,4.0,6.1,"#8a5d3d"),(3.7,3.5,5.4,"#c9776a")]:
    poly([P(x0,0.67,z0),P(x1,0.67,z0),P(x1,0.67,z0+0.28),P(x0,0.67,z0+0.28)],col,' opacity="0.6"')
pin("monitor",4.9,0.6,5.2)
# keyboard, mug with steam, controller, succulent
box(3.9,1.3,2.6,1.9,0.55,0.08,"#e9dcc7","#cdbfa8","#dccfb8")
box(6.15,1.0,2.6,0.4,0.4,0.5,"#d9a0a0","#b07a7a","#c98d8d")
a,b=P(6.35,1.2,3.15)
o.append(f'<path class="steam s0" d="M{a-4:.1f} {b:.1f} q-5 -9 0 -16 q5 -7 0 -15" style="stroke:var(--r-steam)" stroke-width="2" fill="none" stroke-linecap="round"/>')
o.append(f'<path class="steam s1" d="M{a+4:.1f} {b-2:.1f} q-5 -9 0 -16 q5 -7 0 -15" style="stroke:var(--r-steam)" stroke-width="2" fill="none" stroke-linecap="round"/>')
a,b=P(6.6,1.95,2.65); o.append(f'<ellipse cx="{a:.1f}" cy="{b:.1f}" rx="17" ry="9" fill="#9cc5a1"/><circle cx="{a-6:.1f}" cy="{b-1:.1f}" r="2.2" fill="#2a1d18"/><circle cx="{a+6:.1f}" cy="{b-1:.1f}" r="2.2" fill="#2a1d18"/>')
pin("games",6.6,1.95,3.2)
# suitcase
box(8.1,0.5,0,1.3,0.75,2.1,"#c9776a","#a65f55","#b86a60")
box(8.55,0.75,2.1,0.4,0.2,0.3,"#5e3e28","#4a2f1e","#553722")
a,b=P(9.4,0.9,1.3); o.append(f'<circle cx="{a+2:.1f}" cy="{b:.1f}" r="7" fill="#fbf6ec"/><circle cx="{a+2:.1f}" cy="{b:.1f}" r="3.2" fill="#d94a4a"/>')
a,b=P(9.4,0.55,0.7); o.append(f'<rect x="{a-2:.1f}" y="{b-6:.1f}" width="13" height="9" rx="1.5" fill="#e8c27a" transform="rotate(-12 {a:.1f} {b:.1f})"/>')
pin("travel",8.75,0.85,2.9)
# round rug
ell(5.6,5.6,0.01,2.9*S*1.2247,2.9*S*0.7071,C("rug"))
ell(5.6,5.6,0.02,2.4*S*1.2247,2.4*S*0.7071,"none",f' style="stroke:var(--r-rugLine)" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"')
ell(5.6,5.6,0.02,1.3*S*1.2247,1.3*S*0.7071,"none",f' style="stroke:var(--r-rugLine)" stroke-width="2" opacity="0.6"')
# side table + phone under window
box(0.6,7.4,0,1.0,1.0,1.5,"#7a5236","#5e3e28","#6b4630")
box(0.8,7.6,1.5,0.6,0.55,0.25,"#c9776a","#a65f55","#b86a60")
box(0.85,7.55,1.75,0.5,0.15,0.12,"#2a1d18","#1f1512","#251915")
pin("contact",1.1,7.9,2.5)
# bean bag + blanket + sleeping cat
a,b=P(3.0,6.6,0.0); o.append(f'<ellipse cx="{a:.1f}" cy="{b+4:.1f}" rx="64" ry="18" fill="#000" opacity="0.25"/>')
a,b=P(3.0,6.6,0.6); o.append(f'<path d="M{a-62:.1f} {b+18:.1f} C{a-70:.1f} {b-30:.1f} {a-20:.1f} {b-52:.1f} {a+10:.1f} {b-40:.1f} C{a+50:.1f} {b-30:.1f} {a+70:.1f} {b-5:.1f} {a+60:.1f} {b+20:.1f} C{a+30:.1f} {b+34:.1f} {a-30:.1f} {b+34:.1f} {a-62:.1f} {b+18:.1f} Z" style="fill:var(--r-bean)"/>')
o.append(f'<path d="M{a-40:.1f} {b-22:.1f} C{a-10:.1f} {b-40:.1f} {a+30:.1f} {b-30:.1f} {a+52:.1f} {b-4:.1f} L{a+40:.1f} {b+26:.1f} C{a+10:.1f} {b+10:.1f} {a-20:.1f} {b+12:.1f} {a-48:.1f} {b+20:.1f} Z" style="fill:var(--r-blanket)"/>')
for k in range(4):
    o.append(f'<path d="M{a-42+k*4:.1f} {b-8+k*9:.1f} C{a-10+k*4:.1f} {b-24+k*9:.1f} {a+25+k*2:.1f} {b-16+k*9:.1f} {a+46-k*2:.1f} {b+2+k*7:.1f}" style="stroke:var(--r-blanketStripe)" stroke-width="3" fill="none" opacity="0.7"/>')
cx,cy=a+6,b-34
o.append(f'<g class="breathe"><ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="22" ry="12" fill="#e9dcc7"/><circle cx="{cx+16:.1f}" cy="{cy-3:.1f}" r="9" fill="#e9dcc7"/><polygon points="{cx+10:.1f},{cy-9:.1f} {cx+13:.1f},{cy-17:.1f} {cx+17:.1f},{cy-10:.1f}" fill="#e9dcc7"/><polygon points="{cx+17:.1f},{cy-10:.1f} {cx+22:.1f},{cy-16:.1f} {cx+23:.1f},{cy-7:.1f}" fill="#e9dcc7"/><path d="M{cx+13:.1f} {cy-3:.1f} q2 2 4 0 M{cx+19:.1f} {cy-3:.1f} q2 2 4 0" stroke="#2a1d18" stroke-width="1.4" fill="none"/><path d="M{cx-20:.1f} {cy+4:.1f} q14 10 34 4" stroke="#cdbfa8" stroke-width="5" fill="none" stroke-linecap="round"/></g>')
o.append(f'<text class="zz" x="{cx+28:.1f}" y="{cy-22:.1f}" font-family="Caveat, cursive" font-size="18" style="fill:var(--r-zz)">z z</text>')
pins["cat"]=(round((cx)/W*100,1),round((cy-22)/H*100,1))
# basketball in corner
a,b=P(9.0,3.6,0.7); o.append(f'<ellipse cx="{a:.1f}" cy="{P(9,3.6,0)[1]:.1f}" rx="24" ry="8" fill="#000" opacity="0.25"/><circle cx="{a:.1f}" cy="{b:.1f}" r="26" fill="#d9783a"/><path d="M{a-26:.1f} {b:.1f} Q{a:.1f} {b-10:.1f} {a+26:.1f} {b:.1f} M{a:.1f} {b-26:.1f} V{b+26:.1f}" stroke="#7a3a10" stroke-width="2" fill="none"/>')
pin("sports",9.0,3.6,1.6)
# plant big in front-right corner
box(0.3,9.0,0,0.8,0.8,0.9,"#c58b5f","#9c6a45","#b07a52")
for (dx,dy,r,col) in [(0,0,26,"#5f8f5a"),(-16,8,18,"#7fb07a"),(14,-10,17,"#4f7f4a"),(4,-22,15,"#7fb07a")]:
    a,b=P(0.7,9.4,1.8); o.append(f'<circle cx="{a+dx:.1f}" cy="{b+dy:.1f}" r="{r}" fill="{col}"/>')
# lamp glow pools on top
a,b=P(2.65,0.75,3.6); o.append(f'<ellipse cx="{a:.1f}" cy="{b+40:.1f}" rx="150" ry="85" fill="url(#lampglow)"/>')
a,b=P(4.9,0.66,4.1); o.append(f'<ellipse cx="{a:.1f}" cy="{b+40:.1f}" rx="120" ry="70" fill="url(#screenglow)"/>')
defs=('<defs>'
 '<radialGradient id="lampglow"><stop offset="0" style="stop-color:#ffbe6e;stop-opacity:var(--r-lampOp)"/><stop offset="1" style="stop-color:#ffbe6e;stop-opacity:0"/></radialGradient>'
 '<radialGradient id="screenglow"><stop offset="0" style="stop-color:#ffd9a8;stop-opacity:var(--r-screenOp)"/><stop offset="1" style="stop-color:#ffd9a8;stop-opacity:0"/></radialGradient>'
 '</defs>')
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" aria-hidden="true" focusable="false">'+defs+"\n".join(o)+'</svg>\n'
open(sys.argv[1] if len(sys.argv)>1 else "src/scene/room.svg","w").write(svg)
print("pins (left%, top%):",pins)
