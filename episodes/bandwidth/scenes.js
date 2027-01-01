// ---- cast
const cyl=(p,r1,r2,h,c,x,y,z,rx=0,rz=0,n=18)=>{const q=new T.Mesh(new T.CylinderGeometry(r1,r2,h,n),M(c));q.position.set(x,y,z);q.rotation.set(rx,0,rz);q.castShadow=true;p.add(q);return q};
const GOLD=0xf5c030,WOODC=0xa8521f;
const preston=person({skin:0xf0c09a,shirt:0xffffff,jacket:0x22407a,pants:0x22407a,shoe:0x3a2418,hair:0xb8bcc8,style:'short',s:1.06});box(preston.in_,.18,.6,.06,0xe8343a,0,1.3,.31,.03);
const colin=person({skin:0xf5cfb0,shirt:0x2fb5a0,pants:0xc8b088,shoe:0xffffff,hair:0xd9702a,style:'short',s:1});box(colin.P.h,1.14,.34,.3,0xd9702a,0,.1,.42,.1);for(let i=0;i<4;i++)box(colin.in_,.2,.2,.04,[0xffe600,0xff7ab0,0x7dff6a,0x4de8ff][i],-.2+(i%2)*.3,1.42-Math.floor(i/2)*.3,.3);
const astrid=person({skin:0xf8d8c0,shirt:0x20222e,jacket:0x1faa59,pants:0x20222e,shoe:0xffffff,hair:0xf2dc8a,style:'long',s:1});
const boss=person({skin:0xe8b48c,shirt:0xbfe0ff,jacket:0x6a7282,pants:0x33384d,shoe:0x111111,hair:0x4a2c1a,style:'short',s:1.1});box(boss.in_,.18,.6,.06,0xff8a3d,0,1.3,.31,.03);
const ned=person({skin:0xf6d2b8,shirt:0xffffff,jacket:0x14151e,pants:0x14151e,shoe:0x0c0d12,hair:0x8a5a34,style:'short',s:.9});box(ned.in_,.4,.16,.08,0xe8343a,0,1.62,.33,.03);box(ned.P.h,1.16,.24,.14,0x8a5a34,0,.9,.5,.05);for(const x of[-.26,.26])for(const[w,h,dx,dy]of[[.46,.06,0,.19],[.46,.06,0,-.19],[.06,.4,-.21,0],[.06,.4,.21,0]])box(ned.P.h,w,h,.04,0x2a2430,x+dx,.56+dy,.54);
const tri=new T.Group();ned.in_.add(tri);{const r=.3;for(let i=0;i<3;i++){const a=i*2*Math.PI/3+Math.PI/2,b=a+2*Math.PI/3;const q=cyl(tri,.045,.045,r*1.73,0x56709c,(Math.cos(a)+Math.cos(b))*r/2,(Math.sin(a)+Math.sin(b))*r/2-.45,0);q.rotation.z=Math.atan2(Math.sin(b)-Math.sin(a),Math.cos(b)-Math.cos(a))+Math.PI/2}box(tri,.03,.22,.03,0xffffff,0,-.06,0)}tri.position.set(-.5,1.62,.78);
const beat=cyl(ned.P.er,.03,.03,.6,0x56709c,0,-.5,.1,.5);
// Ned holds the triangle up; r 0..1 raises the beater, sw swings the triangle
const nedP=(x,z,ry,y,t,r=0,sw=0,up=0)=>{ned.pose(x,z,ry,y).idle(t);tri.position.set(-.5+.16*up,1.62+.2*up,.78-.02*up);ned.P.al.rotation.set(-1.5-.4*up,0,.08+.3*up);ned.P.ar.rotation.set(-.35-r*1.05,0,-.1-r*.65);ned.P.el.rotation.x=0;ned.P.er.rotation.x=-.3-r*.25;tri.rotation.z=sw;return ned};
// marching band
const MB={skin:0xf2c49b,shirt:0xffffff,jacket:0xe0303a,pants:0xffffff,shoe:0x14151e,hair:0x3a2418,style:'short'};
const hat=g=>{box(g.P.h,1.16,.72,1.06,0xe0303a,0,1.3,0,.1);box(g.P.h,1.2,.14,1.1,GOLD,0,1.0,0,.04);box(g.P.h,.2,.6,.2,0xffffff,0,1.85,.3,.08);box(g.in_,.5,.1,.05,GOLD,0,1.4,.33);box(g.in_,.5,.1,.05,GOLD,0,1.15,.33)};
const horn=crowd({...MB,face:'wide',extra:g=>{hat(g);cyl(g.P.h,.07,.07,.9,GOLD,0,.2,.95,Math.PI/2);cyl(g.P.h,.36,.08,.4,GOLD,0,.2,1.5,Math.PI/2)}},30,g=>{g.P.al.rotation.set(-1.75,0,.35);g.P.ar.rotation.set(-1.75,0,-.35)});
const tuba=crowd({...MB,skin:0xa86a44,face:'flat',extra:g=>{hat(g);cyl(g.in_,.95,.25,.95,GOLD,.75,3.3,-.35,.25,-.12);const q=new T.Mesh(new T.TorusGeometry(.78,.15,10,24),M(GOLD));q.position.set(.1,1.3,.1);q.rotation.y=.5;q.castShadow=true;g.in_.add(q);cyl(g.in_,.18,.18,1.5,GOLD,.75,2.2,-.4)}},12,g=>{g.P.al.rotation.set(-.9,0,.4);g.P.ar.rotation.set(-.9,0,-.4)});
const bdrum=crowd({...MB,skin:0xf5cfb0,face:'grin',extra:g=>{hat(g);cyl(g.in_,.8,.8,.55,0xffffff,0,1.05,.68,Math.PI/2);cyl(g.in_,.85,.85,.12,0xe0303a,0,1.05,.95,Math.PI/2);cyl(g.in_,.72,.72,.14,0xffffff,0,1.05,.96,Math.PI/2)}},8,g=>{g.P.al.rotation.set(-1.0,0,-.5);g.P.ar.rotation.set(-1.0,0,.5)});
// orchestra
const TX_={shirt:0xffffff,jacket:0x14151e,pants:0x14151e,shoe:0x0c0d12};
const fid=(g,s=1)=>{const v=new T.Group();box(v,.34*s,.62*s,.14*s,0xd0702a,0,0,0,.08);box(v,.07*s,.55*s,.07*s,0x2a1810,0,.5*s,.02);box(v,.02,.9*s,.02,0xffffff,0,.1,.08*s);return v};
const viol=crowd({...TX_,skin:0xf2c49b,hair:0x6b3417,style:'long',face:'blink',extra:g=>{const v=fid(g);v.position.set(-.52,1.72,.62);v.rotation.set(1.25,0,.35);g.in_.add(v);const b=box(g.in_,1.15,.04,.04,0xf5e6c8,-.15,1.86,.85);b.rotation.z=.2}},100,g=>{g.P.al.rotation.set(-1.5,0,.15);g.P.ar.rotation.set(-1.45,0,-.3);g.P.h.rotation.z=.16});
const cell=crowd({...TX_,skin:0x8a5638,hair:0x17100f,style:'short',face:'smile',extra:g=>{const v=fid(g,2.3);v.position.set(0,1.0,.6);v.rotation.x=-.12;g.in_.add(v);const b=box(g.in_,1.5,.05,.05,0xf5e6c8,.2,1.05,.95);b.rotation.z=.12}},24,g=>{g.P.al.rotation.set(-1.3,0,-.2);g.P.ar.rotation.set(-1.0,0,.2)});
const peek=crowd({...TX_,skin:0xf2c49b,hair:0x6b3417,style:'long',face:'wide',extra:g=>{const v=fid(g);v.position.set(.72,2.1,.3);v.rotation.z=-.3;g.in_.add(v)}},40);
// jazz trio
const jz=[[0x7a4a30,0x8a3fd0],[0xf2c49b,0x2e6fd0],[0xe0a070,0xe8683a]].map(([s,c])=>{const g=person({skin:s,shirt:0xffffff,jacket:c,pants:0x1d2233,shoe:0x0c0d12,hair:0x17100f,style:'short',s:1});box(g.P.h,1.5,.1,1.4,0x1d2233,0,.98,0,.04);box(g.P.h,1.14,.36,1.04,0x1d2233,0,1.2,0,.1);box(g.P.h,1.16,.1,1.06,c,0,1.08,0,.03);for(const x of[-.25,.25])box(g.P.h,.42,.24,.06,0x0c0d12,x,.56,.53,.05);return g});
{const h=jz[0].in_;cyl(h,.09,.07,.9,GOLD,.05,1.35,.6,.35);cyl(h,.34,.1,.5,GOLD,.05,1.05,1.0,.9);cyl(h,.05,.05,.4,GOLD,.05,1.82,.55,1.2);const b=jz[1].in_,v=fid(jz[1],2.9);v.position.set(-.55,1.35,.55);v.rotation.z=.08;b.add(v);for(const k of['el','er'])cyl(jz[2].P[k],.03,.03,.7,0xf5e6c8,0,-.4,.35,1.2)}
const kit=prop(new T.Group());cyl(kit,.55,.55,.4,0xe8343a,0,.95,0);cyl(kit,.56,.56,.06,0xffffff,0,1.16,0);cyl(kit,.04,.04,1.7,0x8a94a8,.85,.85,-.1);const cym=cyl(kit,.55,.55,.04,GOLD,.85,1.7,-.1);for(const x of[-.35,.35])cyl(kit,.04,.04,.8,0x8a94a8,x,.4,0);
// speaker
const spk=prop(new T.Group());box(spk,1.0,1.5,.8,0x1a1c28,0,.75,0,.12);const con=[cyl(spk,.34,.34,.08,0x1faa59,0,.5,.42,Math.PI/2),cyl(spk,.2,.2,.08,0x1faa59,0,1.12,.42,Math.PI/2)];cyl(spk,.16,.16,.1,0xffffff,0,.5,.44,Math.PI/2);
const cross=g=>{arms(g,-.55,.55);g.P.el.rotation.set(-1.25,0,-.5);g.P.er.rotation.set(-1.25,0,.5);return g};
const star2=(a,b,p,c)=>({draw:({X,AB})=>{X.globalAlpha=p;X.font=AB(a);X.textAlign='center';X.lineWidth=a*.2;X.strokeStyle='#0c0818';X.strokeText(b,c[0],c[1]);X.fillStyle='#fff';X.fillText(b,c[0],c[1])}});
function build(){const L=TM.lines,Z=[],add=(t,f)=>Z.push([t,f]),wt=(l,f)=>l.t0+(l.t1-l.t0)*f,me=A.me,PI=Math.PI;
const day=()=>{light('day',[0,0,0],18);R.toneMappingExposure=1.25};
const tk=(G,v,e='smile')=>talk(G,v)?'talk':e;const bob=(t,i,a=.1)=>Math.abs(Math.sin(t*7.2+i*.5))*a;
const march=(t,z0,rows=5,x0=0)=>{const H=[],U_=[],D=[];for(let r=0;r<rows;r++)for(let c=0;c<4;c++){const p=[x0+(c-1.5)*1.75,z0-r*2.1,0,bob(t,r),1];(r==1?D:r%2?U_:H).push(p)}horn.set(H);bdrum.set(D.slice(0,4));tuba.set(U_)};
const orch=(t,x,z,rows=7,y=0,n=5)=>{const a=[],b=[];for(let r=0;r<rows;r++)for(let c=0;c<n;c++){const p=[x+(c-(n-1)/2)*1.7+(r%2?.45:-.35),z-r*1.75,Math.sin(t*3+r)*.1,y+bob(t,c+r,.07),1];(r%3==2?b:a).push(p)}viol.set(a);cell.set(b)};
// 0 hook
add(0,(t,u)=>{day();folk[2][0].pose(.75,lerp(.4,2.0,u)).walk(t*7.2,.5).face('grin');march(t,lerp(-1.9,-.3,u),6,.35);cam(.3,2.5+u*.5,9.6,.3,2.35,0,50)});
add(wt(L[0],.62),(t,u)=>{day();me.pose(-1.0,2.4,.2).idle(t).face('wide');arms(me,-2.55,.15,-2.55,-.15,-.75);look(me,.55+Math.sin(t*5)*.1);tuba.set([[1.0,1.5-t*.0+lerp(-1.2,.2,u),-.15,bob(t,0,.14),1]]);horn.set([[2.6,-1.6,0,bob(t,1),1],[-2.4,-2.6,0,bob(t,2),1],[.2,-3,0,bob(t,3),1]]);cam(.15,2.4,10.6-u*.5,.15,2.25,0,48)});
// 1 rule: three sizes
add(L[1].t0-.1,(t,u)=>{day();const F_=[folk[0][0],folk[1][0],folk[4][0]];F_.forEach((g,i)=>g.pose(-1.9+i*1.9,1.4).idle(t+i).face(['worry','smile','grin'][i]));const q=i=>ez((t-.2-i*.3)/.15);viol.set(q(0)>0?[[-1.9,-.1,0,(1-q(0))*4,1]]:[]);cell.set(q(1)>0?[[-.55,-.2,0,(1-q(1))*4,1],[.6,-.3,0,(1-q(1))*4,1]]:[]);const k=q(2);horn.set(k>0?Array.from({length:12},(_,i)=>[2.2+(i%3-1)*1.2,-.3-Math.floor(i/3)*1.6,0,(1-k)*5+bob(t,i),1]):[]);const sw=sweat;sweat(F_[0],t,6);cam(0,3.0,14.2-u*.6,0,2.2,-.5,48)});
// 2 Preston
add(L[2].t0-.1,(t,u)=>{day();cross(preston.pose(0,2.2).idle(t)).face('grin');card=u>.35?tag('VICE PRESIDENT',ez((u-.35)/.1),'#22407a'):null;cam(.2,2.3,7.2-u*.5,0,2.0,1,44)});
add(wt(L[2],.55),(t,u)=>{day();cross(preston.pose(0,2.2).idle(t)).face('grin');orch(t,0,.3,9);const k=ez(u/.8);cam(0,2.6+k*2.6,8.0+k*3.6,0,2.0+k*.1,0,50)});
add(L[3].t0-.1,(t,u,G)=>{day();orch(t,0,-.2,4);preston.pose(0,2).idle(t).face(tk(G,'P',G>L[3].t1?'blink':'worry'));arms(preston,0,-.1,-2.45,-.35,0);preston.P.er.rotation.x=-.9;preston.P.h.rotation.x=.08;if(G>L[3].t1+.05)preston.face('flat');cam(0,2.6,8.4-u*.6,0,2.1,0,44)});
// 4 Colin in the pantry
const PX=U+60,pan_=()=>{light('day',[PX,0,0],14);R.toneMappingExposure=.98;pt(0,PX,5,5,12,0xfff0d8)};
const trio=(t,z=-.4)=>{const b=i=>({y:bob(t*.7,i,.06)});jz[0].pose(PX-1.75,z,.2,b(0).y).face('flat');arms(jz[0],-1.15,.35,-.95,-.35,-.5);jz[0].in_.rotation.x=Math.sin(t*4)*.12;jz[1].pose(PX+.05,z-.9,0,b(1).y).face('smile');arms(jz[1],-1.3,.1,-.9+Math.sin(t*8)*.2,-.35,-.3);show(kit,PX+1.85,0,z+.35);jz[2].pose(PX+1.9,z-.6,-.1,b(2).y).face('grin');arms(jz[2],-.9+Math.sin(t*14)*.25,-.1,-.9-Math.sin(t*14)*.25,.1,-.4);cym.rotation.z=Math.sin(t*14)*.1};
add(L[4].t0-.1,(t,u)=>{pan_();colin.pose(PX,1).idle(t).face('grin');arms(colin,-1.3,-.35,-1.3,.35,-.5);card=u>.35?tag('AGILE COACH',ez((u-.35)/.1),'#1f9a88'):null;cam(PX+.2,2.2,6.2-u*.5,PX,1.95,1,44)});
add(wt(L[4],.55),(t,u)=>{pan_();trio(t);colin.pose(PX+.05,1.5).idle(t).face('grin');colin.P.al.rotation.z=-1.1;colin.P.ar.rotation.z=1.1;colin.in_.rotation.z=Math.sin(t*6)*.06;colin.visible=false;cam(PX+.1,2.7,12.2-u*.6,PX+.1,1.95,0,46)});
add(L[5].t0-.1,(t,u,G)=>{pan_();trio(t,-1.2);colin.pose(PX,1.5).idle(t).face(tk(G,'C','grin'));arms(colin,-.9,-.6+Math.sin(t*9)*.15,-.9,.6-Math.sin(t*9)*.15,-.8);cam(PX,2.4,7.9-u*.6,PX,2.0,0,46)});
// 6 Astrid
add(L[6].t0-.1,(t,u)=>{day();astrid.pose(0,2).idle(t).face('smile');arms(astrid,0,-.1,-1.5,-.3,-.6);card=u>.3?tag('SPOTIFY',ez((u-.3)/.1),'#1faa59'):null;cam(-.2,2.3,6.6-u*.5,0,2.0,1,44)});
const speak=(t,x,z,y=0,on=1,s=1)=>{const b=on?Math.abs(Math.sin(t*9)):0;show(spk,x,y+b*.12,z,-.15,s);con.forEach(c=>c.scale.set(1+b*.2,1,1+b*.2))};
add(wt(L[6],.55),(t,u)=>{day();astrid.pose(-.8,1.6,.15).idle(t).face('grin');astrid.P.h.rotation.x=Math.sin(t*9)*.1;speak(t,1.0,1.9);cam(.1,2.3,9.8-u*.5,.1,1.8,0,45)});
add(L[7].t0-.1,(t,u,G)=>{day();const ad=G>L[7].t1;astrid.pose(-.8,1.6,.15).idle(t).face(tk(G,'A',ad?'dead':'flat'));look(astrid,ad?.4:0,ad?.15:0);speak(t,1.0,1.9);if(ad)card={draw:({X,pan,tx,AB,PP})=>{const p=ez((G-L[7].t1)/.1);X.globalAlpha=p;pan(190,290,700,200,'#fff',34);tx('ADVERTISEMENT',540,370,AB(56),'#22304f','center');tx('1 of 9',540,445,PP(48,700),'#1faa59','center')}};cam(.1,2.3,9.4-u*.5,.1,1.85,0,44)});
// 8 me + Ned
const DX=i=>OX+((i%3)-1)*2.3;const offi=(n)=>{light(n?'night':'day',[OX,0,-2],14);R.toneMappingExposure=n?1.25:.98;pt(0,OX,n?3.4:5,n?2.6:5,n?16:14,n?0xffd9a0:0xfff0d8);DK.forEach(d=>d.visible=true)};
const work=(t,e='worry',f=1)=>{me.pose(OX,-.35,0,.22).idle(t).sit().face(e);arms(me,-.95+Math.sin(t*26)*.12*f,.1,-.95-Math.sin(t*26)*.12*f,-.1,-.4);return me};
add(L[8].t0-.1,(t,u)=>{offi();work(t,u<.3?'flat':'worry');me.P.h.rotation.y=Math.sin(t*9)*.3*(u>.3?1:0);sweat(me,t,9);lp(0,OX-1.0,1.26,.75,0,'idle',t,.9).rotation.y=.5;lp(1,OX+1.0,1.26,.75,0,'idle',t,.9).rotation.y=-.5;card=u>.35?tag('4 JOBS',ez((u-.35)/.08),'#e8343a'):null;cam(OX,2.5,6.3-u*.7,OX,1.95,-.2,45)});
add(wt(L[8],.74),(t,u)=>{offi();work(t,'dead',0);look(me,.5*ez((t-.25)/.15));const q=ez(t/.18);nedP(OX+1.5,-.3,-.1,(1-q)*3,t,0,Math.sin(t*9)*.25).face('smile');cam(OX+.6,2.4,7.0-u*.3,OX+.65,1.9,-.3,45)});
add(L[9].t0-.06,(t,u)=>{offi();DK.forEach(d=>d.visible=false);nedP(OX,0,.12,0,t,u*.5,Math.sin(t*4)*.12).face('grin');cam(OX-.1,2.0,5.4-u*.8,OX-.08,1.72,0,42)});
add(L[10].t0-.1,(t,u,G)=>{offi();DK.forEach(d=>d.visible=false);nedP(OX,0,0,0,t,.5,0).face(tk(G,'D','flat'));cam(OX-.05,1.95,4.0-u*.6,OX-.05,1.8,0,42)});
add(L[10].t1+.05,(t,u)=>{offi();work(t,'dead',0);look(me,0);nedP(OX+1.5,-.3,0,0,t,.5,0).face('flat');cam(OX+.6,2.4,6.6,OX+.65,1.9,-.3,45)});
// 11 meeting
const meet=()=>{light('day',[MX,0,0],14);R.toneMappingExposure=.98;pt(0,MX,6,5,12,0xfff0d8);tv.visible=true};
const B_=(x,z,ry,t)=>boss.pose(MX+x,z,ry).idle(t);
const row=(t,e,sing)=>{preston.pose(MX-2.7,-1.35).idle(t).face(e[0]);colin.pose(MX-1.3,-1.35).idle(t+1).face(e[1]);me.pose(MX+.1,-1.35).idle(t+2).face(e[2]);nedP(MX+1.45,-1.35,0,.1,t,.35,0,1).face(e[3]);astrid.pose(MX+2.8,-1.35).idle(t+3).face(e[4])};
add(L[11].t0-.1,(t,u)=>{meet();row(t,['smile','grin','flat','smile','smile']);const a=[],b=[];for(let i=0;i<8;i++)(i%3==2?b:a).push([MX-5+i*1.43,-3.3-(i%2)*.5,0,bob(t,i,.1),1]);viol.set(a);cell.set(b);clock='FRIDAY 4:59 PM';cam(MX,3.6,13.2-u*.8,MX,2.1,-1,48)});
add(wt(L[11],.5),(t,u)=>{meet();B_(lerp(-5.3,-4.1,ez(u/.8)),-2.6,u<.8?PI/2*.75:.25,t).walk(t*8,.5*(1-ez((u-.7)/.15))).face('smile');cam(MX-4.1,2.5,4.6-u*.3,MX-4.1,2.1,-2.6,45)});
add(L[12].t0-.1,(t,u,G)=>{meet();B_(-4.1,-2.6,.05,t).face(tk(G,'B','grin'));arms(boss,-.8,-.5,-.8,.5,-.9);cam(MX-4.1,2.3,2.6-ez(u)*.9,MX-4.1,2.25,-2.6,42)});
// 13 freeze
add(L[13].t0-.16,(t,u)=>{meet();row(0,['wide','wide','wide','wide','wide']);viol.set([[MX-4.9,-3.3,0,0,1],[MX-3.4,-3.6,0,0,1],[MX+3.4,-3.6,0,0,1],[MX+4.9,-3.3,0,0,1]]);cell.set([[MX-2,-3.3,0,0,1],[MX+1.9,-3.3,0,0,1]]);[preston,colin,me,astrid,ned].forEach((g,i)=>look(g,-.35,0));cam(MX,2.9,11.6-ez(t/.25)*1.6,MX,2.1,-1,48)});
// 14 under the table
add(L[14].t0-.1,(t,u)=>{meet();const k=ez(t/.6);preston.pose(MX,-1.35).face(u>.5?'smile':'worry');arms(preston,-.3-(1-k)*.8,-.1,-.3-(1-k)*.8,.1,-.6);look(preston,Math.sin(t*6)*.25*(u>.5?1:.2));const a=[];for(let r=0;r<2;r++)for(let i=0;i<8;i++)a.push([MX-2.75+i*.78+(r?.35:0),.55-r*.6,0,-.95-(1-k)*1.2+Math.sin(t*30+i*2)*.02*(1-u)+(r?.12:0),.62]);peek.set(a);cam(MX,1.5,8.6-u*.7,MX,.75,0,46)});
// 15 Colin on his drummer
add(L[15].t0-.08,(t,u)=>{meet();const q=ez((t-.35)/.15),y=.38+(1-q)*.9+(q>=1?Math.max(0,.1-(t-.5))*Math.sin(t*50):0);const d=jz[2];d.pose(MX+1.25,2.4,0,.62).face(q>=1?'scream':'wide');d.rotation.z=PI/2;d.P.al.rotation.z=-.2;colin.pose(MX+.05,2.35,0,y).face(q>=1?'smile':'worry');colin.sit();arms(colin,-.5,-.1,-.5,.1,-.5);look(colin,Math.sin(t*5)*.2);if(q>=1&&t<.75)shk=.05;cam(MX-.1,2.0,9.6-u*.5,MX-.15,1.55,2.4,46)});
// 16 Astrid pause
add(L[16].t0-.08,(t,u)=>{meet();const on=u<.72;astrid.pose(MX-.75,-1.3,.15).idle(t).face(on?'worry':'smile');const k=ez((u-.35)/.35);arms(astrid,0,-.1,-.3-k*1.1,.5*k,-.3*k);look(astrid,on?.5:0,.1);speak(t,MX+.75,0,1.32,on,.8);if(!on)card={draw:({X,pan})=>{const p=ez((u-.72)/.08);X.globalAlpha=p;pan(430,270,220,220,'#1faa59',110);X.fillStyle='#fff';X.fillRect(492,325,34,110);X.fillRect(554,325,34,110)}};cam(MX,2.5,6.4-u*.5,MX,1.95,-.6,44)});
// 17 the look around
add(L[17].t0-.1,(t,u)=>{meet();B_(-4.1,-2.6,0,t).face('flat');look(boss,Math.sin(u*PI*2)*.75,0);cam(MX-4.1,2.35,2.1-u*.4,MX-4.1,2.25,-2.6,42)});
add(wt(L[17],.38),(t,u)=>{meet();row(t,['smile','smile','worry','smile','smile']);for(const g of[preston,colin,astrid,me])g.P.h.rotation.set(0,0,0);const a=[];for(let i=0;i<8;i++)a.push([MX-2.75+i*.78,.55,0,-.95,.62]);peek.set(a);sweat(me,t,12);cam(MX,2.3,11.8-u*.4,MX,1.7,-1,48)});
add(wt(L[17],.66),(t,u)=>{meet();B_(lerp(-4.0,-5.2,ez((u-.2)/.8)),-2.6,-PI/2*.85*ez(u/.35),t).walk(t*7,.45*ez((u-.25)/.2)).face('flat');cam(MX-4.3,2.5,4.4,MX-4.4,2.1,-2.6,45)});
// X the ding (strikes at X+1.5)
const X0=L[18].t0,HT=X0+1.5;
add(X0-.03,(t,u)=>{meet();me.pose(MX-.1,-1.35).idle(t).face('smile');me.in_.scale.y=1.02-.03*ez(t/.6);me.P.h.rotation.x=.12*ez(t/.5);nedP(MX+1.3,-1.35,0,.1,t,.3+.3*u,0,1).face('flat');cam(MX+.55,2.5,6.0-u*.3,MX+.6,2.05,-1.3,44)});
add(X0+.72,(t,u,G)=>{meet();const d=G-HT,r=d<0?lerp(.35,.62,ez(t/.55))-(.35*ez((d+.2)/.12)):.95;nedP(MX+1.3,-1.35,0,.3,t*.3,r,d>0?Math.sin(d*38)*.35*Math.exp(-d*4):0,1).face(d>.02?'blink':'wide');if(d>0)card=star2(74,'ding.',Math.min(1,d/.05),[250,600-d*50]);cam(MX+1.1,2.35,3.6-u*.5,MX+1.1,2.0,-1.3,42)});
add(HT+.42,(t,u)=>{meet();me.pose(MX-.1,-1.35).face('wide');look(me,.6*ez(t/.12),.05);nedP(MX+1.3,-1.35,0,.1,0,.3,Math.sin(t*38)*.1,1).face('smile');cam(MX+.55,2.5,5.6,MX+.6,2.05,-1.3,44)});
add(L[19].t0-.34,(t,u,G)=>{meet();const q=ez(t/.26);B_(-4.1,-2.6,-PI/2*.85*(1-q),t).face(tk(G,'B','grin'));if(G>L[19].t1)boss.face('grin');cam(MX-4.1,2.35,2.0-u*.9,MX-4.1,2.25,-2.6,42)});
// 20 night shift
add(L[20].t0-.1,(t,u)=>{offi(1);work(t,'dead');lp(0,OX-1.0,1.26,.75,0,'idle',t,.9).rotation.y=.5;lp(1,OX+1.0,1.26,.75,0,'idle',t,.9).rotation.y=-.5;clock='FRIDAY 11:48 PM';cam(OX,2.5,6.6-u*.5,OX,1.95,-.2,45)});
add(wt(L[20],.66),(t,u)=>{offi(1);work(t,'scream');sweat(me,t,10);cam(OX,2.35,4.0-u*.4,OX,2.15,-.3,44)});
const sad=(t)=>{viol.set([[OX-2.3,-2.3,.2,bob(t*.3,0,.06),1],[OX+2.4,-2.3,-.2,bob(t*.3,1,.06),1],[OX-1.2,-4.6,0,.3,1],[OX+1.2,-4.6,0,.3,1],[OX-3.4,-5,0,.3,1],[OX+3.4,-5,0,.3,1]]);cell.set([[OX,-2.9,0,.35,1]])};
add(L[21].t0-.12,(t,u)=>{offi(1);DK.forEach((d,i)=>d.visible=i==1);sad(t);work(t,'dead',.5);cam(OX,2.9,9.6-u*1.1,OX,2.1,-1,46)});
add(L[22].t0-.45,(t,u,G)=>{offi(1);DK.forEach((d,i)=>d.visible=i==1);const k=ez((G-L[22].t1-.1)/.15);work(t,'dead',0);look(me,.55*(G>L[22].t0-.15?1:0)*(1-ez((G-L[22].t1-.75)/.2)),0);nedP(OX+1.5,-.3,-.25,0,t,0,0).face(tk(G,'D',G>L[22].t1?'smile':'flat'));look(ned,-.35*(1-k));cam(OX+.6,2.4,6.8-u*.6,OX+.65,1.9,-.3,45)});
return Z}
function thumbScene(){light('day',[MX,0,0],14);R.toneMappingExposure=1.02;pt(0,MX,6,5,12,0xfff0d8);const g=A.me;g.pose(MX-.95,2,.12).face('scream');arms(g,-2.5,.2,-2.5,-.2,-.8);look(g,.3);sweat(g,.3,14);nedP(MX+1.15,2.5,-.12,.15,.4,.5,.2).face('smile');viol.set([[MX-2.6,-2.6],[MX,-3],[MX+2.6,-2.6]].map(p=>[...p,0,0,1]));tuba.set([[MX-1.4,-3.6,0,.6,1],[MX+1.4,-3.6,0,.6,1]]);cam(MX,2.3,10.9,MX,2.75,0,46)}
