// ---- cast
const M_={skin:0xf0c29c,hair:0xb98a4a,eye:'#4a7a4a',brow:'#8a6432',style:'mop'},N_={skin:0xd9a078,hair:0x4e2c2e,eye:'#7a3e1e',lash:1,brow:'#2a1a22'};
const me=person({...M_,shirt:0xf4efe2,jacket:0x4a6a8a,pants:0x5a4a42,shoe:0x8a5a3a,s:1.02}),ym=person({...M_,shirt:0xffffff,apron:0xe8705a,pants:0x3a4a6a,shoe:0xf4f1ea,s:1});
const nora=person({...N_,shirt:0x2fa79a,dress:1,dressc:0x2fa79a,pants:0xd9a078,shoe:0xe8405a,style:'bob',clip:0xff4d6a,s:.95}),now=person({...N_,shirt:0xf4efe2,jacket:0x7a3a5a,pants:0x3a3448,shoe:0x5a3a2a,style:'bobbun',s:.97});
const spec=g=>{for(const s of[-1,1]){const x=s*.215;for(const[w,h,dx,dy]of[[.4,.035,0,.2],[.4,.035,0,-.2],[.035,.4,-.19,0],[.035,.4,.19,0]])box(g.P.h,w,h,.03,0x5a4030,x+dx,.48+dy,.55)}box(g.P.h,.1,.035,.03,0x5a4030,0,.5,.55)};spec(me);
const duck=()=>{const g=new T.Group();box(g,1.3,.5,1.2,0xffd21f,0,.1,-.02,.2);box(g,.9,.3,.8,0xffd21f,0,.4,-.02,.16);box(g,.66,.12,.5,0xff8a1f,0,-.02,.72,.05);for(const x of[-.3,.3]){box(g,.2,.24,.08,0xffffff,x,.2,.6,.05);box(g,.1,.14,.06,0x14101c,x+.02,.19,.65,.03)}const q=box(g,.16,.3,.16,0xffd21f,0,.66,0,.06);q.rotation.z=.3;return g};
const hM=duck(),hY=duck();hM.position.set(0,1.05,0);me.P.h.add(hM);hY.position.set(0,1.05,0);ym.P.h.add(hY);const hW=prop(duck());
const veil=new T.Group();box(veil,1.3,.12,1.1,0xffffff,0,1.2,-.05,.05);{const q=new T.Mesh(new T.BoxGeometry(1.5,2.1,.06),new T.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.75}));q.position.set(0,.15,-.66);veil.add(q)}for(const x of[-.4,-.13,.13,.4])box(veil,.2,.2,.2,[0xffc9dc,0xffffff][x>0?1:0],x,1.28,.44,.08);nora.P.h.add(veil);
// ---- phones
const hs_=(c)=>{const g=new T.Group();box(g,.16,.7,.18,c,0,0,0,.06);box(g,.24,.22,.3,c,0,.3,.08,.07);box(g,.24,.22,.3,c,0,-.3,.08,.07);return prop(g)};const hs1=hs_(0xd9303f);
const ear=(g,sd=1)=>{g.P[sd>0?'ar':'al'].rotation.set(-2.15,0,-sd*.18);g.P[sd>0?'er':'el'].rotation.x=-1.55;g.updateMatrixWorld(true);const w=g.P.h.localToWorld(V(sd*.72,.34,.12));hs1.visible=true;hs1.position.copy(w);hs1.rotation.set(0,sd*.3+g.rotation.y,-sd*.06);hs1.scale.setScalar(1)};
// ---- the present: a warm little room at night
const PX=U+420;const rm=prop(new T.Group());rm.position.set(PX,0,0);{const g=rm;box(g,16,.2,12,tm('wood',0x9a6238,5,5),0,-.1,0);box(g,16,11,.3,tm('paper',0x5a7a80,5,3),0,5.5,-2.6);box(g,16,1.5,.36,tm('wood',0x7a4a2c,6,1),0,.75,-2.55);
 box(g,2.0,2.3,.12,0xf0dcb8,0,4.15,-2.42);box(g,1.72,2.0,.14,0x1a2450,0,4.15,-2.4);box(g,.08,2.0,.16,0xf0dcb8,0,4.15,-2.37);box(g,1.72,.08,.16,0xf0dcb8,0,4.15,-2.37);{const q=new T.Mesh(new T.CircleGeometry(.26,24),new T.MeshBasicMaterial({color:0xfff3cf}));q.position.set(.42,4.66,-2.31);g.add(q)}
 box(g,.9,1.25,.3,0xd9303f,-1.55,2.35,-2.3,.1);box(g,.62,.62,.1,0xf4efe2,-1.55,2.2,-2.12,.05);for(let i=0;i<10;i++){const a=i/10*6.283;box(g,.1,.1,.06,0x3a2c28,-1.55+Math.cos(a)*.21,2.2+Math.sin(a)*.21,-2.05,.03)}box(g,.16,.16,.08,0xd9a441,-1.55,2.2,-2.05,.05);box(g,.9,.16,.2,0xa8202e,-1.55,2.95,-2.16,.05);
 box(g,1.9,.14,.14,0x6a4028,1.75,3.25,-2.38,.04);for(const x of[1.15,1.75,2.35])box(g,.08,.18,.26,0xd9a441,x,3.2,-2.28,.03);box(g,.62,1.5,.3,0x7a3a5a,2.35,2.35,-2.2,.12);
 box(g,2.4,.14,1.2,tm('wood',0xb5773f,1,1),2.0,1.15,.1);for(const x of[1.0,3.0])box(g,.14,1.1,.14,0x7a4a2c,x,.55,.1);for(const[x,c]of[[1.5,0x4a90d9],[2.1,0xff7a9a]]){box(g,.3,.36,.3,c,x,1.4,.2,.07);box(g,.08,.2,.1,c,x+.2,1.4,.2,.03)}
 box(g,3.2,.06,2.2,0xb5484a,0,.03,.6,.02);box(g,2.9,.07,1.9,0xe8c9a0,0,.03,.6,.02)}
const lamp=prop(new T.Group());box(lamp,.1,2.9,.1,0x3a2c28,0,1.45,0);box(lamp,.9,.7,.9,lampMat,0,3.1,0,.2).castShadow=false;
// ---- the past: a spring street with a phone box and a bakery
const bth=prop(new T.Group());{const c=0x2f8a8a;for(const x of[-.95,.95])for(const z of[-.9,.9])box(bth,.18,4.4,.18,c,x,2.2,z,.04);box(bth,2.2,.3,2.1,c,0,4.5,0,.08);box(bth,1.7,.3,1.6,c,0,4.75,0,.1);box(bth,2.1,.16,2.0,0x4a5a60,0,.06,0);for(const y of[1.3,2.6,3.9]){box(bth,1.8,.09,.09,c,0,y,-.9);for(const x of[-.95,.95])box(bth,.09,.09,1.7,c,x,y,0)}box(bth,.7,1.0,.24,0x2a3a44,0,2.3,-.78,.05);const q=sign('PHONE',1.5,.32,'#fff3cf','#1a4a4a');q.position.set(0,4.5,1.07);bth.add(q)}
const bak=prop(new T.Group());{box(bak,7.5,6,.6,tm('brick',0xd98a6a,3,2),0,3,0);box(bak,3.2,2.3,.2,0xfff0cf,-1.1,2.2,.3);box(bak,2.9,2.0,.22,0x9fd0e0,-1.1,2.2,.32);for(let i=0;i<7;i++)box(bak,.75,.16,1.3,i%2?0xffffff:0xe8705a,-2.9+i*.75,3.85,.75).rotation.x=.35;const q=sign('BAKERY',2.8,.7,'#fff3cf','#8a3a2a');q.position.set(-.6,4.9,.33);bak.add(q);box(bak,1.3,2.8,.2,0x7a4a2c,2.0,1.4,.32)}
const TR=[blossom(1.15),blossom(1.3),blossom(1.05),blossom(1.2)];
const cup=prop(new T.Group());box(cup,.3,.4,.3,0xffffff,0,0,0,.05);box(cup,.32,.12,.32,0x8a5a3a,0,.04,0,.03);const cof=prop(new T.Group());for(let i=0;i<9;i++)box(cof,.12+i%3*.05,.12+i%3*.05,.12,0x7a4526,Math.sin(i*2.1)*.4,Math.cos(i*1.7)*.35,Math.sin(i)*.2,.04);
const bag=prop(new T.Group());box(bag,.8,.9,.5,0xd9b07a,0,0,0,.05);box(bag,.16,.7,.16,0xe8c47a,-.15,.6,0,.05);box(bag,.3,.3,.3,0x4fa84c,.18,.55,0,.1);
const sofa=prop(new T.Group());box(sofa,3.4,.7,1.3,0x8a5a78,0,.5,0,.16);box(sofa,3.4,1.5,.5,0x8a5a78,0,1.1,-.55,.18);for(const x of[-1.7,1.7])box(sofa,.5,1.1,1.3,0x7a4a68,x,.75,0,.16);
const bkt=prop(new T.Group());box(bkt,.6,.55,.6,0x8a94a8,0,.28,0,.08);
const rain=prop(new T.InstancedMesh(new T.BoxGeometry(.03,.5,.03),new T.MeshBasicMaterial({color:0xa8c8f0,transparent:true,opacity:.6}),120));rain.frustumCulled=false;const rn=(cx,cz,t)=>{rain.visible=true;const m=new T.Matrix4();for(let i=0;i<120;i++){m.makeTranslation(cx+((i*.618)%1-.5)*9,7-((t*9+i*.77)%7.5),cz+((i*.414)%1-.5)*7);rain.setMatrixAt(i,m)}rain.instanceMatrix.needsUpdate=true};
function build(){const L=TM.lines,Z=[],add=(t,f)=>Z.push([t,f]),wt=(l,f)=>l.t0+(l.t1-l.t0)*f,tk=(G,v,a='talk',b='smile')=>talk(G,v)?a:b;
const off_=()=>{hM.visible=hY.visible=veil.visible=false};
const now_=(o={})=>{light('night',[PX,0,0],9);off_();R.toneMappingExposure=o.ex??1.05;rm.visible=true;show(lamp,PX-2.5,0,-1.4);pt(0,PX-1.9,3.4,.6,o.lamp??17,0xffc078);pt(1,PX+1.2,3.2,3.4,o.fill??9,0xffd9b0);if(!o.nohat)show(hW,PX+1.3,2.72,-2.0,0,.72)};
const past=(k='set')=>{light(k,[0,0,0],16);off_();R.toneMappingExposure=k=='night'?1.15:1.5;if(k!='night'){pt(0,.4,3.6,5.5,26,0xffd8b0);pt(1,-3,4,3.5,12,0xffb0c0)}[[-4.4,-3.2],[4.4,-4.6],[-4.6,-11],[4.5,-12]].forEach(([x,z],i)=>show(TR[i],x,0,z,i));};
const booth=(t,e,k='set')=>{past(k);show(bth,0,0,-.1);petals(0,0,GT);nora.pose(0,0,0,.14).idle(t).face(e);ear(nora,1);return nora};
// 0 hook
add(0,(t,u)=>{now_();me.pose(PX-.1,-.2,0).idle(t).face('smile');look(me,-.5,0);clock='7:00 PM';dog.visible=true;dog.position.set(PX+1.0,-.12,.9);dog.rotation.y=-.7;cam(PX-.05,2.7,7.6-u*1.1,PX-.05,2.35,-1,46)});
add(wt(L[0],.55),(t,u)=>{booth(t,'grin');cam(.35-u*.3,2.5,7.0-u*.8,0,2.4,0,46)});
add(L[1].t0-.1,(t,u)=>{now_();me.pose(PX-.1,0,.1).idle(t).face(u<.5?'sadsmile':'smile');if(u<.5)me.face('sad');cam(PX-.1,2.4,4.9-u*.5,PX-.1,2.15,-1,46)});
add(L[1].t1-.45,(t,u)=>{now_();me.visible=false;const k=Math.sin(t*50)*.03;lamp.visible=false;show(hs1,PX-1.55+k,2.98,-1.95,0,1.15);hs1.rotation.z=1.57+k;cam(PX-1.4,2.6,1.9-u*.5,PX-1.45,2.45,-2.4,46)});
add(L[2].t0-.05,(t,u)=>{now_();me.pose(PX-.1,0,.1).idle(t).face('smile');ear(me,1);cam(PX,2.45,5.2-u*.4,PX,2.2,-1,46)});
// coffee
add(L[3].t0-.08,(t,u,G)=>{booth(t,tk(G,'E','talk','flat'));cam(.2,2.5,5.2,0,2.35,0,46)});
add(wt(L[3],.42),(t,u)=>{past();show(bak,0,0,-4.2);petals(0,0,GT);const k=cl((u-.42)/.14);nora.pose(1.2,.2,-.5).face(k>0?'wide':'smile');ym.pose(-1.25+.2*ez(k),.1,.6).walk(t*8,.4*(1-k)).face(k>0?'scream':'laugh');hY.visible=true;ym.in_.rotation.x=.35*ez(k);arms(ym,-1.4,.1,-1.4,-.1,-.2);show(cup,lerp(-.35,.45,k),lerp(1.9,2.1,k),.55);cup.rotation.z=-k*1.5;if(k>0){show(cof,.75,1.75-k*.2,.55,t*3,.8+k*.6);nora.P.al.rotation.z=-.9;nora.P.ar.rotation.z=.9}cam(0,2.5,8.4-u*.4,0,2.05,0,46)});
add(L[4].t0-.06,(t,u)=>{now_();me.pose(PX-.1,0,.05).idle(t).face('flat');ear(me,1);cam(PX,2.45,4.8-u*.3,PX,2.25,-1,46)});
add(L[5].t0-.06,(t,u,G)=>{now_();me.pose(PX-.1,0,.05).idle(t).face(tk(G,'H','talk','worry'));ear(me,1);cam(PX,2.45,4.5-u*.2,PX,2.25,-1,46)});
add(L[6].t0-.06,(t,u,G)=>{booth(t,tk(G,'E'));arms(nora,-2.5,.35,0,0);nora.P.el.rotation.x=-.4;ear(nora,1);cam(-.1,2.5,5.0,0,2.4,0,46)});
add(wt(L[6],.55),(t,u)=>{past();show(bak,0,0,-4.2);petals(0,0,GT);ym.pose(0,0,0).idle(t).face(u>.55?'grin':'worry');hY.visible=true;box;cam(0,2.5,4.9-u*.5,0,2.45,0,46)});
add(L[7].t0-.1,(t,u,G)=>{now_();me.pose(PX-.3,0,.1).idle(t).face(tk(G,'H','talk','flat'));ear(me,-1);look(me,.35*ez(u/.3),-.05);hs1.rotation.y=0;cam(PX+.35,2.6,6.2-u*.4,PX+.35,2.35,-1,46)});
// rule
add(L[8].t0-.08,(t,u)=>{now_({lamp:12,fill:5});me.pose(PX-.1,0,0).idle(t).face(u>.5?'sad':'worry');ear(me,1);clock=u>.62?'NO SIGNAL · 31 DAYS':null;look(me,0,u>.6?.2:0);cam(PX,2.45,5.4-u*.9,PX,2.2,-1,46)});
add(L[9].t0-.06,(t,u)=>{now_();me.pose(PX-.1,0,0).idle(t).face('smile');ear(me,1);cam(PX,2.45,4.6-u*.3,PX,2.25,-1,46)});
// dinner
add(L[10].t0-.06,(t,u,G)=>{booth(t,tk(G,'E','talk','worry'));cam(.15,2.5,4.9-u*.3,0,2.4,0,46)});
add(L[11].t0-.06,(t,u,G)=>{now_();me.pose(PX-.1,0,0).idle(t).face(tk(G,'H','talk','flat'));ear(me,1);cam(PX,2.45,4.4,PX,2.25,-1,46)});
add(L[12].t0-.2,(t,u,G)=>{booth(t,tk(G,'E','talk','smile'));look(nora,-.35);ym.pose(-2.35,-2.3,.5).idle(t).face('grin');hY.visible=true;arms(ym,0,-.1,-2.6,-.4);ym.P.ar.rotation.z=-.4+Math.sin(t*12)*.25;nora.position.x=.25;bth.position.x=.55;nora.position.x=.55;ear(nora,1);cam(-.5,2.6,8.2,-.5,2.3,0,46)});
add(L[13].t0-.1,(t,u,G)=>{now_();me.pose(PX-.1,0,0).face(tk(G,'H','talk','grin'));ear(me,1);cam(PX,2.45,4.0-ez(u)*.4,PX,2.3,-1,46)});
// montage
const mt=(f)=>wt(L[14],f);
add(L[14].t0-.08,(t,u)=>{now_();me.pose(PX,.1,0,-.2).idle(t).face('sadsmile');show(sofa,PX,0,-.3);me.pose(PX,.1,0,.05).sit();me.face('smile');ear(me,1);dog.visible=true;dog.position.set(PX+1.05,.72,.15);dog.rotation.y=-.5;cam(PX+.1,2.5,6.4-u*.5,PX+.1,1.85,-1,46)});
add(mt(.37),(t,u)=>{past();petals(0,0,GT);hY.visible=true;ym.pose(-.72,0,Math.PI/2-.25).face('blink');nora.pose(.72,0,-Math.PI/2+.25).face('blink');const k=ez(u/.5);ym.in_.rotation.x=.12*k;nora.in_.rotation.x=.12*k;nora.P.kl.rotation.x=1.3*k;nora.P.l.rotation.x=.2*k;hY.position.y=1.05+Math.sin(k*3.1)*.12;cam(0,2.4,6.4-u*.6,0,2.2,0,46)});
add(mt(.53),(t,u)=>{light('night',[PX,0,0],9);off_();R.toneMappingExposure=1.1;rm.visible=true;pt(0,PX,4,2.5,16,0xa8c0ff);show(bkt,PX,0,.9);rn(PX,0,t);ym.pose(PX-.95,0,.3).idle(t).face('laugh');nora.pose(PX+.95,0,-.3).idle(t+1).face('laugh');arms(ym,-2.9,.2,-2.9,-.2);arms(nora,0,-.1,-.9,-.3,-.4);cam(PX,2.5,7.4,PX,2.0,0,46)});
add(mt(.72),(t,u)=>{past('night');rn(0,0,t);pt(0,0,3.6,2.6,20,0xffd9a0);ym.pose(-.95,0,.35).face('wide');nora.pose(.95,0,-.35).face('grin');arms(ym,-1.0,.3,-1.0,-.3,-.5);arms(nora,-1.2,.3,-1.2,-.3,-.5);dog.visible=true;dog.scale.setScalar(.6);dog.position.set(0,-.06,.9);dog.rotation.y=Math.sin(t*3)*.2;dog.tail.rotation.z=Math.sin(t*22)*.6;cam(0,2.4,7.4-u*.5,0,1.85,0,46)});
add(L[15].t0-.06,(t,u,G)=>{booth(t,tk(G,'E','talk','laugh'));dog.visible=true;dog.scale.setScalar(.6);dog.position.set(1.0,-.02,1.35);dog.rotation.y=-.3;dog.tail.rotation.z=Math.sin(t*22)*.6;cam(.25,2.3,6.0-u*.3,.25,2.05,0,46)});
add(L[16].t0-.08,(t,u,G)=>{now_();show(sofa,PX,0,-.3);me.pose(PX-.2,.1,0,.05).sit();me.face(tk(G,'H','talk','sadsmile'));ear(me,1);dog.visible=true;dog.position.set(PX+1.0,.72,.3);dog.rotation.y=-.9;me.P.al.rotation.set(-.9,0,.7);look(me,.3,.1);cam(PX+.25,2.4,5.6-u*.4,PX+.25,1.85,-1,46)});
// the last call
add(L[17].t0-.1,(t,u)=>{booth(t,'smile','night');veil.visible=true;petM.visible=false;fireflies(0,0,GT);pt(0,0,3.7,1.1,13,0xffe0a8);pt(1,0,2.4,4.2,7,0xffc9a0);look(nora,Math.sin(t*2)*.3);cam(.3,2.5,7.2-u*.8,0,2.5,0,46)});
add(L[18].t0-.06,(t,u,G)=>{booth(t,tk(G,'E','talk','smile'),'night');veil.visible=true;petM.visible=false;fireflies(0,0,GT);pt(0,0,3.7,1.1,13,0xffe0a8);pt(1,0,2.4,4.2,8,0xffc9a0);cam(.1,2.5,4.7-u*.4,0,2.5,0,46)});
add(L[19].t0-.1,(t,u)=>{now_({lamp:13,fill:7});me.pose(PX-.1,0,0).face(u>.5?'sad':'smile');ear(me,1);cam(PX,2.45,5.0-ez(u)*.8,PX,2.2,-1,46)});
add(L[20].t0-.06,(t,u)=>{booth(t,'worry','night');veil.visible=true;petM.visible=false;fireflies(0,0,GT);pt(0,0,3.7,1.1,13,0xffe0a8);pt(1,0,2.4,4.2,8,0xffc9a0);nora.face(u<.55?(Math.sin(t*16)>0?'talk':'worry'):'worry');cam(0,2.5,4.3-u*.3,0,2.5,0,46)});
add(L[20].t1+.3,(t,u,G)=>{now_({lamp:13,fill:7});me.pose(PX-.1,0,0).face(tk(G,'H','crytalk','cry'));if(G>L[21].t1)me.face('sadsmile');ear(me,1);cam(PX,2.4,4.1-ez(u)*.9,PX,2.25,-1,46)});
add(L[22].t0-.06,(t,u)=>{booth(t,'smile','night');veil.visible=true;petM.visible=false;fireflies(0,0,GT);pt(0,0,3.7,1.1,13,0xffe0a8);pt(1,0,2.4,4.2,8,0xffc9a0);nora.face(u<.7?(Math.sin(t*16)>0?'talk':'smile'):'smile');cam(0,2.5,4.6,0,2.5,0,46)});
add(L[23].t0-.12,(t,u,G)=>{now_({lamp:13,fill:7});me.pose(PX-.1,0,0).face(tk(G,'H','crytalk','shutcry'));ear(me,1);cam(PX,2.4,3.7-u*.3,PX,2.25,-1,46)});
add(L[24].t0-.35,(t,u)=>{booth(t,t<.3?'smile':'wide','night');veil.visible=true;petM.visible=false;fireflies(0,0,GT);pt(0,0,3.7,1.1,13,0xffe0a8);pt(1,0,2.4,4.2,8,0xffc9a0);cam(0,2.5,4.3-u*.7,0,2.5,0,46)});
add(L[24].t1+.06,(t,u)=>{now_({lamp:9,fill:4});me.pose(PX-.1,.2,0).face('cry');const d=ez((t-.3)/.5);look(me,0,.25*d);ear(me,1);if(d>0){me.P.ar.rotation.set(-2.15+1.9*d,0,-.18);me.P.er.rotation.x=-1.55+1.3*d;const w=me.in_.localToWorld(V(.72,lerp(2.0,.95,d),.3));hs1.position.copy(w)}cam(PX,2.6,7.4+u*.5,PX,2.3,-1,46)});
// home
add(L[26].t0-.3,(t,u,G)=>{now_({nohat:0});me.pose(PX-.95,.5,.5).face(t>.6?'cry':'shutcry');look(me,.7*ez((t-.5)/.3));now.pose(PX+lerp(3.2,1.0,ez(t/.55)),-.4,-.35).walk(t*8,.4*(1-ez(t/.55))).face(tk(G,'R'));arms(now,-1.1,.3,-1.1,-.3,-.5);const w=now.in_.localToWorld(V(0,1.15,.85));show(bag,w.x,w.y,w.z,-.3,.95);cam(PX,2.6,7.6-u*.4,PX,2.2,-1,46)});
add(L[27].t0-.15,(t,u,G)=>{now_();me.pose(PX,0,.35).face(tk(G,'H','crytalk','sadsmile'));look(me,.2);cam(PX,2.4,4.3-u*.3,PX,2.2,-1,46)});
add(L[28].t0-.08,(t,u)=>{now_();now.pose(PX,0,-.3).face(u<.5?'flat':'sad');look(now,u<.5?-.6:.1);cam(PX,2.4,4.6-u*.3,PX,2.15,-1,46)});
add(wt(L[28],.34),(t,u)=>{now_({nohat:1});const k=ez((u-.35)/.4);me.pose(PX-.85,.2,.55).face(k>.9?'sadsmile':'cry');now.pose(PX+.85,.1,-.55).face(k>.9?'smile':'sad');arms(now,-2.5*Math.min(1,u*3),.1,-2.5*Math.min(1,u*3),-.1,-.2);if(k<1){show(hW,lerp(PX+.55,PX-.83,k),lerp(3.3,2.95,k)+Math.sin(k*3.1)*.5,lerp(.5,.25,k),.4,.95)}else hM.visible=true;cam(PX,2.7,7.2-u*.4,PX,2.35,-1,46)});
add(L[29].t0-.1,(t,u,G)=>{now_({nohat:1});hM.visible=true;me.pose(PX-.62,.1,.75).face(u>.5?'laugh':'sadsmile');now.pose(PX+.68,.1,-.75).face(tk(G,'R','talk','sadsmile'));const k=ez((u-.55)/.2);me.in_.rotation.x=.08*k;now.in_.rotation.x=.08*k;cam(PX,2.6,6.4-u*.5,PX,2.3,-1,46)});
add(L[30].t0+.02,(t,u)=>{now_({nohat:1,lamp:13,fill:6});const k=t<.75?Math.sin(t*50)*.035:0;lamp.visible=false;show(hs1,PX-1.55+k,2.98,-1.95,0,1.15);hs1.rotation.z=1.57+k;cam(PX-1.4,2.6,1.9-u*.6,PX-1.45,2.45,-2.4,46)});
add(L[31].t0-.06,(t,u)=>{now_({nohat:1,lamp:13,fill:7});hM.visible=true;me.pose(PX-.9,.1,.1).face('flat');now.pose(PX+.9,.1,-.1).face('flat');look(me,-.45);look(now,-.7);cam(PX,2.6,7.0-u*.4,PX,2.3,-1,46)});
add(L[32].t0-.1,(t,u,G)=>{now_({nohat:1});now.pose(PX,.1,0).idle(t).face(tk(G,'R','talk',u>.5?'laugh':'smile'));ear(now,1);if(u>.62)now.face(tk(G,'R','talk','laugh'));cam(PX,2.4,5.2-u*.4,PX,2.2,-1,46)});
add(L[33].t0-.06,(t,u)=>{now_({nohat:1,lamp:17-8*ez((u-.4)/.4),fill:9-4*ez((u-.4)/.4)});now.pose(PX,.1,0).face(u<.36?'laugh':u<.6?'smile':'flat');ear(now,1);cam(PX,2.4,4.9-ez(u)*.9,PX,2.25,-1,46)});
add(L[34].t0-.1,(t,u,G)=>{now_({nohat:1,lamp:10,fill:6});hM.visible=true;now.pose(PX+.8,.1,-.45).face(tk(G,'R','talk','worry'));ear(now,1);look(now,-.3);me.pose(PX-.95,-.1,.4).face('worry');cam(PX,2.6,7.2-u*.6,PX,2.3,-1,46)});
add(L[35].t0-.1,(t,u,G)=>{now_({nohat:1,lamp:10,fill:6});now.pose(PX,.1,0).face(tk(G,'R','talk','sad'));ear(now,1);cam(PX,2.4,4.1-u*.3,PX,2.25,-1,46)});
add(L[35].t1+.3,(t,u)=>{now_({nohat:1,lamp:9,fill:6});hM.visible=true;me.pose(PX,.1,0).face('sad');cam(PX,2.5,4.4-u*.4,PX,2.45,-1,46)});
add(L[36].t0-.1,(t,u,G)=>{now_({nohat:1,lamp:9,fill:5.5});now.pose(PX,.1,0).face(talk(G,'R')?'crytalk':u>.3?'cry':'sad');ear(now,1);cam(PX,2.35,3.9-ez(u)*1.0,PX,2.25,-1,46)});
return Z}
function thumbScene(){hM.visible=hY.visible=false;veil.visible=false;light('set',[0,0,0],14);R.toneMappingExposure=1.5;pt(0,.4,3.6,6,30,0xffd8b0);[[-3.9,-3.6],[3.9,-4.4]].forEach(([x,z],i)=>show(TR[i],x,0,z,i));petals(0,0,5.1,60);me.base=1.15;me.pose(-1.0,-.1,.25).face('cry');me.base=1.02;ear(me,-1);nora.base=1.08;nora.pose(1.1,-.1,-.2).face('laugh');nora.base=.95;cam(0,2.5,8.7,0,2.95,0,46)}
