"""Duskville studio.  python3 make.py <voice|stills|thumb|render|publish> <slug> [times...]   (see ../PLAYBOOK.md)"""
import sys,os,json,subprocess,time,io,base64,shutil,math
K=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(K);cmd,slug=sys.argv[1:3];EPD=f'{ROOT}/episodes/{slug}';B=f'{K}/build/{slug}';os.makedirs(B,exist_ok=True)
SC=json.load(open(f'{EPD}/script.json'));run=lambda c:subprocess.run(c,shell=True,check=True)
import numpy as np,soundfile as sf
def voice():
    from kokoro_onnx import Kokoro
    from scipy.signal import butter,sosfilt,resample,resample_poly
    import sherpa_onnx as so
    SR=24000;k=Kokoro(f'{K}/models/k.onnx',f'{K}/models/voices.bin')
    def trim(a,mx):
        z=0;keep=np.ones(len(a),bool);g=int(mx*SR)
        for j,x in enumerate(np.abs(a)>.012):
            z=0 if x else z+1
            if z>g:keep[j]=False
        return a[keep]
    cast={'N':dict(voice='am_adam',speed=.99,pitch=1.31,trim=.1),**SC.get('cast',{})}
    def say(c,t):
        a,_=k.create(t,voice=c['voice'],speed=c.get('speed',1.1),lang='en-us');a=trim(a.astype(float),c.get('trim',.13));r=c.get('pitch',1)
        if r!=1:a=resample(a,int(len(a)/r))
        if c.get('robot'):
            a=sosfilt(butter(2,[260,5200],'band',fs=SR,output='sos'),a);t_=np.arange(int(.16*SR))/SR;a=np.concatenate([(np.sin(2*np.pi*1245*t_)+.5*np.sin(2*np.pi*1661*t_)*(t_>.06))*np.exp(-t_*22)*.16,a*1.1])
        if c.get('phone'):a=sosfilt(butter(2,[380,3300],'band',fs=SR,output='sos'),a);a=np.tanh(a*3)/2
        z=np.where(np.abs(a)>.012)[0];a=a[max(0,z[0]-120):z[-1]+600];return a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.13*c.get('gain',1)
    T=.1;o=[];L=[]
    for l in SC['lines']:
        if l['v']=='X':L.append(dict(v='X',text='',t0=round(T,3),t1=round(T+l['dur'],3)));T+=l['dur']+l.get('gap',0);continue
        c=cast[l['v']];c={**c,'speed':c.get('speed',1.1)*l.get('speed',1)};a=say(c,l.get('say',l['text']));o.append((T,a));L.append(dict(v=l['v'],text=l['text'],t0=round(T,3),t1=round(T+len(a)/SR,3)));T+=len(a)/SR+l.get('gap',.12)
    b=np.zeros(int((T+.3)*SR))
    for s,a in o:i=int(s*SR);b[i:i+len(a)]+=a
    sf.write(f'{B}/vo.wav',np.clip(b,-1,1),SR);D=round(L[-1]['t1']+SC.get('tail',1.5),2);json.dump(dict(dur=D,lines=L,accent=SC.get('accent',[])),open(f'{B}/timing.json','w'))
    w=f'{K}/models/sherpa-onnx-whisper-base.en/base.en-';rec=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',num_threads=2)
    def hear(t0,t1):
        s=rec.create_stream();s.accept_waveform(16000,np.concatenate([resample_poly(b[int(t0*SR):int(t1*SR)],2,3),np.zeros(6000)]).astype(np.float32));rec.decode_stream(s);return s.result.text
    for i,l in enumerate(L):
        if l['v']=='X':continue
        h=hear(l['t0'],l['t1'])
        if len(h.split())>1.5*len(l['text'].split())+1 or l['t1']-l['t0']<1.1:h='(with the line before) '+hear(L[max(0,i-1)]['t0'],l['t1'])  # very short clips make the checker loop
        print(f"{i:2d} {l['t0']:6.2f} {l['v']} {l['text']}  => heard: {h}")
    n=sum(len(l['text'].split()) for l in L);print(f'length {D}s  words {n}  {n/T:.2f} words/s (target 3.6-4.5)')
def bundle():
    src=open(f'{K}/engine_a.js').read()+'\n// ==== episode (own scope, so its names never clash with the engine)\nconst {build,thumbScene}=(()=>{\n'+open(f'{EPD}/scenes.js').read()+'\nreturn {build,thumbScene}})();\n'+open(f'{K}/engine_b.js').read()
    open(f'{K}/.{slug}.js','w').write(src);run(f'cd {K} && npx esbuild .{slug}.js --bundle --outfile=build/{slug}/b.js --log-level=warning && rm .{slug}.js')
    open(f'{B}/index.html','w').write('<!doctype html><body style="margin:0"><script src="b.js"></script>')
class Page:
    def __enter__(s):
        from playwright.sync_api import sync_playwright
        s.p=sync_playwright().start();s.b=s.p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=s.b.new_page();g.on('pageerror',lambda e:print('PAGE ERROR',e));g.on('console',lambda m:print('CONSOLE',m.text[:200]) if m.type=='error' else None)
        g.goto(f'file://{B}/index.html');s.tm=json.load(open(f'{B}/timing.json'));s.z=g.evaluate('t=>init(t)',s.tm);s.g=g;return s
    def __exit__(s,*a):s.b.close();s.p.stop()
def stills(ts):
    from PIL import Image
    bundle()
    with Page() as p:
        z=p.z;json.dump(z,open(f'{B}/shots.json','w'));bad=[(i,round(y-x,2)) for i,(x,y) in enumerate(zip(z,z[1:])) if y-x<.2]
        print(len(z),'shots, starts:',[round(x,2) for x in z]);print('TOO SHORT OR OUT OF ORDER:',bad) if bad else None
        ts=ts or [a+(c-a)*.6 for a,c in zip(z,z[1:]+[p.tm['dur']])];s=time.time();im=[Image.open(io.BytesIO(base64.b64decode(p.g.evaluate('t=>frame(t)',t).split(',')[1]))) for t in ts];print('seconds per frame',round((time.time()-s)/len(ts),2))
    n=min(6,len(im));w=300;h=w*16//9;o=Image.new('RGB',(n*w,-(-len(im)//n)*h))
    for i,m in enumerate(im):o.paste(m.resize((w,h)),(i%n*w,i//n*h))
    o.save(f'{B}/sheet.jpg',quality=88);print('wrote',f'{B}/sheet.jpg')
def thumb():
    from PIL import Image
    bundle()
    with Page() as p:open(f'{B}/t.png','wb').write(base64.b64decode(p.g.evaluate('a=>thumb(a[0],a[1],a[2])',SC['thumb']+[None]*(3-len(SC['thumb']))).split(',')[1]))
    Image.open(f'{B}/t.png').convert('RGB').save(f'{B}/cover.jpg',quality=93);print('wrote',f'{B}/cover.jpg')
def worker():
    FPS=30
    with Page() as p:
        TOT=round(p.tm['dur']*FPS);fr=[min(TOT,-int(-(x*FPS)//1)) for x in p.z]+[TOT]
        for i in range(len(p.z)):
            f=f'{B}/scenes/{i:03d}'
            try:os.close(os.open(f+'.lock',os.O_CREAT|os.O_EXCL))
            except FileExistsError:continue
            e=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -c:v libx264 -preset veryfast -crf 21 -pix_fmt yuv420p -vf scale=in_range=pc:out_range=tv -color_range tv -threads 1 {f}.tmp.mp4'.split(),stdin=subprocess.PIPE)
            for n in range(fr[i],fr[i+1]):e.stdin.write(base64.b64decode(p.g.evaluate('t=>frame(t,.92,1)',n/FPS+1e-4).split(',')[1]))
            e.stdin.close()
            if e.wait()==0:os.rename(f'{f}.tmp.mp4',f'{f}.mp4')
def audio():
    from scipy.signal import butter,sosfilt,resample_poly
    tm=json.load(open(f'{B}/timing.json'));Z=json.load(open(f'{B}/shots.json'));LN=tm['lines'];sr=48000;D=tm['dur'];n=int(D*sr);rng=np.random.default_rng(3);mus=np.zeros(n);fx=np.zeros(n)
    v,_=sf.read(f'{B}/vo.wav');v=resample_poly(v,2,1);vo=np.zeros(n);vo[:min(n,len(v))]=v[:n];T=lambda d:np.arange(int(d*sr))/sr
    flt=lambda x,f,ty='low':sosfilt(butter(2,f,ty,fs=sr,output='sos'),x);ns=lambda d:rng.normal(size=int(d*sr))
    def put(b,t,x,g=1):
        a=max(0,int(t*sr));x=x[:max(0,n-a)];b[a:a+len(x)]+=x*g
    pl=lambda f,d=.8:(np.sin(2*np.pi*f*T(d))+.35*np.sin(4*np.pi*f*T(d))+.12*np.sin(6*np.pi*f*T(d)))*np.exp(-T(d)*6)
    bell=lambda f=1318.5,d=1:sum(a*np.sin(2*np.pi*f*m*T(d))*np.exp(-T(d)*q) for m,a,q in((1,1,2.2),(2.76,.5,4),(5.4,.25,7)))
    thump=lambda f=60,d=.3:np.sin(2*np.pi*(f*T(d)+25*(1-np.exp(-T(d)*30))/30))*np.exp(-T(d)*14)
    FX=dict(whoosh=(lambda:flt(ns(.3),[400,3200],'band')*np.sin(np.pi*T(.3)/.3)**2,.1),knock=(lambda:flt(ns(.16),900)*np.exp(-T(.16)*40)*2+np.sin(2*np.pi*170*T(.16))*np.exp(-T(.16)*30),.2),step=(lambda:flt(ns(.09),900)*np.exp(-T(.09)*55),.3),stomp=(lambda:thump(70,.35)+flt(ns(.35),700)*np.exp(-T(.35)*22),.5),
     pop=(lambda:np.sin(2*np.pi*(500*T(.09)+2600*T(.09)**2))*np.exp(-T(.09)*35),.14),bell=(bell,.1),ding=(lambda:bell(1760,.6),.1),chime=(lambda:np.concatenate([bell(880,.14),bell(1174.7,.9)]),.12),servo=(lambda:np.sin(2*np.pi*(420*T(.26)+1500*T(.26)**2))*np.sin(np.pi*T(.26)/.26)*.5,.22),boing=(lambda:np.sin(2*np.pi*(220*T(.3)+50*np.sin(2*np.pi*12*T(.3))/12))*np.exp(-T(.3)*10),.12),
     sting=(lambda:sum(np.sin(2*np.pi*f*T(1.6)+3*np.sin(2*np.pi*5.5*T(1.6))) for f in(233,247,349,370))*np.exp(-T(1.6)*1.8)*.25+np.sin(2*np.pi*49*T(1.6))*np.exp(-T(1.6)*2)*.8,.2),riser=(lambda:(np.sin(2*np.pi*(110*T(.9)+178*T(.9)**2))*.5+flt(ns(.9),[800,4000],'band')*.6)*(T(.9)/.9)**2.2,.16),powerdown=(lambda:np.sin(2*np.pi*(500*T(.9)-240*T(.9)**2))*np.exp(-T(.9)*2.2),.14),
     squeak=(lambda:np.sin(2*np.pi*(900*T(.16)+2500*T(.16)**2))*np.sin(np.pi*T(.16)/.16),.1),snore=(lambda:flt(ns(.8),[90,420],'band')*np.sin(np.pi*T(.8)/.8)**2*(1+.8*np.sin(2*np.pi*26*T(.8))),.5),creak=(lambda:flt(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(T(.7),[0,.3,.7],[28,60,38]))/sr)),[500,2200],'band')*np.sin(np.pi*T(.7)/.7),.16),ring=(lambda:(np.sin(2*np.pi*880*T(.7))+np.sin(2*np.pi*1100*T(.7)))*(np.sin(2*np.pi*22*T(.7))>0)*np.exp(-T(.7)*1.5),.07),heart=(lambda:np.pad(thump(52,.25),(0,int(.2*sr)))+np.pad(thump(46,.25),(int(.2*sr),0))*.7,.34),shutter=(lambda:flt(ns(.12),[1500,7000],'band')*(np.exp(-T(.12)*60)+np.exp(-np.abs(T(.12)-.07)*150)),.3),crickets=(lambda:np.sin(2*np.pi*4300*T(1.3))*(np.sin(2*np.pi*36*T(1.3))>0)*(np.sin(2*np.pi*2.1*T(1.3))>.1),.035),bikebell=(lambda:np.concatenate([bell(2300,.16),bell(2300,.5)]),.09),splat=(lambda:flt(ns(.18),[200,1400],'band')*np.exp(-T(.18)*28),.5),cash=(lambda:np.concatenate([bell(1568,.08),bell(2093,.6)]),.1),fanfare=(lambda:sum(np.pad(pl(f,.5),(int(i*.12*sr),int((5-i)*.12*sr))) for i,f in enumerate((523.3,587.3,659.3,784,880,1046.5))),.1),type=(lambda:flt(ns(.03),2500,'high')*np.exp(-T(.03)*120),.12))
    # instruments: saw(freq, seconds) is a bowed/blown note; triangle, orch (big chord), sad (slow minor phrase), jazz (swing riff), march (oom-pah with brass)
    def saw(f,d,c=2600,vib=5.5,a=.06):
        t=T(d);ph=2*np.pi*f*t+.25*np.sin(2*np.pi*vib*t);return flt(sum(np.sin(ph*m)/m for m in range(1,9)),c)*np.minimum(1,t/a)*np.minimum(1,(d-t)/(.35*d))*.3
    def seq(ev,d):
        o=np.zeros(int(d*sr)+sr//10)
        for t0,x in ev:i=int(t0*sr);x=x[:max(0,len(o)-i)];o[i:i+len(x)]+=x
        return o
    FX['triangle']=(lambda:sum(g*np.sin(2*np.pi*f*T(2.2))*np.exp(-T(2.2)*q) for f,g,q in((2637,1,1.6),(4410,.5,2.2),(7120,.3,3.5))),.13)
    FX['orch']=(lambda:sum(saw(f,1.7) for f in(130.8,196,261.6,329.6,392,523.3,659.3)),.14)
    FX['sad']=(lambda:seq([(i*.62,saw(f,.75,2200,6,.1)) for i,f in enumerate((659.3,587.3,523.3,493.9))]+[(i*1.24,saw(f,1.35,900,5,.12)) for i,f in enumerate((220,164.8))],2.7),.24)
    FX['jazz']=(lambda:seq([(t0,saw(f,d,1900,6,.02)) for t0,f,d in((0,392,.2),(.2,466.2,.1),(.3,523.3,.3),(.6,554.4,.1),(.7,523.3,.2),(.9,466.2,.12),(1.05,392,.5))]+[(i*.3,pl(f,.35)*.9) for i,f in enumerate((98,123.5,146.8,164.8,174.6))]+[(i*.3+j,flt(ns(.06),6000,'high')*np.exp(-T(.06)*50)*.3) for i in range(5) for j in(0,.2)],1.8),.16)
    FX['march']=(lambda:seq([(i*.44,saw(f,.24,700,0,.02)*1.4) for i,f in enumerate((98,73.4,98,73.4))]+[(i*.44+.22,saw(f,.14,1800,0,.01)*.6) for i in range(4) for f in(196,246.9,293.7)]+[(t0,saw(f,d,3200,5,.02)) for t0,f,d in((0,587.3,.22),(.22,587.3,.1),(.33,659.3,.1),(.44,784,.4),(.88,659.3,.22),(1.1,587.3,.22),(1.32,784,.4))],1.8),.15)
    FX['slurp']=(lambda:flt(ns(.55),[700,2600],'band')*(.55+.45*np.sin(2*np.pi*(24*T(.55)+20*T(.55)**2)))*(T(.55)/.55)**.7*np.minimum(1,(.55-T(.55))/.05),.3)  # somebody drinks soup
    FX['roar']=(lambda:flt(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(T(.8),[0,.15,.8],[150,290,120])+18*np.sin(2*np.pi*27*T(.8)))/sr)),[250,1900],'band')*np.sin(np.pi*(T(.8)/.8)**.6),.16)  # small toy dinosaur
    FX['motor']=(lambda:(np.sign(np.sin(2*np.pi*(92+4*np.sin(2*np.pi*3*T(1.1)))*T(1.1)))*.35+flt(ns(1.1),[300,2600],'band')*.9)*np.minimum(1,T(1.1)/.12)*np.minimum(1,(1.1-T(1.1))/.12),.1)  # vacuum cleaner, repeat every 1.0
    FX['rip']=(lambda:flt(ns(.38),[900,5200],'band')*(.35+.65*(np.sin(2*np.pi*58*T(.38))>0))*np.exp(-T(.38)*3),.3)
    FX['bubbles']=(lambda:seq([(i*.085+.03*np.sin(i*7),np.sin(2*np.pi*((380+130*(i*5%7))*T(.07)+2600*T(.07)**2))*np.sin(np.pi*T(.07)/.07)) for i in range(9)],.85),.1)
    FX['wash']=(lambda:flt(ns(1.2),[120,900],'band')*(.6+.4*np.sin(2*np.pi*1.7*T(1.2)))*np.minimum(1,T(1.2)/.15)*np.minimum(1,(1.2-T(1.2))/.15),.22)  # water going round, repeat every 1.0
    at=lambda q:LN[q[0]][q[1]]+(q[2] if len(q)>2 else 0);quiet=[(at(a),at(b)) for a,b in SC.get('hush',[])]
    bass=[130.8,0,164.8,0,110,0,146.8,0,98,0,130.8,0,98,0,123.5,0];mel=[0,0,523.3,0,659.3,0,0,784,0,0,587.3,0,493.9,0,0,0];key=2**(SC.get('key',0)/12);beat=SC.get('beat',.19);x=.05;k=0
    softs=[(at(a),at(b)) for a,b in SC.get('soft',[])]
    for a,b in softs:
        for i,z in enumerate(np.arange(a,b-.3,.42)):
            c=[(261.6,329.6,392,523.3),(220,261.6,329.6,440),(174.6,220,261.6,349.2),(196,246.9,293.7,392)][(i//8)%4];f=c[[0,2,1,3,2,1,3,2][i%8]];put(mus,z,sum(np.sin(2*np.pi*f*m*T(1.6))*g*np.exp(-T(1.6)*q) for m,g,q in((1,1,2.4),(2,.3,3.6),(3,.1,5))),.085)
            if i%8==0:put(mus,z,np.sin(2*np.pi*c[0]/2*T(3))*np.exp(-T(3)*1.1),.1)
    tens=[(at(a),at(b)) for a,b in SC.get('tense',[])]
    for a,b in tens:
        m=int((b-a)*sr);q=np.arange(m)/sr;e=np.minimum(1,np.minimum(q/.3,(q[-1]-q)/.15));put(mus,a,(np.sin(2*np.pi*55*q)+.6*np.sin(2*np.pi*82.4*q+.6*np.sin(2*np.pi*.7*q))+.25*np.sin(2*np.pi*116.5*q)*(.5+.5*np.sin(2*np.pi*.45*q)))*e,.042)
        for i,z in enumerate(np.arange(a,b-.1,.5)):put(mus,z,flt(ns(.04),[1800,5200] if i%2 else [1200,3600],'band')*np.exp(-T(.04)*110),.13)
    quiet=quiet+tens+softs
    while x<D-.5:
        if not any(a<=x<=b for a,b in quiet):
            f=bass[k%16];f and put(mus,x,pl(f*key,.5),.2);f=mel[(k+(k//32)*3)%16];f and put(mus,x,pl(f*key,.35),.05)
            if k%4==2:put(mus,x,flt(ns(.05),4000,'high')*np.exp(-T(.05)*70),.07)
            if k%8==4:put(mus,x,flt(ns(.1),[900,4000],'band')*np.exp(-T(.1)*38),.07)
            if k%8==0:put(mus,x,thump(58,.2),.22)
        x+=beat;k+=1
    for z in Z[1:]:put(fx,z-.08,FX['whoosh'][0](),.03)
    for s in SC.get('sfx',[]):
        f,g=FX[s['name']]
        for i in range(s.get('n',1)):put(fx,at(s['at'])+i*s.get('every',.1),f(),s.get('gain',1)*g)
    vo=flt(vo,85,'high');vo=vo+.35*flt(vo,[2500,5500],'band');env=np.sqrt(np.maximum(flt(vo**2,8),0));duck=1/(1+7*np.clip(env,0,.15));mix=np.tanh((vo+(mus*.9+fx)*duck)*1.5);mix[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr));sf.write(f'{B}/mix.wav',mix*.8,sr)
    run(f'ffmpeg -v error -y -i {B}/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 {B}/final.wav')
def render():
    if not os.path.exists(f'{B}/cover.jpg'):thumb()
    bundle()
    with Page() as p:json.dump(p.z,open(f'{B}/shots.json','w'));N=len(p.z)
    audio();shutil.rmtree(f'{B}/scenes',ignore_errors=True);os.makedirs(f'{B}/scenes');s=time.time();W=[subprocess.Popen([sys.executable,__file__,'worker',slug]) for _ in range(max(2,(os.cpu_count() or 2)//2))];[w.wait() for w in W]
    L=[f'{B}/scenes/{i:03d}.mp4' for i in range(N)];miss=[x for x in L if not os.path.exists(x)]
    if miss:sys.exit(f'FAILED scenes: {miss}')
    open(f'{B}/l.txt','w').write(''.join(f"file '{x}'\n" for x in L));run(f'ffmpeg -v error -y -f concat -safe 0 -i {B}/l.txt -c copy {B}/v.mp4');run(f'ffmpeg -v error -y -i {B}/v.mp4 -i {B}/final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart {B}/reel.mp4')
    run(f'ffmpeg -v error -y -i {B}/reel.mp4 -vf "fps=1/2,scale=200:-1,tile=8x5" -frames:v 1 {B}/check.jpg');d=json.loads(subprocess.check_output(f'ffprobe -v error -show_entries format=duration,size -of json {B}/reel.mp4',shell=True))['format'];want=json.load(open(f'{B}/timing.json'))['dur']
    print(f"rendered in {time.time()-s:.0f}s  length {float(d['duration']):.1f}s (want {want})  size {int(d['size'])/1e6:.1f} MB ->",f'{B}/reel.mp4')
    if abs(float(d['duration'])-want)>.3:sys.exit('LENGTH MISMATCH')
def publish():
    BR=os.environ.get('MEDIA_BRANCH','media')
    """Puts the reel on the throwaway 'media' branch (force-pushed, holds only this reel, so the repo stays small) and prints the URLs Instagram will fetch."""
    url=subprocess.check_output('git remote get-url origin',shell=True,cwd=ROOT,text=True).strip();d=f'{B}/media';shutil.rmtree(d,ignore_errors=True);os.makedirs(d);shutil.copy(f'{B}/reel.mp4',d);shutil.copy(f'{B}/cover.jpg',d)
    run(f'cd {d} && mkdir {slug} && mv reel.mp4 cover.jpg {slug}/ && git init -q -b {BR} && git add -A && git -c user.name=duskville -c user.email=noreply@github.com commit -qm {slug} && git push -q -f {url} {BR}');
    for f in('reel.mp4','cover.jpg'):print(f'https://raw.githubusercontent.com/abhishek2352/duskville/{BR}/{slug}/{f}')
if cmd=='stills':stills([float(x) for x in sys.argv[3:]])
else:dict(voice=voice,thumb=thumb,render=render,worker=worker,audio=audio,publish=publish)[cmd]()
