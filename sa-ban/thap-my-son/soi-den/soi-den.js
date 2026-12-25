import * as T from '../lib/three.module.min.js';
const $=i=>document.getElementById(i), HV=window.HIEN_VAT, NG=window.NGUON, cv=$('canh');
const giam=matchMedia('(prefers-reduced-motion:reduce)').matches, cham=matchMedia('(hover:none)').matches;
if(cham) $('huong').textContent='Kéo ngón tay để rọi đèn, giữ ở mép màn hình để quay vòng. Bấm nút ở cuối màn hình để đi.';

/* ---------- các chỗ dừng. Học sinh chỉ chọn nơi muốn đến, máy tự đưa đi; không có chỗ dừng nào ở ngoài tháp.
   p: x,z · h: hướng nhìn thẳng (độ) · di: các nút [đích, chữ, loại] · con/het: lời dẫn khi còn / hết hiện vật */
const NR=[0,-10];
const TRAM={
 cua:{p:[0,9.5],h:0,di:[]},
 s1:{p:[0,-3.2],h:0,di:[['s2','Đi tiếp','toi']],con:'Rọi đèn sang tường bên trái. Ở đó có một hiện vật.',het:'Bấm Đi tiếp để vào sâu hơn.'},
 s2:{p:[0,-6.3],h:0,di:[['s1','Lùi lại','lui'],['j','Đi tiếp','toi']],con:'Rọi đèn sang tường bên phải. Ở đó có một hiện vật.',het:'Bấm Đi tiếp để đến ngã rẽ.'},
 j:{p:[0,-9.95],h:0,di:[['tr','Phòng trái','trai'],['gi','Phòng giữa','toi'],['ph','Phòng phải','phai'],['s2','Lùi lại','lui']],het:'Đến ngã rẽ rồi. Em chọn một phòng để vào.'},
 tr:{p:[-7,-10],h:90,di:[['j','Về ngã rẽ','lui']],con:'Phòng này có một hiện vật. Rọi đèn lên bức tường trước mặt.',het:'Phòng này xong rồi. Em về ngã rẽ để sang phòng khác.'},
 ph:{p:[7,-10],h:-90,di:[['j','Về ngã rẽ','lui']],con:'Phòng này có hai hiện vật, ở góc trái và góc phải.',het:'Phòng này xong rồi. Em về ngã rẽ để sang phòng khác.'},
 gi:{p:[0,-15.8],h:0,di:[['j','Về ngã rẽ','lui']],con:'Phòng này có hai hiện vật, trên tường trước mặt và ở góc trái.',het:'Phòng này xong rồi. Em về ngã rẽ để sang phòng khác.'}};
/* chỗ đặt: x,y,z, góc quay, điểm đứng nhìn thấy được, tâm cao, bán kính bắt sáng */
const CHO={gach:[-1.2,.47,-4,90,['s1'],.95],hoavan:[1.22,.96,-7,-90,['s2'],.5],apsara:[-11.38,.77,-10,90,['tr'],.7],
 garuda:[10.25,.62,-12.05,-45,['ph'],.75],sutu:[10.25,.62,-7.95,-135,['ph'],.75],vithan:[0,.96,-20.36,0,['gi'],.5],voi:[-1.85,.62,-18.75,42,['gi'],.75]};

async function tai(u,tong,f){const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);if(!r.body)return r.text();const d=r.body.getReader(),k=[];let n=0;for(;;){const{done,value}=await d.read();if(done)break;k.push(value);n+=value.length;f(Math.min(1,n/tong));}return new Blob(k).text();}
function moKhoi(o,b){
  let p=o.at;const n=o.v,m=o.i,h=new Int16Array(b,p,n*3);p+=n*6;const w=new Int16Array(b,p,n*2);p+=n*4;const a=new Uint8Array(b,p,n*2),c=new Uint8Array(b,o.ix,m*4);
  const v=new Float32Array(n*3),uv=new Float32Array(n*2),t=new Float32Array(n*2),x=new Uint32Array(m);let e=0,y=0,z=0,s=0,U=0,W=0;
  for(let i=0;i<n;i++){e+=h[i];y+=h[n+i];z+=h[2*n+i];U+=w[i];W+=w[n+i];v[3*i]=e/o.s;v[3*i+1]=y/o.s;v[3*i+2]=z/o.s;uv[2*i]=U/8000;uv[2*i+1]=W/8000;t[2*i]=a[i];t[2*i+1]=a[n+i]/255;}
  for(let i=0;i<m;i++){s=(s+(c[i]|c[m+i]<<8|c[2*m+i]<<16|c[3*m+i]<<24))|0;x[i]=s;}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(v,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('kieu',new T.BufferAttribute(t,2));g.setIndex(new T.BufferAttribute(x,1));g.computeBoundingSphere();return g;
}
/* gạch và đá: chiếu họa tiết theo ba hướng. kiểu 0 gạch, 1 đá, 4 nền lát */
function vatLieu(tex,co){
  const m=new T.MeshStandardMaterial({roughness:.93,metalness:0,flatShading:true});
  m.onBeforeCompile=s=>{ s.uniforms.gach={value:tex};
    s.vertexShader='attribute vec2 kieu;varying vec2 vK;varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvK=kieu;vW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader='#define CO '+co.toFixed(2)+'\nuniform sampler2D gach;varying vec2 vK;varying vec3 vW;\n'+s.fragmentShader
     .replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
       vec3 Nw=normalize(cross(dFdx(vW),dFdy(vW))),aN=abs(Nw);vec2 uvg;vec3 Tu,Tv;
       if(aN.y>.6){uvg=vW.xz;Tu=vec3(1,0,0);Tv=vec3(0,0,1);}else if(aN.x>aN.z){uvg=vW.zy;Tu=vec3(0,0,1);Tv=vec3(0,1,0);}else{uvg=vW.xy;Tu=vec3(1,0,0);Tv=vec3(0,1,0);}
       uvg/=vK.x>.5&&vK.x<1.5?1.3:CO; float xa=clamp(1.-length(vViewPosition)/26.,0.,1.),e=1.6/2048.; vec2 e1=vec2(e,0.),e2=vec2(0.,e);
       float gx=texture2D(gach,uvg+e1).r-texture2D(gach,uvg-e1).r,gy=texture2D(gach,uvg+e2).r-texture2D(gach,uvg-e2).r;
       float bm=vK.x<.5?1.5:(vK.x<1.5?.25:1.);
       normal=normalize(normal-(viewMatrix*vec4(Tu*gx+Tv*gy,0.)).xyz*xa*bm);`)
     .replace('#include <color_fragment>',`#include <color_fragment>
       {vec3 an=abs(normalize(cross(dFdx(vW),dFdy(vW))));vec2 q=an.y>.6?vW.xz:(an.x>an.z?vW.zy:vW.xy);vec3 g=texture2D(gach,q/CO).rgb;
       float lo=texture2D(gach,q/21.+.37).b,lo2=texture2D(gach,vec2(q.x/5.,q.y/19.)+.11).b,lo3=texture2D(gach,q/9.3+.7).b;
       vec3 c=mix(vec3(.30,.10,.045),vec3(.66,.27,.125),g.g);c*=mix(.35,1.,smoothstep(.0,.55,g.r));
       float hat=texture2D(gach,q/.37).b*.6+texture2D(gach,q/.151+.3).b*.4;c*=.72+.56*hat;c=mix(c,c*vec3(1.2,.95,.78),smoothstep(.55,.95,lo)*.6);
       float o=smoothstep(.52,.84,lo2*.5+lo*.35+lo3*.15);c=mix(c,vec3(.10,.075,.06)*(.55+.9*g.g)*mix(.6,1.,g.r),o*.7);
       c=mix(c,vec3(.44,.40,.34)*(.5+.55*g.r),smoothstep(.64,.86,lo3*.7+lo2*.3)*.45);
       if(vK.x>.5&&vK.x<1.5){float h=texture2D(gach,q/1.3).b;c=mix(vec3(.40,.375,.33),vec3(.22,.21,.19),lo2)*(.75+.5*h);}
       if(vK.x>1.5)c=mix(c,vec3(.36,.29,.22),.55)*(.7+.3*g.r);
       c*=mix(.2,1.,pow(clamp(vK.y*1.12,0.,1.),.6));diffuseColor.rgb=c;}`);};
  m.customProgramCacheKey=()=>'g'+co;return m;
}
const loi=t=>{$('tai').hidden=true;$('huong').textContent=t;};

async function dung(){
  const rd=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
  let dpr=Math.min(devicePixelRatio,1.75);rd.setPixelRatio(dpr);rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;rd.localClippingEnabled=true;rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.15;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.05,260),L=new T.TextureLoader(),anh=u=>new Promise((o,e)=>L.load(u,o,0,()=>e(Error(u))));
  sc.background=new T.Color(0x0b1226);
  let xg=0;const tong=2+HV.length*2,buoc=()=>{xg++;$('tai').firstChild.style.width=(25+75*xg/tong)+'%';},A=u=>anh(u).then(t=>(buoc(),t));
  const [json,gach,...ha]=await Promise.all([tai('ham.json',KICH,f=>{$('tai').firstChild.style.width=Math.max(f*25,25*(xg>0))+'%'}),A('gach.webp'),...HV.flatMap(h=>[A(`hv/${h.ma}.webp`),A(`hv/${h.ma}-n.webp`)])]);
  gach.wrapS=gach.wrapT=T.RepeatWrapping;gach.anisotropy=8;
  const J=JSON.parse(json),buf=await window.giaiNen(J.gz),G={};for(const o of J.khoi)G[o.ten]=moKhoi(o,buf);
  const mg=vatLieu(gach,3.2),mn=vatLieu(gach,2.1),mt=vatLieu(gach,3.2),nha=new T.Mesh(G.nha,mn),thap=new T.Mesh(G.thap,mt);nha.castShadow=nha.receiveShadow=thap.castShadow=thap.receiveShadow=true;
  const trong=new T.Group(),ngoai=new T.Group();trong.add(nha);ngoai.add(thap);sc.add(trong,ngoai);
  const khoiDa=(w,h,d,x,y,z,r,k=1)=>{const g=new T.BoxGeometry(w,h,d),n=g.attributes.position.count,a=new Float32Array(n*2);for(let i=0;i<n;i++){a[2*i]=k;a[2*i+1]=1;}g.setAttribute('kieu',new T.BufferAttribute(a,2));const m=new T.Mesh(g,mg);m.position.set(x,y+h/2,z);m.rotation.y=r;m.castShadow=m.receiveShadow=true;return m;};
  const CAT=[new T.Plane(new T.Vector3(1,0,0),1.15),new T.Plane(new T.Vector3(-1,0,0),1.15),new T.Plane(new T.Vector3(0,-1,0),4.4)],be=new T.Group();trong.add(be);
  const NGOAI=[new T.Plane(new T.Vector3(0,0,1),-.37)]; // đứng trong nhìn ra: chỉ vẽ phần tháp ở ngoài cửa
  const man=new T.Mesh(new T.PlaneGeometry(2.6,9),new T.MeshBasicMaterial({color:0x020101}));man.position.set(0,2,-13);sc.add(man);
  /* hiện vật */
  const vat=HV.map((h,i)=>{const[x,y,z,r,thay,cao]=CHO[h.ma],g=G[h.ma];g.computeVertexNormals();ha[2*i].colorSpace=T.SRGBColorSpace;ha[2*i].anisotropy=8;
    const m=new T.Mesh(g,new T.MeshStandardMaterial({map:ha[2*i],normalMap:ha[2*i+1],normalScale:new T.Vector2(1,1),roughness:.88}));m.material.onBeforeCompile=q=>{q.vertexShader='attribute vec2 kieu;varying float vL;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL=kieu.x;');
      q.fragmentShader='varying float vL;\n'+q.fragmentShader.replace('#include <map_fragment>','{vec4 mt=texture2D(map,vMapUv,vL*5.5);diffuseColor.rgb*=mt.rgb*(1.-.25*vL);}').replace('texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0','mix(texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0,vec3(0.,0.,1.),step(.5,vL))');};
    m.position.set(x,y,z);m.rotation.y=r*Math.PI/180;m.castShadow=m.receiveShadow=true;trong.add(m);
    if(y===.62)for(const[w,hh,yy]of[[1.15,.14,0],[.95,.34,.14],[1.08,.14,.48]])be.add(khoiDa(w,hh,w*.86,x,yy,z,m.rotation.y));
    return{h,m,thay,tam:new T.Vector3(x,y+cao,z),thayRoi:false,bong:0,giu:0};});
  /* sân ngoài trời đêm */
  const dat=new T.Mesh(new T.CircleGeometry(70,40),new T.MeshStandardMaterial({color:0x6d5236,roughness:1}));dat.rotation.x=-Math.PI/2;dat.position.y=-1.36;dat.receiveShadow=true;ngoai.add(dat);
  {const v=[],r=(i=>()=>{i=Math.imul(i^i>>>15,1|i);i^=i+Math.imul(i^i>>>7,61|i);return((i^i>>>14)>>>0)/4294967296})(5);for(let i=0;i<500;i++){const a=r()*6.283,e=.12+r()*1.3;v.push(Math.cos(a)*Math.cos(e)*200,Math.sin(e)*200,Math.sin(a)*Math.cos(e)*200);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));ngoai.add(new T.Points(g,new T.PointsMaterial({color:0xcfdcff,size:1.6,sizeAttenuation:false,transparent:true,opacity:.75})));
   const n=140,p=[],x=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,h=7+4*Math.sin(a*3+1)+2.5*Math.sin(a*8)+1.4*Math.sin(a*23)+Math.sin(a*61);p.push(Math.cos(a)*68,-3,Math.sin(a)*68,Math.cos(a)*68,Math.max(3,h),Math.sin(a)*68);if(i<n)x.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setIndex(x);ngoai.add(new T.Mesh(q,new T.MeshBasicMaterial({color:0x070b16,side:T.DoubleSide})));}
  const troi=new T.HemisphereLight(0x8fa8e0,0x2a2018,.5),trang=new T.DirectionalLight(0xa9bfff,.75);trang.position.set(-14,18,16);sc.add(troi,trang);
  /* đèn pin */
  const den=new T.SpotLight(0xffe2b0,0,24,.29,.45,1.35);den.castShadow=true;den.shadow.mapSize.set(1024,1024);den.shadow.camera.near=.12;den.shadow.bias=-.0006;den.shadow.normalBias=.012;sc.add(den,den.target);
  {const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d'),g=q.createRadialGradient(128,128,0,128,128,128);[[0,1],[.32,.96],[.5,.78],[.62,.86],[.74,.72],[.9,.5],[1,.3]].forEach(([a,b])=>g.addColorStop(a,`rgb(${b*255|0},${b*250|0},${b*238|0})`));q.fillStyle=g;q.fillRect(0,0,256,256);den.map=new T.CanvasTexture(c);}
  /* đốm sáng gợi ý khi em tìm lâu quá 5 giây */
  let dom;{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,214,120,1)');g.addColorStop(.25,'rgba(255,190,80,.5)');g.addColorStop(1,'rgba(255,180,60,0)');q.fillStyle=g;q.fillRect(0,0,64,64);dom=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthTest:false,blending:T.AdditiveBlending,opacity:0}));dom.scale.set(.75,.75,1);dom.visible=false;sc.add(dom);}
  /* phòng xem hiện vật */
  const sx=new T.Scene(),cx=new T.PerspectiveCamera(32,1,.05,40);sx.background=new T.Color(0x0d0907);const dx=new T.PointLight(0xffe9c6,16,0,1.6),dn=new T.HemisphereLight(0xffe8cf,0x3a2a20,.55),dv=new T.DirectionalLight(0x8fb0ff,.5);dv.position.set(-3,1,-4);sx.add(dx,dn,dv);
  const trucX=new T.Group();sx.add(trucX);let dangXem=-1,qx=0,qy=0,zo=1,vq=0;

  /* ---------- trạng thái */
  let nut='cua',tu=null,huong=0,xoay=0,xDich=null,sau=false,trongKhung=false,nghieng=0,yaw=0,pitch=0,batDau=false,ban=true,sang=0,buocDi=0,cho=0,dich=.3;const vt=new T.Vector3(0,0,9.5),tro=new T.Vector2(0,.1),troM=new T.Vector2(0,.1);
  const da=new Set();
  const con=n=>vat.filter(v=>v.thay.includes(n)&&!v.thayRoi).length,tongO=n=>vat.filter(v=>v.thay.includes(n)).length;
  const HINH={toi:'M16 27V6M7 15l9-9 9 9',lui:'M16 5v21M7 17l9 9 9-9',trai:'M27 16H6M15 7l-9 9 9 9',phai:'M5 16h21M17 7l9 9-9 9'};
  function nutBam(){const t=TRAM[nut],het=!con(nut)&&$('thay').hidden;$('lai').innerHTML=tu?'':(sau?`<button data-d="truoc" class="${nut==='j'?'chinh':'nho'}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 13h11a7 7 0 0 1 0 14h-6M14 6l-7 7 7 7"/></svg><span>Nhìn về trước</span></button>`:'')+(sau&&nut==='j'?[]:t.di).map(([d,c,l])=>{const n=tongO(d),x=nut==='j'&&n&&l!=='lui',xong=x&&!con(d),chinh=nut==='j'?x&&!xong:het;
      return `<button data-d="${d}" class="${l==='lui'&&nut==='j'?'nho':''}${chinh&&!(l==='lui'&&t.di.length>1)?' chinh':''}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="${HINH[l]}"/></svg><span>${c}${x?`<small>${xong?'đã xem đủ':`${n-con(d)}/${n} hiện vật`}</small>`:''}</span></button>`;}).join('');}
  $('lai').onclick=e=>{const b=e.target.closest('button');if(b){b.dataset.d==='truoc'?veTruoc():di(b.dataset.d);cv.focus({preventScroll:true});}};
  function nhac(t){$('nhac').textContent=t;$('nhac').classList.toggle('an',!t);}
  function loiDan(){const t=TRAM[nut];nhac(tu||!batDau||!$('thay').hidden?'':sau&&(con(nut)||nut==='j')?'Em đang nhìn ra phía sau. Bấm Nhìn về trước để quay lại.':con(nut)?t.con:vat.every(v=>v.thayRoi)?'Em đã tìm đủ 7 hiện vật. Bấm vào số ở góc trên để xem lại.':t.het);}
  function capNhat(){nutBam();loiDan();veBanDo();ban=true;}
  const gon=a=>Math.atan2(Math.sin(a),Math.cos(a)),veTruoc=()=>{xoay=gon(xoay);xDich=0;ban=true;};
  const datHuong=h=>{const l=gon(yaw-xoay-h);huong=yaw=h;xoay=-l;xDich=0;}; // đổi hướng chuẩn mà mắt không bị giật, rồi quay về theo đường ngắn nhất
  function di(d){if(tu||!batDau||dangXem>=0||!TRAM[nut].di.some(x=>x[0]===d)&&nut!=='cua')return;
    xoay=gon(xoay);const lui=TRAM[nut].di.find(x=>x[0]===d)?.[2]==='lui',quayLung=lui&&Math.abs(xoay)>1.4; // đang quay mặt ra lối về thì cứ thế đi thẳng
    const a=TRAM[nut],b=TRAM[d],re=a.h!==b.h,pts=re?[a.p,NR,b.p]:[a.p,b.p];let l=0;const dai=pts.slice(1).map((q,i)=>{const k=Math.hypot(q[0]-pts[i][0],q[1]-pts[i][1]);l+=k;return k;});
    tu={d,pts,dai,l,s:0,t:Math.max(1.1,l/2.5)};if(quayLung)xDich=Math.sign(xoay)*Math.PI;else datHuong((d==='j'&&re?a.h:b.h)*Math.PI/180);$('thay').hidden=true;cho=0;capNhat();}
  function toiNoi(){nut=tu.d;tu=null;datHuong(TRAM[nut].h*Math.PI/180);sau=false;da.add(nut);capNhat();}

  /* ---------- âm thanh sinh bằng số */
  let ac=null,coTieng=true;const keu=(f,t0,d,v,loai='sine')=>{if(!ac||!coTieng)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+t0;o.type=loai;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.05);};
  const chan=()=>{if(!ac||!coTieng)return;const n=ac.sampleRate*.09|0,b=ac.createBuffer(1,n,ac.sampleRate),q=b.getChannelData(0);for(let i=0;i<n;i++)q[i]=(Math.random()*2-1)*(1-i/n)**3;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=420;g.gain.value=.32;s.buffer=b;s.connect(f).connect(g).connect(ac.destination);s.start();};
  $('tieng').onclick=()=>{coTieng=!coTieng;$('tieng').setAttribute('aria-pressed',coTieng);$('tieng').textContent='Tiếng: '+(coTieng?'bật':'tắt');};

  /* ---------- bản đồ nhỏ */
  function veBanDo(){const X=x=>90+x*7,Y=z=>152+z*7,s=[];const o=(k,x,z,w,h)=>s.push(`<rect x="${X(x-w/2)}" y="${Y(z-h/2)}" width="${w*7}" height="${h*7}" fill="${k?'#8a4a26':'#3a281d'}"/>`);
    const c=(...k)=>k.some(x=>da.has(x));o(c('s1'),0,-5,2.2,10);o(c('j'),0,-10,2.2,2.2);o(c('tr'),-3.2,-10,4.2,2.2);o(c('ph'),3.2,-10,4.2,2.2);o(c('gi'),0,-12.7,2.2,3.2);o(c('tr'),-8.2,-10,6,6);o(c('ph'),8.2,-10,6,6);o(c('gi'),0,-17.2,6,6);
    for(const v of vat)s.push(`<circle cx="${X(Math.max(-10.4,Math.min(10.4,v.tam.x)))}" cy="${Y(Math.max(-19.4,v.tam.z))}" r="4" fill="${v.thayRoi?'#FFC529':'none'}" stroke="#FFC529" stroke-width="1.6"/>`);
    const z=Math.min(.6,vt.z);s.push(`<g id="em" transform="translate(${X(vt.x)},${Y(z)}) rotate(${(xoay+nghieng-yaw)*180/Math.PI})"><path d="M0-9 7 7 0 3-7 7Z" fill="#fff" stroke="#1c120c" stroke-width="1.5"/></g>`);
    $('bando').innerHTML=`<svg viewBox="0 0 180 162">${s.join('')}</svg>`;}
  function mui(){const e=document.getElementById('em');if(e)e.setAttribute('transform',`translate(${90+vt.x*7},${152+Math.min(.6,vt.z)*7}) rotate(${(xoay+nghieng-yaw)*180/Math.PI})`);}

  /* ---------- danh sách, tìm thấy, xem 3D */
  $('ds').innerHTML=HV.map((h,i)=>`<button disabled aria-label="Hiện vật ${i+1}, chưa tìm thấy">${i+1}</button>`).join('');const nd=[...$('ds').children];nd.forEach((b,i)=>b.onclick=()=>xem(i));
  let moi=-1;
  function thay(i){const v=vat[i];if(v.thayRoi)return;v.thayRoi=true;const b=nd[i];b.disabled=false;b.className='co';b.title=v.h.ten;b.setAttribute('aria-label',`Xem lại: ${v.h.ten}`);
    keu(660,0,.5,.12);keu(880,.12,.6,.12);keu(1320,.24,.9,.09);moi=i;$('thay').querySelector('b').textContent=v.h.ten;$('thay').hidden=false;document.body.classList.add('mo');capNhat();}
  $('thay').querySelector('button').onclick=()=>xem(moi);
  let chuaChuc=true;
  function xem(i){const v=vat[i];if(!v||!v.thayRoi||tu)return;dangXem=i;$('thay').hidden=true;nhac('');
    trucX.clear();const g=v.m.geometry;g.computeBoundingBox();const c=g.boundingBox.getCenter(new T.Vector3()),s=g.boundingBox.getSize(new T.Vector3()),m=new T.Mesh(g,v.m.material);m.position.copy(c).negate();trucX.add(m);trucX.userData={s};qx=giam?0:-.55;qy=.06;zo=1;vq=0;
    const so=t=>t.replace(/\[(\d)\]/g,(_,n)=>`<sup><a href="${NG[n][2]}" target="_blank" rel="noopener" aria-label="Nguồn ${n}: ${NG[n][0]}">${n}</a></sup>`),dg=[...new Set((v.h.chu.join('').match(/\[\d\]/g)||[]).map(x=>x[1]))].sort();
    $('xem').querySelector('.noi').innerHTML=`<h2>${v.h.ten}</h2><p class="o">${v.h.o}</p>${v.h.chu.map(p=>`<p>${so(p)}</p>`).join('')}<div class="hoi"><b>Quan sát thử</b>${v.h.hoi}</div><div class="nguon">${dg.map(n=>`<p>${n}. <a href="${NG[n][2]}" target="_blank" rel="noopener">${NG[n][0]}</a> (${NG[n][1]})</p>`).join('')}<p>Câu không có số là quan sát từ ảnh hoặc lời giải thích thêm.</p></div>`;$('xem').querySelector('.noi').scrollTop=0;
    for(const k of['lai','dau','bando'])$(k).hidden=true;$('xem').hidden=false;cv.classList.remove('den');$('dong').focus({preventScroll:true});kho();}
  function dong(){if(dangXem<0)return;dangXem=-1;$('xem').hidden=true;for(const k of['lai','dau','bando'])$(k).hidden=false;cv.classList.add('den');kho();capNhat();cv.focus({preventScroll:true});if(chuaChuc&&vat.every(v=>v.thayRoi)){chuaChuc=false;$('xong').hidden=false;$('xemlai').focus();}}
  $('dong').onclick=dong;$('xemlai').onclick=()=>{$('xong').hidden=true;};
  $('choilai').onclick=()=>location.reload();

  /* ---------- chuột, ngón tay, phím */
  const toaDo=e=>{const r=cv.getBoundingClientRect();tro.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ban=true;};const ngon=new Map();let cach=0,xuong=[0,0];
  cv.addEventListener('pointerleave',()=>{trongKhung=false;});cv.addEventListener('pointerdown',e=>{trongKhung=true;cv.setPointerCapture(e.pointerId);ngon.set(e.pointerId,[e.clientX,e.clientY]);xuong=[e.clientX,e.clientY];toaDo(e);cach=0;});
  cv.addEventListener('pointermove',e=>{trongKhung=e.pointerType==='mouse'||ngon.has(e.pointerId);toaDo(e);const a=ngon.get(e.pointerId);if(a&&dangXem<0&&!tu&&e.pointerType==='mouse'){xoay-=(e.clientX-a[0])*.006;xDich=null;ngon.set(e.pointerId,[e.clientX,e.clientY]);}if(dangXem>=0&&a){if(ngon.size===2){ngon.set(e.pointerId,[e.clientX,e.clientY]);const[p,q]=[...ngon.values()],k=Math.hypot(p[0]-q[0],p[1]-q[1]);if(cach)zo=Math.max(.45,Math.min(1.5,zo*cach/k));cach=k;}else{const x=(e.clientX-a[0])*.009;qx+=x;vq=x;qy=Math.max(-.7,Math.min(.8,qy+(e.clientY-a[1])*.007));ngon.set(e.pointerId,[e.clientX,e.clientY]);}}});
  const nha_=e=>{ngon.delete(e.pointerId);if(e.pointerType!=='mouse')trongKhung=false;cach=0;if(e.type==='pointerup'&&batDau&&!tu&&dangXem<0&&Math.hypot(e.clientX-xuong[0],e.clientY-xuong[1])<8){const i=vat.findIndex(v=>v.thayRoi&&v.gan&&v.goc<v.nguong&&(mat.copy(v.tam).project(cam),mat.z<1&&Math.hypot((mat.x-tro.x)*innerWidth,(mat.y-tro.y)*innerHeight)<.36*Math.min(innerWidth,innerHeight)));if(i>=0)xem(i);}};cv.addEventListener('pointerup',nha_);cv.addEventListener('pointercancel',nha_);
  cv.addEventListener('wheel',e=>{e.preventDefault();if(dangXem>=0){zo=Math.max(.45,Math.min(1.5,zo*Math.exp(e.deltaY*.001)));ban=true;}},{passive:false});
  addEventListener('keydown',e=>{if(!batDau||!$('xong').hidden)return;if(dangXem>=0){if(e.key==='Escape')dong();else if(e.key==='ArrowLeft'){qx-=.15;ban=true}else if(e.key==='ArrowRight'){qx+=.15;ban=true}return;}
    const k={ArrowUp:'toi',w:'toi',ArrowDown:'lui',s:'lui',ArrowLeft:'trai',a:'trai',ArrowRight:'phai',d:'phai'}[e.key.length===1?e.key.toLowerCase():e.key];if(!k||e.repeat&&k!=='trai'&&k!=='phai')return;e.preventDefault();const b=TRAM[nut].di.find(x=>x[2]===k);if(b&&!(sau&&nut==='j'))di(b[0]);else if(!tu&&(k==='trai'||k==='phai')){xDich=xoay+(k==='trai'?-1:1)*Math.PI/4;ban=true;}else if(sau&&k==='toi')veTruoc();});
  $('vao').onclick=()=>{try{ac=new(window.AudioContext||window.webkitAudioContext)();}catch{}batDau=true;kho();$('mo').hidden=true;for(const k of['lai','dau','bando'])$(k).hidden=false;cv.classList.add('den');cv.focus({preventScroll:true});keu(1800,0,.05,.12,'square');di('s1');};

  function kho(){const w=innerWidth,h=innerHeight;rd.setSize(w,h,false);for(const c of[cam,cx])c.aspect=w/h;cam.fov=w<h?74:62;const hep=w<=700;
    if(dangXem>=0){const a=$('xem').querySelector('aside');hep?cx.setViewOffset(w,h,0,a.offsetHeight/2,w,h):cx.setViewOffset(w,h,a.offsetWidth/2,0,w,h);cx.userData={w:hep?w:w-a.offsetWidth,h:hep?h-a.offsetHeight:h};}
    if(!batDau)hep?cam.setViewOffset(w,h,0,h*.16,w,h):cam.setViewOffset(w,h,-w*.2,0,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix();cx.updateProjectionMatrix();ban=true;}
  addEventListener('resize',kho);kho();

  /* ---------- vòng vẽ */
  const tia=new T.Vector3(),mat=new T.Vector3(),tam=new T.Vector3();
  function buocToi(dt){
    if(dangXem>=0){ // xem hiện vật
      const{s}=trucX.userData,{w,h}=cx.userData,t=Math.tan(cx.fov*Math.PI/360),rong=Math.hypot(s.x,s.z*.8),k=innerHeight/h;const r=Math.max(s.y*k/(2*t),rong*k/(2*t*w/h))*1.22*zo;
      if(!ngon.size){qx+=vq;vq*=Math.exp(-dt*4);if(Math.abs(vq)<1e-4)vq=0;}
      trucX.rotation.set(qy,qx,0);cx.position.set(0,0,r+s.z*.3);cx.lookAt(0,0,0);
      const lech=innerWidth>700?(1-w/innerWidth):0;troM.lerp(tro,1-Math.exp(-dt*9));dx.position.set((troM.x+lech)*r*.62,troM.y*r*.45+.22*r,r*.36);dx.intensity=3.5*Math.pow(r,1.6);
      rd.render(sx,cx);return true;}
    let dong_=false;
    if(tu){tu.s+=dt/(giam?.01:tu.t);const s=Math.min(1,tu.s);let e=s*s*(3-2*s)*tu.l,i=0;while(i<tu.dai.length-1&&e>tu.dai[i]){e-=tu.dai[i];i++;}const a=tu.pts[i],b=tu.pts[i+1],f=e/tu.dai[i];vt.set(a[0]+(b[0]-a[0])*f,0,a[1]+(b[1]-a[1])*f);
      if(tu.d==='j'&&i===tu.dai.length-1&&huong)datHuong(0);buocDi+=dt;if(buocDi>.42){buocDi=0;chan();}if(s>=1)toiNoi();dong_=true;}
    else if(batDau&&con(nut)){cho+=dt;if(cho>5)dong_=true;}
    // nhìn theo đèn: chuột ở giữa thì nhìn thẳng, sang bên nào thì ngoảnh sang bên đó, không bao giờ xoay vòng
    troM.lerp(tro,1-Math.exp(-dt*14));if(troM.distanceTo(tro)>.0008)dong_=true;
    dich+=((tu?.15:1)-dich)*(1-Math.exp(-dt*4));if(Math.abs((tu?.15:1)-dich)>.002)dong_=true;
    const tx=Math.sign(troM.x)*Math.max(0,Math.abs(troM.x)-.12)/.88*(innerWidth<innerHeight?.8:.55)*(batDau?dich:.06);
    const dy=huong-yaw,dn_=tx-nghieng;yaw+=giam?dy:dy*(1-Math.exp(-dt*4));nghieng+=dn_*(1-Math.exp(-dt*5));if(Math.abs(dy)>.0008||Math.abs(dn_)>.0008)dong_=true;
    // đèn ra sát mép: quay tiếp về phía đó, đủ một vòng
    if(xDich!==null){const k=xDich-xoay;xoay+=giam?k:k*(1-Math.exp(-dt*4.5));dong_=true;if(Math.abs(k)<.01){xoay=xDich;if(!tu)xDich=null;}}
    else if(batDau&&!tu&&trongKhung){const m=.74,x=troM.x;if(Math.abs(x)>m){xoay+=Math.sign(x)*Math.min(1,(Math.abs(x)-m)/(.97-m))*1.7*dt;dong_=true;}}
    if(!tu){const g=Math.abs(gon(xoay+nghieng)),m=g>1.5?true:g<1.1?false:sau;if(m!==sau){sau=m;nutBam();loiDan();}}
    const lx=yaw-nghieng-xoay,pp=troM.y*.24;pitch+=(pp-pitch)*(1-Math.exp(-dt*8));if(Math.abs(pp-pitch)>.0006)dong_=true;
    // lùi lại sát tường đối diện khi nhìn ngang trong lối đi
    const q=[-Math.sin(lx),-Math.cos(lx)],z=vt.z;let ox=0,oz=0;if(!tu){if(nut==='s1'||nut==='s2')ox=-q[0]*.62;else if(TRAM[nut].h||nut==='gi'){ox=-q[0]*1.1;oz=-q[1]*1.1;}}
    lui.x+=(ox-lui.x)*(1-Math.exp(-dt*5));lui.z+=(oz-lui.z)*(1-Math.exp(-dt*5));
    const san=z>2.3?-1.35:z>.45?-1.35*(z-.45)/1.85:0,nh=tu&&!giam?Math.abs(Math.sin(buocDi/.42*Math.PI))*.03:0;
    cam.position.set(vt.x+lui.x,san+1.5+nh,z+lui.z);cam.rotation.set(pitch+(z>3?.10:0),lx,0,'YXZ');cam.updateMatrixWorld();
    const trongNha=z<.1,xaCua=z>-.5;if(!!mn.clippingPlanes!==xaCua){mn.clippingPlanes=xaCua?CAT:null;mn.needsUpdate=true;}const nhinRa=trongNha&&Math.abs(vt.x)<1.2&&Math.cos(lx)<.35;if(!!mt.clippingPlanes===xaCua){mt.clippingPlanes=xaCua?null:NGOAI;mt.needsUpdate=true;dat.material.clippingPlanes=mt.clippingPlanes;dat.material.needsUpdate=true;}thap.castShadow=xaCua;ngoai.visible=z>-1.4||nhinRa;sc.background.setHex(!trongNha?0x0b1226:nhinRa?0x16234a:0x030202);const ra=Math.max(0,Math.min(1,(z+.9)/2.4));troi.intensity=.012+1.1*ra;trang.intensity=1.7*ra;
    for(const v of vat)v.m.visible=!xaCua;man.visible=xaCua;be.visible=!xaCua;
    // đèn
    const bat=batDau?1:0;sang+=(bat-sang)*(1-Math.exp(-dt*7));tia.set(troM.x,troM.y,.5).unproject(cam).sub(cam.position).normalize();mat.set(.16,-.2,0).applyQuaternion(cam.quaternion).add(cam.position);den.position.copy(mat);tam.copy(cam.position).addScaledVector(tia,z>1?9:3.6);den.target.position.copy(tam);den.target.updateMatrixWorld();ban_tia.set(cam.position,tia);const cham1=trongNha?ban_tia.intersectObject(nha)[0]:0,xaT=trongNha?Math.min(9,cham1?cham1.distance:5):7;xaDen+=(xaT-xaDen)*(1-Math.exp(-dt*7));if(Math.abs(xaT-xaDen)>.02)dong_=true;den.intensity=sang*(trongNha?30*Math.pow(xaDen/3.2,1.15):75);
    if(sang>.01&&sang<.99)dong_=true;
    // tìm thấy
    dom.visible=false;
    if(batDau&&!tu)for(let i=0;i<vat.length;i++){const v=vat[i];tam.copy(v.tam).sub(cam.position);const l=tam.length();v.gan=v.thay.includes(nut)||l<3.2;if(!v.gan)continue;v.goc=Math.acos(Math.min(1,tam.dot(tia)/l));v.nguong=Math.max(.22,.6/l);if(v.thayRoi)continue;
      if(cho>5&&!dom.visible&&v.thay.includes(nut)){dom.visible=true;dom.position.copy(v.tam).addScaledVector(tam,-.35/l);dom.material.opacity=Math.min(1,(cho-5)/1.5)*(giam?.5:.32+.28*Math.sin(cho*2.6));}
      if(v.goc<v.nguong){v.giu+=dt;dong_=true;if(v.giu>.3){thay(i);break;}}else v.giu=0;}
    if(dong_||ban){ban=false;mui();rd.render(sc,cam);return true;}return false;}
  const lui=new T.Vector3(),ban_tia=new T.Raycaster();let xaDen=3;
  let tr=performance.now(),cham_=0,dem_=0;
  function vong(t){const d=Math.min(.05,(t-tr)/1000),that=t-tr;tr=t;const ve=buocToi(d);
    // máy yếu: giảm độ nét rồi giảm bóng
    if(ve){dem_++;cham_+=that>45?1:0;if(dem_===50){if(cham_>32&&dpr>.75){dpr=Math.max(.75,dpr*.75);rd.setPixelRatio(dpr);kho();}cham_=dem_=0;}}
    requestAnimationFrame(vong);}
  window.__kt={buocToi,vat,thay,xem,dong,rd,set:(n,x,y,g=0)=>{batDau=true;kho();$('mo').hidden=true;for(const k of['lai','dau','bando'])$(k).hidden=dangXem>=0;tu=null;nut=n;da.add(n);vt.set(TRAM[n].p[0],0,TRAM[n].p[1]);huong=yaw=TRAM[n].h*Math.PI/180;xoay=g*Math.PI/180;xDich=null;trongKhung=false;nghieng=0;sau=false;dich=1;tro.set(x,y);troM.set(x,y);sang=1;cho=0;capNhat();for(let i=0;i<14;i++)buocToi0(.1);buocToi(.001)},qxy:(a,b)=>{qx=a;qy=b;vq=0},tt:()=>({nut,yaw:+yaw.toFixed(2),nghieng:+nghieng.toFixed(2),xoay:+xoay.toFixed(2),lx:+(yaw-nghieng-xoay).toFixed(2),sau,z:+vt.z.toFixed(1),tu:!!tu,cho:+cho.toFixed(1),n:vat.filter(v=>v.thayRoi).length,dpr})};
  function buocToi0(dt){const r=rd.render;rd.render=()=>{};buocToi(dt);rd.render=r;ban=true;}
  $('tai').hidden=true;$('vao').hidden=false;veBanDo();buocToi(.016);if(!window.__dung)requestAnimationFrame(vong);window.__san=1;
}
const KICH=691420;
dung().catch(e=>{console.error(e);loi('Máy này chưa mở được cảnh 3D. Em thử dùng trình duyệt Chrome hoặc Edge mới nhất nhé.');});
