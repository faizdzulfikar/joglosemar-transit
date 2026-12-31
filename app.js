{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KX=111.32*Math.cos(7.4*Math.PI/180),KY=110.57,nf=n=>Math.round(n).toLocaleString('id-ID'),d1=n=>n.toLocaleString('id-ID',{maximumFractionDigits:1});
const GN={L:'Layang',B:'Bawah tanah',P:'Permukaan',T:'Terowongan pegunungan'},GC={L:'#e2571c',B:'#1f4e9c',P:'#5f8f2a',T:'#6b4a35'};
const KN={w:'Wisata',b:'Bisnis dan pasar',k:'Kampus',r:'Rumah sakit',t:'Bandara'},KC={w:'#0f7f55',b:'#b0620a',k:'#5b4bb5',r:'#c22338',t:'#13242e'};
const BR=[500,1000,2500,5000,10000,15000],RAMP=[['#f8f3e3','#22333a'],['#f1e5c6','#2f3f3f'],['#e8d29f','#475046'],['#dab678','#6b6548'],['#c69255','#92774b'],['#a56c3b','#bf8f55'],['#7a4526','#f0b876']];
const HILL=[['Merapi',-7.5407,110.4457],['Merbabu',-7.455,110.44],['Sumbing',-7.384,110.07],['Sindoro',-7.3,109.992],['Ungaran',-7.18,110.33],['Lawu',-7.625,111.192],['Muria',-6.62,110.88]];
let N,V,BA,L={},SK,dark=false,diagram=false,sel=null,train=null,cols={};
const lay={topo:true,dens:false,jalan:true,bus:true,rel:false,poi:false,str:true};
/* ubin peta hanya jalan di luar claude.ai, yang memblokir gambar dari situs lain */
const TILE=/(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname)||location.protocol==='file:';let B=[],RD=null,RN=[],bm=!TILE?'vek':location.protocol==='file:'?'sat':'osm',autoD=false;
const vw={geo:{x:0,y:0,s:5},sch:{x:45,y:55,s:9}},W=()=>diagram?vw.sch:vw.geo;
let cw=1,ch=1,dpr=1,dirty=true,tab='jalur';
const base=$('base'),over=$('over'),bx=base.getContext('2d'),ox=over.getContext('2d');
const P=(lo,la)=>[lo*KX,-la*KY];
const toS=(p,w=W())=>[(p[0]-w.x)*w.s+cw/2,(p[1]-w.y)*w.s+ch/2];

/* --- data --- */
async function get(f){if(window.JT_DATA)return window.JT_DATA[f];const r=await fetch(f);if(!r.ok)throw Error(f+' '+r.status);return r.json()}
function theme(){const g=getComputedStyle(document.documentElement);const probe=document.createElement('i');document.body.append(probe);
  for(const k of['sea','land','far','panel','ink','mut','rule','acc']){probe.style.color=`var(--${k})`;cols[k]=getComputedStyle(probe).color}probe.remove();
  const m=cols.panel.match(/[\d.]+/g).map(Number);dark=(m[0]+m[1]+m[2])<(cols.panel.startsWith('color(')?1.5:380);dirty=true}
function ring(path,arr){let x=0,y=0;for(let i=0;i<arr.length;i+=2){x+=arr[i];y+=arr[i+1];const p=P(x/1e4,y/1e4);i?path.lineTo(p[0],p[1]):path.moveTo(p[0],p[1])}path.closePath()}
const cls=d=>{let i=0;while(i<6&&d>=BR[i])i++;return i};
function prep(){
  SK=Object.keys(N.st);for(const k of SK){const s=N.st[k];s.k=k;s.p=P(s.ll[0],s.ll[1])}
  BA.pland=new Path2D;BA.land.forEach(r=>ring(BA.pland,r));BA.plake=new Path2D;BA.lake.forEach(r=>ring(BA.plake,r));
  BA.pkab=new Path2D;BA.kab.forEach(k=>k[1].forEach(r=>ring(BA.pkab,r)));
  BA.prel=new Path2D;BA.rel.forEach(l=>l.forEach((c,i)=>{const p=P(c[0],c[1]);i?BA.prel.lineTo(p[0],p[1]):BA.prel.moveTo(p[0],p[1])}));
  V.cp=[0,1,2,3,4,5,6].map(()=>new Path2D);V.all=new Path2D;
  V.forEach((v,i)=>{v.den=v[2]/v[3];const q=new Path2D;v[6].forEach(r=>ring(q,r));v.path=q;V.cp[cls(v.den)].addPath(q);V.all.addPath(q)});
  N.lines.forEach((l,li)=>{L[l.id]=l;l.i=li;
    l.g=l.segs.map(s=>s.map(x=>({...x,o:x.o.map(v=>v/20),p:x.p.map(c=>P(c[0],c[1]))})));
    l.T=l.t[l.t.length-1]});
  B.forEach((b,bi)=>{b.bi=bi;let x=0,y=0;const p=[];for(let i=0;i<b.p.length;i+=2)p.push(P(b.p[i]/1e5,b.p[i+1]/1e5));b.q=p;b.o=b.o.map(v=>v/20);b.sr=b.sr.map(v=>v/20);const c=[0];for(let j=1;j<p.length;j++)c.push(c[j-1]+Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]));b.c=c;b.L=c.at(-1);b.T=b.km/21*3600;b.hs=b.st.map(s=>[...along(b,s[1]*b.L),s[0]]);b.c1=b.w;b.hs.forEach((h,j)=>{for(const k of b.near){const q=N.st[k];if(Math.hypot(q.p[0]-h[0],q.p[1]-h[1])<.03)(q.bh=q.bh||[]).push([bi,j])}});
    b.bb=[Math.min(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[0])),Math.max(...p.map(q=>q[1]))]});
  lanes();
}
function along(b,D){let lo=1,hi=b.c.length-1;while(lo<hi){const m=lo+hi>>1;b.c[m]<D?lo=m+1:hi=m}const a=b.q[lo-1],z=b.q[lo],f=(D-b.c[lo-1])/((b.c[lo]-b.c[lo-1])||1);return[a[0]+(z[0]-a[0])*f,a[1]+(z[1]-a[1])*f,Math.atan2(z[1]-a[1],z[0]-a[0]),b.o[lo-1]+(b.o[lo]-b.o[lo-1])*f,b.sr[lo-1]+(b.sr[lo]-b.sr[lo-1])*f]}
/* jarak antarlajur bus di layar, dan titik yang sudah digeser ke lajurnya */
/* o = urutan lajur bus, r = berapa jalur rel yang harus dilompati dan ke sisi mana */
const bw=()=>Math.max(1.5,Math.min(9,W().s*.024)),RL={kind:'metro'},bo=(o,r)=>o*bw()+r*(lw(RL)+1.2)/2+Math.max(-1,Math.min(1,r))*1.6,toB=h=>{const p=toS(h),t=bo(h[3],h[4]);return[p[0]-Math.sin(h[2])*t,p[1]+Math.cos(h[2])*t]},bc=b=>b.c1;
/* --- jalan: petak 5 km per kelas --- */
const RG=[0,1,2,3,4,9],GS=5;
function prepRoads(J){RD=new Map;const nm=new Map;for(const r of J){const g=r[0]===5?4:r[0],p=[];let x=0,y=0;for(let i=2;i<r.length;i+=2){x+=r[i];y+=r[i+1];p.push(P(x/1e5,y/1e5))}
    const m=p[p.length>>1],k=Math.floor(m[0]/GS)+','+Math.floor(m[1]/GS);let c=RD.get(k);if(!c)RD.set(k,c={x:Math.floor(m[0]/GS)*GS,y:Math.floor(m[1]/GS)*GS,g:{}});const h=c.g[g]||(c.g[g]=new Path2D);p.forEach((q,i)=>i?h.lineTo(q[0],q[1]):h.moveTo(q[0],q[1]));
    if(r[1]>=0){let b=null,bl=.12;for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(l>bl){bl=l;b=[p[i-1],p[i]]}}if(b){const a=nm.get(r[1])||[];a.push({l:bl,a:b[0],b:b[1],g});nm.set(r[1],a)}}}
  RD.nm=[...nm].map(([i,a])=>({n:RN[i].replace(/^Jalan /,'Jl. '),a:a.sort((x,y)=>y.l-x.l).slice(0,14)}));dirty=true}
const RC={0:['#e58f86','#b9564c','#8a5550','#0c1a22'],1:['#f7c873','#c8923a','#8a7040','#0c1a22'],2:['#f9e39a','#c9b05a','#6f6a48','#0c1a22'],3:['#ffffff','#bfc4b8','#4a5f68','#0c1a22'],4:['#ffffff','#d6d9cd','#31454f','#0c1a22'],9:['#f7c873','#c8923a','#8a7040','#0c1a22']},RW={0:.026,1:.022,2:.017,3:.013,4:.008,9:.03};
function drawRoads(c,w,m,main){if(!RD)return;const s=w.s,x0=w.x-cw/2/s-3,x1=w.x+cw/2/s+3,y0=w.y-ch/2/s-3,y1=w.y+ch/2/s+3,cs=[...RD.values()].filter(q=>q.x<x1&&q.x+GS>x0&&q.y<y1&&q.y+GS>y0);
  const vis=RG.filter(g=>!main||g<4).filter(g=>g===9?s<40:g<=1||(g===2&&s>=6)||(g===3&&s>=11)||(g===4&&s>=30)),wd=g=>Math.max(g===4?.9:g===3?1.2:1.7,RW[g]*s);m();c.lineCap='round';c.lineJoin='round';
  for(const cas of[1,0])for(const g of[...vis].reverse()){if(cas&&(s<16||(g===4&&s<55)))continue;c.strokeStyle=RC[g][(dark?2:0)+(cas?1:0)];if(!cas&&!dark&&s<16&&g>=3)c.strokeStyle='#cfd3c6';if(!cas&&!dark&&g===4&&s<55)c.strokeStyle='#dfe2d6';c.lineWidth=(wd(g)+(cas?1.6:0))/s;for(const q of cs)if(q.g[g])c.stroke(q.g[g])}
  c.setTransform(dpr,0,0,dpr,0,0)}
function roadNames(c){const s=W().s;if(!RD||s<30)return;const z=s>70?13:12;c.font=`600 ${z}px Overpass, sans-serif`;let n=0;for(const r of RD.nm)for(const q of r.a){if(q.g>2&&s<55)continue;const a=toS(q.a),b=toS(q.b),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if(mx<30||mx>cw-30||my<20||my>ch-20)continue;const L=Math.hypot(b[0]-a[0],b[1]-a[1]),t=c.measureText(r.n).width;if(L<t*.75)continue;let A=Math.atan2(b[1]-a[1],b[0]-a[0]);if(A>Math.PI/2)A-=Math.PI;if(A<-Math.PI/2)A+=Math.PI;
    const hx=Math.abs(Math.cos(A))*t/2+8,hy=Math.abs(Math.sin(A))*t/2+8,bx=[mx-hx,my-hy,mx+hx,my+hy];if(boxes.some(k=>bx[0]<k[2]&&bx[2]>k[0]&&bx[1]<k[3]&&bx[3]>k[1]))continue;boxes.push(bx);c.save();c.translate(mx,my);c.rotate(A);c.lineWidth=3;c.lineJoin='round';c.strokeStyle=dark?'#0c1a22':'#fff';c.strokeText(r.n,-t/2,4);c.fillStyle=dark?'#b9c8c9':'#5b5646';c.fillText(r.n,-t/2,4);c.restore();if(++n>45)return;break}}
/* --- ubin raster (hanya versi unduhan) --- */
const TS={osm:{n:'OpenStreetMap',u:(z,x,y)=>`https://tile.openstreetmap.org/${z}/${x}/${y}.png`,m:19,c:'© kontributor OpenStreetMap'},sat:{n:'Satelit',u:(z,x,y)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`,m:18,c:'Citra © Esri, Maxar, Earthstar Geographics'},st:{n:'Jalan (Esri)',u:(z,x,y)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${z}/${y}/${x}`,m:18,c:'© Esri, HERE, OpenStreetMap'}};
const TC=new Map;let osmBad=0,osmOk=0;
function tiles(c,w,k){const T=TS[k],kl=40075.017*Math.cos(7.4*Math.PI/180),z=Math.max(7,Math.min(T.m,Math.round(Math.log2(kl*w.s*(dpr>1?1.5:1)/256)))),n=2**z,lx=x=>((x/KX+180)/360*n),ly=y=>{const f=-y/KY*Math.PI/180;return(1-Math.log(Math.tan(f)+1/Math.cos(f))/Math.PI)/2*n},ilat=j=>Math.atan(Math.sinh(Math.PI*(1-2*j/n)))*180/Math.PI;
  const x0=Math.floor(lx(w.x-cw/2/w.s)),x1=Math.floor(lx(w.x+cw/2/w.s)),y0=Math.floor(ly(w.y-ch/2/w.s)),y1=Math.floor(ly(w.y+ch/2/w.s));if((x1-x0)*(y1-y0)>400)return;
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const id=k+z+'/'+x+'/'+y;let t=TC.get(id);if(!t){t=new Image;t.referrerPolicy='strict-origin-when-cross-origin';t.onload=()=>{t.ok=1;if(k==='osm')osmOk=1;dirty=true};t.onerror=()=>{t.bad=1;if(k==='osm'&&bm==='osm'&&++osmBad>12&&!osmOk){bm='st';credit();layUI();dirty=true}};t.src=T.u(z,x,y);TC.set(id,t);if(TC.size>900)TC.delete(TC.keys().next().value)}
    const a=toS(P(x/n*360-180,ilat(y)),w),b=toS(P((x+1)/n*360-180,ilat(y+1)),w);if(t.ok){c.drawImage(t,a[0],a[1],b[0]-a[0]+.6,b[1]-a[1]+.6);continue}
    for(let u=1;u<5;u++){const q=TC.get(k+(z-u)+'/'+(x>>u)+'/'+(y>>u));if(q?.ok){const f=2**u,d=q.width/f;c.drawImage(q,(x%f)*d,(y%f)*d,d,d,a[0],a[1],b[0]-a[0]+.6,b[1]-a[1]+.6);break}}}}
/* --- relief: citra web mercator, digambar per lajur lintang --- */
const RI=new Image;RI.onload=()=>{RI.ok=1;dirty=true};RI.src=window.JT_RELIEF||'relief.jpg';
function relief(c,w){if(!RI.ok)return;const n=40,lat=y=>Math.atan(Math.sinh(Math.PI*(1-2*(531+5*y)/1024)))*180/Math.PI,lo=x=>(824+5*x)/1024*360-180;c.save();if(dark&&!(TILE&&bm!=='vek')){c.globalCompositeOperation='overlay';c.globalAlpha=.55}else{c.globalCompositeOperation='multiply';c.globalAlpha=TILE&&bm==='sat'?.6:.9}
  for(let i=0;i<n;i++){const p=toS(P(lo(0),lat(i/n)),w),q=toS(P(lo(1),lat((i+1)/n)),w);if(q[1]<0||p[1]>ch)continue;const y0=Math.round(p[1]),y1=Math.round(q[1]);c.drawImage(RI,0,i*RI.height/n,RI.width,RI.height/n,p[0],y0,q[0]-p[0],y1-y0)}c.restore()}
/* --- bus --- */
let bv='baru';const bs=b=>bv==='baru'?!b.lama:!b.usul;
const busOn=()=>!diagram&&((lay.bus&&W().s>=12)||sel?.t==='bus');
function drawBus(c){const s=W().s,S=sel?.t==='bus'?sel.id:-1,g=bw();c.lineJoin='round';c.lineCap='round';
  const inv=b=>{const a=toS([b.bb[0],b.bb[1]]),z=toS([b.bb[2],b.bb[3]]);return z[0]>-40&&a[0]<cw+40&&z[1]>-40&&a[1]<ch+40},halo=dark?'#0c1a22':'#fff',line=(b,w,col)=>{poly(c,b.scr);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
  const V_=lay.bus&&s>=12?B.filter((b,i)=>i!==S&&bs(b)&&inv(b)):[];for(const b of V_)b.scr=offs(b.q.map(q=>toS(q)),b.o.map((o,i)=>bo(o,b.sr[i])),1);
  c.globalAlpha=S>=0?.3:1;for(const b of V_)line(b,g+1.6,halo);for(const b of V_)line(b,g*.84,bc(b));c.globalAlpha=1;
  const dot=(h,r,col)=>{const p=toB(h);if(p[0]<0||p[0]>cw||p[1]<0||p[1]>ch)return;c.fillStyle='#fff';c.strokeStyle=col;c.lineWidth=1.3;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill();c.stroke()};
  if(s>=70&&S<0)for(const b of V_)for(const h of b.hs)dot(h,Math.max(1.7,g*.47),'#13242e');
  if(S>=0){const b=B[S];b.scr=offs(b.q.map(q=>toS(q)),b.o.map((o,i)=>bo(o,b.sr[i])),1);line(b,Math.max(7,g+4),halo);line(b,Math.max(4.4,g+1),bc(b));for(const h of b.hs)dot(h,4,'#13242e')}}
function busLabels(c){if(sel?.t!=='bus')return;for(const h of B[sel.id].hs){const p=toB(h);if(W().s>16)label(c,h[5],p[0]+8,p[1]+4,{z:13})}}
/* jalur sejajar di diagram */
function lanes(){
  const E=new Map,key=(a,b)=>{const u=a[0]+','+a[1],v=b[0]+','+b[1];return u<v?u+'|'+v:v+'|'+u};
  for(const l of N.lines){l.e=[];let cur=l.sch[0][0];
    for(let i=1;i<l.sch.length;i++){const es=[];for(const q of l.sch[i]){const dx=q[0]-cur[0],dy=q[1]-cur[1],n=Math.round(Math.max(Math.abs(dx),Math.abs(dy))*2);
      for(let k=0;k<n;k++){const a=[cur[0]+dx*k/n,cur[1]+dy*k/n],b=[cur[0]+dx*(k+1)/n,cur[1]+dy*(k+1)/n];es.push([a,b]);const kk=key(a,b);if(!E.has(kk))E.set(kk,[]);if(!E.get(kk).includes(l.i))E.get(kk).push(l.i)}cur=q}l.e.push(es)}}
  const O=.34;
  for(const l of N.lines){const all=l.e.flat(),inf=all.map(([a,b])=>{const ls=E.get(key(a,b)),fl=(a[0]>b[0]||(a[0]===b[0]&&a[1]>b[1]))?-1:1,ln=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/ln,(b[1]-a[1])/ln];
      return{d,n:[-d[1],d[0]],o:(ls.indexOf(l.i)-(ls.length-1)/2)*O*fl}});
    const pt=(j)=>{const p=j<all.length?all[j][0]:all[j-1][1],A=inf[j-1],B=inf[j];if(!A||!B){const q=A||B;return[[p[0]+q.n[0]*q.o,p[1]+q.n[1]*q.o]]}
      const c=A.d[0]*B.d[1]-A.d[1]*B.d[0];if(Math.abs(c)<.01)return A.o===B.o?[[p[0]+A.n[0]*A.o,p[1]+A.n[1]*A.o]]:[[p[0]+A.n[0]*A.o-A.d[0]*.12,p[1]+A.n[1]*A.o-A.d[1]*.12],[p[0]+B.n[0]*B.o+B.d[0]*.12,p[1]+B.n[1]*B.o+B.d[1]*.12]];
      const a=[p[0]+A.n[0]*A.o,p[1]+A.n[1]*A.o],b=[p[0]+B.n[0]*B.o,p[1]+B.n[1]*B.o],t=((b[0]-a[0])*B.d[1]-(b[1]-a[1])*B.d[0])/c;return[[a[0]+A.d[0]*t,a[1]+A.d[1]*t]]};
    let j=0;l.sg=l.e.map(es=>{let r=[...pt(j)].slice(-1);for(let k=0;k<es.length;k++){j++;r.push(...pt(j))}return r})}
  // pecah ruas utama menjadi ruas antarstasiun
  for(const l of N.lines){const out=[],ed=[];l.sg.forEach((r,i)=>{const n=l.mj[i+1]-l.mj[i],c=[0];for(let j=1;j<r.length;j++)c.push(c[j-1]+Math.hypot(r[j][0]-r[j-1][0],r[j][1]-r[j-1][1]));const T=c.at(-1),pt=D=>{let j=1;while(j<c.length-1&&c[j]<D)j++;const f=(D-c[j-1])/((c[j]-c[j-1])||1);return[r[j-1][0]+(r[j][0]-r[j-1][0])*f,r[j-1][1]+(r[j][1]-r[j-1][1])*f]};
      for(let q=0;q<n;q++){const a=T*q/n,b=T*(q+1)/n;out.push([pt(a),...r.filter((_,j)=>c[j]>a+1e-6&&c[j]<b-1e-6),pt(b)]);const E0=l.e[i];ed.push([E0[Math.min(E0.length-1,Math.floor(E0.length*q/n))],E0[Math.min(E0.length-1,Math.max(0,Math.ceil(E0.length*(q+1)/n)-1))]])}});l.sg=out;l.e=ed}
  // posisi & arah label
  for(const k of SK){const s=N.st[k];let h=0,v=0;for(const id of s.ls){const l=L[id];l.st.forEach((q,i)=>{if(q!==k)return;for(const e of[l.e[i-1]?.at(-1),l.e[i]?.[0]]){if(!e)continue;const dx=Math.abs(e[1][0]-e[0][0]),dy=Math.abs(e[1][1]-e[0][1]);if(!dy)h++;else v++}})}
    s.lab=h&&!v?'up':h>=v&&s.ls.length<2?'up':'r';
    const xs=[],pts=[];for(const id of s.ls){const l=L[id],i=l.st.indexOf(k),sg=l.sg[Math.min(i,l.sg.length-1)];pts.push(i<l.sg.length?sg[0]:sg.at(-1))}
    s.sp=pts}
  for(const k of SK){const s=N.st[k];if(!s.g){const p=s.sp;s.g=[p.reduce((a,q)=>a+q[0],0)/p.length,p.reduce((a,q)=>a+q[1],0)/p.length];s.mn=1}}
}
/* --- gambar --- */
function offs(pts,o,w=1){if(!o)return pts;const A=Array.isArray(o),r=[];for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1,t=(A?o[i]:o)*w;r.push([pts[i][0]-dy/n*t,pts[i][1]+dx/n*t])}return r}
function poly(c,p){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))}
function lw(l){const s=W().s;if(diagram)return Math.max(1.6,s*.27);const b=Math.max(1.5,Math.min(14,1.1+Math.sqrt(s)*.52));return l.kind==='metro'?b*.95:b}
function stroke(c,pts,l,g,w,faint){
  c.globalAlpha=faint?.16:1;c.lineJoin='round';c.setLineDash([]);
  if(!faint){c.lineCap='butt';c.strokeStyle=diagram?cols.land:(dark?'#0c1a22':'#fff');c.lineWidth=w+Math.min(2.6,w*.7);poly(c,pts);c.stroke()}
  c.lineCap='round';c.strokeStyle=dark&&l.id==='X1'?'#f1f5f4':l.c;c.lineWidth=w;poly(c,pts);c.stroke();
  if(lay.str&&!faint&&w>3&&(g==='B'||g==='T')){c.lineCap='butt';c.strokeStyle=dark?'#0c1a22':'#fff';c.lineWidth=w*.42;if(g==='T')c.setLineDash([w*1.5,w*1.2]);poly(c,pts);c.stroke();c.setLineDash([])}
  c.globalAlpha=1}
const hot=()=>sel?.t==='line'?new Set([sel.id]):train?new Set([train.l]):null;
let boxes=[];
function label(c,t,x,y,o={}){const f=`${o.w||600} ${o.z||14}px Overpass, sans-serif`;c.font=f;const m=c.measureText(t).width,h=(o.z||14)*1.05;
  let bx0=o.a==='c'?x-m/2:x,b=[bx0-2,y-h*.75,bx0+m+2,y+h*.35];
  if(!o.rot){if(!o.force&&boxes.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]))return false;boxes.push(b)}
  c.save();if(o.rot){c.translate(x,y);c.rotate(o.rot);x=0;y=0;bx0=0}
  c.lineJoin='round';c.lineWidth=o.hw||4;c.strokeStyle=o.halo||(diagram?cols.land:(dark?'rgba(12,26,34,.85)':'rgba(255,255,255,.88)'));c.strokeText(t,bx0,y);c.fillStyle=o.c||cols.ink;c.fillText(t,bx0,y);c.restore();return true}
function drawBase(){
  const c=bx,w=W();c.setTransform(dpr,0,0,dpr,0,0);boxes=[];const H=hot();
  if(diagram)return drawSch(c,w,H);
  c.fillStyle=cols.sea;c.fillRect(0,0,cw,ch);
  const m=()=>c.setTransform(dpr*w.s,0,0,dpr*w.s,dpr*(cw/2-w.x*w.s),dpr*(ch/2-w.y*w.s));m();
  const ras=TILE&&bm!=='vek';
  if(ras){c.setTransform(dpr,0,0,dpr,0,0);tiles(c,w,bm);m()}else{c.fillStyle=cols.far;c.fill(BA.pland);c.fillStyle=cols.land;c.fill(V.all)}
  if(lay.topo){c.setTransform(dpr,0,0,dpr,0,0);relief(c,w);m()}
  if(lay.dens){c.globalAlpha=ras?.5:1;V.cp.forEach((p,i)=>{c.fillStyle=RAMP[i][+dark];c.fill(p)});c.globalAlpha=1}
  c.lineWidth=.6/w.s;c.strokeStyle=dark?'rgba(255,255,255,.09)':'rgba(60,50,20,.13)';if(w.s>22&&lay.dens)c.stroke(V.all);
  if(!ras){c.fillStyle=cols.sea;c.fill(BA.plake);if(lay.jalan){drawRoads(c,w,m);m()}}
  else if(bm==='sat'&&lay.jalan){c.globalAlpha=.55;drawRoads(c,w,m,1);c.globalAlpha=1;m()}
  {const f=w.s>14&&lay.jalan;c.setLineDash(f?[7/w.s,6/w.s]:[]);c.lineWidth=(f?1:1.3)/w.s;c.strokeStyle=ras&&bm==='sat'?'rgba(255,255,255,.45)':dark?`rgba(232,240,238,${f?.2:.35})`:`rgba(19,36,46,${f?.2:.36})`;c.stroke(BA.pkab);c.setLineDash([])}
  if(sel?.t==='desa'){c.lineWidth=3.5/w.s;c.strokeStyle=cols.acc;c.stroke(V[sel.id].path)}
  if(lay.rel){c.strokeStyle=cols.ink;c.lineWidth=2.6/w.s;c.stroke(BA.prel);c.strokeStyle=cols.panel;c.lineWidth=1.3/w.s;c.setLineDash([5/w.s,5/w.s]);c.stroke(BA.prel);c.setLineDash([])}
  c.setTransform(dpr,0,0,dpr,0,0);
  if(busOn())drawBus(c);
  for(const [n,a,o]of HILL){const p=toS(P(o,a));c.fillStyle=dark?'#8aa0a0':'#6f6a4d';c.beginPath();c.moveTo(p[0],p[1]-7);c.lineTo(p[0]+7,p[1]+5);c.lineTo(p[0]-7,p[1]+5);c.fill()}
  const ls=[...N.lines].sort((a,b)=>(H?H.has(a.id)-H.has(b.id):0)||(a.kind==='metro')-(b.kind==='metro'));
  for(const l of ls){const W0=lw(l),f=H&&!H.has(l.id);for(const s of l.g)for(const x of s){const p=offs(x.p.map(q=>toS(q)),x.o,W0+1.2);let vis=false;for(const q of p)if(q[0]>-60&&q[0]<cw+60&&q[1]>-60&&q[1]<ch+60){vis=true;break}if(vis||p.length<30)stroke(c,p,l,x.g,W0,f)}}
  // stasiun
  const s=w.s;for(const k of SK){const q=N.st[k],p=toS(q.p);if(p[0]<-20||p[0]>cw+20||p[1]<-20||p[1]>ch+20)continue;const x=q.ls.filter(i=>i!=='X1').length>1,metro=q.ls.every(i=>L[i].kind==='metro');
    if(s<9&&metro&&!x)continue;if(q.mn&&s<14&&!H)continue;const on=!H||q.ls.some(i=>H.has(i)),r=(x?1.35:1)*Math.max(2,Math.min(6,1+Math.sqrt(s)*.42));c.globalAlpha=on?1:.25;
    if(s<45){c.fillStyle=dark?'#e8f0ee':'#fff';c.strokeStyle=dark?'#0c1a22':x?'#13242e':L[q.ls[0]].c;c.lineWidth=x?2.2:1.8;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill();c.stroke();c.globalAlpha=1;continue}
    // satu lingkaran per jalur di lajurnya, diikat bingkai bila bisa pindah jalur atau bus
    const pt=[...q.ls].map(id=>{const l=L[id],i=l.st.indexOf(k),n=l.st.length-1;return{l,i,p:i<n?at(l,i,0):at(l,n-1,1)}});{const D=lw(pt[0].l)*1.12+4.2;let tight=false;for(const o of pt)for(const v of pt)if(o!==v&&Math.hypot(o.p[0]-v.p[0],o.p[1]-v.p[1])<D*.8)tight=true;
      if(tight){const A=pt[0].p[2],nx=-Math.sin(A),ny=Math.cos(A),cx=pt.reduce((m,o)=>m+o.p[0],0)/pt.length,cy=pt.reduce((m,o)=>m+o.p[1],0)/pt.length;pt.forEach(o=>o.t=(o.p[0]-cx)*nx+(o.p[1]-cy)*ny);pt.sort((o,v)=>o.t-v.t);pt.forEach((o,j)=>{const t=(j-(pt.length-1)/2)*D;o.p=[cx+nx*t,cy+ny*t,A]})}}
    const bh=busOn()&&s>=70&&sel?.t!=='bus'?(q.bh||[]).filter(h=>bs(B[h[0]])).map(h=>toB(B[h[0]].hs[h[1]])):[],al=[...pt.map(o=>o.p),...bh];
    if(al.length>1){let u=al[0],v=al[0],m=0;for(const e of al)for(const f of al){const d=Math.hypot(e[0]-f[0],e[1]-f[1]);if(d>m){m=d;u=e;v=f}}const R=lw(pt[0].l)*.62+4;c.lineCap='round';c.lineJoin='round';const ln=[u,...(al.length>2?al.filter(e=>e!==u&&e!==v).sort((e,f)=>Math.hypot(e[0]-u[0],e[1]-u[1])-Math.hypot(f[0]-u[0],f[1]-u[1])):[]),[v[0]+.01,v[1]]];
      c.strokeStyle=dark?'#9fb0b5':'#5f6d73';c.lineWidth=2*R+2.4;poly(c,ln);c.stroke();c.strokeStyle=dark?'#33454e':'#dfe4e4';c.lineWidth=2*R;poly(c,ln);c.stroke()}
    for(const o of pt){const w_=lw(o.l),R=w_*.56+1.1;c.fillStyle=dark?'#e8f0ee':'#fff';c.strokeStyle=o.l.id==='X1'?'#16202c':o.l.c;c.lineWidth=Math.max(1.6,w_*.17);c.beginPath();c.arc(o.p[0],o.p[1],R,0,7);c.fill();c.stroke();
      if(w_>=10){c.fillStyle='#13242e';c.textAlign='center';c.font=`800 ${(R*.78).toFixed(1)}px Overpass, sans-serif`;c.fillText(o.l.id,o.p[0],o.p[1]-R*.06);c.fillText(o.i+1,o.p[0],o.p[1]+R*.66);c.textAlign='left'}}
    for(const e of bh){c.fillStyle='#fff';c.strokeStyle='#13242e';c.lineWidth=1.3;c.beginPath();c.arc(e[0],e[1],Math.max(1.7,bw()*.47),0,7);c.fill();c.stroke()}
    q.lx=Math.max(...al.map(e=>e[0]))-p[0];c.globalAlpha=1}
  if(sel?.t==='st'){const p=toS(N.st[sel.id].p);c.strokeStyle=cols.acc;c.lineWidth=4;c.beginPath();c.arc(p[0],p[1],13,0,7);c.stroke();label(c,N.st[sel.id].n,p[0]+17,p[1]+5,{w:800,z:16,force:1})}
  if(lay.poi)for(const o of N.poi){const p=toS(P(o.ll[0],o.ll[1]));if(p[0]<0||p[0]>cw||p[1]<0||p[1]>ch)continue;c.fillStyle=o.t==='t'&&dark?'#fff':KC[o.t];c.strokeStyle=dark?'#0c1a22':'#fff';c.lineWidth=2;c.beginPath();c.rect(p[0]-5,p[1]-5,10,10);c.fill();c.stroke()}
  const pr=SK.map(k=>N.st[k]).map(q=>({q,r:(['yk','slo','smt'].includes(q.k)?100:0)+(H&&q.ls.some(i=>H.has(i))?50:0)+q.ls.length*4+(q.ls.some(i=>L[i].kind!=='metro')?6:0)})).sort((a,b)=>b.r-a.r);
  for(const {q,r}of pr){const p=toS(q.p);if(p[0]<-50||p[0]>cw||p[1]<0||p[1]>ch)continue;if(H&&!q.ls.some(i=>H.has(i)))continue;
    if(s<14&&r<10&&!H)continue;if(q.mn&&s<(H?14:26))continue;if(s<6&&r<14&&!H)continue;const big=r>=100;label(c,q.n,p[0]+9+(s>=45?Math.max(0,q.lx||0)+lw(L[q.ls[0]])*.4:0),p[1]+5,{w:big?800:q.ls.length>1?700:600,z:big?17:q.ls.length>1?14.5:13.5})}
  if(lay.poi)for(const o of N.poi){const p=toS(P(o.ll[0],o.ll[1]));label(c,o.n,p[0]+9,p[1]+5,{z:13,c:dark?'#cfe':KC[o.t]})}
  for(const [n,a,o]of HILL){const p=toS(P(o,a));label(c,n,p[0],p[1]+20,{a:'c',z:13.5,c:dark?'#a9bcbc':'#5c5638'})}
  busLabels(c);if(lay.jalan&&(!ras||bm==='sat'))roadNames(c);
  if(s<13)for(const k of BA.kab){const p=toS(P(k[2][0],k[2][1]));if(!/^Kota /.test(k[0]))label(c,k[0],p[0],p[1],{a:'c',z:13,w:400,c:cols.mut})}
  for(const [n,a,o]of[['Laut Jawa',-6.72,110.42],['Samudra Hindia',-8.16,110.22]]){const p=toS(P(o,a));label(c,n,p[0],p[1],{a:'c',z:16,w:600,c:dark?'#7fb0c0':'#2f7088',halo:cols.sea})}
}
const LD={tlog:'dr',terb:'r',jih:'r',ping:'ur',jant:'dr',disu:'r',smt:'up',yk:'dl',slo:'dr',tugu:'l',jomb:'l',lpn:'dr',dong:'dl',pws:'dl',gamp:'dl',mgw:'dr',sp5:'dr',gyms:'dr',smc:'dl',mkg:'up',bawn:'r',ungr:'l',abr:'dl',sk:'dr',pl:'up',krts:'up',jec:'r',paku:'dr',nol:'dr',ngam:'l',wrbj:'l',ptpl:'l',gdkw:'l',demi:'dl',conc:'ur',kent:'ur',monj:'up',upn:'r',ugm:'dr',glad:'r',gadi:'dr',tirt:'ur',mana:'dl',tipe:'dl',lwyn:'l',sriw:'l',stk:'r',kryu:'dn',blor:'dr',joha:'dr',gjmd:'l',cand:'l',jatg:'l',srdl:'l',bnym:'l',pdpy:'l',krdi:'dn',spk:'dn',mnyr:'dn',klpc:'dn',ngal:'dn',bsb:'l',brgn:'l',tgmd:'dn',bngk:'up',trid:'r',deng:'r',mulu:'r',kutu:'l',krwr:'l',slmn:'l',tmpl:'l',mntl:'l',boro:'l',mrty:'l',rjwm:'l',mgl:'l',scng:'r',jmbu:'r',bnyd:'l',byl:'l',umy:'l',kron:'l',kota:'dr',tegr:'dl',mali:'l',kata:'r',praw:'r',krap:'r',wojo:'dr',uns:'up',mojo:'up',tnms:'up',srg:'up',prpp:'up',kali:'up',unis:'up',gnk:'ur',ata:'dr',bbg:'ur',umbu:'r',ktgd:'r',tams:'r',smki:'up',rjwn:'up',sum:'r',tndg:'dl',jmbl:'l',bugn:'r',jrak:'l',krgn:'l',tmg:'l',prkn:'l',soc:'l',colo:'l',tntg:'dr',brgi:'r',dmk:'dr',syng:'dr',trgl:'dr',mang:'r',kdp:'r',nusu:'l',temas:'l',undp:'dn',keta:'l',jten:'dn',twmg:'dn',krpd:'dn',kra:'dn'};
function drawSch(c,w,H){
  c.fillStyle=cols.land;c.fillRect(0,0,cw,ch);
  const ls=[...N.lines].sort((a,b)=>(H?H.has(a.id)-H.has(b.id):0)||(a.kind==='metro')-(b.kind==='metro'));
  for(const l of ls){const f=H&&!H.has(l.id),a=[];l.sg.forEach((s,i)=>{const pts=s.map(q=>toS(q));let g=l.segs[i];g=g.reduce((m,x)=>x.p.length>m.p.length?x:m,g[0]).g;const z=a.at(-1);if(z&&z.g===g)z.p.push(...pts.slice(1));else a.push({g,p:pts})});a.forEach(x=>stroke(c,x.p,l,x.g,lw(l),f))}
  const u=w.s,z=Math.max(7,Math.min(20,u*.62)),show=u>8.2||H;
  for(const k of SK){const q=N.st[k],on=!H||q.ls.some(i=>H.has(i)),pp=q.sp.map(p=>toS(p));let ax=1e9,ay=1e9,bx1=-1e9,by=-1e9;for(const p of pp){ax=Math.min(ax,p[0]);bx1=Math.max(bx1,p[0]);ay=Math.min(ay,p[1]);by=Math.max(by,p[1])}
    if(bx1<-90||ax>cw+90||by<-90||ay>ch+90)continue;c.globalAlpha=on?1:.22;const x=q.ls.length>1,r=u*(x?.27:q.mn?.13:.2);
    c.strokeStyle=dark?'#e8f0ee':'#13242e';c.fillStyle=dark?'#17262e':'#fff';
    // penghubung antar jalur sejajar
    const far=pp.reduce((m,p)=>{for(const v of pp){const d=Math.hypot(p[0]-v[0],p[1]-v[1]);if(d>m.d)m={d,a:p,b:v}}return m},{d:0,a:pp[0],b:pp[0]});
    c.lineCap='round';c.lineWidth=2*r+Math.max(1.6,u*.12);poly(c,[far.a,[far.b[0]+.01,far.b[1]]]);c.stroke();c.strokeStyle=c.fillStyle;c.lineWidth=2*r;poly(c,[far.a,[far.b[0]+.01,far.b[1]]]);c.stroke();
    if(sel?.t==='st'&&sel.id===k){c.strokeStyle=cols.acc;c.lineWidth=4;c.beginPath();c.arc((ax+bx1)/2,(ay+by)/2,u*.7,0,7);c.stroke()}
    if(show&&on&&(!q.mn||u>(H?20:27))){const d=LD[k]||q.lab,g=r+u*.22,mx=(ax+bx1)/2,my=(ay+by)/2,o={z:q.mn?Math.min(12,u*.36):x?z*1.06:z,w:x?700:600,hw:u*.18,force:1};c.font=`${o.w} ${o.z}px Overpass, sans-serif`;const m=c.measureText(q.n).width;
      if(d==='up')label(c,q.n,mx+u*.1,ay-g,{...o,rot:-Math.PI/4});else if(d==='dn')label(c,q.n,mx+u*.15-m*.7071,by+g+u*.25+m*.7071,{...o,rot:-Math.PI/4});else if(d==='l')label(c,q.n,ax-g-m,my+z*.35,o);else if(d==='dr')label(c,q.n,bx1+g*.6,by+g+z*.65,o);else if(d==='dl')label(c,q.n,ax-g*.4-m,by+g+z*.65,o);else if(d==='ur')label(c,q.n,bx1+g*.6,ay-g*.6,o);else label(c,q.n,bx1+g,my+z*.35,o)}
    c.globalAlpha=1}
  if(!show)for(const [n,k]of[['Yogyakarta','yk'],['Solo','slo'],['Semarang','smt'],['Magelang','mgl'],['Salatiga','sltg'],['Kudus','kds'],['Purwodadi','pwdd'],['Sragen','sr'],['Wonogiri','wng'],['Wonosari','wnsr'],['Weleri','wlr'],['YIA','yia'],['Temanggung','tmg'],['Tawangmangu','twmg']]){const p=toS(N.st[k].g),b=['yk','slo','smt'].includes(k);label(c,n,p[0]+8,p[1]-9,{w:b?800:600,z:b?18:13.5,force:b})}
}
/* --- simulasi --- */
let sim=27000,run=true,spd=30,last=0;const DAY=86400,S0=18000,S1=82800;
function trains(){const out=[];for(const l of N.lines){const h=l.hw*60;for(const d of[0,1]){const e=Math.min(sim,S1),k1=Math.floor((e-S0)/h),k0=Math.max(0,Math.ceil((sim-l.T-S0)/h));for(let k=k0;k<=k1;k++){const a=sim-S0-k*h;if(a<0||a>l.T)continue;out.push({l:l.id,d,k,a})}}}return out}
function where(l,d,a){const t=d?l.T-a:a;let i=0;while(i<l.t.length-2&&l.t[i+1]<=t)i++;
  // di arah balik, waktu berhenti jatuh di ujung lain
  const t0=l.t[i]+(d?0:(i?l.dw:0)),t1=l.t[i+1]-(d&&i<l.t.length-2?l.dw:0);let f=Math.max(0,Math.min(1,(t-t0)/Math.max(1,t1-t0)));f=f<.5?2*f*f*.5+f*.5:1-(2*(1-f)*(1-f)*.5+(1-f)*.5);return{i,f}}
function at(l,i,f){
  const g=(diagram?l.sgc:l.gc)||(l[diagram?'sgc':'gc']=(diagram?l.sg.map(s=>[{p:s,ln:0}]):l.g).map(s=>{const p=[],o=[];s.forEach(x=>x.p.forEach((q,j)=>{if(j||!p.length){p.push(q);o.push(x.o?x.o[j]:x.ln)}}));const c=[0];for(let j=1;j<p.length;j++)c.push(c[j-1]+Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]));return{p,o,c}}));
  const s=g[i],D=f*s.c.at(-1);let j=1;while(j<s.c.length-1&&s.c[j]<D)j++;const a=s.p[j-1],b=s.p[j],r=(D-s.c[j-1])/((s.c[j]-s.c[j-1])||1),A=Math.atan2(b[1]-a[1],b[0]-a[0]),q=toS([a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r]),o=((s.o[j-1]||0)+((s.o[j]||0)-(s.o[j-1]||0))*r)*(lw(l)+1.2);return[q[0]-Math.sin(A)*o,q[1]+Math.cos(A)*o,A]}
let shown=[];
function drawBuses(c){const s=W().s,S=sel?.t==='bus'?sel.id:-1;if(!busOn()||(s<20&&S<0))return;const r=Math.max(2.4,Math.min(5,bw()*.95));B.forEach((b,i)=>{if(S>=0?i!==S:!bs(b))return;const h=b.hw*60;for(const d of b.loop?[0]:[0,1]){const e=Math.min(sim,S1),k0=Math.max(0,Math.ceil((sim-b.T-S0)/h)),k1=Math.floor((e-S0)/h);for(let k=k0;k<=k1;k++){const f=(sim-S0-k*h)/b.T;if(f<0||f>1)continue;const q=along(b,(d?1-f:f)*b.L),p=toB(q);if(p[0]<-9||p[0]>cw+9||p[1]<-9||p[1]>ch+9)continue;c.save();c.translate(p[0],p[1]);c.rotate(q[2]);c.fillStyle=bc(b);c.strokeStyle=dark?'#0c1a22':'#fff';c.lineWidth=1.3;c.beginPath();c.roundRect(-r*1.3,-r*.75,r*2.6,r*1.5,2);c.fill();c.stroke();c.restore()}}})}
function drawOver(){const c=ox;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,cw,ch);shown=[];drawBuses(c);const H=hot(),s=W().s,big=diagram?Math.max(3,s*.36):Math.max(2.3,Math.min(8,Math.sqrt(s)*.8));
  for(const t of trains()){const l=L[t.l];if(H&&!H.has(t.l))continue;if(!diagram&&!H&&s<9&&l.kind==='metro')continue;const w=where(l,t.d,t.a),p=at(l,w.i,w.f);const me=train&&train.l===t.l&&train.d===t.d&&train.k===t.k;
    if(p[0]<-20||p[0]>cw+20||p[1]<-20||p[1]>ch+20)continue;shown.push([p[0],p[1],t]);const r=me?big*1.5:big*(l.kind==='metro'?.85:1);
    c.save();c.translate(p[0],p[1]);c.rotate(p[2]);c.fillStyle=dark&&l.id==='X1'?'#f1f5f4':l.c;c.strokeStyle=me?cols.acc:(dark?'#0c1a22':'#fff');c.lineWidth=me?3:1.5;c.beginPath();c.roundRect(-r*1.7,-r*.85,r*3.4,r*1.7,r*.5);c.fill();c.stroke();c.restore()}
}
function follow(){if(!train)return;const l=L[train.l],a=sim-S0-train.k*l.hw*60;if(a<0||a>l.T){train=null;dirty=true;render();return}const w=where(l,train.d,a),p=at(l,w.i,w.f),v=W();v.x+=(p[0]-cw/2)/v.s*.12;v.y+=(p[1]-ch/2)/v.s*.12;dirty=true;const nx=l.st[train.d?w.i:w.i+1];if($('nx')&&$('nx').dataset.k!==nx){$('nx').dataset.k=nx;$('nx').textContent=N.st[nx].n}}
const hm=t=>{t=((t%DAY)+DAY)%DAY;return String(Math.floor(t/3600)).padStart(2,'0')+':'+String(Math.floor(t/60)%60).padStart(2,'0')};
/* saat menggeser, geser gambar terakhir dulu lalu gambar ulang */
let dv=null,cost=0,lastDraw=0,lastView='';
function paint(n){const v=W(),k=[v.x,v.y,v.s].join();const moving=k!==lastView;lastView=k;
  if(dv&&cost>18&&moving&&dv.d===diagram&&n-lastDraw<Math.max(220,cost*5)){const f=v.s/dv.s;base.style.transform=`translate(${(dv.x-v.x)*v.s+cw/2*(1-f)}px,${(dv.y-v.y)*v.s+ch/2*(1-f)}px) scale(${f})`;return}
  dirty=false;const t=performance.now();base.style.transform='';drawBase();cost=performance.now()-t;lastDraw=n;dv={x:v.x,y:v.y,s:v.s,d:diagram}}
function frame(n){const dt=Math.min(.1,(n-last)/1000);last=n;if(run){sim+=dt*spd;if(sim>S1+5400)sim=S0;$('time').value=hm(sim)}follow();if(dirty)paint(n);drawOver();requestAnimationFrame(frame)}
/* --- panel --- */
const bdg=l=>`<span class="bd" style="background:${l.c}">${l.id}</span>`,ends=l=>l.st[0]===l.st.at(-1)?'Melingkar lewat '+N.st[l.st[Math.floor(l.st.length/2)]].n:N.st[l.st[0]].n+' – '+N.st[l.st.at(-1)].n;
const back='<button class="back" data-a="back">← Kembali</button>';
const lrow=l=>`<button class="row" data-a="line" data-k="${l.id}">${bdg(l)}<div><b>${l.n}</b><span>${ends(l)}</span></div><em>${l.hw} mnt</em></button>`;
const strb=l=>{const t=Object.values(l.gs).reduce((a,b)=>a+b,0);return`<div class="bar">${Object.entries(l.gs).map(([k,v])=>`<i style="width:${v/t*100}%;background:${GC[k]}"></i>`).join('')}</div><div class="key">${Object.entries(l.gs).map(([k,v])=>`<span><i style="background:${GC[k]}"></i>${GN[k]} ${d1(v)} km</span>`).join('')}</div>`};
function pLines(){const g=[['jogja','Metro Jogja'],['solo','Metro Solo'],['semarang','Metro Semarang'],['regional','Kereta regional'],['ekspres','Ekspres']];
  return g.map(([k,t])=>`<h3>${t}</h3>`+N.lines.filter(l=>l.city===k).map(lrow).join('')).join('')+'<p><small>Angka di kanan: jarak antar kereta. Ketuk kereta di peta untuk mengikutinya.</small></p>'}
function prof(l){const[km,g,r]=l.pf,n=g.length,W_=330,H_=132,B_=112,lo=Math.min(...g,...r),hi=Math.max(...g,...r),sp=Math.max(40,hi-lo),x=i=>i/(n-1)*W_,y=v=>B_-(v-lo)/sp*(B_-16),f=v=>v.toFixed(1),step=km>80?20:km>25?10:5,tk=[];for(let k=0;k<=km-step*.35;k+=step)tk.push(k);
  return`<svg class="pf" viewBox="0 0 ${W_} ${H_}" role="img" aria-label="Profil tanah dan rel ${l.n}, dari ${nf(Math.min(...g))} sampai ${nf(Math.max(...g))} mdpl"><path d="M0 ${B_}${g.map((v,i)=>'L'+f(x(i))+' '+f(y(v))).join('')}L${W_} ${B_}Z" class="gr"/><path d="M${r.map((v,i)=>f(x(i))+' '+f(y(v))).join('L')}" fill="none" stroke="${dark&&l.id==='X1'?'#f1f5f4':l.c}" stroke-width="2" stroke-linejoin="round"/>${l.km.map((k,i)=>l.mj.includes(i)||l.kind!=='metro'?`<circle cx="${f(Math.max(2.5,Math.min(W_-2.5,k/l.km.at(-1)*W_)))}" cy="${f(y(r[Math.round(k/l.km.at(-1)*(n-1))]))}" r="2.4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.2"/>`:'').join('')}${tk.map(k=>`<text x="${f(k/km*W_)}" y="${H_-4}" ${k?'text-anchor="middle"':''}>${k}${k?'':' km'}</text>`).join('')}<text x="0" y="10">${nf(hi)} m</text></svg><p class="key"><span><i style="background:var(--gr)"></i>Tanah</span><span><i style="background:${l.c}"></i>Rel</span></p><p><small>Skala tegak diperbesar. Tikungan tersempit beradius sekitar ${nf(l.rmin)} m.</small></p>`}
const hb=h=>h>=4?`${h} m di atas tanah`:h<=-6?`${-h} m di bawah tanah`:'di permukaan';
function pLine(id){const l=L[id],secn=l.sec.map(([a,b,g,t])=>`<div class="sec"><b>${id==='X1'?'':GN[g]+': '}${N.st[a].n}${a===b?'':' – '+N.st[b].n}</b><p>${t}</p></div>`).join('');
  return back+`<h2>${bdg(l)} ${l.n}</h2><p>${l.why}</p><div class="fig"><div><b>${d1(l.km.at(-1))} km</b>${l.st.length-(l.st[0]===l.st.at(-1))} stasiun</div><div><b>${Math.round(l.T/60)} mnt</b>ujung ke ujung</div><div><b>${d1(l.mg[0])}%</b>tanjakan rel tertinggi, ${N.st[l.mg[1]].n}–${N.st[l.mg[2]].n}</div></div>
  <h3>Profil elevasi</h3>${prof(l)}<h3>Struktur</h3>${strb(l)}${secn}<p><small>Sekitar ${nf(l.p8)} orang tinggal dalam 800 m dari stasiun jalur ini, ${nf(l.p20)} dalam 2 km.</small></p><h3>Stasiun</h3><ol class="stops" style="--c:${l.c}">${l.st.map((k,i)=>{const s=N.st[k],o=s.ls.filter(x=>x!==id);return`<li><button data-a="st" data-k="${k}"><i style="border-color:${l.c}"></i><div>${s.n}${o.length?` <span>${o.join(', ')}</span>`:''}</div><span>${Math.round(l.t[i]/60)} mnt, ${s.e} m</span></button></li>`}).join('')}</ol>`}
const brow=(i)=>{const b=B[i];return`<button class="row" data-a="bus" data-k="${i}"><span class="bd" style="background:${b.w}">${esc(b.id)}</span><div><b>${esc(b.nyata||b.usul?b.r:b.n)}</b><span>${b.nyata?'Trans Jogja sekarang':b.usul?'Trans Jogja usulan':'Rancangan'}, ${d1(b.km)} km, ${b.st.length} halte</span></div><em>${b.hw} mnt</em></button>`};
const cmp=(t,x,y,u,m)=>`<div class="cmp"><b>${t}</b><div><i style="width:${x/m*76}%;background:#8b979c"></i><span>${nf1(x)}${u}</span></div><div><i style="width:${y/m*76}%;background:#17758c"></i><span>${nf1(y)}${u}</span></div></div>`,nf1=n=>n.toLocaleString('id-ID',{maximumFractionDigits:1});
function pBus(){const t=N.meta.tj,lm=bv==='lama';return`<h2>${lm?'Trans Jogja sekarang':'Trans Jogja yang dirapikan'}</h2><div class="seg"><button data-a="bv" data-k="baru" aria-pressed="${!lm}">Usulan</button><button data-a="bv" data-k="lama" aria-pressed="${lm}">Sekarang</button></div>`+
  (lm?`<p>${t.rute[0]} rute dengan total ${nf(t.km[0])} km sekali putar. Banyak yang melingkar satu arah dan bertumpuk di pusat kota: di dekat Kridosono, ${t.maks} rute lewat di titik yang sama. Karena rutenya panjang, bus baru datang kira-kira tiap ${t.hw[0]} menit.</p><h3>Rute sekarang dan penggantinya</h3>${B.map((b,i)=>b.lama?`<button class="row" data-a="bus" data-k="${i}"><span class="bd" style="background:${b.w}">${esc(b.id.slice(2))}</span><div><b>${esc(b.r)}</b><span>${b.ganti[1].length?'Diganti '+b.ganti[1].join(', '):'Tidak ada pengganti langsung'}, ${Math.round(b.ganti[0]*100)}% jalannya tetap dilewati</span></div><em>${d1(b.km)} km</em></button>`:'').join('')}`
  :`<p>${t.rute[1]} rute, dengan jumlah bus yang sama (${t.bus} beroperasi). Rutenya dibuat pendek dan bolak-balik di jalan yang sama, jadi bus datang tiap 10–15 menit, dan 20 menit ke Pakem.</p><h3>Dibanding sekarang</h3><p class="key"><span><i style="background:#8b979c"></i>Sekarang</span><span><i style="background:#17758c"></i>Usulan</span></p>${cmp('Rata-rata perjalanan tanpa metro',t.t[0],t.t[1],' mnt',60)}${cmp('Rata-rata perjalanan dengan metro',t.m[0],t.m[1],' mnt',60)}${cmp('Perjalanan yang selesai dalam 45 menit, tanpa metro',t.t[2],t.t[3],'%',100)}${cmp('Penduduk dalam 450 m dari halte',t.cov[0],t.cov[1],'%',100)}<p><small>Dihitung dari rumah ke 24 tujuan, termasuk jalan kaki, menunggu, dan pindah kendaraan. Tanpa metro, ${t.naik}% penduduk di wilayah layanannya jadi lebih cepat lebih dari 1 menit, dan ${nf1(t.turun)}% jadi lebih lambat lebih dari 5 menit.</small></p><h3>Rute usulan</h3>${B.map((b,i)=>b.usul?brow(i):'').join('')}`)+
  [['semarang','Semarang (rancangan)'],['solo','Solo (rancangan)']].map(([k,t])=>`<h3>${t}</h3>`+B.map((b,i)=>b.city===k?brow(i):'').join('')).join('')+`<p><small>Rute sekarang diambil dari OpenStreetMap, 25 Desember 2026. Jarak antarbusnya perkiraan dari 118 armada (sekitar 106 beroperasi) dan kecepatan 21 km/jam. Tidak ada data asal-tujuan penumpang, jadi permintaan diperkirakan dari jumlah penduduk dan daya tarik tujuan. Rute Semarang dan Solo tidak memperhitungkan BRT yang sudah ada di sana.</small></p>`}
function pB(i){const b=B[i];return back+`<h2><span class="bd" style="background:${b.w}">${esc(b.id)}</span> ${esc(b.n)}</h2><p>${esc(b.r)}</p><div class="fig"><div><b>${d1(b.km)} km</b>${b.loop?'sekali putar':'sekali jalan'}</div><div><b>${b.st.length}</b>halte</div><div><b>${Math.round(b.T/60)} mnt</b>waktu tempuh</div></div>${b.near.length?`<h3>Transit ke rel</h3>`+b.near.map(k=>`<button class="row" data-a="st" data-k="${k}">${bdg(L[N.st[k].ls[0]])}<div><b>${N.st[k].n}</b><span>${N.st[k].ls.join(', ')}</span></div></button>`).join(''):''}<h3>Halte</h3><ol class="stops" style="--c:${b.w}">${b.st.map(s=>`<li><button data-a="hal" data-k="${s[1]}"><i style="border-color:${b.w}"></i><div>${esc(s[0])}</div><span>${Math.round(s[1]*b.T/60)} mnt</span></button></li>`).join('')}</ol>`}
function pSt(k){const s=N.st[k],v=V[s.d],kc=BA.kec[v[1]],dep=[];
  for(const id of s.ls){const l=L[id],i=l.st.indexOf(k),h=l.hw*60;for(const d of[0,1]){const end=l.st[d?0:l.st.length-1];if(end===k&&l.st[0]!==l.st.at(-1))continue;const loop=l.st[0]===l.st.at(-1);const of=d?l.T-l.t[i]:l.t[i];let n=Math.max(0,Math.ceil((sim-S0-of)/h)),t=S0+n*h+of;if(S0+n*h<=S1)dep.push({l,to:loop?(d?'berlawanan jarum jam':'searah jarum jam'):N.st[end].n,t})}}
  const near=N.poi.filter(p=>p.s===k),g=stG(k);
  return back+`<h2>${s.n}</h2><p class="mut">${esc(v[0])}, ${esc(kc[0])}, ${esc(BA.kab[kc[1]][0])}</p><div class="key">${s.ls.map(i=>`<button data-a="line" data-k="${i}">${bdg(L[i])}</button>`).join('')}</div>
  <div class="fig"><div><b>${s.e} m</b>elevasi tanah dpl</div><div><b>${nf(v.den)}</b>jiwa/km² di kelurahan ini</div><div><b>${nf(s.p8)}</b>penduduk dalam 800 m</div></div>
  <p>${g}</p><h3>Keberangkatan berikutnya</h3>${dep.sort((a,b)=>a.t-b.t).map(d=>`<div class="row">${bdg(d.l)}<div><b>${d.to}</b></div><em>${hm(d.t)}</em></div>`).join('')||'<p>Layanan selesai untuk hari ini. Mulai lagi pukul 05.00.</p>'}
  ${(x=>x.length?'<h3>Bus dalam 300 m</h3>'+x.join(''):'')(B.map((b,i)=>bs(b)&&b.near.includes(k)?brow(i):'').filter(Boolean))}
  ${near.length?`<h3>Tujuan terdekat</h3>`+near.map(p=>`<div class="row" style="grid-template-columns:14px minmax(0,1fr) auto"><i style="width:12px;height:12px;background:${KC[p.t]}"></i><div><b>${p.n}</b><span>${KN[p.t]}</span></div><em>${d1(p.d)} km</em></div>`).join(''):''}<p><small>${nf(s.p20)} orang tinggal dalam 2 km. Jarak dihitung garis lurus.</small></p>`}
function stG(k){return N.st[k].ls.filter(i=>i!=='X1').map(id=>{const l=L[id],i=l.st.indexOf(k);const z=l.sec.findLast(([a])=>l.st.indexOf(a)<=i&&!l.sec.some(([p,q])=>l.st.indexOf(p)<=i&&i<=(p===q&&l.st[0]===l.st.at(-1)?1e3:l.st.indexOf(q))))||l.sec.find(([a,b])=>{const x=l.st.indexOf(a),y=a===b&&l.st[0]===l.st.at(-1)?l.st.length-1:l.st.indexOf(b);return i>=x&&i<=y});return z?`<b>${GN[z[2]]}</b> (${id}), rel ${hb(l.h[i])}. ${z[3]}`:''}).filter(Boolean).join('</p><p>')}
function pDes(i){const v=V[i],kc=BA.kec[v[1]],s=N.st[v[4]];return back+`<h2>${esc(v[0])}</h2><p class="mut">${esc(kc[0])}, ${esc(BA.kab[kc[1]][0])}</p><div class="fig"><div><b>${nf(v.den)}</b>jiwa/km²</div><div><b>${nf(v[2])}</b>penduduk, 2020</div><div><b>${v[3].toLocaleString('id-ID')} km²</b>luas</div></div><h3>Stasiun terdekat</h3><button class="row" data-a="st" data-k="${v[4]}">${bdg(L[s.ls[0]])}<div><b>${s.n}</b><span>dari titik tengah kelurahan</span></div><em>${d1(v[5])} km</em></button>`}
function pDen(){const top=V.map((v,i)=>[i,v.den]).sort((a,b)=>b[1]-a[1]).slice(0,12),kb=[...N.kab].sort((a,b)=>b.c20-a.c20);
  return`<h2>Penduduk paling padat ada di tiga kota inti</h2><p>Data Dukcapil semester I 2020 untuk ${nf(N.meta.ndes)} desa dan kelurahan, total ${d1(N.meta.tot/1e6)} juta jiwa. Ketuk peta untuk melihat angka satu kelurahan.</p>
  <h3>Kelurahan terpadat</h3>${top.map(([i,d])=>{const v=V[i];return`<button class="row" data-a="desa" data-k="${i}" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(v[0])}</b><span>${esc(BA.kab[BA.kec[v[1]][1]][0])}, stasiun terdekat ${d1(v[5])} km</span></div><em>${nf(d)}</em></button>`}).join('')}
  <h3>Penduduk yang terjangkau per daerah</h3><p class="key"><span><i style="background:light-dark(#13242e,#d5e6e4)"></i>800 m</span><span><i style="background:light-dark(#8fc3d3,#356578)"></i>2 km</span></p>${kb.map(k=>`<button class="dist" data-a="kab" data-k="${k.n}"><b>${k.n}</b><div><i style="width:${k.c20*100}%"></i><i style="width:${k.c8*100}%"></i></div><span>${Math.round(k.c20*100)}%</span></button>`).join('')}<p><small>Angka di kanan: bagian penduduk dalam 2 km dari stasiun. Penduduk dianggap tersebar merata di dalam tiap kelurahan, jadi ini perkiraan.</small></p>`}
function pWhy(){const m=N.meta,p=m.ph,a=[['L',p.baru_L],['B',p.baru_B],['T',p.baru_T],['P',p.baru_P]],t=m.km;
  return`<h2>${nf(m.km)} km rel, hampir sepertiganya sudah ada</h2><div class="fig"><div><b>${m.nst}</b>stasiun</div><div><b>${Math.round(m.c20*100)}%</b>penduduk dalam 2 km (${d1(m.p20/1e6)} juta)</div><div><b>${Math.round(m.c8*100)}%</b>dalam 800 m (${d1(m.p8/1e6)} juta)</div></div>
  <div class="bar"><i style="width:${p.ada_P/t*100}%;background:#8b979c"></i>${a.map(([k,v])=>`<i style="width:${v/t*100}%;background:${GC[k]}"></i>`).join('')}</div><div class="key"><span><i style="background:#8b979c"></i>Rel lama ditingkatkan ${nf(p.ada_P)} km</span>${a.map(([k,v])=>`<span><i style="background:${GC[k]}"></i>${GN[k]} baru ${nf(v)} km</span>`).join('')}</div>
  <h3>Cara jalurnya dipilih</h3><p>Pertama, kelurahan dipetakan menurut kepadatan. Jalur metro ditarik lewat kelurahan terpadat, kampus, rumah sakit, dan pusat bisnis. Setelah itu dicek kelurahan mana yang masih di atas 10.000 jiwa/km² tetapi jauh dari stasiun. Hasilnya, jalur J5 dan G5 serta Stasiun Kutowinangun dan Rejowinangun ditambahkan. Sekarang hanya Banyuanyar di Solo, dari semua kelurahan sepadat itu, yang titik tengahnya lebih dari 1,25 km dari stasiun; kawasan itu dilayani bus BS2.</p><p>Metro berhenti tiap 0,8–1,6 km. Sekitar 88% trase metro ada di bawah atau di atas jalan utama. Sisanya terowongan di kampung padat yang tidak punya jalan besar, atau di tebing seperti Tembalang. Sudut jalan yang terlalu tajam dipotong supaya radius tikungannya minimal sekitar 170 m.</p><h3>Menyesuaikan dengan medan</h3><p>Ketinggian tanah dibaca tiap 150 m. Untuk jalur regional baru, komputer mencari trase dengan tanjakan, jembatan, dan terowongan paling sedikit. Terowongan pegunungan turun dari 79 menjadi ${nf(p.baru_T)} km, dan jalur Merbabu lewat Salatiga tidak lagi butuh terowongan. Gantinya, trase baru lebih banyak berkelok menyusuri lereng.</p>
  <h3>Bus pengumpan</h3><p>${m.nbus} rute sepanjang ${nf(m.kmbus)} km dengan ${nf(m.nhalte)} halte. Dengan bus (400 m dari halte), penduduk yang terjangkau naik dari ${d1(m.p8/1e6)} menjadi ${d1(m.pb/1e6)} juta jiwa.</p><h3>Layang, bawah tanah, atau permukaan</h3>
  <div class="sec"><b>Bawah tanah</b><p>Di pusat kota yang padat, jalannya sempit, atau ada kawasan cagar budaya.</p></div><div class="sec"><b>Layang</b><p>Di atas jalan lebar, di tanah yang mudah banjir atau turun, dan di tanah rawan likuefaksi.</p></div><div class="sec"><b>Permukaan</b><p>Di koridor rel yang sudah ada dan lahan terbuka.</p></div><div class="sec"><b>Terowongan pegunungan</b><p>Saat tanah naik lebih curam dari batas nyaman kereta: 4% untuk metro dan 3% untuk regional. Jalur Tembalang dan Lawu dikecualikan, dengan kereta khusus sampai 6%.</p></div>
  <h3>Yang membatasi desain</h3>
  <div class="sec"><b>Tanah turun di Semarang utara</b><p>Penelitian Undip mencatat penurunan 8–15 cm per tahun di Genuk. Karena itu jalur Pesisir layang seluruhnya.</p></div><div class="sec"><b>Sumbu Filosofi Yogyakarta</b><p>Poros Tugu–Keraton–Panggung Krapyak berstatus warisan dunia UNESCO sejak September 2023. Jalur Sumbu digeser ke timur poros itu.</p></div><div class="sec"><b>Sesar Opak</b><p>Zona sampai 6 km dari sesar mengalami likuefaksi pada gempa 2006. Karena itu selatan ring road memakai struktur layang, dan letak mulut terowongan Patuk harus menunggu survei sesar.</p></div><div class="sec"><b>Rencana yang sudah ada</b><p>KAI menyiapkan reaktivasi Kedungjati–Tuntang sekitar 30 km. Jalur Willem I mengikuti rencana itu dan meneruskannya ke Ambarawa.</p></div>
  <h3>Batas ketelitian</h3><p>Rute baru adalah garis konsep, belum memperhitungkan bidang tanah atau hasil uji tanah. ${TILE?'Peta polos hanya punya jalan kecil untuk Semarang, Solo, dan pusat Jogja; peta OpenStreetMap lengkap untuk semua daerah.':'Jalan kecil di sini hanya lengkap untuk Semarang, Solo, dan pusat Jogja; di luar itu hanya jalan besar yang disederhanakan.'} Model ketinggian berjarak 150 m, jadi tebing dan sungai kecil bisa terlewat. Penduduk 2020 lebih lama dari kondisi sekarang. Waktu tempuh memakai kecepatan maksimum 80 km/jam untuk metro, sampai 140 km/jam untuk regional, dan 180 km/jam untuk ekspres, dikurangi di tanjakan dan tikungan.</p>
  <h3>Sumber</h3><ul class="src"><li><a href="https://github.com/Alf-Anas/batas-administrasi-indonesia">Batas desa dan penduduk, Kemendagri semester I 2020</a></li><li><a href="https://github.com/ModaHub-PetakPeta/indonesia-train-gtfs">Rel dan stasiun aktif, ModaHub dan OpenStreetMap (ODbL)</a></li><li><a href="https://github.com/zakusworo/Jogjarama">Rute Trans Jogja dan jalan Yogyakarta</a>, <a href="https://github.com/ernestpr21-beep/peta-semarang">jalan Semarang</a>, <a href="https://github.com/gardasvara/Green-VRPTW-Heterogeneous-OSM">jalan Solo</a>, semuanya dari OpenStreetMap (ODbL)</li><li><a href="https://www.naturalearthdata.com/">Jalan besar luar kota, Natural Earth</a></li><li><a href="https://registry.opendata.aws/terrain-tiles/">Ketinggian, Terrain Tiles (Mapzen, antara lain dari SRTM NASA)</a>, dicek dengan <a href="https://open-meteo.com/en/docs/elevation-api">Copernicus DEM lewat Open-Meteo</a></li><li><a href="https://github.com/redoti/Indonesia-Tourism-Destination">Koordinat objek wisata</a>, sebagian titik lain ditaruh manual</li><li><a href="https://ejournal.undip.ac.id/index.php/ijms/article/view/1622">Penurunan tanah pesisir Semarang, Undip</a></li><li><a href="https://bengkulu.antaranews.com/berita/309576/unesco-tetapkan-sumbu-filosofi-yogyakarta-jadi-warisan-budaya-dunia">Penetapan Sumbu Filosofi, Antara</a></li><li><a href="https://etd.repository.ugm.ac.id/penelitian/detail/256499">Likuefaksi sekitar Sesar Opak, UGM</a></li><li><a href="https://rri.co.id/cirebon/sudut-pandang/2367844/manfaat-reaktivasi-jalur-ka-kedungjati-tuntang-untuk-ekonomi-jateng">Reaktivasi Kedungjati–Tuntang, RRI</a></li></ul><p><small>Terinspirasi <a href="https://balitransit.sena.dev/">Bali Transit</a>. Bukan rencana resmi pemerintah atau KAI.</small></p>`}
function pTrain(){const l=L[train.l],w=where(l,train.d,sim-S0-train.k*l.hw*60),nx=l.st[train.d?w.i:w.i+1];return back+`<h2>${bdg(l)} ${l.n}</h2><p>Menuju ${N.st[l.st[train.d?0:l.st.length-1]].n}</p><div class="fig" style="grid-template-columns:1fr"><div>Berhenti berikutnya<b id="nx" data-k="${nx}">${N.st[nx].n}</b></div></div><p class="mut">Peta mengikuti kereta ini. Geser peta untuk berhenti mengikuti.</p><button class="back" data-a="line" data-k="${l.id}">Buka detail jalur</button>`}
function pFind(q){q=q.toLowerCase();const a=N.lines.filter(l=>(l.n+' '+l.id).toLowerCase().includes(q)).map(lrow),b=SK.filter(k=>N.st[k].n.toLowerCase().includes(q)).slice(0,12).map(k=>{const s=N.st[k];return`<button class="row" data-a="st" data-k="${k}">${bdg(L[s.ls[0]])}<div><b>${s.n}</b><span>Stasiun, ${s.ls.join(', ')}</span></div></button>`}),c=[];
  for(let i=0;i<V.length&&c.length<25;i++)if(V[i][0].toLowerCase().includes(q)){const v=V[i],k=BA.kec[v[1]];c.push(`<button class="row" data-a="desa" data-k="${i}" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(v[0])}</b><span>${esc(k[0])}, ${esc(BA.kab[k[1]][0])}</span></div><em>${nf(v.den)}/km²</em></button>`)}
  const bs=B.map((b,i)=>(b.id+' '+b.n+' '+b.r).toLowerCase().includes(q)?brow(i):'').filter(Boolean).slice(0,10);const o=N.poi.filter(p=>p.n.toLowerCase().includes(q)).map(p=>`<button class="row" data-a="st" data-k="${p.s}" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${p.n}</b><span>turun di ${N.st[p.s].n}</span></div><em>${d1(p.d)} km</em></button>`);
  const S=(t,x)=>x.length?`<h3>${t}</h3>${x.join('')}`:'';return S('Jalur',a)+S('Stasiun',b)+S('Bus',bs)+S('Tempat',o)+S('Desa dan kelurahan',c)||'<p>Tidak ada yang cocok. Coba ejaan lain atau nama kecamatannya.</p>'}
function render(){const q=$('q').value.trim();$('body').innerHTML=q.length>1?pFind(q):train?pTrain():sel?.t==='line'?pLine(sel.id):sel?.t==='st'?pSt(sel.id):sel?.t==='bus'?pB(sel.id):sel?.t==='desa'?pDes(sel.id):tab==='jalur'?pLines():tab==='bus'?pBus():tab==='padat'?pDen():pWhy();$('body').scrollTop=0;document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===tab));dirty=true}
/* --- navigasi --- */
function fit(pts,pad=50){const v=W();let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of pts){a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}v.s=Math.min((cw-2*pad)/(c-a||1),(ch-2*pad-60)/(d-b||1),diagram?34:90);v.x=(a+c)/2;v.y=(b+d)/2-26/v.s;dirty=true}
const spos=k=>diagram?N.st[k].g:N.st[k].p;
function region(r){if(r==='all')return fit(SK.map(spos),diagram?70:26);fit(N.lines.filter(l=>l.city===r).flatMap(l=>l.st).filter(k=>!['part','kret','skh'].includes(k)).map(spos),46)}
function go(k){const v=W(),p=spos(k);v.x=p[0];v.y=p[1];v.s=Math.max(v.s,diagram?20:45);dirty=true}
function pick(a,k){$('q').value='';train=null;if(a==='back'){sel=null}else if(a==='line'){sel={t:'line',id:k};fit(L[k].st.map(spos),70)}else if(a==='st'){sel={t:'st',id:k};go(k)}
  else if(a==='bv'){bv=k;if(!diagram&&W().s<20)region('jogja')}
  else if(a==='bus'){bv=B[k].lama?'lama':B[k].usul?'baru':bv;sel={t:'bus',id:+k};if(diagram)mode(false);fit(B[k].q,60)}else if(a==='hal'){const p=along(B[sel.id],k*B[sel.id].L);vw.geo.x=p[0];vw.geo.y=p[1];vw.geo.s=Math.max(vw.geo.s,60);dirty=true;return}
  else if(a==='desa'){sel={t:'desa',id:+k};if(diagram)mode(false);const v=V[k];let x=0,y=0,n=0,sx=0,sy=0;const r=v[6][0];for(let i=0;i<r.length;i+=2){x+=r[i];y+=r[i+1];sx+=x;sy+=y;n++}const p=P(sx/n/1e4,sy/n/1e4);vw.geo.x=p[0];vw.geo.y=p[1];vw.geo.s=Math.max(vw.geo.s,30)}
  else if(a==='kab'){if(diagram)mode(false);const kb=BA.kab.find(q=>q[0]===k),pt=[];kb[1].forEach(r=>{let x=0,y=0;for(let i=0;i<r.length;i+=2){x+=r[i];y+=r[i+1];pt.push(P(x/1e4,y/1e4))}});fit(pt);dirty=true;return}render()}
$('body').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)pick(b.dataset.a,b.dataset.k)});
$('tabs').addEventListener('click',e=>{if(e.target.dataset.t){tab=e.target.dataset.t;if(tab==='padat'&&!lay.dens){lay.dens=true;autoD=true}else if(tab!=='padat'&&autoD){lay.dens=false;autoD=false}layUI();sel=null;train=null;$('q').value='';render()}});
$('q').addEventListener('input',render);
function mode(d){diagram=d;$('bd').setAttribute('aria-pressed',d);$('bl').disabled=false;dirty=true;layUI()}
$('bd').onclick=()=>{mode(!diagram);if(sel?.t==='desa'||sel?.t==='bus'){sel=null;render()}if(sel?.t==='line')fit(L[sel.id].st.map(spos),70);else if(sel?.t==='st')go(sel.id);else region('all')};
$('top').addEventListener('click',e=>{if(e.target.dataset.v){if(sel||train){sel=null;train=null;render()}region(e.target.dataset.v)}});
function credit(){$('cr').textContent=(TILE&&bm!=='vek'?TS[bm].c:'Jalan, rel, bus © kontributor OpenStreetMap (ODbL)')}
function layUI(){const t=[['jalan','Jalan'],['bus','Rute bus'],['topo','Topografi'],['dens','Kepadatan penduduk'],['rel','Rel yang aktif sekarang'],['poi','Wisata, bisnis, kampus, RS'],['str','Tipe struktur pada garis']];
  $('lay').innerHTML=(diagram?'':TILE?`<b>Peta dasar</b>${[...(location.protocol==='file:'?[]:[['osm','OpenStreetMap']]),['sat','Satelit'],['st','Peta jalan (Esri)'],['vek','Peta polos']].map(([k,n])=>`<label><input type="radio" name="bm" id="bm-${k}" value="${k}" ${bm===k?'checked':''}>${n}</label>`).join('')}`:'')+t.filter(x=>(!diagram||x[0]==='str')&&!(x[0]==='jalan'&&TILE&&(bm==='st'||bm==='osm'))).map(([k,n])=>`<label><input type="checkbox" id="ly-${k}" data-l="${k}" ${lay[k]?'checked':''}>${n}</label>`).join('')+`<div id="lg">${lay.str?['P','B','T'].map(g=>`<div><svg width="40" height="10"><path d="M2 5H38" stroke="#1d7a4c" stroke-width="7"/>${g==='B'?'<path d="M2 5H38" stroke="#fff" stroke-width="3"/>':g==='T'?'<path d="M2 5H38" stroke="#fff" stroke-width="3" stroke-dasharray="7 5"/>':''}</svg>${g==='P'?'Layang atau permukaan':GN[g]}</div>`).join(''):''}${lay.topo&&!diagram?`<b>Ketinggian</b><div class="tp"><i></i><span>0</span><span>400</span><span>1.500</span><span>3.300 m</span></div>`:''}${lay.dens&&!diagram?`<b>Jiwa per km²</b>${RAMP.map((r,i)=>`<div><svg width="40" height="12"><rect width="38" height="12" fill="${r[+dark]}" stroke="#8886"/></svg>${i===0?'< 500':i===6?'> 15.000':nf(BR[i-1])+'–'+nf(BR[i])}</div>`).join('')}`:''}${lay.poi&&!diagram?Object.keys(KN).map(k=>`<div><svg width="40" height="12"><rect x="14" width="11" height="11" fill="${KC[k]}"/></svg>${KN[k]}</div>`).join(''):''}</div>`}
$('bl').onclick=()=>{const h=$('lay').hidden;$('lay').hidden=!h;$('bl').setAttribute('aria-pressed',h);layUI()};
$('lay').addEventListener('change',e=>{const t=e.target;if(t.name==='bm')bm=t.value;else{lay[t.dataset.l]=t.checked;if(t.dataset.l==='dens')autoD=false}dirty=true;credit();layUI()});
$('play').onclick=()=>{run=!run;$('play').textContent=run?'Jeda':'Jalan';$('play').setAttribute('aria-label',run?'Jeda simulasi':'Jalankan simulasi')};$('spd').onchange=e=>spd=+e.target.value;
function zoom(f,x=cw/2,y=ch/2){const v=W(),lo=diagram?3:2.5,hi=diagram?90:640,n=Math.max(lo,Math.min(hi,v.s*f));f=n/v.s;v.x+=(x-cw/2)*(1-1/f)/v.s;v.y+=(y-ch/2)*(1-1/f)/v.s;v.s=n;dirty=true}
$('zi').onclick=()=>zoom(1.6);$('zo').onclick=()=>zoom(1/1.6);
over.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0018)),e.offsetX,e.offsetY)},{passive:false});
over.addEventListener('keydown',e=>{const v=W(),d=60/v.s,k={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]}[e.key];if(k){v.x+=k[0];v.y+=k[1];dirty=true;e.preventDefault()}else if(e.key==='+'||e.key==='=')zoom(1.4);else if(e.key==='-')zoom(1/1.4)});
const ptr=new Map;let moved=0,pd=0;
over.addEventListener('pointerdown',e=>{over.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.offsetX,e.offsetY]);if(ptr.size===1)moved=0;pd=0});
over.addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o)return;const n=[e.offsetX,e.offsetY],v=W();
  if(ptr.size===1){moved+=Math.abs(n[0]-o[0])+Math.abs(n[1]-o[1]);if(moved>5){if(train){sel={t:'line',id:train.l};train=null;render()}v.x-=(n[0]-o[0])/v.s;v.y-=(n[1]-o[1])/v.s;dirty=true}ptr.set(e.pointerId,n)}
  else{ptr.set(e.pointerId,n);moved=99;const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoom(d/pd,(a[0]+b[0])/2,(a[1]+b[1])/2);pd=d}});
const up=e=>{if(ptr.delete(e.pointerId)&&e.type==='pointerup'&&moved<=5&&!ptr.size)tap(e.offsetX,e.offsetY)};over.addEventListener('pointerup',up);over.addEventListener('pointercancel',up);
function tap(x,y){const nr=(a,f)=>{let m=null,d=15;for(const q of a){const p=f(q),z=Math.hypot(p[0]-x,p[1]-y);if(z<d){d=z;m=q}}return m&&{m,d}};
  const s=nr(SK.filter(k=>diagram||W().s>=9||N.st[k].ls.some(i=>L[i].kind!=='metro')),k=>toS(diagram?N.st[k].sp[0]:N.st[k].p)),t=nr(shown,q=>q);
  if(t&&(!s||t.d<s.d-3)){train={...t.m[2]};sel=null;$('q').value='';if(W().s<14)W().s=14;return render()}
  if(s){train=null;sel={t:'st',id:s.m};$('q').value='';return render()}
  if(diagram){if(sel){sel=null;render()}return}
  if(busOn()){let bi=-1,bd=7;B.forEach((b,i)=>{if(!bs(b))return;const Q=b.scr||b.q.map(q=>toS(q));let a=Q[0];for(let j=1;j<Q.length;j++){const z=Q[j],dx=z[0]-a[0],dy=z[1]-a[1],f=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1))),d=Math.hypot(a[0]+dx*f-x,a[1]+dy*f-y);if(d<bd){bd=d;bi=i}a=z}});if(bi>=0){train=null;sel={t:'bus',id:bi};$('q').value='';return render()}}
  const w=W(),px=w.x+(x-cw/2)/w.s,py=w.y+(y-ch/2)/w.s;bx.setTransform(1,0,0,1,0,0);const i=V.findIndex(v=>bx.isPointInPath(v.path,px,py));train=null;sel=i<0?null:{t:'desa',id:i};$('q').value='';render()}
const ro=new ResizeObserver(()=>{const r=$('view').getBoundingClientRect(),first=cw===1;cw=r.width;ch=r.height;dpr=Math.min(2,devicePixelRatio||1);for(const c of[base,over]){c.width=cw*dpr;c.height=ch*dpr}dirty=true;if(first&&N)region('all')});
const mo=new MutationObserver(()=>{theme();layUI()});mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{theme();layUI()});
(async()=>{try{[N,V,BA,B]=await Promise.all([get('net.json'),get('desa.json'),get('base.json'),get('bus.json')])}catch(e){$('load').textContent='Data peta gagal dimuat. Muat ulang halaman ini.';console.error(e);return}
  prep();theme();const f=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date).split(':').map(Number),t=f[0]*3600+f[1]*60+f[2];sim=t>S0+3600&&t<S1?t:27000;$('time').value=hm(sim);
  render();ro.observe($('view'));layUI();credit();$('load').remove();Promise.all([get('jalan.json'),get('jalan_nama.json')]).then(([j,n])=>{RN=n;prepRoads(j)}).catch(e=>{console.error(e);$('cr').textContent='Lapisan jalan gagal dimuat. Muat ulang halaman ini.'});document.fonts?.ready.then(()=>dirty=true);requestAnimationFrame(n=>{last=n;region('all');frame(n)});
  window.JT={lay,get B(){return B},setBm:v=>{bm=v;dirty=true;credit()},roads:()=>!!RD,fit,region,mode,pick,vw,N,L,trains,set:o=>{if(o.sim)sim=o.sim;dirty=true}}})();
}
