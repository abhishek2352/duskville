// ---- cast
const grace=person({skin:0x8a5638,shirt:0xffffff,jacket:0x2fbf5a,pants:0x22304f,hair:0x17100f,style:'buns',s:1});
for(const x of[-.62,.62])box(grace.P.h,.2,.42,.42,0x22304f,x,.52,0,.08);box(grace.P.h,1.3,.12,.24,0x22304f,0,1.16,0,.05);
const brad=person({skin:0xf5cfb0,shirt:0xffffff,jacket:0xf2b8c6,pants:0xf0e6d0,shoe:0x8a5a3a,hair:0xe8c04a,style:'short',s:1});for(const x of[-.25,.25])box(brad.P.h,.42,.24,.06,0x0c0d12,x,1.0,.53,.05);box(brad.P.h,.2,.06,.05,0x0c0d12,0,1.04,.53);
const butler=person({skin:0xe8c4a0,shirt:0xffffff,jacket:0x1a1c28,pants:0x1a1c28,shoe:0x0c0d12,hair:0xc9ccd6,style:'short',s:1.08});box(butler.in_,.34,.14,.06,0x0c0d12,0,1.6,.31,.03);
const oscar=person({skin:0xe0a070,shirt:0xff8a3d,pants:0x4a5568,shoe:0xffffff,hair:0x40281a,style:'spiky',s:1});
const pierce=person({skin:0xf2c9a8,shirt:0xbfdcff,jacket:0x2a3f6a,pants:0x2a3f6a,shoe:0x5a3622,hair:0x6a4a2a,style:'short',s:1.04});box(pierce.in_,.18,.6,.06,0xe8343a,0,1.3,.31,.03);
const linda=person({skin:0xf5cfb0,shirt:0xffffff,jacket:0x8a3fd0,dress:1,dressc:0x8a3fd0,pants:0x2a1a3a,shoe:0x2a1a3a,hair:0xd98a3a,style:'long',s:1});for(const x of[-.26,.26]){box(linda.P.h,.4,.05,.04,0x2a2430,x,.71,.54);box(linda.P.h,.4,.05,.04,0x2a2430,x,.42,.54)}
const chief=person({skin:0xe8b48c,shirt:0xffffff,jacket:0x20222e,pants:0x20222e,shoe:0x111111,hair:0xdfe2ea,style:'short',s:1.05});box(chief.in_,.18,.6,.06,0xf5c842,0,1.3,.31,.03);
const suitA=person({skin:0xf0b98d,shirt:0xffffff,jacket:0x4a6fa5,pants:0x33384d,shoe:0x1a1420,hair:0x40281a,style:'short',s:1}),suitB=person({skin:0xc68a5c,shirt:0xf5e6ff,jacket:0xb5435f,pants:0x3a2a3a,shoe:0x1a1420,hair:0x2a1810,style:'long',s:1});
for(const g of all)g.rotation.order='YXZ';
// ---- ladders
const ladder=(H,c)=>{const g=prop(new T.Group());for(const x of[-.66,.66]){box(g,.15,H,.15,c,x,H/2,0,.03);const b=box(g,.1,H,.1,0x8a94a8,x,H/2,-.55);b.rotation.x=.9/H}for(let y=.45;y<H-.2;y+=.5)box(g,1.3,.1,.16,c,0,y,.02,.02);box(g,1.6,.14,1.0,c,0,H-.07,0,.04);g.H=H;return g};
const LA=ladder(3.0,0xffc21f),LB=ladder(5.4,0xff7a3d),LC=ladder(8.4,0xe8343a),L1=ladder(.62,0xffc21f);
const on=(l,g,x,z,a=0,ry=0)=>{show(l,x,0,z);l.rotation.x=a;g.pose(x,z,ry);g.position.set(x,Math.cos(a)*l.H+.42*Math.abs(Math.sin(a)),z+Math.sin(a)*l.H);g.rotation.x=a;return g};
const lie=(g,x,z,ry=0,up=1)=>{g.pose(x,z,ry,.34*g.base);g.rotation.x=up*-Math.PI/2;return g};
const vp=crowd({skin:0xf2c49b,shirt:0xffffff,jacket:0x3a7af0,pants:0x33384d,shoe:0xffffff,hair:0x6b3417,style:'short',face:'grin',extra:g=>{box(g,1.5,.14,1,0xffc21f,0,-.07,0,.04);for(const x of[-.6,.6])box(g,.15,.6,.15,0xffc21f,x,-.32,0);const q=sign('VP',.5,.3,'#ffe600','#22203a');q.position.set(0,1.3,.33);g.add(q)}},30,g=>{g.P.al.rotation.set(-2.7,0,.3);g.P.ar.rotation.set(0,0,.1)});
const flat=crowd({skin:0xf2c49b,shirt:0xffffff,jacket:0x3a7af0,pants:0x33384d,shoe:0xffffff,hair:0x6b3417,style:'short',face:'dead',extra:g=>{const q=sign('VP',.5,.3,'#ffe600','#22203a');q.position.set(0,1.3,.33);g.add(q)}},50,g=>{g.rotation.x=-Math.PI/2;g.position.y=.34;g.P.al.rotation.z=-1.1;g.P.ar.rotation.z=1.1;g.P.l.rotation.z=-.15;g.P.r.rotation.z=.15});
// pay boards
const pay=[['$','#7a8296'],['$$','#2e6fd0'],['$$$$$','#1faa59']].map(([s,c])=>{const q=sign(s,1.5,.7,c);prop(q);return q});
// helicopter
const heli=prop(new T.Group());{const g=0x2fbf5a,w=0xffffff;box(heli,2.5,1.2,2.6,g,0,.3,0,.3);box(heli,2.52,.16,2.62,w,0,.35,0,.05);for(const x of[-1.1,1.1])box(heli,.12,2.5,.12,0x22304f,x,1.9,-.7);box(heli,2.5,.34,2.4,g,0,3.25,-.1,.14);box(heli,.5,.5,3.2,g,0,.7,-2.6,.12);box(heli,.16,1.3,.7,w,0,1.3,-4,.05);for(const x of[-.9,.9]){box(heli,.14,.14,3,0x22304f,x,-.75,0,.05);for(const z of[-.8,.8])box(heli,.1,.5,.1,0x22304f,x,-.45,z)}box(heli,.2,.5,.2,0x22304f,0,3.6,-.1)}
const rot=new T.Group();box(rot,7.4,.07,.34,0x22304f,0,0,0);box(rot,.34,.07,7.4,0x22304f,0,0,0);rot.position.set(0,3.85,-.1);heli.add(rot);
const fly=(x,y,z,t,ry=0)=>{const b=Math.sin(t*3)*.12;show(heli,x,y+b,z,ry);heli.rotation.z=Math.sin(t*2.2)*.04;rot.rotation.y=t*23;grace.pose(x,z,ry,y+b-.35);return grace};
// roof
const roof=prop(new T.Group());{const w=tm('brick',0xc9563f,4,5);box(roof,11,11.8,7,w,0,-6,0);box(roof,11.4,.3,7.4,0xd9dde6,0,0,0);for(const z of[3.5,-3.5])box(roof,11.4,.55,.3,0xf6efe0,0,.3,z);for(const x of[-5.5,5.5])box(roof,.3,.55,7,0xf6efe0,x,.3,0)}
const crib=prop(new T.Group());{const c=0xf5c842;box(crib,2.3,.16,1.3,c,0,.6,0,.04);box(crib,2.1,.24,1.1,0xffffff,0,.76,0,.06);for(const z of[-.62,.62]){box(crib,2.4,.14,.14,c,0,1.6,z,.04);for(let i=0;i<7;i++)box(crib,.09,1,.09,c,-1.05+i*.35,1.1,z)}for(const x of[-1.14,1.14]){box(crib,.16,2.1,1.5,c,x,1.0,0,.06)}const q=sign('BABY BRAD',1.7,.46,'#ffffff','#3a7af0');q.position.set(0,1.1,.72);crib.add(q)}
const cup=prop(new T.Group());box(cup,.34,.5,.34,0xff9a3d,0,.25,0,.06);box(cup,.06,.5,.06,0xffffff,.05,.6,0);box(cup,1.0,.07,.7,0xdfe4ee,0,-.04,0,.03);
// consultant board
const easel=prop(new T.Group());box(easel,2.7,2.1,.12,0xffffff,0,2.5,0,.05);for(const x of[-.9,.9])box(easel,.12,3.5,.12,0x8a5a2a,x,1.7,-.12);
const sl=['YOUR LADDER','SYNERGY RUNGS','STEP 2: STEP 3','GO UP ↑'].map((s,i)=>{const q=sign(s,2.45,.9,['#22304f','#8a3fd0','#e8343a','#1faa59'][i]);q.position.set(0,2.75,.08);easel.add(q);return q});const pgs=[1,37,64,90].map(n=>{const q=sign(n+' / 90',1.4,.42,'#ffffff','#8a90a8');q.position.set(0,1.95,.08);easel.add(q);return q});
const slide=k=>{sl.forEach((q,i)=>q.visible=i==k);pgs.forEach((q,i)=>q.visible=i==k)};
// folding step stool (f: 0 open .. 1 folded)
const stoolG=prop(new T.Group()),sTop=new T.Group(),lf=new T.Group(),lb=new T.Group();stoolG.add(sTop);sTop.add(lf,lb);box(sTop,1.5,.14,.85,0x19b38a,0,0,0,.05);for(const[l,z]of[[lf,.1],[lb,-.1]]){for(const x of[-.6,.6])box(l,.13,.72,.13,0xffffff,x,-.36,z,.03);box(l,1.1,.1,.1,0xffffff,0,-.5,z)}
const SH=.72;const stool=(x,z,f=0,y=0,ry=0,s=1)=>{show(stoolG,x,y,z,ry,s);const a=.25+f*1.3;lf.rotation.x=-a;lb.rotation.x=a;const h=Math.cos(a)*SH+.07;sTop.position.y=h;return(h+.07)*s};
const bag=prop(new T.Group());box(bag,.9,.9,.7,0xd9b45a,0,.45,0,.22);box(bag,.4,.24,.4,0xd9b45a,0,.95,0,.08);{const q=sign('$',.5,.5,'#d9b45a','#2a5a2a');q.position.set(0,.45,.36);bag.add(q)}
const LTH=ladder(4.2,0xff7a3d),mega=prop(new T.Group());box(mega,.34,.34,.3,0xffffff,0,0,0,.05);box(mega,.6,.6,.3,0xe8343a,0,0,.26,.08);
function build(){const L=TM.lines,Z=[],add=(t,f)=>Z.push([t,f]),wt=(l,f)=>l.t0+(l.t1-l.t0)*f,me=A.me,PI=Math.PI;
const day=(z=0,y=0)=>{light('day',[0,y,z],18);R.toneMappingExposure=1.25};
const tk=(G,v,e='smile')=>talk(G,v)?'talk':e;
const trio=(t,a=[0,0,0])=>{on(LA,suitA,-2.1,-1,a[0]).face('smile');on(LB,suitB,0,-2.4,a[1]).face('smile');on(LC,chief,2.1,-3.6,a[2]).face('grin')};
// 0 hook: ladders into the sky, me walking in
add(0,(t,u)=>{day();trio(t);suitA.P.h.rotation.z=Math.sin(t*3)*.06;arms(suitB,-2.7+Math.sin(t*10)*.2,.3,0,.1);arms(chief,-.5,.5);chief.P.el.rotation.set(-1.2,0,-.5);chief.P.er.rotation.set(-1.2,0,.5);me.pose(lerp(-3.4,-.05,ez(u/.6)),.6,u<.6?PI/2:PI*.95).walk(t*8,u<.6?.5:0);if(u>.6)look(me,0,-.5);cam(.2,2.4,14.8-u*1.2,0,3.5+u*.4,0,50)});
// 1 rule: pay boards
add(L[1].t0-.1,(t,u)=>{day();trio(t);[[-2.1,1.9,-.4],[0,4.3,-1.8],[2.1,7.3,-3]].forEach(([x,y,z],i)=>{const q=ez((t-.25-i*.32)/.16);if(q>0)show(pay[i],x,y,z+.1,0,q*(1+i*.1))});chief.P.al.rotation.z=-2.6*ez((u-.7)/.1);chief.P.ar.rotation.z=2.6*ez((u-.7)/.1);suitA.face('worry');look(suitA,.5,-.45);cam(.1,4.2+u*1.8,14.4-u*.8,.1,4.9+u*.7,-1,48)});
// 2 Grace
add(L[2].t0-.1,(t,u)=>{day();fly(0,1,1,t).face('grin');arms(grace,-1.0,.1,-1.0,-.1,-.7);card=u>.3?tag('NVIDIA',ez((t-.6)/.14),'#1faa59'):null;cam(-.3,3.2,7.6-u*.6,0,2.9,1,44)});
add(wt(L[2],.5),(t,u)=>{day(0,4);on(LB,suitA,-1.9,0).face('wide');look(suitA,.7,-.45*ez(u/.7));arms(suitA,-.3,-.5,-.3,.5,-.9);fly(1.9,lerp(.8,8.3,ez(u)),-1.6,t,-.15).face('smile');cam(.2,6.2,14.8,0,6.9+u*.7,0,50)});
add(L[3].t0-.06,(t,u,G)=>{day(0,8);fly(0,9,0,t).face(tk(G,'G',u>.6?'grin':'smile'));arms(grace,-1.0,.1,-1.0,-.1,-.7);look(grace,Math.sin(t*3)*.25,.18);cam(.4,11.1,5.2-u*.4,0,11.15,0,44)});
// 4 Brad
add(L[4].t0-.1,(t,u)=>{day(0,11);show(roof,0,11.7,0);brad.pose(0,1,0,11.9).idle(t).face('grin');arms(brad,-.55,.55);brad.P.el.rotation.set(-1.25,0,-.5);brad.P.er.rotation.set(-1.25,0,.5);card=u>.3?tag("BOSS'S SON",ez((u-.3)/.1),'#e8343a'):null;cam(.3,13.8,6.4-u*.5,0,13.75,0,44)});
add(wt(L[4],.5),(t,u)=>{day(0,11);show(roof,0,11.7,0);show(crib,1.15,11.85,.2,-.15);brad.pose(-1.15,.7,.1,11.9).idle(t).face('grin');arms(brad,0,-.1,-1.5,.9);cam(0,14.7,11.6-u*.7,0,13.5,0,46)});
add(L[5].t0-.08,(t,u,G)=>{day(0,11);show(roof,0,11.7,0);brad.pose(-.95,1,.1,11.9).idle(t).face(tk(G,'B','smile'));butler.pose(lerp(4,1.15,ez(u/.35)),.9,-.5,11.9).walk(t*9,.4*(1-ez(u/.35))).face('flat');butler.P.al.rotation.set(-1.45,0,.25);const bx=butler.position.x;show(cup,bx-.75,13.3,1.75);if(u>.62){arms(brad,0,-.1,-1.35,-.15);}cam(.1,13.9,9.6-u*.4,.1,13.45,0,46)});
// 6 Oscar
add(L[6].t0-.1,(t,u)=>{day();on(L1,oscar,0,1.4).face('grin');arms(oscar,-.45,-.5,-.45,.5,-.5);card=u>.3?tag('STARTUP',ez((u-.3)/.08),'#ff8a3d'):null;cam(0,2.5,7.4-u*.8,0,2.15,0,46)});
add(wt(L[6],.55),(t,u)=>{day();on(L1,oscar,0,1.4).face('smile');look(oscar,0,.35);cam(.9,1.0,4.9-u*.5,.05,1.0,1.4,46)});
add(L[7].t0-.1,(t,u,G)=>{day();on(L1,oscar,0,2).face(tk(G,'O','grin'));arms(oscar,-2.7,.3,0,-.1);vp.set(Array.from({length:20},(_,i)=>{const r=Math.floor(i/5),c=i%5;return[(c-2)*1.75+(r%2?.5:-.3),.1-r*1.9,0,.62+Math.abs(Math.sin(t*9+i))*.1*(u>.4),1]}));const k=ez(u/.5);card=u>.3?tag('20 VPs. 0 CUSTOMERS.',ez((u-.3)/.08),'#3a7af0'):null;cam(0,2.7+k*1.3,7.4+k*3.0,0,2.4,0,48)});
// 8 Pierce
add(L[8].t0-.1,(t,u)=>{day();pierce.pose(0,1.4,.1).idle(t).face('smile');arms(pierce,-.55,.55);pierce.P.el.rotation.set(-1.25,0,-.5);pierce.P.er.rotation.set(-1.25,0,.5);card=u>.35?tag('CONSULTANT',ez((u-.35)/.08),'#22304f'):null;cam(.2,2.2,6.4-u*.5,0,1.95,0,44)});
add(wt(L[8],.5),(t,u)=>{day();const k=Math.min(3,Math.floor(u*1.15*4));show(easel,1.15,0,0,-.12);slide(k);pierce.pose(-1.35,.8,.25).idle(t).face('smile');arms(pierce,0,-.1,-1.5+Math.sin(t*14)*.08,.55);look(pierce,.25);cam(.15,2.5,11.4-u*.5,.15,2.0,0,46)});
add(L[9].t0-.1,(t,u,G)=>{day();show(easel,2.3,0,-.9,-.3);slide(3);pierce.pose(-1.0,1.3,.35).idle(t).face(tk(G,'P','smile'));arms(pierce,0,-.1,-2.5,.1);me.pose(1.05,1.5,-.35).idle(t).face('dead');look(me,-.2,u>.55?-.3*ez((u-.55)/.1):0);cam(0,2.3,9.8-u*.5,0,1.9,0,45)});
// 10 me
const HX=U+90,hr=()=>{light('day',[HX,0,0],14);R.toneMappingExposure=.98;pt(0,HX,5,5,14,0xfff0d8)};
add(L[10].t0-.1,(t,u)=>{hr();me.pose(HX,1,0).idle(t).face(u<.5?'smile':'grin');arms(me,-1.35,-.45,-1.35,.45,-.6);me.in_.position.y=Math.abs(Math.sin(t*6))*.07;card=u>.5?tag('6 YEARS',ez((u-.5)/.08),'#7c4dff'):null;cam(HX,2.1,6.6-u*.9,HX,1.9,0,45)});
add(wt(L[10],.68),(t,u)=>{hr();stool(HX,1.2,0,Math.sin(cl(t/.25)*PI)*.35,t*.9,1.25);const q=ez(t/.25);cam(HX+.5,2.2,6.6-u*.9,HX,.75,1.2,42)});
add(L[10].t1+.08,(t,u,G)=>{hr();me.pose(HX-1.05,1,.2).idle(t).face('dead');stool(HX+.05,1.7);linda.pose(HX+1.1,1,-.2).idle(t).face(tk(G,'L','smile'));arms(linda,0,-.1,-.5,-.2);look(me,.25,.3);look(linda,-.3);cam(HX,2.2,9.6-u*.4,HX,1.8,0,44)});
add(L[11].t1-.02,(t,u)=>{hr();const f=ez((t-.03)/.1);me.pose(HX-1.05,1,.2).idle(t).face('dead');look(me,.1);linda.pose(HX+1.1,1,-.2).idle(t).face('grin');arms(linda,-.9,.1,-.9,-.1,-.5);stool(HX+.05,1.7,f);cam(HX,2.1,9.0-u*.3,HX,1.7,0,44)});
// 12 Monday
add(L[12].t0-.1,(t,u)=>{day();trio(t);suitA.face('worry');suitB.face('worry');look(suitA,.6,-.5);look(suitB,.6,-.35);chief.face('flat');arms(chief,-1.7,.35,0,.1,-.5);clock='MONDAY';cam(.3,3.0,13.8-u*.8,.2,5.4+u*1.1,-1,50)});
add(L[13].t0-.12,(t,u,G)=>{day(0,8);on(LC,chief,0,0).face(tk(G,'C','flat'));arms(chief,-.9,-.5+Math.sin(t*5)*.15,-.9,.5-Math.sin(t*5)*.15,-.7);if(G>L[13].t1+.05){chief.face('wide');chief.in_.rotation.z=Math.sin(t*40)*.04}cam(.3,9.6,5.4-u*.5,0,10.1,0,44)});
add(L[14].t0-.12,(t,u)=>{day();const fa=(d)=>{const q=cl((t-d)/.75);return-PI/2*q*q*q};trio(t,[fa(.95),fa(.75),fa(.55)]);for(const[g,d]of[[suitA,.95],[suitB,.75],[chief,.55]]){const w=Math.sin(Math.max(0,t-d+.5)*26)*.5;g.face('scream');arms(g,-2.4+w,-.5,-2.4-w,.5)}if(t>1.25&&t<1.9)shk=.09*(1.9-t);cam(.1,3.4,14.2,.1,4.8-ez((t-.9)/.6)*2.4,-1,50)});
add(L[14].t1+.12,(t,u)=>{day();const fl=(l,g,x,z)=>{on(l,g,x,z,-PI/2).face('dead');arms(g,0,-1.2,0,1.2)};fl(LA,suitA,-1.9,-1);fl(LB,suitB,0,-1);fl(LC,chief,1.9,-1);me.pose(1.35,1.2,-.5).idle(t).face('wide');look(me,-.35+Math.sin(t*3)*.2,.2);cam(0,5.4,10.5-u*.3,0,1.3,-1.5,48)});
// 15 everybody flat
add(L[15].t0-.1,(t,u)=>{day();lie(suitA,-1.1,.9,.12).face('dead');lie(suitB,1.05,1.2,-.15).face('wide');lie(chief,0,-2.3,.05).face('worry');for(const g of[suitA,suitB,chief]){g.P.al.rotation.z=-1;g.P.ar.rotation.z=1}show(LC,3.0,.1,2).rotation.x=-PI/2;cam(.1,9.4-u*.7,4.8,0,.3,-.9,46)});
add(wt(L[15],.42),(t,u)=>{day();flat.set(Array.from({length:40},(_,i)=>{const r=Math.floor(i/5),c=i%5;return[(c-2)*2.1+(r%2?.6:-.4),2.2-r*3.1,Math.sin(i*5)*.35,0,1]}));cam(0,6.6+u*3.4,9.4+u*1.6,0,.3,-1.8-u*2,50)});
add(L[16].t0-.15,(t,u,G)=>{day();lie(pierce,0,2.2,0).face(tk(G,'P','smile'));pierce.P.ar.rotation.z=1;pierce.P.al.rotation.set(0,0,-2.6);const ry=.2;flat.set([[-2.2,1.6,.3],[2.2,2.4,-.3],[-1.9,-1.9,-.2],[1.9,-1.6,.25],[0,-2.3,0]]);cam(.1,7.2-u*.5,3.0,0,.3,.35,42)});
// 17 me on the stool
add(L[17].t0-.1,(t,u)=>{day();flat.set([[-2.6,-.6,.3],[2.6,-.9,-.3],[-3.2,-4,0],[0,-3.2,.1],[3.2,-4.3,.2]]);const h=stool(0,1.4);me.pose(0,1.4,0,h).idle(t).face(u<.5?'worry':'smile');look(me,Math.sin(t*3.4)*.6,.15);cam(0,2.9,8.6-u*.8,0,1.9,0,46)});
add(L[18].t0-.1,(t,u)=>{day();const h=stool(0,1.4);me.pose(0,1.4,0,h).face('smile');card={draw:({X,tx,AB,pan})=>{const p=ez((t-.3)/.15);X.globalAlpha=p;pan(270,300,540,150,'#22304f',34);tx('9 INCHES',540,405,AB(84),'#ffe600','center')}};cam(.5,.75,5.0-u*.3,0,1.35-.2*(1-u),1.2,48)});
add(wt(L[18],.42),(t,u)=>{day();flat.set([[-2.7,-.6,.3],[2.7,-.9,-.3],[-3.2,-4,0],[0,-3.2,.1],[3.2,-4.3,.2]]);const h=stool(0,1.4);me.pose(0,1.4,0,h).idle(t).face('grin');arms(me,-.55,.55);me.P.el.rotation.set(-1.25,0,-.5);me.P.er.rotation.set(-1.25,0,.5);confetti(0,2,t+1);cam(0,2.0,9.4-u*.9,0,2.2,0,46)});
add(L[19].t0-.1,(t,u)=>{day();const h=stool(1.0,1.2);me.pose(1.0,1.2,-.3,h).idle(t).face('grin');look(me,-.3,.1);brad.pose(-1.05,1.3,.45).idle(t).face('worry');brad.P.ar.rotation.set(-2.2,0,.55);brad.P.er.rotation.set(-1.3,0,-.9);brad.in_.rotation.x=.1;cam(0,2.4,10.0-u*.6,0,1.9,0,45)});
add(L[19].t1+.22,(t,u,G)=>{day();const h=stool(-.95,1.3);me.pose(-.95,1.3,.05,h).idle(t).face(G>L[20].t1-.1?'wide':'grin');linda.pose(1.15,1.5,-.25).idle(t).face(tk(G,'L','smile'));if(G>L[20].t0-.1)look(me,.6,.1);look(linda,-.4,-.1);cam(.1,2.4,10.0-u*.5,.1,1.9,0,45)});
add(L[20].t1+.22,(t,u)=>{day();const f=ez((t-.12)/.16),q=cl((t-.24)/.3);linda.pose(1.15,1.5,-.25).idle(t).face(t>.9?'smile':'smile');look(linda,-.35,.3*ez((t-.4)/.2));if(q<=0){const h=stool(-.95,1.3,f);me.pose(-.95,1.3,.05,h).face('wide')}else{const a=-PI/2*q*q;stool(-.95,1.9,1);me.pose(-.95,1.0,.05,.34+(1-q)*.2).face('dead');me.rotation.x=a;me.position.y=.34*q+.1;me.P.al.rotation.z=-1;me.P.ar.rotation.z=1}if(t>.5&&t<.8)shk=.12*(.8-t);const k=ez((t-.5)/.5);cam(.1,2.4+k*3.0,9.6-k*.5,.1,1.9-k*.7,-k*.4,46)});
return Z}
function thumbScene(){light('day',[0,0,0],16);R.toneMappingExposure=1.25;const g=A.me;const h=stool(-1.15,2.6,0,0,0,1);g.pose(-1.15,2.6,.1,h).face('worry');look(g,.3,-.2);on(LTH,chief,1.45,-1).face('grin');arms(chief,-.55,.55);chief.P.el.rotation.set(-1.25,0,-.5);chief.P.er.rotation.set(-1.25,0,.5);cam(.1,3.0,13.5,.1,4.8,0,50)}
