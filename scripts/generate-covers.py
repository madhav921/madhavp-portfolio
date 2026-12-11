# Regenerates the original SVG project cover illustrations.
# Usage: python3 scripts/generate-covers.py [output_dir]
import random, math, os, sys
OUT=sys.argv[1] if len(sys.argv) > 1 else "public/images/projects"
W,H=1600,900
BG="#07090b"; ACC="#43d9c8"; FG="#e9eef0"; MUT="#9aa5ad"; SUB="#6b7780"; LINE="rgba(220,235,240,0.10)"
MONO="JetBrains Mono, ui-monospace, monospace"

def frame(slug,title,tag,body):
    grid=[]
    for x in range(0,W+1,64): grid.append(f'<line x1="{x}" y1="0" x2="{x}" y2="{H}"/>')
    for y in range(0,H+1,64): grid.append(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}"/>')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{title.replace("&","&amp;")} — illustration">
<defs>
<radialGradient id="glow" cx="50%" cy="45%" r="65%"><stop offset="0" stop-color="{ACC}" stop-opacity="0.10"/><stop offset="1" stop-color="{ACC}" stop-opacity="0"/></radialGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0.65" stop-color="{BG}" stop-opacity="0"/><stop offset="1" stop-color="{BG}" stop-opacity="0.85"/></linearGradient>
<filter id="soft"><feGaussianBlur stdDeviation="6"/></filter>
</defs>
<rect width="{W}" height="{H}" fill="{BG}"/>
<g stroke="{LINE}" stroke-width="1">{''.join(grid)}</g>
<rect width="{W}" height="{H}" fill="url(#glow)"/>
{body}
<rect width="{W}" height="{H}" fill="url(#fade)"/>
<g font-family="{MONO}" letter-spacing="4">
<text x="64" y="{H-64}" font-size="22" fill="{ACC}">{tag}</text>
<text x="{W-64}" y="{H-64}" font-size="18" fill="{SUB}" text-anchor="end">ILLUSTRATION</text>
</g>
<g stroke="{ACC}" stroke-width="2" fill="none" opacity="0.7"><path d="M40 72 V40 H72"/><path d="M{W-72} {H-40} H{W-40} V{H-72}"/></g>
</svg>'''

def box(x,y,w,h,label=None,sub=None,stroke="rgba(220,235,240,0.22)",fill="#0c1013",r=14,lc=FG):
    s=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'
    if label: s+=f'<text x="{x+w/2}" y="{y+h/2+(0 if sub else 8)}" text-anchor="middle" font-family="{MONO}" font-size="22" fill="{lc}">{label}</text>'
    if sub: s+=f'<text x="{x+w/2}" y="{y+h/2+30}" text-anchor="middle" font-family="{MONO}" font-size="16" fill="{MUT}">{sub}</text>'
    return s

def arrow(x1,y1,x2,y2,c=ACC,op=0.8,dash=None):
    ang=math.atan2(y2-y1,x2-x1); a=14
    p1=(x2-a*math.cos(ang-0.45),y2-a*math.sin(ang-0.45)); p2=(x2-a*math.cos(ang+0.45),y2-a*math.sin(ang+0.45))
    d=f' stroke-dasharray="{dash}"' if dash else ''
    return f'<g opacity="{op}"><line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="2.5"{d}/><path d="M{x2} {y2} L{p1[0]:.1f} {p1[1]:.1f} L{p2[0]:.1f} {p2[1]:.1f}Z" fill="{c}"/></g>'

def label(x,y,t,c=SUB,size=16,anchor="start"):
    return f'<text x="{x}" y="{y}" font-family="{MONO}" font-size="{size}" fill="{c}" letter-spacing="3" text-anchor="{anchor}">{t}</text>'

# 1. Pashu-Aadhaar
def pashu():
    R=random.Random(1); b=[]
    # muzzle
    cx,cy=330,400
    b.append(f'<ellipse cx="{cx}" cy="{cy}" rx="170" ry="130" fill="#10171b" stroke="rgba(220,235,240,0.25)" stroke-width="2"/>')
    for i in range(140):
        a=R.random()*2*math.pi; rr=math.sqrt(R.random())
        x=cx+rr*150*math.cos(a); y=cy+rr*110*math.sin(a)
        if ((x-cx+70)**2/45**2+(y-cy+5)**2/35**2)<1 or ((x-cx-70)**2/45**2+(y-cy+5)**2/35**2)<1: continue
        s=R.uniform(6,16)
        b.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{s:.1f}" ry="{s*R.uniform(.6,1):.1f}" transform="rotate({R.randint(0,180)} {x:.0f} {y:.0f})" fill="none" stroke="{ACC}" stroke-opacity="{R.uniform(.25,.6):.2f}" stroke-width="1.5"/>')
    for dx in (-70,70):
        b.append(f'<ellipse cx="{cx+dx}" cy="{cy-5}" rx="42" ry="32" fill="#07090b" stroke="rgba(220,235,240,0.35)" stroke-width="2"/>')
    b.append(f'<rect x="{cx-195}" y="{cy-155}" width="390" height="310" fill="none" stroke="{ACC}" stroke-width="2.5" stroke-dasharray="14 8"/>')
    b.append(f'<rect x="{cx-195}" y="{cy-190}" width="210" height="34" fill="{ACC}"/>')
    b.append(f'<text x="{cx-183}" y="{cy-166}" font-family="{MONO}" font-size="18" fill="#03201d">muzzle · YOLOv8</text>')
    b.append(arrow(550,400,640,400))
    # embedding bars
    b.append(label(670,250,"CLIP · 512-D EMBEDDING"))
    for i in range(48):
        h=R.uniform(10,120); x=670+i*8
        b.append(f'<rect x="{x}" y="{400-h/2:.0f}" width="5" height="{h:.0f}" rx="1" fill="{ACC}" fill-opacity="{R.uniform(.3,.9):.2f}"/>')
    b.append(arrow(1070,400,1140,400))
    # knn
    kx,ky=1320,400
    b.append(label(1170,250,"OPENSEARCH k-NN"))
    pts=[]
    for i in range(70):
        x=kx+R.gauss(0,110); y=ky+R.gauss(0,90)
        if 1160<x<1500 and 270<y<560: pts.append((x,y))
    for x,y in pts: b.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="5" fill="{MUT}" fill-opacity="0.5"/>')
    q=(kx+10,ky-5)
    near=sorted(pts,key=lambda p:(p[0]-q[0])**2+(p[1]-q[1])**2)[:3]
    for x,y in near:
        b.append(f'<line x1="{q[0]}" y1="{q[1]}" x2="{x:.0f}" y2="{y:.0f}" stroke="{ACC}" stroke-width="2"/>')
        b.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="7" fill="{ACC}"/>')
    b.append(f'<circle cx="{q[0]}" cy="{q[1]}" r="60" fill="none" stroke="{ACC}" stroke-opacity="0.4" stroke-dasharray="6 6" stroke-width="2"/>')
    b.append(f'<circle cx="{q[0]}" cy="{q[1]}" r="10" fill="{BG}" stroke="{FG}" stroke-width="3"/>')
    b.append(box(1180,600,300,70,"IDENTITY MATCH",None,stroke=ACC))
    # serverless strip
    for i,t in enumerate(["λ","λ","λ","λ","λ"]):
        b.append(box(640+i*84,600,64,64,t,None))
    b.append(label(640,700,"10 × AWS LAMBDA"))
    b.append(box(640,120,380,64,"Bedrock RAG · voice copilot",None,stroke="rgba(67,217,200,0.5)"))
    return frame("pashu-aadhaar","Pashu-Aadhaar","PASHU-AADHAAR // AI IDENTITY",''.join(b))

# 2. incident triage
def triage():
    R=random.Random(2); b=[]
    b.append(label(64,140,"LOG STREAM · OPENSEARCH"))
    lv=[("ERR","#f0716a"),("WARN","#e3b65b"),("INFO",MUT)]
    for i in range(14):
        y=170+i*40; l,c=R.choices(lv,weights=[2,2,5])[0]
        hl = i in (4,9)
        b.append(f'<rect x="64" y="{y}" width="430" height="28" rx="6" fill="{"#132024" if hl else "#0c1013"}" stroke="{ACC if hl else "rgba(220,235,240,0.08)"}" stroke-width="1.5"/>')
        b.append(f'<text x="76" y="{y+20}" font-family="{MONO}" font-size="14" fill="{c}">{l}</text>')
        b.append(f'<rect x="140" y="{y+10}" width="{R.randint(120,300)}" height="8" rx="4" fill="{MUT}" fill-opacity="0.35"/>')
        if hl: b.append(f'<text x="480" y="{y+20}" font-family="{MONO}" font-size="13" fill="{ACC}" text-anchor="end">trace-id</text>')
    # orchestrator
    ox,oy=800,330
    hexp=' '.join(f'{ox+100*math.cos(math.pi/3*k+math.pi/6):.0f},{oy+100*math.sin(math.pi/3*k+math.pi/6):.0f}' for k in range(6))
    b.append(f'<polygon points="{hexp}" fill="#0c1013" stroke="{ACC}" stroke-width="2.5"/>')
    b.append(f'<text x="{ox}" y="{oy-4}" text-anchor="middle" font-family="{MONO}" font-size="16" fill="{FG}">ORCHESTRATOR</text>')
    b.append(f'<text x="{ox}" y="{oy+22}" text-anchor="middle" font-family="{MONO}" font-size="14" fill="{MUT}">cron · guards</text>')
    agents=[(640,150),(960,150),(640,510),(960,510)]
    for i,(x,y) in enumerate(agents[:3]):
        b.append(f'<line x1="{ox}" y1="{oy}" x2="{x}" y2="{y}" stroke="{ACC}" stroke-opacity="0.5" stroke-width="2" stroke-dasharray="6 6"/>')
        b.append(f'<circle cx="{x}" cy="{y}" r="38" fill="#0c1013" stroke="rgba(220,235,240,0.3)" stroke-width="2"/>')
        b.append(f'<text x="{x}" y="{y+7}" text-anchor="middle" font-family="{MONO}" font-size="18" fill="{FG}">A{i+1}</text>')
    b.append(arrow(500,330,700,330,op=0.6,dash="8 6"))
    # MCP tools bus
    b.append(label(560,640,"MCP · 8 TOOLS"))
    for i in range(8):
        b.append(box(560+i*62,660,50,50,None,None,stroke=ACC if i in (2,5) else "rgba(220,235,240,0.22)"))
        b.append(f'<circle cx="{585+i*62}" cy="685" r="6" fill="{ACC if i in (2,5) else MUT}" fill-opacity="0.8"/>')
    b.append(f'<line x1="{ox}" y1="{oy+100}" x2="{ox}" y2="650" stroke="{ACC}" stroke-width="2" stroke-opacity="0.6"/>')
    # trace waterfall
    b.append(label(1110,140,"TRACE CORRELATION"))
    rows=[(0,420),(30,300),(70,200),(120,90),(130,50)]
    for i,(s,w) in enumerate(rows):
        y=170+i*44; root=i==3
        b.append(f'<rect x="{1110+s}" y="{y}" width="{w-s if w>s else w}" height="26" rx="5" fill="{"#f0716a" if root else ACC}" fill-opacity="{0.85 if root else 0.25+i*0.08:.2f}"/>')
    b.append(f'<text x="1110" y="430" font-family="{MONO}" font-size="16" fill="#f0716a">▲ root cause · service</text>')
    # alert card
    b.append(box(1110,480,420,190,None,None,stroke="rgba(67,217,200,0.5)"))
    b.append(f'<text x="1136" y="522" font-family="{MONO}" font-size="16" fill="{ACC}">#incidents</text>')
    b.append(f'<text x="1136" y="560" font-family="{MONO}" font-size="20" fill="{FG}">Recurring incident</text>')
    b.append(f'<rect x="1136" y="580" width="300" height="8" rx="4" fill="{MUT}" fill-opacity="0.4"/><rect x="1136" y="600" width="220" height="8" rx="4" fill="{MUT}" fill-opacity="0.4"/>')
    b.append(f'<text x="1136" y="645" font-family="{MONO}" font-size="15" fill="{MUT}">dedup ✓   MTTR tracked</text>')
    return frame("incident-triage","Multi-Agent Log Intelligence","INCIDENT TRIAGE // AGENTIC AI",''.join(b))

# 3. stmtforge
def stmt():
    R=random.Random(3); b=[]
    # pdf doc
    b.append('<g transform="rotate(-4 260 420)">')
    b.append(f'<path d="M120 150 H360 L420 210 V700 H120 Z" fill="#0f1418" stroke="rgba(220,235,240,0.3)" stroke-width="2"/>')
    b.append(f'<path d="M360 150 V210 H420" fill="none" stroke="rgba(220,235,240,0.3)" stroke-width="2"/>')
    b.append(f'<text x="150" y="200" font-family="{MONO}" font-size="22" fill="#f0716a">PDF</text>')
    b.append(f'<rect x="150" y="225" width="150" height="10" rx="5" fill="{MUT}" fill-opacity="0.5"/>')
    for i in range(10):
        y=275+i*38
        b.append(f'<rect x="150" y="{y}" width="70" height="8" rx="4" fill="{MUT}" fill-opacity="0.35"/><rect x="235" y="{y}" width="{R.randint(60,100)}" height="8" rx="4" fill="{MUT}" fill-opacity="0.35"/><rect x="350" y="{y}" width="40" height="8" rx="4" fill="{ACC}" fill-opacity="0.45"/>')
    b.append(f'<rect x="135" y="380" width="270" height="90" fill="none" stroke="{ACC}" stroke-width="2" stroke-dasharray="8 6"/>')
    b.append('</g>')
    b.append(f'<g><rect x="190" y="110" width="140" height="36" rx="8" fill="#0c1013" stroke="{SUB}"/><text x="260" y="134" text-anchor="middle" font-family="{MONO}" font-size="16" fill="{MUT}">🔒 decrypt</text></g>')
    # chain
    stages=[("Bank parser","9 banks"),("Tables","extract"),("OCR","fallback"),("Local LLM","last resort")]
    b.append(label(520,180,"EXTRACTION CHAIN"))
    for i,(t,s) in enumerate(stages):
        y=210+i*120
        b.append(box(520,y,260,84,t,s,stroke=ACC if i==0 else "rgba(220,235,240,0.22)"))
        if i<3: b.append(arrow(650,y+86,650,y+118,op=0.6))
    b.append(arrow(450,420,510,420))
    b.append(arrow(790,420,860,420))
    # json
    js=['{','  "bank": "…",','  "date": "…",','  "merchant": "…",','  "amount": …,','  "category": "…",','  "card": "•• 4417"','}']
    b.append(box(870,200,330,420,None,None,stroke="rgba(67,217,200,0.5)"))
    for i,l in enumerate(js):
        col=ACC if ':' in l else FG
        b.append(f'<text x="896" y="{250+i*46}" font-family="{MONO}" font-size="19" fill="{col}" xml:space="preserve">{l}</text>')
    # dashboard
    b.append(box(1250,200,290,420,None,None))
    b.append(label(1274,240,"LOCAL DASHBOARD",size=14))
    for i in range(7):
        h=R.randint(50,220)
        b.append(f'<rect x="{1280+i*36}" y="{560-h}" width="24" height="{h}" rx="4" fill="{ACC}" fill-opacity="{0.3+i*0.08:.2f}"/>')
    b.append(f'<line x1="1274" y1="562" x2="1516" y2="562" stroke="{SUB}"/>')
    b.append(f'<text x="1274" y="300" font-family="{MONO}" font-size="28" fill="{FG}">₹ ••,•••</text>')
    b.append(f'<text x="1395" y="700" font-family="{MONO}" font-size="16" fill="{MUT}" text-anchor="middle">no cloud · no telemetry</text>')
    b.append(f'<text x="870" y="700" font-family="{MONO}" font-size="16" fill="{MUT}">$ pip install stmtforge</text>')
    return frame("stmtforge","StmtForge","STMTFORGE // OPEN SOURCE",''.join(b))

# 4. smart 3d vision
def vision():
    R=random.Random(4); b=[]
    def iso(x,y,z): return (420+(x-y)*0.87, 560+(x+y)*0.5-z)
    pts=[]
    # ground
    for i in range(500):
        x=R.uniform(-300,300); y=R.uniform(-300,300); pts.append((x,y,0,0.25))
    # box object
    for i in range(500):
        f=R.choice(['top','sx','sy'])
        if f=='top': x=R.uniform(-180,-40); y=R.uniform(-150,-30); z=140
        elif f=='sx': x=-40; y=R.uniform(-150,-30); z=R.uniform(0,140)
        else: x=R.uniform(-180,-40); y=-30; z=R.uniform(0,140)
        pts.append((x,y,z,0.9))
    # cylinder
    for i in range(400):
        a=R.uniform(-math.pi/2,math.pi); h=R.uniform(0,200)
        pts.append((170+60*math.cos(a),-150+60*math.sin(a),h,0.9))
    for (x,y,z,o) in pts:
        px,py=iso(x,y,z)
        col=ACC if o>0.5 else MUT
        b.append(f'<circle cx="{px:.0f}" cy="{py:.0f}" r="2.2" fill="{col}" fill-opacity="{o*R.uniform(0.4,1):.1f}"/>')
    # bbox for box
    def cube(x0,x1,y0,y1,z0,z1,c):
        V=[iso(x,y,z) for x in (x0,x1) for y in (y0,y1) for z in (z0,z1)]
        E=[(0,1),(2,3),(4,5),(6,7),(0,2),(1,3),(4,6),(5,7),(0,4),(1,5),(2,6),(3,7)]
        return ''.join(f'<line x1="{V[a][0]:.0f}" y1="{V[a][1]:.0f}" x2="{V[c2][0]:.0f}" y2="{V[c2][1]:.0f}" stroke="{c}" stroke-width="2"/>' for a,c2 in E)
    b.append(cube(-190,-30,-160,-20,0,150,"#e3b65b"))
    b.append(cube(105,235,-215,-85,0,210,"#e3b65b"))
    lx,ly=iso(-190,-160,150); b.append(f'<rect x="{lx-10:.0f}" y="{ly-44:.0f}" width="190" height="32" fill="#e3b65b"/><text x="{lx:.0f}" y="{ly-22:.0f}" font-family="{MONO}" font-size="17" fill="#1a1205">box · l × w × h</text>')
    lx,ly=iso(105,-215,210); b.append(f'<rect x="{lx-10:.0f}" y="{ly-44:.0f}" width="120" height="32" fill="#e3b65b"/><text x="{lx:.0f}" y="{ly-22:.0f}" font-family="{MONO}" font-size="17" fill="#1a1205">cylinder</text>')
    b.append(label(80,110,"DEPTH MAP → 2.5D POINT CLOUD → PointNet"))
    # robot arm
    base=(1180,720)
    j1=(1180,560); j2=(1310,420); j3=(1450,470); tip=(1470,540)
    b.append(f'<rect x="1110" y="720" width="140" height="40" rx="8" fill="#0c1013" stroke="rgba(220,235,240,0.3)" stroke-width="2"/>')
    for (a,c) in [(base,j1),(j1,j2),(j2,j3),(j3,tip)]:
        b.append(f'<line x1="{a[0]}" y1="{a[1]}" x2="{c[0]}" y2="{c[1]}" stroke="#1b252b" stroke-width="30" stroke-linecap="round"/>')
        b.append(f'<line x1="{a[0]}" y1="{a[1]}" x2="{c[0]}" y2="{c[1]}" stroke="rgba(220,235,240,0.35)" stroke-width="2"/>')
    for j in (j1,j2,j3):
        b.append(f'<circle cx="{j[0]}" cy="{j[1]}" r="18" fill="#07090b" stroke="{ACC}" stroke-width="3"/>')
    # grasp target
    b.append(f'<rect x="1440" y="580" width="90" height="90" rx="10" fill="#0c1013" stroke="{ACC}" stroke-width="2"/>')
    b.append(f'<rect x="1430" y="570" width="110" height="110" rx="12" fill="none" stroke="#e3b65b" stroke-width="2" stroke-dasharray="8 6"/>')
    b.append(label(1110,140,"GRASPING · 3D TARGET"))
    return frame("humanoid-vision","Automi Humanoid Vision","HUMANOID VISION // TEAM HUMANOID",''.join(b))

# 5. edge AI clinical
def edge():
    R=random.Random(5); b=[]
    def heat(v):
        stops=[(0,(20,24,60)),(0.35,(90,30,140)),(0.6,(220,70,60)),(0.85,(250,180,60)),(1,(255,245,200))]
        for i in range(len(stops)-1):
            a,ca=stops[i]; c,cc=stops[i+1]
            if v<=c:
                t=(v-a)/(c-a); return tuple(int(ca[k]+(cc[k]-ca[k])*t) for k in range(3))
        return stops[-1][1]
    def grid(x0,y0,cell,contrast):
        s=''
        for r in range(12):
            for c in range(16):
                d=math.hypot((c-8.5)/6,(r-6)/4.5); v=max(0,1-d)+R.uniform(-.05,.05)
                v=min(1,max(0,0.5+(v-0.5)*contrast))
                col=heat(v); s+=f'<rect x="{x0+c*cell}" y="{y0+r*cell}" width="{cell-1}" height="{cell-1}" fill="rgb{col}"/>'
        return s
    b.append(label(80,190,"MLX90640 · RAW"))
    b.append(grid(80,215,22,0.6))
    b.append(arrow(445,345,500,345))
    b.append(label(510,190,"FUZZY-CLAHE"))
    b.append(grid(510,215,22,1.5))
    b.append(arrow(875,345,930,345))
    # two CNN stacks
    for k,(name,y) in enumerate([("ResNet50",190),("InceptionV3",420)]):
        b.append(label(950,y-10,name.upper()))
        for i in range(6):
            w=30; h=150-i*18; x=950+i*46; yy=y+90-h/2
            b.append(f'<rect x="{x}" y="{yy:.0f}" width="{w}" height="{h}" rx="4" fill="{ACC}" fill-opacity="{0.15+i*0.1:.2f}" stroke="{ACC}" stroke-opacity="0.5"/>')
        b.append(arrow(1230,y+90,1290,330 if k==0 else 360,op=0.7))
    b.append(f'<circle cx="1320" cy="345" r="28" fill="#0c1013" stroke="{ACC}" stroke-width="2.5"/><text x="1320" y="353" text-anchor="middle" font-family="{MONO}" font-size="24" fill="{ACC}">Σ</text>')
    b.append(arrow(1350,345,1400,345))
    b.append(box(1405,295,150,100,"Dx","on-device",stroke=ACC))
    # edge device
    b.append(f'<rect x="80" y="560" width="760" height="140" rx="18" fill="#0c1013" stroke="rgba(220,235,240,0.25)" stroke-width="2"/>')
    for i in range(10): b.append(f'<rect x="{110+i*22}" y="690" width="10" height="16" fill="{SUB}"/>')
    b.append(f'<text x="110" y="615" font-family="{MONO}" font-size="20" fill="{FG}">EDGE DEVICE</text>')
    b.append(f'<text x="110" y="650" font-family="{MONO}" font-size="16" fill="{MUT}">inference runs next to the sensor — no cloud round-trip</text>')
    b.append(f'<circle cx="800" cy="600" r="7" fill="{ACC}"/>')
    return frame("edge-ai-clinical","Edge-AI Clinical Vision","EDGE-AI CLINICAL // COMPUTER VISION",''.join(b))

# 6. colloids
def colloid():
    R=random.Random(6); b=[]
    b.append(f'<rect x="64" y="120" width="900" height="600" rx="16" fill="#0a0e11" stroke="rgba(220,235,240,0.2)" stroke-width="2"/>')
    b.append(label(88,160,"MICROSCOPY FRAME · LoG DETECTION"))
    centers=[]
    for i in range(26):
        x=R.uniform(140,900); y=R.uniform(200,680); centers.append((x,y))
    for (x,y) in centers:
        # trajectory
        pts=[(x,y)]; a=R.uniform(0,2*math.pi)
        for k in range(30):
            a+=R.uniform(-.3,.3)+0.06; px,py=pts[-1]; pts.append((px-6*math.cos(a),py-6*math.sin(a)))
        d='M'+' L'.join(f'{p[0]:.0f} {p[1]:.0f}' for p in pts)
        b.append(f'<path d="{d}" fill="none" stroke="{ACC}" stroke-opacity="0.45" stroke-width="2"/>')
    for (x,y) in centers:
        ang=R.uniform(0,360)
        b.append(f'<g transform="rotate({ang:.0f} {x:.0f} {y:.0f})"><circle cx="{x:.0f}" cy="{y:.0f}" r="14" fill="#cfd8dd"/><path d="M{x:.0f} {y-14:.0f} A14 14 0 0 1 {x:.0f} {y+14:.0f} Z" fill="#3b4750"/></g>')
        b.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="22" fill="none" stroke="#e3b65b" stroke-opacity="0.7" stroke-width="1.5"/>')
    # MSD inset
    b.append(box(1020,160,520,360,None,None))
    b.append(label(1044,200,"MSD  ⟨Δr²(τ)⟩",c=FG))
    b.append(f'<line x1="1070" y1="470" x2="1510" y2="470" stroke="{SUB}"/><line x1="1070" y1="470" x2="1070" y2="230" stroke="{SUB}"/>')
    d='M'+' L'.join(f'{1070+t*4.4:.0f} {470-(t**1.6 if t<40 else 40**1.6+(t-40)*12)/ (100**1.0) *0.0+ -0:.0f}' for t in range(0,1))
    path=[]
    for t in range(0,101):
        v = (t/100)**2*0.5 + (t/100)*0.5 if t<45 else 0.2025*0.5+0.225+(t/100-0.45)*0.95
        path.append(f'{1070+t*4.4:.0f} {470-v*230:.0f}')
    b.append(f'<path d="M{" L".join(path)}" fill="none" stroke="{ACC}" stroke-width="3"/>')
    b.append(f'<text x="1500" y="500" font-family="{MONO}" font-size="16" fill="{MUT}" text-anchor="end">lag time τ</text>')
    b.append(box(1020,560,520,160,None,None))
    b.append(label(1044,600,"VACF",c=FG))
    path=[]
    for t in range(0,101):
        v=math.exp(-t/22)*math.cos(t/9)
        path.append(f'{1050+t*4.6:.0f} {680-v*55:.0f}')
    b.append(f'<line x1="1050" y1="680" x2="1515" y2="680" stroke="{SUB}" stroke-dasharray="4 6"/>')
    b.append(f'<path d="M{" L".join(path)}" fill="none" stroke="{ACC}" stroke-width="3"/>')
    return frame("active-colloid-tracking","Active Colloid Tracking","RESEARCH // ACTIVE JANUS COLLOIDS",''.join(b))

# 7. GIC financial intelligence
def gic():
    R=random.Random(7); b=[]
    b.append(label(64,130,"COMMODITY FORECAST · SARIMAX + XGBOOST"))
    x0,y0,w,h=64,160,620,330
    b.append(f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" rx="14" fill="#0c1013" stroke="rgba(220,235,240,0.2)" stroke-width="2"/>')
    pts=[];v=0.5
    for i in range(60):
        v+=R.gauss(0,0.03); v=min(.85,max(.2,v)); pts.append((x0+20+i*7,y0+h-30-v*(h-60)))
    hist=pts[:40]; fut=pts[39:]
    up=[(x,y-6-(i*1.6)) for i,(x,y) in enumerate(fut)]; dn=[(x,y+6+(i*1.6)) for i,(x,y) in enumerate(fut)]
    band='M'+' L'.join(f'{x:.0f} {y:.0f}' for x,y in up)+' L'+' L'.join(f'{x:.0f} {y:.0f}' for x,y in reversed(dn))+'Z'
    b.append(f'<path d="{band}" fill="{ACC}" fill-opacity="0.15"/>')
    b.append(f'<path d="M{" L".join(f"{x:.0f} {y:.0f}" for x,y in hist)}" fill="none" stroke="{FG}" stroke-width="3"/>')
    b.append(f'<path d="M{" L".join(f"{x:.0f} {y:.0f}" for x,y in fut)}" fill="none" stroke="{ACC}" stroke-width="3" stroke-dasharray="10 6"/>')
    b.append(f'<line x1="{hist[-1][0]:.0f}" y1="{y0+20}" x2="{hist[-1][0]:.0f}" y2="{y0+h-20}" stroke="{SUB}" stroke-dasharray="4 6"/>')
    b.append(label(hist[-1][0]+12,y0+44,"80% CI",c=ACC,size=15))
    for i,c in enumerate(["COPPER","ALUMINIUM","STEEL","RHODIUM","POLYPROPYLENE","+7"]):
        b.append(f'<rect x="{x0+i*104}" y="{y0+h+22}" width="96" height="34" rx="8" fill="#0c1013" stroke="{ACC if i==0 else SUB}" stroke-opacity="0.6"/>')
        b.append(f'<text x="{x0+i*104+48}" y="{y0+h+44}" text-anchor="middle" font-family="{MONO}" font-size="12" fill="{MUT}">{c}</text>')
    b.append(arrow(700,330,760,330))
    # waterfall
    b.append(label(780,130,"DRIVER-BASED P&amp;L"))
    bars=[("REV",260,0,ACC),("COGS",-150,260,"#f0716a"),("OPEX",-40,110,"#f0716a"),("EBIT",70,0,FG)]
    base=470
    for i,(n,val,start,c) in enumerate(bars):
        x=790+i*78; top=base-max(start,start+val) if val>0 or n=="EBIT" else base-start
        hgt=abs(val)
        y=base-(start+val) if val>0 else base-start
        b.append(f'<rect x="{x}" y="{y}" width="56" height="{hgt}" rx="6" fill="{c}" fill-opacity="0.75"/>')
        b.append(f'<text x="{x+28}" y="{base+28}" text-anchor="middle" font-family="{MONO}" font-size="14" fill="{MUT}">{n}</text>')
    b.append(f'<line x1="780" y1="{base}" x2="1110" y2="{base}" stroke="{SUB}"/>')
    b.append(arrow(1120,330,1180,330))
    # monte carlo histogram
    b.append(label(1200,130,"MONTE CARLO · 10,000 RUNS"))
    for i in range(26):
        hgt=280*math.exp(-((i-13)/6)**2)
        col="#f0716a" if i<4 else ACC
        b.append(f'<rect x="{1200+i*13}" y="{470-hgt:.0f}" width="10" height="{hgt:.0f}" fill="{col}" fill-opacity="0.7"/>')
    b.append(f'<line x1="1200" y1="470" x2="1540" y2="470" stroke="{SUB}"/>')
    b.append(f'<text x="1206" y="500" font-family="{MONO}" font-size="14" fill="#f0716a">VaR 95%</text>')
    b.append(box(780,560,760,90,None,None,stroke="rgba(67,217,200,0.45)"))
    b.append(f'<text x="806" y="600" font-family="{MONO}" font-size="18" fill="{FG}">commodity shock  →  EBIT range  →  explanation</text>')
    b.append(f'<text x="806" y="630" font-family="{MONO}" font-size="15" fill="{MUT}">FastAPI · Streamlit · audit trail · feature importance</text>')
    return frame("gic-financial-intelligence","GIC Plan-to-Perform Engine","GIC // FINANCIAL INTELLIGENCE",''.join(b))

# 8. Depth-based volume estimation
def volume():
    R=random.Random(8); b=[]
    # depth map heat grid
    x0,y0,cell=110,170,26
    b.append(label(x0,y0-24,"KINECT V1 · DEPTH MAP"))
    for i in range(18):
        for j in range(18):
            bx=(i-9.5)/5; by=(j-8)/5
            inside = abs(i-9)<4 and abs(j-10)<4
            v = 0.85 if inside else 0.25+0.35*(j/18)+R.uniform(-.05,.05)
            b.append(f'<rect x="{x0+i*cell}" y="{y0+j*cell}" width="{cell-2}" height="{cell-2}" rx="3" fill="{ACC}" fill-opacity="{max(.05,min(.9,v)):.2f}"/>')
    b.append(f'<rect x="{x0+5*cell-4}" y="{y0+6*cell-4}" width="{8*cell+6}" height="{8*cell+6}" fill="none" stroke="{FG}" stroke-width="2" stroke-dasharray="10 6"/>')
    b.append(arrow(610,400,720,400))
    # isometric box wireframe
    def iso(x,y,z): return (1080+(x-y)*0.87, 420+(x+y)*0.5-z)
    X,Y,Z=260,180,220
    P={k:iso(*v) for k,v in {"a":(0,0,0),"b":(X,0,0),"c":(X,Y,0),"d":(0,Y,0),"e":(0,0,Z),"f":(X,0,Z),"g":(X,Y,Z),"h":(0,Y,Z)}.items()}
    def poly(keys,fill,op):
        pts=" ".join(f"{P[k][0]:.0f},{P[k][1]:.0f}" for k in keys)
        return f'<polygon points="{pts}" fill="{fill}" fill-opacity="{op}" stroke="{ACC}" stroke-width="2.5"/>'
    b.append(poly("bcgf","#10171b",1)); b.append(poly("dcgh","#0c1013",1)); b.append(poly("efgh",ACC,0.12))
    # point cloud dots on top
    for _ in range(160):
        u,v=R.random(),R.random()
        x,y=iso(u*X,v*Y,Z)
        b.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="2.2" fill="{ACC}" fill-opacity="{R.uniform(.3,.8):.2f}"/>')
    # dimension lines
    h1=iso(X+45,Y,0); h2=iso(X+45,Y,Z)
    b.append(f'<line x1="{h1[0]:.0f}" y1="{h1[1]:.0f}" x2="{h2[0]:.0f}" y2="{h2[1]:.0f}" stroke="{FG}" stroke-width="2"/>')
    b.append(label(h1[0]+18,(h1[1]+h2[1])/2,"HEIGHT",FG))
    c1=iso(0,Y+45,0); c2=iso(X,Y+45,0)
    b.append(f'<line x1="{c1[0]:.0f}" y1="{c1[1]:.0f}" x2="{c2[0]:.0f}" y2="{c2[1]:.0f}" stroke="{FG}" stroke-width="2"/>')
    b.append(label((c1[0]+c2[0])/2-60,(c1[1]+c2[1])/2+46,"CROSS-SECTION",FG))
    b.append(box(760,110,420,80,"V = h × A","2.5D point cloud → volume",stroke="rgba(67,217,200,0.45)"))
    return frame("depth-volume-estimation","Depth-Based Volume Estimation","DEPTH // VOLUME ESTIMATION",''.join(b))

# 9. RubiBot
def rubibot():
    R=random.Random(9); b=[]
    cols=["#43d9c8","#e9eef0","#f0716a","#f2c14e","#5b8def","#f29a4e"]
    def iso(x,y,z): return (560+(x-y)*0.87, 470+(x+y)*0.5-z)
    n=3; s_=90
    def face(pts,c):
        return f'<polygon points="{" ".join(f"{x:.0f},{y:.0f}" for x,y in pts)}" fill="{c}" fill-opacity="0.85" stroke="#07090b" stroke-width="5"/>'
    for i in range(n):
        for j in range(n):
            # top face
            b.append(face([iso(i*s_,j*s_,n*s_),iso((i+1)*s_,j*s_,n*s_),iso((i+1)*s_,(j+1)*s_,n*s_),iso(i*s_,(j+1)*s_,n*s_)],R.choice(cols)))
            # left face (y = n*s_)
            b.append(face([iso(i*s_,n*s_,(n-j)*s_),iso((i+1)*s_,n*s_,(n-j)*s_),iso((i+1)*s_,n*s_,(n-j-1)*s_),iso(i*s_,n*s_,(n-j-1)*s_)],R.choice(cols)))
            # right face (x = n*s_)
            b.append(face([iso(n*s_,i*s_,(n-j)*s_),iso(n*s_,(i+1)*s_,(n-j)*s_),iso(n*s_,(i+1)*s_,(n-j-1)*s_),iso(n*s_,i*s_,(n-j-1)*s_)],R.choice(cols)))
    # stepper motors (6 shafts)
    c=iso(1.5*s_,1.5*s_,1.5*s_)
    for ang in range(0,360,60):
        a=math.radians(ang); x=c[0]+330*math.cos(a); y=c[1]+250*math.sin(a)
        b.append(f'<line x1="{c[0]+200*math.cos(a):.0f}" y1="{c[1]+170*math.sin(a):.0f}" x2="{x:.0f}" y2="{y:.0f}" stroke="{ACC}" stroke-width="3" stroke-opacity="0.6"/>')
        b.append(f'<rect x="{x-34:.0f}" y="{y-34:.0f}" width="68" height="68" rx="10" fill="#0c1013" stroke="rgba(220,235,240,0.3)" stroke-width="2"/>')
        b.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="12" fill="none" stroke="{ACC}" stroke-width="2.5"/>')
    b.append(box(1060,250,440,90,"ARDUINO","TB6600 × 6 · HC-05",stroke="rgba(67,217,200,0.45)"))
    b.append(box(1060,400,440,90,"NEMA 23 × 6","one stepper per face"))
    b.append(box(1060,550,440,90,"OPENCV","cube-state detection"))
    return frame("rubibot","RubiBot","RUBIBOT // CUBE SOLVER",''.join(b))

for slug,fn in [("pashu-aadhaar",pashu),("incident-triage",triage),("stmtforge",stmt),("humanoid-vision",vision),("gic-financial-intelligence",gic),("edge-ai-clinical",edge),("active-colloid-tracking",colloid),("depth-volume-estimation",volume),("rubibot",rubibot)]:
    d=os.path.join(OUT,slug); os.makedirs(d,exist_ok=True)
    svg=os.path.join(d,"cover.svg")
    open(svg,"w").write(fn())
    # PNG copy for Open Graph / Twitter previews (social sites don't render SVG).
    import shutil, subprocess
    if shutil.which("rsvg-convert"):
        subprocess.run(["rsvg-convert","-w","1200",svg,"-o",os.path.join(d,"og.png")],check=True)
    print(slug, os.path.getsize(svg))
