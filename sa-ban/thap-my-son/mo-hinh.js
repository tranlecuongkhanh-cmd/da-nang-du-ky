import * as T from './lib/three.module.min.js';
const $=i=>document.getElementById(i), CT=window.CONG_TRINH, P=(d,b,c)=>new T.Vector3(d,c,-b); // (đông, bắc, cao) -> trục của three
const giam=matchMedia('(prefers-reduced-motion:reduce)').matches;
let chon=-1, ve=()=>{};

/* ---------- bảng nội dung (chạy được cả khi máy không có WebGL) */
function hien(i){
  const m=i<0?window.MO_DAU:CT[i];
  const NG=window.NGUON, dung=i<0?Object.keys(NG):[...new Set(m.chu.join('').match(/\[\d\]/g))].map(x=>x[1]).sort();
  const so=t=>t.replace(/\[(\d)\]/g,(_,n)=>`<sup><a href="${NG[n][2]}" aria-label="Nguồn ${n}: ${NG[n][0]}">${n}</a></sup>`);
  const nguon=dung.length?`<div class="nguon"><b>Nguồn</b>${dung.map(n=>`<p><span>${n}</span><span><a href="${NG[n][2]}">${NG[n][0]}</a> (${NG[n][1]})</span></p>`).join('')}<p class="chua">Câu không có số là quan sát từ ảnh hoặc lời giải thích thêm, chưa có nguồn xác nhận.</p></div>`:'';
  $('noi').innerHTML=`<p class="vai">${m.vai}</p><h2>${m.ten}</h2>${m.chu.map(c=>`<p>${so(c)}</p>`).join('')}${m.ma==='C1'?'<button type="button" class="vaothap">Vào tháp soi đèn</button>':''}<div class="soi"><b>Quan sát thử</b>${m.soi}</div>${nguon}${i<0?window.CACH_DUNG:''}`;
  $('noi').scrollTop=0; $('truoc').hidden=i<0;
  $('sau').textContent=i<0?'Bắt đầu đi theo lối vào':i<CT.length-1?`Tiếp theo: ${CT[i+1].ten}`:'Về toàn cảnh';
  document.querySelectorAll('#ghim button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
}
function toi(i){ chon=i; hien(i); ve(i); }
$('sau').onclick=()=>toi(chon<CT.length-1?chon+1:-1);
$('truoc').onclick=()=>toi(chon-1);
hien(-1);

/* ---------- tải và giải nén */
async function tai(u,tong,f){
  const r=await fetch(u); if(!r.ok) throw Error(u+' '+r.status);
  if(!r.body) return r.text();
  const d=r.body.getReader(), k=[]; let n=0;
  for(;;){const{done,value}=await d.read(); if(done)break; k.push(value); n+=value.length; f(Math.min(1,n/tong));}
  return new Blob(k).text();
}
function moKhoi(o,b){ // hiệu số -> đỉnh, chỉ số
  let p=o.at; const n=o.v, m=o.i, h=new Int16Array(b.slice(p,p+n*6)); p+=n*6;
  const a=new Uint8Array(b,p,n*2); p+=n*2; const c=new Uint8Array(b,p,m*4);
  const v=new Float32Array(n*3), t=new Float32Array(n*2), x=new Uint32Array(m); let e=0,y=0,z=0,s=0;
  for(let i=0;i<n;i++){ e+=h[i]; y+=h[n+i]; z+=h[2*n+i]; v[3*i]=e/500; v[3*i+1]=z/500; v[3*i+2]=-y/500; t[2*i]=a[i]; t[2*i+1]=a[n+i]/255; }
  for(let i=0;i<m;i++){ s=(s+(c[i]|c[m+i]<<8|c[2*m+i]<<16|c[3*m+i]<<24))|0; x[i]=s; }
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(v,3)); g.setAttribute('kieu',new T.BufferAttribute(t,2)); g.setIndex(new T.BufferAttribute(x,1)); g.computeBoundingSphere(); return g;
}

/* ---------- vật liệu gạch, đá, tôn: chiếu họa tiết theo ba hướng */
function vatLieu(tex){
  const m=new T.MeshStandardMaterial({roughness:.95,metalness:0,flatShading:true}); m.userData.sang={value:0};
  m.onBeforeCompile=s=>{
    s.uniforms.gach={value:tex}; s.uniforms.sang=m.userData.sang;
    s.vertexShader='attribute vec2 kieu;varying vec2 vK;varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvK=kieu;vW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader='uniform sampler2D gach;uniform float sang;varying vec2 vK;varying vec3 vW;\n'+s.fragmentShader
     .replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
       vec3 Nw=normalize(cross(dFdx(vW),dFdy(vW)));
       vec3 aN=abs(Nw); vec2 uvg; vec3 Tu,Tv;
       if(aN.y>.6){uvg=vW.xz/3.2;Tu=vec3(1,0,0);Tv=vec3(0,0,1);} else if(aN.x>aN.z){uvg=vW.zy/3.2;Tu=vec3(0,0,1);Tv=vec3(0,1,0);} else {uvg=vW.xy/3.2;Tu=vec3(1,0,0);Tv=vec3(0,1,0);}
       vec3 g0=texture2D(gach,uvg).rgb; float xa=clamp(1.-length(vViewPosition)/38.,0.,1.); float e=1.5/1024.;
       float gx=texture2D(gach,uvg+vec2(e,0.)).r-g0.r, gy=texture2D(gach,uvg+vec2(0.,e)).r-g0.r;
       if(vK.x<.5) normal=normalize(normal-(viewMatrix*vec4(Tu*gx+Tv*gy,0.)).xyz*xa*1.1);`)
     .replace('#include <color_fragment>',`#include <color_fragment>
       {vec3 dn=normalize(cross(dFdx(vW),dFdy(vW))); vec3 an=abs(dn);
       vec2 q=an.y>.6?vW.xz:(an.x>an.z?vW.zy:vW.xy); vec3 g=texture2D(gach,q/3.2).rgb;
       float lo=texture2D(gach,q/21.+.37).b, lo2=texture2D(gach,vec2(q.x/5.,q.y/19.)+.11).b, lo3=texture2D(gach,q/9.3+.7).b;
       vec3 c=mix(vec3(.27,.085,.038),vec3(.60,.235,.105),g.g); c*=mix(.45,1.,smoothstep(.0,.55,g.r));
       c=mix(c,c*vec3(1.25,.92,.72),smoothstep(.55,.95,lo)*.6);
       float o=smoothstep(.50,.80,lo2*.5+lo*.35+lo3*.15+.10*smoothstep(2.5,11.,vW.y)); c=mix(c,vec3(.082,.062,.05)*(.55+.9*g.g)*mix(.6,1.,g.r),o*.80);
       float dy=smoothstep(.66,.84,lo3*.7+lo2*.3); c=mix(c,vec3(.40,.375,.32)*(.55+.55*g.r),dy*.50);
       if(dn.y>.6){float r=smoothstep(.52,.80,lo3*.7+.3*lo); c=mix(c*.85,vec3(.115,.15,.04)*(.6+.8*g.g),r*.85);}
       if(vK.x>.5&&vK.x<1.5) c=mix(vec3(.33,.31,.27),vec3(.17,.165,.15),lo2)*(.8+.35*g.b);
       if(vK.x>1.5&&vK.x<2.5){ // mái tôn: từng tấm hẹp, nâu đỏ xen cam, trắng bạc, xanh xám
         float tam=floor(vW.x/.27), doan=floor(vW.y/.39), h=fract(sin(dot(vec3(tam,doan,floor(vW.z/2.36+.5)),vec3(12.99,78.2,37.7)))*43758.5);
         c=mix(vec3(.36,.115,.075),vec3(.27,.085,.065),fract(h*7.)); c=mix(c,vec3(.55,.24,.11),step(.62,h)); c=mix(c,vec3(.62,.58,.57),step(.76,h)); c=mix(c,vec3(.33,.38,.47),step(.93,h));
         c*=.8+.4*lo3;}
       if(vK.x>2.5) c=vec3(.60,.60,.59)*(.75+.4*lo3);
       float ao=pow(clamp(vK.y*1.12,0.,1.),.62); c*=mix(.16,1.,ao);
       diffuseColor.rgb=c+vec3(.10,.045,.01)*sang*(.4+ao);}`)
     .replace('#include <aomap_fragment>','{float ao=pow(clamp(vK.y*1.12,0.,1.),.8);reflectedLight.indirectDiffuse*=ao;}');
  };
  return m;
}

/* ---------- cây cỏ, núi, trời: sinh bằng số */
function ngau(s){return()=>{s=Math.imul(s^s>>>15,1|s);s^=s+Math.imul(s^s>>>7,61|s);return((s^s>>>14)>>>0)/4294967296}}
const R=ngau(20251);
function gop(ds){ // gộp nhiều khối [geometry, hàm màu]
  const p=[],n=[],c=[]; for(const[g0,mau]of ds){const g=g0.index?g0.toNonIndexed():g0; g.computeVertexNormals(); const a=g.attributes.position,b=g.attributes.normal; for(let i=0;i<a.count;i++){p.push(a.getX(i),a.getY(i),a.getZ(i)); n.push(b.getX(i),b.getY(i),b.getZ(i)); c.push(...mau(a.getX(i),a.getY(i),a.getZ(i)));}}
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); g.setAttribute('normal',new T.Float32BufferAttribute(n,3)); g.setAttribute('color',new T.Float32BufferAttribute(c,3)); return g;
}
function cayMau(k){
  const ds=[], cao=5+k*1.1, th=new T.CylinderGeometry(.1,.22,cao*.62,6); th.translate(0,cao*.31,0); ds.push([th,()=>[.13,.09,.06]]);
  const lp=[],ln=[],lc=[], v=new T.Vector3(), t1=new T.Vector3(), t2=new T.Vector3(), rn=new T.Vector3();
  for(let i=0;i<7;i++){ // mỗi tán = nhiều phiến lá quanh một khối cầu
    const a=i*2.4+k,r=i?1.0+.7*R():0, C=new T.Vector3(Math.cos(a)*r,cao*(.52+.42*R()),Math.sin(a)*r), q=1.05+.6*R();
    const loi=new T.IcosahedronGeometry(q*.84,0); loi.translate(C.x,C.y,C.z); ds.push([loi,()=>[.028,.06,.014]]);
    for(let j=0;j<56;j++){ const y=1-2*(j+.5)/56, f=j*2.39996, w=Math.sqrt(1-y*y); v.set(Math.cos(f)*w,y*.85,Math.sin(f)*w);
      rn.set(R()-.5,R()-.5,R()-.5); t1.crossVectors(v,rn).normalize(); t2.crossVectors(v,t1).addScaledVector(v,.5*(R()-.3)).normalize();
      const s=.33+.28*R(), c=v.clone().multiplyScalar(q*(.86+.3*R())).add(C), sg=Math.max(0,Math.min(1,.42+.42*v.y+.3*(c.y-cao*.6)/cao)), h=R();
      for(const[x,z]of[[-1,-.6],[1,-.6],[0,1.1]]){lp.push(c.x+(t1.x*x+t2.x*z)*s,c.y+(t1.y*x+t2.y*z)*s,c.z+(t1.z*x+t2.z*z)*s);ln.push(v.x,v.y+.35,v.z);lc.push(.045+.13*sg+.05*h,.10+.19*sg+.04*h,.018+.03*sg);}
    }}
  const g=gop(ds), n0=g.attributes; for(const[t,l]of[['position',lp],['normal',ln],['color',lc]]){const A=new Float32Array(n0[t].array.length+l.length);A.set(n0[t].array);A.set(l,n0[t].array.length);g.setAttribute(t,new T.BufferAttribute(A,3));}
  return g;
}
function rai(nh,g,mat,ds,bong){const m=new T.InstancedMesh(g,mat,ds.length), M=new T.Matrix4(),Q=new T.Quaternion(),U=new T.Vector3(0,1,0); ds.forEach((d,i)=>{Q.setFromAxisAngle(U,d.r); M.compose(new T.Vector3(d.x,d.y||0,d.z),Q,new T.Vector3(d.s,d.s*(d.h||1),d.s)); m.setMatrixAt(i,M); if(d.c)m.setColorAt(i,d.c);}); m.castShadow=!!bong; m.receiveShadow=true; nh.add(m); return m;}

async function dung(){
  const cv=$('canh'); let rd;
  rd=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
  rd.setPixelRatio(Math.min(devicePixelRatio,2)); rd.shadowMap.enabled=true; rd.shadowMap.type=T.PCFSoftShadowMap; rd.shadowMap.autoUpdate=false; rd.toneMapping=T.ACESFilmicToneMapping; rd.toneMappingExposure=1.12;
  const sc=new T.Scene(), cam=new T.PerspectiveCamera(38,1,.3,600), suong=new T.Color(0xc3dbe2); sc.fog=new T.Fog(suong,55,230);
  const L=new T.TextureLoader(), anh=u=>new Promise((o,e)=>L.load(u,o,0,e));
  const [json,gach,dat]=await Promise.all([tai('thap.json',2460846,f=>{$('thanh').style.width=f*92+'%'}),anh('gach.webp'),anh('dat.webp')]);
  gach.wrapS=gach.wrapT=T.RepeatWrapping; gach.anisotropy=8; dat.colorSpace=T.SRGBColorSpace; dat.anisotropy=8;
  const J=JSON.parse(json), buf=await window.giaiNen(J.gz), khoi={}, bam=[];
  for(const o of J.khoi){ const m=new T.Mesh(moKhoi(o,buf),vatLieu(gach)); m.castShadow=m.receiveShadow=true; m.name=o.ten; sc.add(m); khoi[o.ten]=m; const i=CT.findIndex(c=>c.ma===o.ten); if(i>=0){m.userData.i=i;bam.push(m);} }
  // ánh sáng: nắng sáng từ đông bắc chếch nam, trời xanh hắt xuống
  sc.add(new T.HemisphereLight(0xcfe6f5,0xa08a62,2.1));
  const nang=new T.DirectionalLight(0xfff0d6,3.5); nang.position.set(15+34,50,12-29); nang.target.position.set(15,0,12); sc.add(nang,nang.target); nang.castShadow=true; nang.shadow.mapSize.set(4096,4096); Object.assign(nang.shadow.camera,{left:-46,right:46,top:44,bottom:-44,near:5,far:140}); nang.shadow.bias=-.0004; nang.shadow.normalBias=.03;
  // đất: bản đồ sân + cỏ xa
  const md=new T.MeshStandardMaterial({map:dat,roughness:1}); const nen=new T.Mesh(new T.PlaneGeometry(128,128),md); nen.rotation.x=-Math.PI/2; nen.position.set(15,0,12); nen.receiveShadow=true; sc.add(nen);
  const xa=new T.Mesh(new T.CircleGeometry(168,64),new T.MeshStandardMaterial({color:0x5f7a35,roughness:1})); xa.rotation.x=-Math.PI/2; xa.position.y=-.06; sc.add(xa);
  // trời
  const troi=new T.Mesh(new T.SphereGeometry(500,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float t=clamp(p.y*2.2,0.,1.);gl_FragColor=vec4(mix(vec3(.80,.90,.92),vec3(.33,.62,.83),pow(t,.7)),1.);}'})); sc.add(troi);
  // núi bao quanh thung lũng
  for(const[r,c,h,s]of[[172,0x7ea3a4,30,1],[165,0x5d8a72,22,5]]){const n=160,v=[],x=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,nam=.55+.45*Math.cos(a-Math.PI/2);let y=h*(.35+.3*Math.sin(a*3+s)+.18*Math.sin(a*7+s*2)+.1*Math.sin(a*17+s)+.05*Math.sin(a*41))*(.45+nam);y+=r>170?20*Math.exp(-(((a-1.75)/.34)**2)):0;v.push(Math.cos(a)*r,-2,Math.sin(a)*r,Math.cos(a)*r,Math.max(3,y),Math.sin(a)*r);if(i<n)x.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(x);sc.add(new T.Mesh(g,new T.MeshBasicMaterial({color:c,side:T.DoubleSide,fog:false})));}
  // cây: dày ở phía đông, nam, tây nam; chừa sân đền và hướng nhìn
  const phang=m=>{m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};return m;};
  const mc=phang(new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide})), cay=[[],[],[]];
  for(let i=0;i<1500;i++){const a=R()*6.283,r=38+R()*74,x=16+Math.cos(a)*r*1.05,z=14+Math.sin(a)*r; if(z<-18&&x>-34&&x<86)continue; if(x>-17&&x<54&&z<48)continue; if(x<-15&&x>-34&&z<8)continue; if(Math.abs(z+6)<4&&x<0||Math.abs(z+4)<3&&x>50)continue; if(R()>.8)continue;
    const g=r<54; cay[i%3].push({x,z,y:-(g?.9:1.7)*(.4+R()),r:R()*6,s:g?.8+R()*.55:1.05+R()*.75,h:.9+R()*.35,c:new T.Color().setHSL(.17+R()*.1,.3,.6+R()*.28)});}
  for(let i=0;i<120;i++){const x=-30+R()*110,z=-30-R()*40;cay[i%3].push({x,z,y:-2.6,r:R()*6,s:.7+R()*.35,h:.8,c:new T.Color().setHSL(.2,.3,.75)});}
  cay.forEach((d,k)=>rai(sc,cayMau(k),mc,d,false));
  // bóng tròn dưới gốc cây
  {const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),g=q.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(18,28,8,.62)');g.addColorStop(1,'rgba(18,28,8,0)');q.fillStyle=g;q.fillRect(0,0,64,64);const pg=new T.PlaneGeometry(7,7);pg.rotateX(-Math.PI/2);rai(sc,pg,new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}),cay.flat().map(d=>({x:d.x,z:d.z,y:.02,s:d.s,r:0})),false);}
  // cỏ: bụi thấp trên bãi, bụi mọc trên mái tháp
  const la=[];for(let i=0;i<7;i++){const a=i*.9,w=.02,h=.13+.13*R(),dx=Math.cos(a)*.1,dz=Math.sin(a)*.1;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([dx*.3-w*Math.sin(a),0,dz*.3+w*Math.cos(a),dx*.3+w*Math.sin(a),0,dz*.3-w*Math.cos(a),dx*1.7,h,dz*1.7],3));la.push([g,(x,y)=>{const t=y>.05?1:0;return[.09+.2*t,.14+.22*t,.03+.05*t]}]);}
  const gco=gop(la); {const n=gco.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);}
  const mco=phang(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1})), co=[];
  const c2=document.createElement('canvas');c2.width=c2.height=256;const q2=c2.getContext('2d');q2.drawImage(dat.image,0,0,256,256);const px=q2.getImageData(0,0,256,256).data;
  const laCo=(x,z)=>{const u=Math.floor((x-15+64)/128*256),v=Math.floor((z-12+64)/128*256),k=(v*256+u)*4;return px[k+1]>px[k]*1.02;};
  for(let i=0;i<7500;i++){const x=-26+R()*84,z=-30+R()*78;if(laCo(x,z))co.push({x,z,r:R()*6,s:.6+R()*.9});}
  const tia=new T.Raycaster(), xuong=new T.Vector3(0,-1,0);
  for(const[ma,n,x0,x1,z0,z1,y0]of[['C1',230,-4.8,4.8,-3.4,3.4,6.5],['C1',80,4.4,7.4,-2,2,4.5],['C7',70,-10.4,-6,-13.6,-8.9,3],['C2',30,17,20.4,-2,2,4.5],['C3',45,11.2,17.2,6.6,11.2,3.2],['B1',260,-2.8,12,20,34,1.1],['B5',40,14.5,21.7,36.8,42.4,5.8],['B2',30,20,25,24,29.8,2.8],['B4',50,3.4,8.4,35.6,41,2.2],['B6',35,12.6,18.6,15.4,19.8,3.2]]){
    for(let i=0;i<n;i++){const x=x0+R()*(x1-x0),z=z0+R()*(z1-z0);if(Math.sin(x*1.7)+Math.sin(z*2.1+x)<-.1)continue;tia.set(new T.Vector3(x,20,z),xuong);const h=tia.intersectObject(khoi[ma])[0];if(h&&h.point.y>y0)co.push({x,z,y:h.point.y-.03,r:R()*6,s:.8+R()*1.3});}}
  rai(sc,gco,mco,co,false);

  /* ---------- máy quay: xoay quanh điểm nhìn */
  const TC=[P(25,60,45),P(13.6,-10,0)], TREN=[P(14.5,-10.2,118),P(14.5,-10,0)];
  const o={t:TC[1].clone(),th:0,ph:0,r:1}, d={t:TC[1].clone(),th:0,ph:0,r:1}; let quay=false, ban=true, bay=null;
  const cau=(p,t)=>{const v=p.clone().sub(t),r=v.length();return{t:t.clone(),r,ph:Math.acos(v.y/r),th:Math.atan2(v.x,v.z)}};
  const hep=()=>innerWidth<=700;
  function di(p,t,ngay){const c=cau(p,t); {const h=cv.clientHeight,w=cv.clientWidth-(hep()?0:$('bang').offsetWidth+16),tl=w*2*Math.tan(cam.fov*Math.PI/360)/h; c.r*=Math.max(1,Math.min(p===TC[0]||p===TREN[0]?2.3:1.4,.877/tl));} const v=((c.th-o.th+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI; c.th=o.th+v; if(ngay||giam){Object.assign(o,c,{t:c.t.clone()});bay=null;}else bay={tu:{t:o.t.clone(),th:o.th,ph:o.ph,r:o.r},den:c,s:0}; Object.assign(d,c,{t:c.t.clone()}); ban=true;}
  function kho(){const w=cv.clientWidth,h=cv.clientHeight,b=$('bang'); rd.setSize(w,h,false); cam.aspect=w/h; cam.fov=hep()?44:38;
    if(hep()) cam.setViewOffset(w,h,0,b.offsetHeight/2-20,w,h); else cam.setViewOffset(w,h,(b.offsetWidth+16)/2,0,w,h); cam.updateProjectionMatrix(); ban=true;}
  new ResizeObserver(kho).observe(cv); kho();
  const ngon=new Map(); let keo=0, cach=0;
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ngon.set(e.pointerId,[e.clientX,e.clientY]);keo=0;bay=null;Object.assign(d,{t:o.t.clone(),th:o.th,ph:o.ph,r:o.r});if(quay)batXoay(false);cach=0;});
  cv.addEventListener('pointermove',e=>{const a=ngon.get(e.pointerId);if(!a)return;const x=e.clientX-a[0],y=e.clientY-a[1];keo+=Math.abs(x)+Math.abs(y);ngon.set(e.pointerId,[e.clientX,e.clientY]);
    if(ngon.size===2){const[p,q]=[...ngon.values()],k=Math.hypot(p[0]-q[0],p[1]-q[1]);if(cach)d.r*=cach/k;cach=k;doi(x/2,y/2);}
    else if(e.shiftKey||e.buttons===2)doi(x,y); else{d.th-=x*.0055;d.ph-=y*.0045;} kep();});
  const nha=e=>{if(ngon.delete(e.pointerId)&&keo<8&&!ngon.size&&e.type==='pointerup'){const i=tim(e);if(i!=null)toi(i);}cach=0;};
  cv.addEventListener('pointerup',nha);cv.addEventListener('pointercancel',nha);cv.addEventListener('contextmenu',e=>e.preventDefault());
  cv.addEventListener('wheel',e=>{e.preventDefault();bay=null;d.r*=Math.exp(Math.max(-80,Math.min(80,e.deltaY))*.0016);kep();},{passive:false});
  cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-.12,0,1],ArrowRight:[.12,0,1],ArrowUp:[0,-.08,1],ArrowDown:[0,.08,1],'+':[0,0,.88],'=':[0,0,.88],'-':[0,0,1.13]}[e.key];if(!k)return;e.preventDefault();bay=null;d.th+=k[0];d.ph+=k[1];d.r*=k[2];kep();});
  function doi(x,y){const k=d.r*.0011,c=Math.cos(d.th),s=Math.sin(d.th);d.t.x+=(-x*c-y*s)*k;d.t.z+=(x*s-y*c)*k;}
  function kep(){d.ph=Math.max(.06,Math.min(1.5,d.ph));d.r=Math.max(4,Math.min(210,d.r));d.t.x=Math.max(-14,Math.min(48,d.t.x));d.t.z=Math.max(-18,Math.min(44,d.t.z));ban=true;}
  const chieu=new T.Vector2();
  function tim(e){const r=cv.getBoundingClientRect();chieu.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);tia.setFromCamera(chieu,cam);const h=tia.intersectObjects(bam)[0];return h?h.object.userData.i:null;}
  function batXoay(b){quay=b;$('xoay').setAttribute('aria-pressed',b);ban=true;}
  $('xoay').onclick=()=>batXoay(!quay); $('toancanh').onclick=()=>toi(-1); $('tren').onclick=()=>{batXoay(false);di(...TREN);};
  ve=i=>{batXoay(false); for(const m of bam)m.userData.dich=m.userData.i===i?1:0; i<0?di(...TC):di(P(...CT[i].nhin[0]),P(...CT[i].nhin[1]));};

  /* ---------- nhãn */
  $('ghim').innerHTML=CT.map(c=>`<button aria-pressed="false" aria-label="${c.ten}">${c.ma}</button>`).join('');
  const gh=[...$('ghim').children]; const nb=document.createElement('span'); nb.textContent='Nhóm tháp B'; $('ghim').append(nb); gh.forEach((b,i)=>{b.onclick=()=>toi(i);});
  const v=new T.Vector3();
  function nhan(){const w=cv.clientWidth,h=cv.clientHeight,b=$('bang'),mx=hep()?w:w-b.offsetWidth-16,my=hep()?h-b.offsetHeight-56:h;CT.forEach((c,i)=>{v.copy(P(...c.ghim)).project(cam);const x=(v.x+1)/2*w,y=(1-v.y)/2*h,an=v.z>1||x<10||x>mx-10||y<60||y>my;gh[i].style.visibility=an?'hidden':'';gh[i].style.transform=`translate(${x}px,${y}px) translate(-50%,-140%)`;});v.copy(P(6,-29,4.5)).project(cam);{const x=(v.x+1)/2*w,y=(1-v.y)/2*h;nb.style.visibility=v.z>1||x<50||x>mx-60||y<70||y>my||o.r<55?'hidden':'';nb.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;}$('kim').setAttribute('transform',`rotate(${o.th*180/Math.PI})`);}
  let truoc=performance.now();
  function khung(t){const dt=Math.min(.05,(t-truoc)/1000);truoc=t;
    if(bay){bay.s=Math.min(1,bay.s+dt/1.5);const e=1-(1-bay.s)**4*(1+3*bay.s*.0),a=bay.tu,b=bay.den;o.t.lerpVectors(a.t,b.t,e);o.th=a.th+(b.th-a.th)*e;o.ph=a.ph+(b.ph-a.ph)*e;o.r=a.r+(b.r-a.r)*e+Math.sin(Math.PI*bay.s)*3;ban=true;if(bay.s>=1)bay=null;}
    else{if(quay){d.th+=dt*.16;ban=true;}const k=1-Math.exp(-dt*12);const m=Math.abs(d.th-o.th)+Math.abs(d.ph-o.ph)+Math.abs(d.r-o.r)+d.t.distanceTo(o.t);if(m>1e-4){o.th+=(d.th-o.th)*k;o.ph+=(d.ph-o.ph)*k;o.r+=(d.r-o.r)*k;o.t.lerp(d.t,k);ban=true;}}
    for(const m of bam){const s=m.material.userData.sang,q=(m.userData.dich||0)*.55;if(Math.abs(q-s.value)>.004){s.value+=(q-s.value)*Math.min(1,dt*5);ban=true;}}
    if(ban){ban=false;chup();} if(!window.__dung)requestAnimationFrame(khung);}
  function chup(){sc.fog.near=Math.max(55,o.r+12);sc.fog.far=Math.max(230,o.r+190);cam.position.set(o.t.x+o.r*Math.sin(o.ph)*Math.sin(o.th),Math.max(.6,o.t.y+o.r*Math.cos(o.ph)),o.t.z+o.r*Math.sin(o.ph)*Math.cos(o.th));cam.lookAt(o.t);troi.position.copy(cam.position);cam.updateMatrixWorld();rd.render(sc,cam);nhan();}
  di(...TC,true); rd.shadowMap.needsUpdate=true; if(chon>=0)ve(chon);
  window.__kt={nap:(vt,tr,up,fov)=>{cam.clearViewOffset();cam.position.set(...vt);cam.up.set(...up);cam.lookAt(...tr);cam.fov=fov;cam.updateProjectionMatrix();cam.updateMatrixWorld();troi.position.copy(cam.position);sc.fog.near=500;sc.fog.far=900;rd.render(sc,cam);},di,chup,o,d,P,rd,cam,ngay:i=>{toi(i);const c=i<0?TC:[P(...CT[i].nhin[0]),P(...CT[i].nhin[1])];di(...c,true);for(const m of bam)m.material.userData.sang.value=m.userData.i===i?.55:0;chup();},tren:()=>{di(...TREN,true);chup();}};
  chup(); $('thanh').style.width='100%'; $('tai').classList.add('xong'); requestAnimationFrame(khung);
}
dung().catch(e=>{console.error(e); $('tai').hidden=true; for(const i of['canh','cu','ghim','laban'])$(i).hidden=true; const a=new Image(); a.id='thaythe'; a.src='toan-canh.webp'; a.alt='Toàn cảnh mô hình nhóm tháp C và D'; document.body.prepend(a);});
