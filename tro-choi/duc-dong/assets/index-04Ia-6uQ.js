(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const bl=1600,Tl=900,mp=1060,gp=600,Na=1e3,_p=772,ei={chuong:{id:"chuong",name:"chuông",cap:"Chuông",badge:"Hình vòm rỗng · Hoa văn sen",summary:"Thân chuông hình vòm rỗng ruột, chạm hoa sen mềm mại, tiếng ngân trong trẻo kéo dài.",inspectNote:"Quan sát vòm chuông và hoa văn sen nổi đều quanh thân: thành đồng mỏng đều giúp tiếng chuông ngân trong và vang xa.",soundPraise:"Nghe tiếng chuông ngân trong trẻo, kéo dài chưa cháu!",fun:[.42,.03],cav:{cx:.42,cy:.555,w:.5,h:.66},dots:[[.5,.54],[.3,.34],[.7,.34],[.27,.78],[.5,.82],[.73,.78]]},cong:{id:"cong",name:"cồng",cap:"Cồng",badge:"Có núm nổi ở giữa",summary:"Mặt cồng tròn có núm nổi nhô lên ở chính giữa và gờ chuyển bậc rõ, tiếng trầm ấm vang xa.",inspectNote:"Điểm nhận biết quan trọng: Cồng CÓ NÚM NỔI nhô cao ngay chính giữa mặt và có gờ chuyển bậc rõ — khi gõ vào núm âm trầm ấm vang xa!",soundPraise:"Tiếng cồng trầm ấm, vang xa khắp làng nghề Phước Kiều!",fun:[.43,.03],cav:{cx:.44,cy:.515,w:.76,h:.82},dots:[-90,-30,30,90,150,210].map(i=>[.5+.36*Math.cos(i*Math.PI/180),.5+.36*Math.sin(i*Math.PI/180)])},chieng:{id:"chieng",name:"chiêng",cap:"Chiêng",badge:"Mặt phẳng · Không có núm",summary:"Mặt chiêng phẳng đều hoàn toàn, KHÔNG có núm nổi ở giữa, tiếng rền vang lan rộng.",inspectNote:"Điểm nhận biết quan trọng: Chiêng có MẶT PHẲNG hoàn toàn, KHÔNG có núm nổi như cồng — tiếng chiêng rền vang lan rộng khắp không gian!",soundPraise:"Tiếng chiêng rền vang, lan rộng khắp xưởng đúc đồng!",fun:[.42,.03],cav:{cx:.44,cy:.505,w:.76,h:.82},dots:[-90,-30,30,90,150,210].map(i=>[.5+.36*Math.cos(i*Math.PI/180),.5+.36*Math.sin(i*Math.PI/180)])}},yp=["bac1","bac2","bac3","bac4","bac5","bac6","bac_full","banchai","be","chau","co","dat","dui","gao_day","gao_rong","giaygio","giua","khanbong","khanlau","lo_chay","lo_than","lo_trong","noi_dat","noi_dat_day","tay_be","tay_bua","tay_cho","tay_co","tay_dui","tay_giua","tay_kep","tay_khan","tay_miet","tay_muc","tay_muc_sap","tay_muc_dat","tay_nam","tay_nhao","tay_que","tay_up","tay_vo","tay_voc","thoi_dong","thoi_thiec","thungson","xeng_rong","xeng_day","sot_than","than_cuc","mc_chuong","mc_cong","mc_chieng","bg_bench","bg_kiln","bg_ws_new","chau_dat","khay_sap","gia_treo","tay_gang_cho","tay_gang_gao_rong","tay_gang_gao_day","tay_gang_gao_rot","icon_thia","icon_miet","icon_que","icon_vo","icon_xeng","icon_kim","icon_bua"],xp=["sap_{p}_tho","sap_{p}_tron","sap_{p}_hv","dap_{p}_1","dap_{p}_2","dap_{p}_3","khuon_song_{p}","thao_{p}","khuon_nung_{p}_L","khuon_nung_{p}_R","khuon_ghep_{p}","tho_{p}","giua_{p}","bong_{p}","vo1_{p}","vo2_{p}"];function vp(){const i=[...yp];for(const e of Object.keys(ei))for(const t of xp)i.push(t.replace("{p}",e));return i}const nn=i=>GOI_URL(i==="bg_ws"?"./assets/bg_ws.jpg":`./assets/${i}.webp`),Xr={tay_up:{ax:.5,ay:.3,w:460,label:"Tay nặn",icon:"tay_up"},tay_nhao:{ax:.5,ay:.42,w:470,label:"Nhào đất",icon:"tay_nhao"},tay_que:{ax:.53,ay:.07,w:455,label:"Que khắc",icon:"icon_que"},tay_cho:{ax:.5,ay:.28,w:445,label:"Tay không",icon:"tay_cho"},tay_gang_cho:{ax:.5,ay:.28,w:455,label:"Găng chịu nhiệt",icon:"tay_gang_cho"},tay_muc:{ax:.44,ay:.16,w:500,label:"Thìa gỗ",icon:"icon_thia"},tay_muc_sap:{ax:.44,ay:.16,w:500,label:"Thìa đầy sáp",icon:"icon_thia"},tay_muc_dat:{ax:.44,ay:.16,w:500,label:"Thìa đầy đất",icon:"icon_thia"},tay_vo:{ax:.45,ay:.1,w:460,label:"Bàn vỗ gỗ",icon:"icon_vo"},tay_miet:{ax:.44,ay:.12,w:530,label:"Cây miết gỗ",icon:"icon_miet"},tay_co:{ax:.4,ay:.07,w:460,label:"Cọ sơn",icon:"co"},tay_khan:{ax:.56,ay:.38,w:455,label:"Khăn bóng",icon:"khanbong"},tay_kep:{ax:.37,ay:.12,w:465,label:"Kìm sắt",icon:"icon_kim"},tay_nam:{ax:.5,ay:.22,w:445,label:"Tay nắm",icon:"tay_nam"},tay_bua:{ax:.56,ay:.1,w:470,label:"Búa phá khuôn",icon:"icon_bua"},tay_giua:{ax:.38,ay:.05,w:460,label:"Giũa đồng",icon:"giua"},tay_dui:{ax:.42,ay:.13,w:460,label:"Dùi gõ thử",icon:"dui"},tay_voc:{ax:.5,ay:.42,w:420,label:"Tay vốc",icon:"tay_voc"},tay_gang_gao_rong:{ax:.29,ay:.87,w:400,label:"Gáo múc đồng",icon:"gao_rong"},tay_gang_gao_day:{ax:.29,ay:.87,w:400,label:"Gáo đồng nóng",icon:"gao_day"},tay_gang_gao_rot:{ax:.311,ay:.965,w:460,label:"Đang rót đồng",icon:"gao_day"},xeng_rong:{ax:.17,ay:.15,w:430,label:"Xẻng xúc than",icon:"icon_xeng"},xeng_day:{ax:.17,ay:.15,w:430,label:"Xẻng đầy than",icon:"icon_xeng"}},Rd=[{t:"Tạo mẫu",i:i=>`sap_${i}_hv`},{t:"Tạo khuôn",i:i=>`khuon_song_${i}`},{t:"Nấu đồng",i:()=>"noi_dat_day"},{t:"Rót đồng",i:()=>"gao_day"},{t:"Hoàn thiện",i:i=>`bong_${i}`}],Mp=["Người thợ làng Phước Kiều phác thảo, đắp và nặn mẫu bằng sáp ong, đất sét hoặc gỗ, rồi miết phẳng và khắc hoa văn thật sắc nét trước khi làm khuôn.","Khuôn ngoài làm từ đất sét, trấu và giấy gió; thao (lõi trong) làm từ đất bùn củ, trấu và bột chịu nhiệt. Khuôn được nung 700°C, quét sơn chịu nhiệt rồi nung lại ở 500°C cho bền chắc.","Đồng, thiếc và các kim loại phụ được phối trộn theo bí quyết gia truyền rồi nấu trong lò than rực lửa cho tới khi chảy lỏng hoàn toàn.","Đồng nóng chảy phải được rót từ từ, liên tục và thật chuẩn vào miệng phễu để đồng điền đầy mọi ngóc ngách khe hở giữa khuôn ngoài và lõi thao.","Làng nghề đúc đồng Phước Kiều (Điện Bàn) đã có hơn 400 năm lịch sử. Người thợ không chỉ đúc chuông, cồng, chiêng mà còn gìn giữ tiếng ngân vang truyền thống của quê hương."],Cd={chuong:{w:1100,h:733,summary:"Đồng nóng chảy rót qua miệng phễu sẽ chảy xuống <b>khe hở giữa khuôn ngoài và lõi thao</b>, tạo thành thân chuông rỗng ruột, thành đồng mỏng đều.",sprue:"M 418 52 L 456 52 L 444 198 L 430 198 Z",cavity:"M 437 195 C 342 200 286 248 268 338 L 228 656 L 262 656 L 302 350 C 318 272 365 232 437 232 C 509 232 558 272 575 350 L 614 656 L 648 656 L 608 338 C 588 248 532 200 437 195 Z",fillBottomY:658,fillTopY:192,pins:[{x:43,y:7.2,title:"Miệng phễu rót",desc:"Miệng phễu ở đỉnh khuôn giúp dẫn dòng đồng nóng chảy đi thẳng vào bên trong mà không bị tràn."},{x:61.5,y:34.5,title:"Khuôn ngoài",desc:"Hai nửa khuôn đất đã nung đỏ 700°C và đai sắt chặt, định hình mặt ngoài và hoa văn chuông."},{x:54.5,y:52.5,title:"Khoang lớp đồng",desc:"Khe hở mỏng đều giữa khuôn ngoài và thao — nơi đồng nóng chảy lấp đầy để tạo thành chiếc chuông!"},{x:44.5,y:69,title:"Thao (lõi trong)",desc:"Lõi đất chịu nhiệt đặt giữa lòng khuôn giúp chuông rỗng ruột để khi gõ ngân vang trong trẻo."}]},cong:{w:1100,h:557,summary:"Khuôn đúc cồng có <b>phần lõm sâu ở chính giữa</b> tạo thành <b>núm cồng nổi</b> và gờ chuyển bậc rõ ràng — khác hẳn mặt chiêng phẳng!",sprue:"M 114 148 L 132 148 L 128 308 L 114 308 Z",cavity:"M 86 306 L 194 306 C 216 306 218 368 242 368 L 418 368 C 446 368 454 416 488 416 C 522 416 530 368 558 368 L 722 368 C 746 368 748 306 772 306 L 852 306 L 852 320 L 774 320 C 758 320 756 382 726 382 L 560 382 C 538 382 528 430 488 430 C 448 430 438 382 416 382 L 238 382 C 208 382 206 320 190 320 L 86 320 Z",fillBottomY:432,fillTopY:300,pins:[{x:12.2,y:14,title:"Miệng phễu rót",desc:"Cửa rót đồng đặt ở mép trên để dòng đồng nóng chảy men theo ống dẫn xuống lòng khuôn cồng."},{x:74,y:26.5,title:"Khuôn ngoài",desc:"Vỏ khuôn chịu nhiệt ôm kín bên ngoài, giữ chắc dáng tròn và độ dày đều cho mặt cồng."},{x:63,y:47,title:"Thao (lõi trong)",desc:"Lõi thao tạo độ sâu mặt sau và chừa đúng khe hở hình dáng chiếc cồng ở mặt dưới."},{x:68.5,y:63.5,title:"Gờ chuyển bậc rõ",desc:"Phần vành chuyển bậc giữa thành cồng và mặt cồng, giúp âm thanh cộng hưởng trầm sâu."},{x:45.5,y:76,title:"Núm cồng nổi",desc:"Điểm khác biệt lớn nhất của CỒNG: phần núm lồi tròn ngay giữa mặt — nơi người chơi gõ dùi vào!"}]},chieng:{w:1100,h:557,summary:"Mặt cắt khuôn đúc chiêng cho thấy <b>khe đồng chạy thẳng phẳng lì, KHÔNG có núm nổi</b> ở chính giữa — tạo nên chất âm rền vang đặc trưng.",sprue:"M 114 176 L 130 176 L 128 345 L 114 345 Z",cavity:"M 114 338 L 130 338 L 132 344 L 800 344 L 808 328 L 818 330 L 808 358 L 122 358 C 116 358 114 352 114 345 Z",fillBottomY:360,fillTopY:325,pins:[{x:12,y:17.5,title:"Miệng phễu rót",desc:"Nơi rót đồng nóng chảy chảy thẳng xuống khe phẳng ở đáy khuôn chiêng."},{x:72,y:25.5,title:"Khuôn ngoài",desc:"Khuôn đất nung chắc chắn giữ đồng nóng chảy lan đều thành bản chiêng tròn."},{x:66.5,y:50,title:"Thao (lõi trong)",desc:"Lõi thao ép phẳng phía trên giúp mặt chiêng đều đặn, không bị dày mỏng lệch nhau."},{x:47,y:63,title:"Mặt chiêng phẳng (Không có núm)",desc:"Điểm phân biệt ngay với cồng: CHIÊNG có mặt phẳng hoàn toàn, KHÔNG có núm nổi ở giữa!"}]}},Rh=[{q:"Câu hỏi nhanh của Chú Năm: Làm sao phân biệt Cồng và Chiêng ngay từ cái nhìn đầu tiên?",opts:[{t:"Cồng có núm nổi ở giữa mặt, còn Chiêng mặt phẳng không có núm",ok:!0},{t:"Cồng làm bằng đất sét, còn Chiêng làm bằng sáp ong",ok:!1},{t:"Cả Cồng và Chiêng đều có núm nhọn giống hệt nhau",ok:!1}],explain:"Chuẩn xác! Cồng luôn có núm nổi tròn ở giữa mặt, còn Chiêng thì mặt phẳng hoàn toàn không có núm."},{q:"Câu hỏi nhanh của Chú Năm: Vì sao người thợ phải đặt lõi “thao” vào giữa khuôn trước khi rót đồng?",opts:[{t:"Để tạo phần rỗng bên trong giúp chuông, cồng, chiêng ngân vang",ok:!0},{t:"Để làm trang trí bên ngoài cho đẹp hơn",ok:!1},{t:"Để tiết kiệm lửa khi nung khuôn",ok:!1}],explain:"Chính xác! Thao chừa khe hở đều với khuôn ngoài giúp sản phẩm rỗng ruột, thành đồng mỏng đều nên âm thanh mới vang xa."},{q:"Câu hỏi nhanh của Chú Năm: Khuôn đất sau khi nung 700°C và quét sơn chịu nhiệt cần nung lại ở nhiệt độ nào?",opts:[{t:"Khoảng 500°C để lớp sơn bám chắc, chịu được đồng nóng chảy",ok:!0},{t:"Chỉ cần phơi gió 30°C là đủ",ok:!1},{t:"Nhúng ngay vào nước lạnh cho cứng",ok:!1}],explain:"Giỏi lắm! Nung lại ở 500°C giúp lớp sơn chịu nhiệt bám chặt, bề mặt đồng đúc ra mịn đẹp hơn hẳn."}],Pd={clay:{vol:.95,pitchVar:.08},carve:{vol:.9,pitchVar:.08},pat:{vol:1,pitchVar:.06},coal_pour:{vol:.95,pitchVar:.06},fire_whoosh:{vol:1,pitchVar:.05},clink:{vol:.95,pitchVar:.07},molten_scoop:{vol:1,pitchVar:.05},crack:{vol:1.05,pitchVar:.07},shatter:{vol:1.05,pitchVar:.05},file_rasp:{vol:.9,pitchVar:.09},polish:{vol:.85,pitchVar:.08},bell_strike:{vol:.95,pitchVar:.02},gong_bossed:{vol:.98,pitchVar:.02},gong_flat:{vol:.95,pitchVar:.02}},Sp=["loop_fire","loop_pour"],bp=[...Object.keys(Pd),...Sp];class Tp{constructor(){this.ac=null,this.master=null,this.sfxGain=null,this.noiseBuf=null,this.buffers=new Map,this.loops={},this.soundOn=!0,this.musicOn=!0,this.voiceOn=!0,this._loading=!1,this.bgmEl=null,this._bgmBaseVol=.52,this._bgmDuckVol=.24,this._bgmTargetVol=.52,this._bgmTimer=null,this._strikeDuckTimer=null,this.voiceEl=null,this._lastPraise=-1,this._throttle={}}init(){if(!this.ac)try{const e=window.AudioContext||window.webkitAudioContext;this.ac=new e;const t=this.ac.createDynamicsCompressor();t.threshold.value=-10,t.ratio.value=5,t.connect(this.ac.destination),this.master=this.ac.createGain(),this.master.gain.value=this.soundOn?1:0,this.master.connect(t),this.sfxGain=this.ac.createGain(),this.sfxGain.gain.value=1.25,this.sfxGain.connect(this.master),this.noiseBuf=this.ac.createBuffer(1,this.ac.sampleRate*2,this.ac.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1}catch{this.ac=null}this.ac&&this.ac.state==="suspended"&&this.ac.resume().catch(()=>{}),this.ac&&!this._loading&&this._preload(),this.ensureBgm()}ensureBgm(){if(!this.bgmEl){const e=new Audio("./audio/bgm_workshop.mp3?v=2");e.loop=!0,e.volume=0,this.bgmEl=e}this.soundOn&&this.musicOn&&(this.bgmEl.paused&&this.bgmEl.play().catch(()=>{}),this._syncBgmVol())}_fadeBgmTo(e){this._bgmTargetVol=e,this.bgmEl&&(this._bgmTimer&&clearInterval(this._bgmTimer),this._bgmTimer=setInterval(()=>{if(!this.bgmEl){clearInterval(this._bgmTimer),this._bgmTimer=null;return}const t=this.bgmEl.volume,n=this._bgmTargetVol-t;Math.abs(n)<.008?(this.bgmEl.volume=Math.max(0,Math.min(1,this._bgmTargetVol)),this._bgmTargetVol<=.001&&(!this.soundOn||!this.musicOn)&&this.bgmEl.pause(),clearInterval(this._bgmTimer),this._bgmTimer=null):this.bgmEl.volume=Math.max(0,Math.min(1,t+n*.22))},35))}_syncBgmVol(){if(!this.soundOn||!this.musicOn){this._fadeBgmTo(0);return}const e=!!(this.voiceEl||this._strikeDuckTimer);this._fadeBgmTo(e?this._bgmDuckVol:this._bgmBaseVol)}toggleMusic(){return this.init(),this.musicOn=!this.musicOn,this.musicOn&&this.soundOn&&(this.ensureBgm(),this.play("pop")),this._syncBgmVol(),this.musicOn}_preload(){this._loading=!0,bp.forEach(async e=>{try{const t=await fetch(`./audio/sfx/${e}.mp3?v=2`);if(!t.ok)return;const n=await t.arrayBuffer();if(!this.ac)return;const s=await this.ac.decodeAudioData(n);this.buffers.set(e,s)}catch{}})}toggleSound(){return this.init(),this.soundOn=!this.soundOn,this.master&&this.ac&&this.master.gain.setTargetAtTime(this.soundOn?1:0,this.ac.currentTime,.04),this.soundOn?(this.ensureBgm(),this.play("pop")):(this.stopVoice(),this.stopLoops()),this._syncBgmVol(),this.soundOn}canThrottle(e,t){const n=performance.now();return this._throttle[e]&&n-this._throttle[e]<t?!1:(this._throttle[e]=n,!0)}_playBuf(e,t=.85,n=.04,s=1){const r=this.buffers.get(e);if(!r||!this.ac||!this.soundOn)return!1;const o=this.ac.createBufferSource();o.buffer=r;const a=n?(Math.random()*2-1)*n:0;o.playbackRate.value=Math.max(.5,s+a);const l=this.ac.createGain();return l.gain.value=t,o.connect(l),l.connect(this.sfxGain),o.start(),!0}tone(e,t,n={}){if(!this.ac||!this.soundOn)return;const s=this.ac.currentTime+(n.when||0),r=this.ac.createOscillator(),o=this.ac.createGain();r.type=n.type||"sine",r.frequency.setValueAtTime(e,s),n.glide&&r.frequency.exponentialRampToValueAtTime(n.glide,s+t*.65),o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(n.vol||.2,s+(n.attack||.005)),o.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(this.sfxGain),r.start(s),r.stop(s+t+.05)}noise(e,t={}){if(!this.ac||!this.soundOn||!this.noiseBuf)return;const n=this.ac.currentTime+(t.when||0),s=this.ac.createBufferSource();s.buffer=this.noiseBuf;const r=this.ac.createBiquadFilter();r.type=t.type||"bandpass",r.frequency.value=t.f||1e3,r.Q.value=t.q||1;const o=this.ac.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(t.vol||.2,n+(t.attack||.005)),o.gain.exponentialRampToValueAtTime(1e-4,n+e),s.connect(r),r.connect(o),o.connect(this.sfxGain),s.start(n,Math.random()),s.stop(n+e+.05)}setLoop(e,t){if(!this.ac)return;const n=this.soundOn?Math.max(0,Math.min(1,t)):0;if(!n&&!this.loops[e])return;if(!this.loops[e]){const o=`loop_${e}`,a=this.buffers.get(o),l=this.ac.createBufferSource();l.loop=!0;const c=this.ac.createGain();if(c.gain.value=0,a)l.buffer=a,l.connect(c);else{l.buffer=this.noiseBuf;const h=this.ac.createBiquadFilter();h.type=e==="pour"?"highpass":"lowpass",h.frequency.value=e==="pour"?2200:520,h.Q.value=.8,l.connect(h),h.connect(c)}c.connect(this.sfxGain),l.start(),this.loops[e]={src:l,g:c,isSample:!!a}}const s=this.loops[e],r=s.isSample?.65:.25;s.g.gain.setTargetAtTime(n*r,this.ac.currentTime,.08)}stopLoops(){if(this.ac)for(const e in this.loops)this.loops[e].g.gain.setTargetAtTime(0,this.ac.currentTime,.05)}play(e){if(!this.ac||!this.soundOn)return;const t=Pd[e];if(!(t&&this._playBuf(e,t.vol,t.pitchVar)))switch(e){case"clay":this.noise(.14,{f:280,type:"lowpass",vol:.35}),this.tone(95,.16,{vol:.2});break;case"carve":this.noise(.1,{f:3600,q:2.5,vol:.16});break;case"pat":case"thud":this.tone(118,.18,{vol:.28}),this.noise(.1,{f:360,type:"lowpass",vol:.22});break;case"coal_pour":this.noise(.24,{f:800,q:.9,vol:.24});break;case"fire_whoosh":this.noise(.85,{f:460,type:"lowpass",vol:.42,attack:.18});break;case"clink":this.tone(1260,.34,{vol:.14}),this.tone(1910,.28,{vol:.08});break;case"molten_scoop":this.noise(.32,{f:750,q:1.4,vol:.22}),this.tone(180,.28,{vol:.08,glide:120});break;case"crack":this.noise(.26,{f:1600,q:.8,vol:.48}),this.tone(82,.22,{vol:.3});break;case"shatter":this.noise(.42,{f:1100,q:.6,vol:.5}),this.tone(72,.3,{vol:.28});break;case"file_rasp":this.noise(.1,{f:2600,q:2.8,vol:.18});break;case"polish":this.noise(.12,{f:1450,q:.6,vol:.09});break;case"pop":this.tone(660,.085,{type:"triangle",vol:.15});break;case"ok":this.tone(740,.14,{type:"triangle",vol:.2}),this.tone(1046.5,.24,{type:"triangle",vol:.22,when:.09});break;case"big":[523.25,659.25,783.99,1046.5].forEach((n,s)=>{this.tone(n,.38,{type:"triangle",vol:.2,when:s*.095})});break;case"warn":this.tone(330,.18,{type:"triangle",vol:.22}),this.tone(247,.26,{type:"triangle",vol:.22,when:.15});break;default:this.tone(520,.08,{vol:.12})}}strikeInstrument(e,t=.9,n=0){if(!this.ac||!this.soundOn)return;this._strikeDuckTimer&&clearTimeout(this._strikeDuckTimer),this._strikeDuckTimer=setTimeout(()=>{this._strikeDuckTimer=null,this._syncBgmVol()},3400),this._syncBgmVol();const s=e==="chuong"?"bell_strike":e==="cong"?"gong_bossed":"gong_flat",r=1+n*.05+(Math.random()-.5)*.015,o=this._playBuf(s,.85*t,0,r),a=o?.22*t:.68*t,l=this.ac,c=l.currentTime,h=l.createGain();h.gain.value=a,h.connect(this.sfxGain);const u={chuong:{f:466,p:[[.5,.35,5.2],[1,1,4.4],[1.19,.45,3],[1.5,.38,2.5],[2,.32,2],[2.67,.18,1.2]]},cong:{f:196,p:[[1,1,4.5],[1.004,.72,4.5],[2,.3,2.1],[2.76,.2,1.5],[3.5,.09,1]],glide:.985},chieng:{f:165,p:[[1,.5,2.8],[1.47,.55,2.5],[1.95,.5,2.1],[2.6,.42,1.8],[3.3,.34,1.4],[4.1,.28,1.1]],glide:1.03,sh:1}}[e];u.p.forEach(([p,g,M])=>{const f=l.createOscillator(),m=l.createGain(),y=u.f*p*r;u.glide?(f.frequency.setValueAtTime(y*u.glide,c),f.frequency.exponentialRampToValueAtTime(y,c+.68)):f.frequency.value=y,m.gain.setValueAtTime(1e-4,c),m.gain.exponentialRampToValueAtTime(g*.24,c+.006),m.gain.exponentialRampToValueAtTime(1e-4,c+M),f.connect(m),m.connect(h),f.start(c),f.stop(c+M+.08)}),!o&&u.sh&&this.noise(1.6,{f:2900,q:1.2,vol:.07*t,attack:.05})}toggleVoice(){return this.init(),this.voiceOn=!this.voiceOn,this.voiceOn?this.play("pop"):this.stopVoice(),this.voiceOn}playVoice(e){if(this.stopVoice(),!e||/^guide_/.test(e)||!this.soundOn||!this.voiceOn)return;const t=new Audio(`./audio/voice/${e}.mp3`);t.volume=1,this.voiceEl=t,this._syncBgmVol();const n=()=>{this.voiceEl===t&&(this.voiceEl=null,this._syncBgmVol())};t.onended=n,t.onerror=n,t.play().catch(n)}stopVoice(){if(this.voiceEl){try{this.voiceEl.pause(),this.voiceEl.currentTime=0}catch{}this.voiceEl=null,this._syncBgmVol()}}playPraise(e="stage"){if(e==="chuong")return this.playVoice("praise_chuong");if(e==="cong")return this.playVoice("praise_cong");if(e==="chieng")return this.playVoice("praise_chieng");if(e==="quiz")return this.playVoice("praise_quiz");const t=5;let n=Math.random()*t|0;n===this._lastPraise&&(n=(n+1)%t),this._lastPraise=n,this.playVoice(`praise_${n+1}`)}playRemind(e="wrong"){const t={tool:"remind_tool",hot:"remind_hot",spill:"remind_spill",quiz:"remind_quiz",wrong:"remind_wrong"};this.playVoice(t[e]||"remind_wrong")}}const lo=1600,co=900,wp=.8,Ep=150,Ap=48,Rp=24,Cp=16,ot=(i,e)=>i+Math.random()*(e-i),wl=new Float32Array(8),El=new Float32Array(8);for(let i=0;i<8;i++){const e=i%2?.35:1,t=i*Math.PI/4;wl[i]=Math.cos(t)*e,El[i]=Math.sin(t)*e}function Pp(i){if(typeof i=="string"&&i[0]==="#"){const e=i.slice(1);if(e.length===6)return[parseInt(e.slice(0,2),16)||255,parseInt(e.slice(2,4),16)||210,parseInt(e.slice(4,6),16)||80];if(e.length===3)return[parseInt(e[0]+e[0],16)||255,parseInt(e[1]+e[1],16)||210,parseInt(e[2]+e[2],16)||80]}return[255,210,90]}function Lp(i){const n=document.createElement("canvas");n.width=40,n.height=40;const s=n.getContext("2d"),[r,o,a]=Pp(i),l=s.createRadialGradient(20,20,0,20,20,20);return l.addColorStop(0,`rgba(${Math.min(255,r+55)}, ${Math.min(255,o+55)}, ${Math.min(255,a+55)}, 1)`),l.addColorStop(.28,`rgba(${r}, ${o}, ${a}, 0.88)`),l.addColorStop(.6,`rgba(${r}, ${o}, ${a}, 0.28)`),l.addColorStop(1,`rgba(${r}, ${o}, ${a}, 0)`),s.fillStyle=l,s.fillRect(0,0,40,40),n}function Dp(){const t=document.createElement("canvas");t.width=64,t.height=64;const n=t.getContext("2d"),s=n.createRadialGradient(32,32,2,32,32,32);return s.addColorStop(0,"rgba(255, 250, 240, 1)"),s.addColorStop(.55,"rgba(255, 250, 240, 0.42)"),s.addColorStop(1,"rgba(255, 250, 240, 0)"),n.fillStyle=s,n.fillRect(0,0,64,64),t}function Ip(){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d"),s=n.createRadialGradient(64,64,3,64,64,64);return s.addColorStop(0,"rgba(255, 248, 200, 0.94)"),s.addColorStop(.38,"rgba(255, 145, 20, 0.65)"),s.addColorStop(.75,"rgba(255, 80, 0, 0.22)"),s.addColorStop(1,"rgba(255, 60, 0, 0)"),n.fillStyle=s,n.fillRect(0,0,128,128),t}function ho(i,e){const t=i.length-1;e!==t&&(i[e]=i[t]),i.pop()}class Np{constructor(e){this.cv=e,this.ctx=e.getContext("2d",{alpha:!0}),this._scale=wp;const t=Math.round(lo*this._scale),n=Math.round(co*this._scale);(this.cv.width!==t||this.cv.height!==n)&&(this.cv.width=t,this.cv.height=n),this.ctx.setTransform(this._scale,0,0,this._scale,0,0),this.particles=[],this.shards=[],this.ripples=[],this.steamPuffs=[],this.motes=[],this.ambientSun=!1,this.stream=null,this.pourSplash=null,this.ambientKiln=null,this.t=0,this._hasDrawn=!1,this._sunRenderAcc=0,this._glowCache=new Map,this._steamSprite=Dp(),this._funnelSprite=Ip()}_getGlowSprite(e){let t=this._glowCache.get(e);return t||(t=Lp(e),this._glowCache.size<32&&this._glowCache.set(e,t)),t}_pushParticle(e){this.particles.length>=Ep?this.particles[Math.random()*this.particles.length|0]=e:this.particles.push(e)}clear(){this.particles.length=0,this.shards.length=0,this.ripples.length=0,this.steamPuffs.length=0,this.stream=null,this.pourSplash=null,this.ambientKiln=null,this._hasDrawn&&(this.ctx.clearRect(0,0,lo,co),this._hasDrawn=!1)}setAmbientSun(e){const t=!!e;if(this.ambientSun!==t&&(this.ambientSun=t,this._sunRenderAcc=.1,t&&this.motes.length===0))for(let n=0;n<16;n++)this.motes.push({x:ot(120,1540),y:ot(80,820),vx:ot(-14,-4),vy:ot(4,15),r:ot(2.2,5),ph:ot(0,Math.PI*2)})}confetti(e,t,n=36){const s=["#ffcf3a","#ff7b00","#fff4b8","#4ade80","#f43f5e","#fbbf24"],r=Math.min(n,48);for(let o=0;o<r;o++){const a=-Math.PI/2+ot(-1.3,1.3),l=ot(180,480);this._pushParticle({x:e+ot(-80,80),y:t+ot(-30,30),vx:Math.cos(a)*l,vy:Math.sin(a)*l-ot(60,140),g:420,r:ot(5,10),col:s[Math.random()*s.length|0],glow:Math.random()<.4,life:ot(.95,1.65),age:0,floorY:920,bounce:.2,shape:Math.random()<.45?"star":"dot"})}}setAmbientKiln(e){this.ambientKiln=e}setStream(e){this.stream=e}setPourSplash(e){this.pourSplash=e}burst(e,t,n={}){const s=n.n||8,r=n.colors||[n.color||"#ffd54a"];for(let o=0;o<s;o++){const a=(n.dir??-Math.PI/2)+(Math.random()-.5)*(n.spread??Math.PI*2),l=ot(n.spdMin??50,n.spdMax??190);this._pushParticle({x:e+ot(-6,6),y:t+ot(-6,6),vx:Math.cos(a)*l,vy:Math.sin(a)*l,g:n.gravity??340,r:ot(n.rMin??3,n.rMax??7),col:r[Math.random()*r.length|0],glow:!!n.glow,life:ot(n.lifeMin??.35,n.lifeMax??.78),age:0,floorY:n.floorY??860,bounce:n.bounce??.32,shape:n.shape||"dot"})}}sparkles(e,t,n=12,s=45){for(let r=0;r<n;r++){const o=Math.random()*Math.PI*2,a=Math.random()*s;this._pushParticle({x:e+Math.cos(o)*a,y:t+Math.sin(o)*a,vx:Math.cos(o)*ot(25,95),vy:Math.sin(o)*ot(25,95)-35,g:40,r:ot(5,11),col:Math.random()<.5?"#fff9d0":"#ffcf3a",glow:!0,life:ot(.45,.85),age:0,shape:"star"})}}shatterMold(e,t,n=22,s=855){const r=["#b85d38","#9e4b2a","#c96f48","#7d3a20","#d18058"];for(let o=0;o<n&&!(this.shards.length>=Ap);o++){const a=-Math.PI/2+ot(-1.35,1.35),l=ot(180,460),c=[],h=4+(Math.random()*3|0),d=ot(14,34);for(let u=0;u<h;u++){const p=u/h*Math.PI*2+ot(-.2,.2),g=d*ot(.65,1.15);c.push([Math.cos(p)*g,Math.sin(p)*g])}this.shards.push({x:e+ot(-70,70),y:t+ot(-90,60),vx:Math.cos(a)*l,vy:Math.sin(a)*l-ot(60,140),rot:ot(0,Math.PI*2),vrot:ot(-9,9),verts:c,col:r[Math.random()*r.length|0],life:ot(1.1,1.65),age:0,floorY:s+ot(-15,25)})}this.burst(e,t,{n:16,colors:["#d48a62","#a85a38","#e6c2a0"],spdMin:60,spdMax:220,rMin:5,rMax:12,gravity:220,lifeMin:.45,lifeMax:.9})}steam(e,t,n=60){this.steamPuffs.length>=Rp||this.steamPuffs.push({x:e+ot(-n,n),y:t,vx:ot(-18,18),vy:ot(-85,-45),r:ot(16,28),age:0,life:ot(1.4,2.2)})}ripple(e,t,n="rgba(255, 230, 145, 0.9)",s=260,r=1.05){this.ripples.length>=Cp&&this.ripples.shift(),this.ripples.push({x:e,y:t,color:n,maxR:s,dur:r,age:0})}_hasDynamicEffects(){return this.particles.length>0||this.shards.length>0||this.ripples.length>0||this.steamPuffs.length>0||this.stream!==null&&this.stream.flow>.03||this.pourSplash!==null&&this.pourSplash.flow>.03}update(e){this.t+=e;const t=this.ambientKiln&&this.ambientKiln.intensity>.15,n=this.pourSplash&&this.pourSplash.flow>.1||this.stream&&this.stream.flow>.1;if(!(!this.ambientSun&&!t&&!n&&!this._hasDynamicEffects())){if(t&&Math.random()<e*(6+this.ambientKiln.intensity*14)){const s=this.ambientKiln;this._pushParticle({x:s.x+ot(-95,95),y:s.y+ot(-15,10),vx:ot(-32,32),vy:ot(-165,-75)*(.7+s.intensity*.5),g:-22,r:ot(2.2,5),col:Math.random()<.45?"#fff2a6":"#ff8c1a",glow:!0,life:ot(.7,1.4),age:0,shape:"dot"})}if(n){const s=this.pourSplash&&this.pourSplash.flow>.1?this.pourSplash.x:this.stream.x1,r=this.pourSplash&&this.pourSplash.flow>.1?this.pourSplash.y:this.stream.y1+4;Math.random()<e*28&&this.burst(s,r,{n:1,colors:["#fff6c4","#ffcf3a","#ff7b00"],dir:-Math.PI/2,spread:1.9,spdMin:65,spdMax:195,rMin:2,rMax:4.5,glow:!0,gravity:540,lifeMin:.24,lifeMax:.5,floorY:r+420})}for(let s=this.particles.length-1;s>=0;s--){const r=this.particles[s];if(r.age+=e,r.age>=r.life){ho(this.particles,s);continue}r.vy+=r.g*e,r.x+=r.vx*e,r.y+=r.vy*e,r.floorY&&r.y>r.floorY&&(r.y=r.floorY,r.vy*=-(r.bounce??.3),r.vx*=.72)}for(let s=this.shards.length-1;s>=0;s--){const r=this.shards[s];if(r.age+=e,r.age>=r.life){ho(this.shards,s);continue}r.vy+=920*e,r.x+=r.vx*e,r.y+=r.vy*e,r.rot+=r.vrot*e,r.y>r.floorY&&(r.y=r.floorY,r.vy*=-.34,r.vx*=.68,r.vrot*=.6)}for(let s=this.steamPuffs.length-1;s>=0;s--){const r=this.steamPuffs[s];if(r.age+=e,r.age>=r.life){ho(this.steamPuffs,s);continue}r.x+=r.vx*e+Math.sin(this.t*3+s)*12*e,r.y+=r.vy*e,r.r+=24*e}for(let s=this.ripples.length-1;s>=0;s--){const r=this.ripples[s];r.age+=e,r.age>=r.dur&&ho(this.ripples,s)}if(this.ambientSun){this._sunRenderAcc+=e;for(let s=0;s<this.motes.length;s++){const r=this.motes[s];r.x+=(r.vx+Math.sin(this.t*.9+r.ph)*8)*e,r.y+=(r.vy+Math.cos(this.t*.7+r.ph)*4)*e,r.x<40&&(r.x=1560),r.y>860&&(r.y=60,r.x=ot(250,1560))}}}}render(){const e=this._hasDynamicEffects();if(!e&&!this.ambientSun){this._hasDrawn&&(this.ctx.clearRect(0,0,lo,co),this._hasDrawn=!1);return}if(!e&&this.ambientSun){if(this._sunRenderAcc<.05)return;this._sunRenderAcc=0}const t=this.ctx;if(t.clearRect(0,0,lo,co),this._hasDrawn=!0,this.ambientSun){t.fillStyle="rgba(255, 236, 175, 0.22)",t.beginPath();for(let n=0;n<this.motes.length;n+=2){const s=this.motes[n];t.moveTo(s.x+s.r,s.y),t.arc(s.x,s.y,s.r,0,Math.PI*2)}t.fill(),t.fillStyle="rgba(255, 236, 175, 0.30)",t.beginPath();for(let n=1;n<this.motes.length;n+=2){const s=this.motes[n];t.moveTo(s.x+s.r,s.y),t.arc(s.x,s.y,s.r,0,Math.PI*2)}t.fill()}if(this.steamPuffs.length>0){for(let n=0;n<this.steamPuffs.length;n++){const s=this.steamPuffs[n],r=s.age/s.life;t.globalAlpha=Math.sin(r*Math.PI)*.42,t.drawImage(this._steamSprite,s.x-s.r,s.y-s.r,s.r*2,s.r*2)}t.globalAlpha=1}if(this.stream&&this.stream.flow>.03){const{x0:n,y0:s,x1:r,y1:o,flow:a}=this.stream,l=n+(r-n)*.25-12,c=s+(o-s)*.35,h=Math.sin(this.t*28)*1.8;t.save(),t.lineCap="round",t.strokeStyle=`rgba(255, 115, 0, ${.42*a})`,t.lineWidth=(28+h)*a,t.beginPath(),t.moveTo(n,s),t.quadraticCurveTo(l,c,r,o),t.stroke(),t.strokeStyle=`rgba(255, 186, 42, ${.95*a})`,t.lineWidth=(15+h*.6)*a,t.beginPath(),t.moveTo(n,s),t.quadraticCurveTo(l,c,r,o),t.stroke(),t.strokeStyle=`rgba(255, 250, 210, ${.98*a})`,t.lineWidth=(6.5+h*.3)*a,t.beginPath(),t.moveTo(n,s),t.quadraticCurveTo(l,c,r,o),t.stroke();const d=46*a,u=24*a;t.globalAlpha=a,t.drawImage(this._funnelSprite,r-d,o+4-u,d*2,u*2),t.restore()}if(this.pourSplash&&this.pourSplash.flow>.03){const{x:n,y:s,flow:r}=this.pourSplash,o=1+Math.sin(this.t*24)*.06,a=52*r*o,l=26*r*o;t.globalAlpha=Math.min(1,r),t.drawImage(this._funnelSprite,n-a,s-l,a*2,l*2),t.globalAlpha=1}if(this.ripples.length>0){for(let n=0;n<this.ripples.length;n++){const s=this.ripples[n],r=s.age/s.dur,a=18+(1-Math.pow(1-r,2.5))*s.maxR;t.globalAlpha=(1-r)*.9,t.strokeStyle=s.color,t.lineWidth=Math.max(1.5,6*(1-r)),t.beginPath(),t.arc(s.x,s.y,a,0,Math.PI*2),t.stroke()}t.globalAlpha=1}if(this.shards.length>0){t.strokeStyle="#4e200e",t.lineWidth=2;for(let n=0;n<this.shards.length;n++){const s=this.shards[n],r=s.age/s.life;t.save(),t.globalAlpha=r>.72?Math.max(0,1-(r-.72)/.28):1,t.translate(s.x,s.y),t.rotate(s.rot),t.fillStyle=s.col,t.beginPath();const o=s.verts;t.moveTo(o[0][0],o[0][1]);for(let a=1;a<o.length;a++)t.lineTo(o[a][0],o[a][1]);t.closePath(),t.fill(),t.stroke(),t.restore()}}if(this.particles.length>0){for(let n=0;n<this.particles.length;n++){const s=this.particles[n],r=s.age/s.life,o=r>.65?Math.max(0,1-(r-.65)/.35):1;if(t.globalAlpha=o,s.shape==="star"){const a=s.r*(1-r*.35);if(s.glow){const l=a*2.1;t.drawImage(this._getGlowSprite(s.col),s.x-l,s.y-l,l*2,l*2)}t.fillStyle=s.col,t.beginPath(),t.moveTo(s.x+wl[0]*a,s.y+El[0]*a);for(let l=1;l<8;l++)t.lineTo(s.x+wl[l]*a,s.y+El[l]*a);t.closePath(),t.fill()}else if(s.glow){const l=Math.max(1,s.r*(1-r*.45))*2.75;t.drawImage(this._getGlowSprite(s.col),s.x-l,s.y-l,l*2,l*2)}else{const a=Math.max(1,s.r*(1-r*.45));t.fillStyle=s.col,t.beginPath(),t.arc(s.x,s.y,a,0,Math.PI*2),t.fill()}}t.globalAlpha=1}}}class Up{constructor(e){this.stageX=e.stageX,this.stageY=e.stageY,this.w=e.w,this.h=e.h,this.baseImg=e.baseImg,this.revealImg=e.revealImg,this.baseFilter=e.baseFilter||"none",this.revealFilter=e.revealFilter||"none",this.revealAlpha=e.revealAlpha??1,this.replaceBase=!!e.replaceBase,this.brushRadius=e.brushRadius||46,this.threshold=e.threshold??.84;const n=Math.min(1,420/Math.max(this.w,this.h));this.cw=Math.max(64,Math.round(this.w*n)),this.ch=Math.max(64,Math.round(this.h*n)),this.scale=n,this.canvas=document.createElement("canvas"),this.canvas.width=this.cw,this.canvas.height=this.ch,this.ctx=this.canvas.getContext("2d"),this.maskCv=document.createElement("canvas"),this.maskCv.width=this.cw,this.maskCv.height=this.ch,this.maskCtx=this.maskCv.getContext("2d"),this.tmpCv=document.createElement("canvas"),this.tmpCv.width=this.cw,this.tmpCv.height=this.ch,this.tmpCtx=this.tmpCv.getContext("2d"),this.gridN=12,this.activeCells=new Set,this.coveredCells=new Set,this.lastPt=null,this.progress=0,this.completed=!1,this._analyzeActivePixels(),this.redraw()}_analyzeActivePixels(){this.tmpCtx.clearRect(0,0,this.cw,this.ch),this._drawContainBottom(this.tmpCtx,this.baseImg);try{const e=this.tmpCtx.getImageData(0,0,this.cw,this.ch).data,t=this.cw/this.gridN,n=this.ch/this.gridN;for(let s=0;s<this.gridN;s++)for(let r=0;r<this.gridN;r++){let o=0;const a=Math.floor(r*t),l=Math.floor(s*n),c=Math.min(this.cw,Math.ceil((r+1)*t)),h=Math.min(this.ch,Math.ceil((s+1)*n)),d=3;for(let u=l;u<h;u+=d)for(let p=a;p<c;p+=d)e[(u*this.cw+p)*4+3]>35&&o++;o>=3&&this.activeCells.add(`${r},${s}`)}}catch{for(let e=2;e<this.gridN-2;e++)for(let t=2;t<this.gridN-2;t++)this.activeCells.add(`${t},${e}`)}this.activeCells.size===0&&this.activeCells.add("5,5")}_drawContainBottom(e,t){if(!t||!t.naturalWidth)return;const n=t.naturalWidth/t.naturalHeight,s=this.cw/this.ch;let r,o;n>s?(r=this.cw,o=this.cw/n):(o=this.ch,r=this.ch*n);const a=(this.cw-r)/2,l=this.ch-o;e.drawImage(t,a,l,r,o)}resetStroke(){this.lastPt=null}dab(e,t){if(this.completed)return{hit:!1,progress:1,justDone:!1};const n=this.stageX-this.w/2,s=this.stageY-this.h/2,r=(e-n)*this.scale,o=(t-s)*this.scale,a=this.brushRadius*this.scale;if(r<-a||r>this.cw+a||o<-a||o>this.ch+a)return this.lastPt=null,{hit:!1,progress:this.progress,justDone:!1};const l=this.lastPt||{x:r,y:o},c=Math.hypot(r-l.x,o-l.y),h=Math.max(1,Math.ceil(c/Math.max(4,a*.32)));this.maskCtx.save();for(let p=0;p<=h;p++){const g=h===0?1:p/h,M=l.x+(r-l.x)*g,f=l.y+(o-l.y)*g,m=this.maskCtx.createRadialGradient(M,f,a*.15,M,f,a);m.addColorStop(0,"rgba(255,255,255,0.92)"),m.addColorStop(.65,"rgba(255,255,255,0.55)"),m.addColorStop(1,"rgba(255,255,255,0)"),this.maskCtx.fillStyle=m,this.maskCtx.beginPath(),this.maskCtx.arc(M,f,a,0,Math.PI*2),this.maskCtx.fill(),this._markCells(M,f,a*.82)}this.maskCtx.restore(),this.lastPt={x:r,y:o};const d=this.coveredCells.size/this.activeCells.size;this.progress=Math.min(1,d/this.threshold),this.redraw();let u=!1;return this.progress>=1&&!this.completed&&(this.completed=!0,u=!0,this.revealAll()),{hit:!0,progress:this.progress,justDone:u}}_markCells(e,t,n){const s=this.cw/this.gridN,r=this.ch/this.gridN,o=Math.max(0,Math.floor((e-n)/s)),a=Math.min(this.gridN-1,Math.floor((e+n)/s)),l=Math.max(0,Math.floor((t-n)/r)),c=Math.min(this.gridN-1,Math.floor((t+n)/r));for(let h=l;h<=c;h++)for(let d=o;d<=a;d++){const u=`${d},${h}`;if(!this.activeCells.has(u)||this.coveredCells.has(u))continue;const p=(d+.5)*s,g=(h+.5)*r;Math.hypot(p-e,g-t)<=n+Math.max(s,r)*.35&&this.coveredCells.add(u)}}revealAll(){this.maskCtx.save(),this.maskCtx.fillStyle="#ffffff",this.maskCtx.fillRect(0,0,this.cw,this.ch),this.maskCtx.restore(),this.progress=1,this.completed=!0,this.redraw()}redraw(){const e=this.ctx;e.clearRect(0,0,this.cw,this.ch),e.save(),this.baseFilter&&this.baseFilter!=="none"&&(e.filter=this.baseFilter),this._drawContainBottom(e,this.baseImg),e.restore(),this.replaceBase&&(e.save(),e.globalCompositeOperation="destination-out",e.drawImage(this.maskCv,0,0),e.restore());const t=this.tmpCtx;t.clearRect(0,0,this.cw,this.ch),t.save(),this.revealFilter&&this.revealFilter!=="none"&&(t.filter=this.revealFilter),this._drawContainBottom(t,this.revealImg),t.filter="none",t.globalCompositeOperation="destination-in",t.drawImage(this.maskCv,0,0),t.restore(),e.save(),e.globalAlpha=this.revealAlpha,e.globalCompositeOperation=this.replaceBase?"source-over":"source-atop",e.drawImage(this.tmpCv,0,0),e.restore()}}let Op=0;function Ld(i,e,t,n={}){const s=Cd[t],r=++Op,o=`mcClip_${r}`,a=`mcGrad_${r}`,l=`mcGlow_${r}`;i.innerHTML="";const c=document.createElement("div");c.className="mc-wrap";const h=document.createElement("img");h.src=nn(`mc_${t}`),h.alt=`Mặt cắt khuôn đúc ${t}`,h.draggable=!1;const u=document.createElementNS("http://www.w3.org/2000/svg","svg");u.setAttribute("class","mc-svg"),u.setAttribute("viewBox",`0 0 ${s.w} ${s.h}`),u.setAttribute("preserveAspectRatio","xMidYMid meet"),u.innerHTML=`
    <defs>
      <linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff4b0"/>
        <stop offset="30%" stop-color="#ffbe26"/>
        <stop offset="75%" stop-color="#ff6d00"/>
        <stop offset="100%" stop-color="#d93800"/>
      </linearGradient>
      <filter id="${l}" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <clipPath id="${o}">
        <rect id="${o}_rect" x="0" y="${s.fillBottomY}" width="${s.w}" height="0"/>
      </clipPath>
    </defs>
    <!-- Subtle dark empty cavity tint when live pouring hasn't reached yet -->
    <path class="mc-empty" d="${s.cavity}" fill="rgba(42, 22, 10, 0.72)" opacity="${n.livePour?"1":"0"}"/>
    <!-- Active molten sprue stream -->
    <path class="mc-sprue" d="${s.sprue}" fill="url(#${a})" filter="url(#${l})" opacity="0"/>
    <!-- Rising incandescent molten bronze inside cavity -->
    <path class="mc-molten" d="${s.cavity}" fill="url(#${a})" filter="url(#${l})" clip-path="url(#${o})" opacity="0.95"/>
  `,c.appendChild(h),c.appendChild(u);const p=u.querySelector(`#${o}_rect`),g=u.querySelector(".mc-sprue"),M=u.querySelector(".mc-empty"),f=n.compact?[]:s.pins.map((S,w)=>{const L=document.createElement("button");return L.type="button",L.className="mc-pin",L.textContent=String(w+1),L.style.left=`${S.x}%`,L.style.top=`${S.y}%`,L.title=S.title,L.addEventListener("click",x=>{x.stopPropagation(),y(w),n.onPinClick&&n.onPinClick(S,w)}),c.appendChild(L),L}),m=[];n.partsEl&&(n.partsEl.innerHTML="",s.pins.forEach((S,w)=>{const L=document.createElement("button");L.type="button",L.className="mc-part-btn",L.innerHTML=`<span class="mc-part-num">${w+1}</span><span>${S.title}</span>`,L.addEventListener("click",x=>{x.stopPropagation(),y(w),n.onPinClick&&n.onPinClick(S,w)}),n.partsEl.appendChild(L),m.push(L)})),i.appendChild(c);function y(S){f.forEach((L,x)=>L.classList.toggle("active",x===S)),m.forEach((L,x)=>L.classList.toggle("active",x===S));const w=s.pins[S];e&&w&&(e.innerHTML=`<b style="color:#b4470c">${S+1}. ${w.title}:</b> ${w.desc}`)}function v(S,w=!1){const L=Math.max(0,Math.min(1,S));n.livePour&&M.setAttribute("opacity",String(Math.max(0,1-L*1.15)));const b=(s.fillBottomY-s.fillTopY)*L;p.setAttribute("y",String(s.fillBottomY-b)),p.setAttribute("height",String(b+4)),g.setAttribute("opacity",w?"0.96":L>=.98?"0.88":"0")}return n.defaultPin!=null&&y(n.defaultPin),v(n.initialFill??0,!1),{setFill:v,selectPin:y,destroy(){i.innerHTML=""}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pc="187",js={ROTATE:0,DOLLY:1,PAN:2},Ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fp=0,Ch=1,Bp=2,Fr=1,kp=2,Ir=3,ds=0,Ln=1,Gn=2,Qs=0,Br=1,or=2,Ph=3,Lh=4,zp=5,Ys=100,Hp=101,Gp=102,Vp=103,Wp=104,Xp=200,Yp=201,qp=202,Kp=203,Dd=204,Id=205,$p=206,Zp=207,Jp=208,jp=209,Qp=210,em=211,tm=212,nm=213,im=214,Al=0,Rl=1,Cl=2,Yr=3,Pl=4,Ll=5,Dl=6,Il=7,Lc=0,sm=1,rm=2,qi=0,Nd=1,Ud=2,Od=3,Dc=4,Fd=5,Bd=6,kd=7,Dh="attached",om="detached",zd=300,ar=301,qr=302,Ua=303,Oa=304,Un=1e3,Ei=1001,ta=1002,sn=1003,Hd=1004,Nr=1005,_n=1006,Xo=1007,Ai=1008,Vn=1009,Gd=1010,Vd=1011,Kr=1012,Ic=1013,Pi=1014,jn=1015,Li=1016,Nc=1017,Uc=1018,lr=1020,Wd=35902,Xd=35899,Yd=1021,qd=1022,di=1023,fs=1026,us=1027,Oc=1028,Fc=1029,Cs=1030,Bc=1031,kc=1033,Yo=33776,qo=33777,Ko=33778,$o=33779,Nl=35840,Ul=35841,Ol=35842,Fl=35843,Bl=36196,kl=37492,zl=37496,Hl=37488,Gl=37489,na=37490,Vl=37491,Wl=37808,Xl=37809,Yl=37810,ql=37811,Kl=37812,$l=37813,Zl=37814,Jl=37815,jl=37816,Ql=37817,ec=37818,tc=37819,nc=37820,ic=37821,sc=36492,rc=36494,oc=36495,ac=36283,lc=36284,ia=36285,cc=36286,$r=2300,Zr=2301,Fa=2302,Ih=2303,Nh=2400,Uh=2401,Oh=2402,am=2500,lm=0,Kd=1,hc=2,cm=3200,sa=0,hm=1,Gi="",Kt="srgb",Yn="srgb-linear",ra="linear",It="srgb",Ba=7680,um=519,dm=512,fm=513,pm=514,$d=515,mm=516,gm=517,Zd=518,Jd=519,jd=35044,_m=35048,Fh="300 es",fi=2e3,Jr=2001;function ym(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vm(){const i=jr("canvas");return i.style.display="block",i}const Bh={};function oa(...i){const e="THREE."+i.shift();console.log(e,...i)}function Qd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Qd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Qd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function er(...i){const e=i.join(" ");e in Bh||(Bh[e]=!0,Je(...i))}function Mm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Sm={[Al]:Al,[Cl]:Dl,[Pl]:Pl,[Yr]:Ll,[Rl]:Rl,[Dl]:Cl,[Il]:Il,[Ll]:Yr};class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kh=1234567;const kr=Math.PI/180,cr=180/Math.PI;function Ii(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function zc(i,e){return(i%e+e)%e}function bm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tm(i,e,t){return i!==e?(t-i)/(e-i):0}function zr(i,e,t){return(1-t)*i+t*e}function wm(i,e,t,n){return zr(i,e,1-Math.exp(-t*n))}function Em(i,e=1){return e-Math.abs(zc(i,e*2)-e)}function Am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pm(i,e){return i+Math.random()*(e-i)}function Lm(i){return i*(.5-Math.random())}function Dm(i){i!==void 0&&(kh=i);let e=kh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Im(i){return i*kr}function Nm(i){return i*cr}function Um(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fm(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ma(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hc(i,e){if(e.constructor===Float32Array)return i;const t=Ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gc(i,e){if(e.constructor===Float32Array)return i;const t=Ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const j={DEG2RAD:kr,RAD2DEG:cr,generateUUID:Ii,clamp:pt,euclideanModulo:zc,mapLinear:bm,inverseLerp:Tm,lerp:zr,damp:wm,pingpong:Em,smoothstep:Am,smootherstep:Rm,randInt:Cm,randFloat:Pm,randFloatSpread:Lm,seededRandom:Dm,degToRad:Im,radToDeg:Nm,isPowerOfTwo:Um,ceilPowerOfTwo:Om,floorPowerOfTwo:ef,setQuaternionFromProperEuler:Fm,normalize:Gc,denormalize:Hc},fh=class fh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fh.prototype.isVector2=!0;let Ke=fh;class qn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],M=r[o+3];if(d!==M||l!==u||c!==p||h!==g){let f=l*u+c*p+h*g+d*M;f<0&&(u=-u,p=-p,g=-g,M=-M,f=-f);let m=1-a;if(f<.9995){const y=Math.acos(f),v=Math.sin(y);m=Math.sin(m*y)/v,a=Math.sin(a*y)/v,l=l*m+u*a,c=c*m+p*a,h=h*m+g*a,d=d*m+M*a}else{l=l*m+u*a,c=c*m+p*a,h=h*m+g*a,d=d*m+M*a;const y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-a*p,e[t+2]=c*g+h*p+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ph=class ph{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ph.prototype.isVector3=!0;let F=ph;const ka=new F,zh=new qn,mh=class mh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],M=s[0],f=s[3],m=s[6],y=s[1],v=s[4],S=s[7],w=s[2],L=s[5],x=s[8];return r[0]=o*M+a*y+l*w,r[3]=o*f+a*v+l*L,r[6]=o*m+a*S+l*x,r[1]=c*M+h*y+d*w,r[4]=c*f+h*v+d*L,r[7]=c*m+h*S+d*x,r[2]=u*M+p*y+g*w,r[5]=u*f+p*v+g*L,r[8]=u*m+p*S+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=t*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=d*M,e[1]=(s*c-h*n)*M,e[2]=(a*n-s*o)*M,e[3]=u*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(za.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(za.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};mh.prototype.isMatrix3=!0;let at=mh;const za=new at,Hh=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bm(){const i={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yn]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}const _t=Bm();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ps;class km{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=jr("canvas")),Ps.width=e.width,Ps.height=e.height;const s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=jr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zm=0;class Vc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ha(s[o].image)):r.push(Ha(s[o]))}else r=Ha(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?km.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let Hm=0;const Ga=new F;class on extends ms{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,n=Ei,s=Ei,r=_n,o=Ai,a=di,l=Vn,c=on.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ii(),this.name="",this.source=new Vc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ga).x}get height(){return this.source.getSize(Ga).y}get depth(){return this.source.getSize(Ga).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=zd;on.DEFAULT_ANISOTROPY=1;const gh=class gh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],M=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,S=(p+1)/2,w=(m+1)/2,L=(h+u)/4,x=(d+M)/4,b=(g+f)/4;return v>S&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=L/n,r=x/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=L/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((f-g)*(f-g)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(d-M)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gh.prototype.isVector4=!0;let Ut=gh;class Gm extends ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends Gm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class tf extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vm extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const va=class va{constructor(e,t,n,s,r,o,a,l,c,h,d,u,p,g,M,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,p,g,M,f)}set(e,t,n,s,r,o,a,l,c,h,d,u,p,g,M,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=M,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new va().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*h,p=o*d,g=a*h,M=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-M*c,t[9]=-a*l,t[2]=M-u*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,p=l*d,g=c*h,M=c*d;t[0]=u+M*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=M+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,p=l*d,g=c*h,M=c*d;t[0]=u-M*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=M-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,p=o*d,g=a*h,M=a*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+M,t[1]=l*d,t[5]=M*c+u,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,g=a*l,M=a*c;t[0]=l*h,t[4]=M-u*d,t[8]=g*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-M*d}else if(e.order==="XZY"){const u=o*l,p=o*c,g=a*l,M=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+M,t[5]=o*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*h,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,Xm)}lookAt(e,t,n){const s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),es.crossVectors(n,Bn),es.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),es.crossVectors(n,Bn)),es.normalize(),uo.crossVectors(Bn,es),s[0]=es.x,s[4]=uo.x,s[8]=Bn.x,s[1]=es.y,s[5]=uo.y,s[9]=Bn.y,s[2]=es.z,s[6]=uo.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],M=n[6],f=n[10],m=n[14],y=n[3],v=n[7],S=n[11],w=n[15],L=s[0],x=s[4],b=s[8],K=s[12],E=s[1],X=s[5],W=s[9],H=s[13],B=s[2],$=s[6],Z=s[10],_=s[14],P=s[3],T=s[7],G=s[11],N=s[15];return r[0]=o*L+a*E+l*B+c*P,r[4]=o*x+a*X+l*$+c*T,r[8]=o*b+a*W+l*Z+c*G,r[12]=o*K+a*H+l*_+c*N,r[1]=h*L+d*E+u*B+p*P,r[5]=h*x+d*X+u*$+p*T,r[9]=h*b+d*W+u*Z+p*G,r[13]=h*K+d*H+u*_+p*N,r[2]=g*L+M*E+f*B+m*P,r[6]=g*x+M*X+f*$+m*T,r[10]=g*b+M*W+f*Z+m*G,r[14]=g*K+M*H+f*_+m*N,r[3]=y*L+v*E+S*B+w*P,r[7]=y*x+v*X+S*$+w*T,r[11]=y*b+v*W+S*Z+w*G,r[15]=y*K+v*H+S*_+w*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],M=e[7],f=e[11],m=e[15],y=l*p-c*u,v=a*p-c*d,S=a*u-l*d,w=o*p-c*h,L=o*u-l*h,x=o*d-a*h;return t*(M*y-f*v+m*S)-n*(g*y-f*w+m*L)+s*(g*v-M*w+m*x)-r*(g*S-M*L+f*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],M=e[13],f=e[14],m=e[15],y=t*a-n*o,v=t*l-s*o,S=t*c-r*o,w=n*l-s*a,L=n*c-r*a,x=s*c-r*l,b=h*M-d*g,K=h*f-u*g,E=h*m-p*g,X=d*f-u*M,W=d*m-p*M,H=u*m-p*f,B=y*H-v*W+S*X+w*E-L*K+x*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/B;return e[0]=(a*H-l*W+c*X)*$,e[1]=(s*W-n*H-r*X)*$,e[2]=(M*x-f*L+m*w)*$,e[3]=(u*L-d*x-p*w)*$,e[4]=(l*E-o*H-c*K)*$,e[5]=(t*H-s*E+r*K)*$,e[6]=(f*S-g*x-m*v)*$,e[7]=(h*x-u*S+p*v)*$,e[8]=(o*W-a*E+c*b)*$,e[9]=(n*E-t*W-r*b)*$,e[10]=(g*L-M*S+m*y)*$,e[11]=(d*S-h*L-p*y)*$,e[12]=(a*K-o*X-l*b)*$,e[13]=(t*X-n*K+s*b)*$,e[14]=(M*v-g*w-f*y)*$,e[15]=(h*w-d*v+u*y)*$,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,g=r*d,M=o*h,f=o*d,m=a*d,y=l*c,v=l*h,S=l*d,w=n.x,L=n.y,x=n.z;return s[0]=(1-(M+m))*w,s[1]=(p+S)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(p-S)*L,s[5]=(1-(u+m))*L,s[6]=(f+y)*L,s[7]=0,s[8]=(g+v)*x,s[9]=(f-y)*x,s[10]=(1-(u+M))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ls.set(s[0],s[1],s[2]).length();const a=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);const c=1/o,h=1/a,d=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,t.setFromRotationMatrix(oi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=fi,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s);let g,M;if(l)g=r/(o-r),M=o*r/(o-r);else if(a===fi)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Jr)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fi,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s);let g,M;if(l)g=1/(o-r),M=o/(o-r);else if(a===fi)g=-2/(o-r),M=-(o+r)/(o-r);else if(a===Jr)g=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};va.prototype.isMatrix4=!0;let ct=va;const Ls=new F,oi=new ct,Wm=new F(0,0,0),Xm=new F(1,1,1),es=new F,uo=new F,Bn=new F,Vh=new ct,Wh=new qn;class Zi{constructor(e=0,t=0,n=0,s=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class Wc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ym=0;const Xh=new F,Ds=new qn,Oi=new ct,fo=new F,br=new F,qm=new F,Km=new qn,Yh=new F(1,0,0),qh=new F(0,1,0),Kh=new F(0,0,1),$h={type:"added"},$m={type:"removed"},Is={type:"childadded",child:null},Va={type:"childremoved",child:null};class Vt extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new F,t=new Zi,n=new qn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new at}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Yh,e)}rotateY(e){return this.rotateOnAxis(qh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return Xh.copy(e).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yh,e)}translateY(e){return this.translateOnAxis(qh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fo.copy(e):fo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(br,fo,this.up):Oi.lookAt(fo,br,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($h),Is.child=e,this.dispatchEvent(Is),Is.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($m),Va.child=e,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($h),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Vt.DEFAULT_UP=new F(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class et extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zm={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const f=t.getJointPose(M,n),m=this._getHandJoint(c,M);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},po={h:0,s:0,l:0};function Xa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=zc(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xa(o,r,e+1/3),this.g=Xa(o,r,e),this.b=Xa(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const n=nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return _t.workingToColorSpace(Sn.copy(this),e),Math.round(pt(Sn.r*255,0,255))*65536+Math.round(pt(Sn.g*255,0,255))*256+Math.round(pt(Sn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Sn.copy(this),t);const n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Kt){_t.workingToColorSpace(Sn.copy(this),e);const t=Sn.r,n=Sn.g,s=Sn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(po);const n=zr(ts.h,po.h,t),s=zr(ts.s,po.s,t),r=zr(ts.l,po.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new nt;nt.NAMES=nf;class On extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ai=new F,Fi=new F,Ya=new F,Bi=new F,Ns=new F,Us=new F,Zh=new F,qa=new F,Ka=new F,$a=new F,Za=new Ut,Ja=new Ut,ja=new Ut;class hi{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),Fi.subVectors(n,t),Ya.subVectors(e,t);const o=ai.dot(ai),a=ai.dot(Fi),l=ai.dot(Ya),c=Fi.dot(Fi),h=Fi.dot(Ya),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Za.setScalar(0),Ja.setScalar(0),ja.setScalar(0),Za.fromBufferAttribute(e,t),Ja.fromBufferAttribute(e,n),ja.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector(ja,r.z),o}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Fi.subVectors(e,t),ai.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ai.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return hi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ns.subVectors(s,n),Us.subVectors(r,n),qa.subVectors(e,n);const l=Ns.dot(qa),c=Us.dot(qa);if(l<=0&&c<=0)return t.copy(n);Ka.subVectors(e,s);const h=Ns.dot(Ka),d=Us.dot(Ka);if(h>=0&&d<=h)return t.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ns,o);$a.subVectors(e,r);const p=Ns.dot($a),g=Us.dot($a);if(g>=0&&p<=g)return t.copy(r);const M=p*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Us,a);const f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return Zh.subVectors(r,s),a=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(Zh,a);const m=1/(f+M+u);return o=M*m,a=u*m,t.copy(n).addScaledVector(Ns,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ii{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),go.subVectors(this.max,Tr),Os.subVectors(e.a,Tr),Fs.subVectors(e.b,Tr),Bs.subVectors(e.c,Tr),ns.subVectors(Fs,Os),is.subVectors(Bs,Fs),xs.subVectors(Os,Bs);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-xs.z,xs.y,ns.z,0,-ns.x,is.z,0,-is.x,xs.z,0,-xs.x,-ns.y,ns.x,0,-is.y,is.x,0,-xs.y,xs.x,0];return!Qa(t,Os,Fs,Bs,go)||(t=[1,0,0,0,1,0,0,0,1],!Qa(t,Os,Fs,Bs,go))?!1:(_o.crossVectors(ns,is),t=[_o.x,_o.y,_o.z],Qa(t,Os,Fs,Bs,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ki=[new F,new F,new F,new F,new F,new F,new F,new F],li=new F,mo=new ii,Os=new F,Fs=new F,Bs=new F,ns=new F,is=new F,xs=new F,Tr=new F,go=new F,_o=new F,vs=new F;function Qa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);const a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Jt=new F,yo=new Ke;let Jm=0;class tn extends ms{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jd,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?Ma(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gc(e,this.array)}}class sf extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class rf extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Gt extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const jm=new ii,wr=new F,el=new F;class Ni{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);const t=wr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(el.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(el)),this.expandByPoint(wr.copy(e.center).sub(el))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Qm=0;const $n=new ct,tl=new Vt,ks=new F,kn=new ii,Er=new ii,un=new F;class yn extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ym(e)?rf:sf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return tl.lookAt(e),tl.updateMatrix(),this.applyMatrix4(tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(kn.min,Er.min),kn.expandByPoint(un),un.addVectors(kn.max,Er.max),kn.expandByPoint(un)):(kn.expandByPoint(Er.min),kn.expandByPoint(Er.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(e,c),un.add(ks)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let K=0;K<n.count;K++)a[K]=new F,l[K]=new F;const h=new F,d=new F,u=new F,p=new Ke,g=new Ke,M=new Ke,f=new F,m=new F;function y(K,E,X){c[K]=c[E]=c[X]=1,h.fromBufferAttribute(n,K),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,X),p.fromBufferAttribute(r,K),g.fromBufferAttribute(r,E),M.fromBufferAttribute(r,X),d.sub(h),u.sub(h),g.sub(p),M.sub(p);const W=1/(g.x*M.y-M.x*g.y);isFinite(W)&&(f.copy(d).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(W),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(W),a[K].add(f),a[E].add(f),a[X].add(f),l[K].add(m),l[E].add(m),l[X].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let K=0,E=v.length;K<E;++K){const X=v[K],W=X.start,H=X.count;for(let B=W,$=W+H;B<$;B+=3)y(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const S=new F,w=new F,L=new F,x=new F;function b(K){L.fromBufferAttribute(s,K),x.copy(L);const E=a[K];S.copy(E),S.sub(L.multiplyScalar(L.dot(E))).normalize(),w.crossVectors(x,E);const W=w.dot(l[K])<0?-1:1;o.setXYZW(K,S.x,S.y,S.z,W)}for(let K=0,E=n.count;K<E;++K)c[K]&&b(K);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),M=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,f),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let M=0,f=l.length;M<f;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new tn(u,h,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class e0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jd,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Jh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Jh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Jh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Rn=new F;class Xc{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ma(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Xc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gc(e,this.data.array)}}const nl=new F,t0=new F,n0=new at;class $t{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=nl.subVectors(n,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||n0.getNormalMatrix(e),s=this.coplanarPoint(nl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let i0=0;class ti extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=Br,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dd,this.blendDst=Id,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=um,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $t().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zi=new F,il=new F,xo=new F,vo=new F;class pr{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){il.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(il);const r=e.distanceTo(t)*.5,o=-this.direction.dot(xo),a=vo.dot(this.direction),l=-vo.dot(xo),c=vo.lengthSq(),h=Math.abs(1-o*o);let d,u,p,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const M=1/h;d*=M,u*=M,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(il).addScaledVector(xo,u),p}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);const n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,p=e.z-o.z,g=t.x-o.x,M=t.y-o.y,f=t.z-o.z,m=n.x-o.x,y=n.y-o.y,v=n.z-o.z,S=Math.abs(l),w=Math.abs(c),L=Math.abs(h);let x,b,K,E,X,W,H,B,$,Z,_,P;if(S>=w&&S>=L?(K=l,W=d,$=g,P=m,l>=0?(x=c,b=h,E=u,X=p,H=M,B=f,Z=y,_=v):(x=h,b=c,E=p,X=u,H=f,B=M,Z=v,_=y)):w>=L?(K=c,W=u,$=M,P=y,c>=0?(x=h,b=l,E=p,X=d,H=f,B=g,Z=v,_=m):(x=l,b=h,E=d,X=p,H=g,B=f,Z=m,_=v)):(K=h,W=p,$=f,P=v,h>=0?(x=l,b=c,E=d,X=u,H=g,B=M,Z=m,_=y):(x=c,b=l,E=u,X=d,H=M,B=g,Z=y,_=m)),K===0)return null;const T=x/K,G=b/K,N=1/K,Y=E-T*W,te=X-G*W,z=H-T*$,U=B-G*$,R=Z-T*P,D=_-G*P,I=R*U-D*z,O=Y*D-te*R,ie=z*te-U*Y;if(s){if(I<0||O<0||ie<0)return null}else if((I<0||O<0||ie<0)&&(I>0||O>0||ie>0))return null;const Q=I+O+ie;if(Q===0)return null;const ne=N*(I*W+O*$+ie*P);return(Q>0?ne<0:ne>0)?null:this.at(ne/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qn extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jh=new ct,Ms=new pr,Mo=new Ni,Qh=new F,So=new F,bo=new F,To=new F,sl=new F,wo=new F,eu=new F,Eo=new F;class Ct extends Vt{constructor(e=new yn,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(sl.fromBufferAttribute(d,e),o?wo.addScaledVector(sl,h):wo.addScaledVector(sl.sub(t),h))}t.add(wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(Mo.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Mo,Qh)===null||Ms.origin.distanceToSquared(Qh)>(e.far-e.near)**2))&&(jh.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=u.length;g<M;g++){const f=u[g],m=o[f.materialIndex],y=Math.max(f.start,p.start),v=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let S=y,w=v;S<w;S+=3){const L=a.getX(S),x=a.getX(S+1),b=a.getX(S+2);s=Ao(this,m,e,n,c,h,d,L,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let f=g,m=M;f<m;f+=3){const y=a.getX(f),v=a.getX(f+1),S=a.getX(f+2);s=Ao(this,o,e,n,c,h,d,y,v,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=u.length;g<M;g++){const f=u[g],m=o[f.materialIndex],y=Math.max(f.start,p.start),v=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let S=y,w=v;S<w;S+=3){const L=S,x=S+1,b=S+2;s=Ao(this,m,e,n,c,h,d,L,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let f=g,m=M;f<m;f+=3){const y=f,v=f+1,S=f+2;s=Ao(this,o,e,n,c,h,d,y,v,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function s0(i,e,t,n,s,r,o,a){let l;if(e.side===Ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ds,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:i}}function Ao(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,So),i.getVertexPosition(l,bo),i.getVertexPosition(c,To);const h=s0(i,e,t,n,So,bo,To,eu);if(h){const d=new F;hi.getBarycoord(eu,So,bo,To,d),s&&(h.uv=hi.getInterpolatedAttribute(s,a,l,c,d,new Ke)),r&&(h.uv1=hi.getInterpolatedAttribute(r,a,l,c,d,new Ke)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new F,materialIndex:0};hi.getNormal(So,bo,To,u.normal),h.face=u,h.barycoord=d}return h}const Ar=new Ut,tu=new Ut,nu=new Ut,r0=new Ut,iu=new ct,Ro=new F,rl=new Ni,su=new ct,ol=new pr;class o0 extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dh,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingSphere.expandByPoint(Ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(s),e.ray.intersectsSphere(rl)!==!1&&(su.copy(s).invert(),ol.copy(e.ray).applyMatrix4(su),!(this.boundingBox!==null&&ol.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ol)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===om?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;tu.fromBufferAttribute(s.attributes.skinIndex,e),nu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ar.copy(t),t.set(0,0,0,0)):(Ar.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ar.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=nu.getComponent(r);if(o!==0){const a=tu.getComponent(r);iu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(r0.copy(Ar).applyMatrix4(iu),o)}}return t.isVector4&&(t.w=Ar.w),t.applyMatrix4(this.bindMatrixInverse)}}class of extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Yc extends on{constructor(e=null,t=1,n=1,s,r,o,a,l,c=sn,h=sn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ru=new ct,a0=new ct;class qc{constructor(e=[],t=[]){this.uuid=Ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ct;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:a0;ru.multiplyMatrices(a,t[r]),ru.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new qc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Yc(t,e,e,di,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(Je("Skeleton: No bone found with UUID:",r),o=new of),this.bones.push(o),this.boneInverses.push(new ct().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class aa extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zs=new ct,ou=new ct,Co=[],au=new ii,l0=new ct,Rr=new Ct,Cr=new Ni;class af extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,l0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),au.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(au)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Cr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),e.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),ou.multiplyMatrices(n,zs),Rr.matrixWorld=ou,Rr.raycast(e,Co);for(let o=0,a=Co.length;o<a;o++){const l=Co[o];l.instanceId=r,l.object=this,t.push(l)}Co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yc(new Float32Array(s*this.count),s,this.count,Oc,jn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ss=new Ni,c0=new Ke(.5,.5),Po=new F;class Qr{constructor(e=new $t,t=new $t,n=new $t,s=new $t,r=new $t,o=new $t){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],M=r[9],f=r[10],m=r[11],y=r[12],v=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-o,p-h,m-g,w-y).normalize(),s[1].setComponents(c+o,p+h,m+g,w+y).normalize(),s[2].setComponents(c+a,p+d,m+M,w+v).normalize(),s[3].setComponents(c-a,p-d,m-M,w-v).normalize(),n)s[4].setComponents(l,u,f,S).normalize(),s[5].setComponents(c-l,p-u,m-f,w-S).normalize();else if(s[4].setComponents(c-l,p-u,m-f,w-S).normalize(),t===fi)s[5].setComponents(c+l,p+u,m+f,w+S).normalize();else if(t===Jr)s[5].setComponents(l,u,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);const t=c0.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const lu=new ct;class Kc{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qr),n[s].setFromProjectionMatrix(lu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Kc().copy(this)}}class lf extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const la=new F,ca=new F,cu=new ct,Pr=new pr,Lo=new Ni,al=new F,hu=new F;class $c extends Vt{constructor(e=new yn,t=new lf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)la.fromBufferAttribute(t,s-1),ca.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=la.distanceTo(ca);e.setAttribute("lineDistance",new Gt(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;cu.copy(s).invert(),Pr.copy(e.ray).applyMatrix4(cu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let M=p,f=g-1;M<f;M+=c){const m=h.getX(M),y=h.getX(M+1),v=Do(this,e,Pr,l,m,y,M);v&&t.push(v)}if(this.isLineLoop){const M=h.getX(g-1),f=h.getX(p),m=Do(this,e,Pr,l,M,f,g-1);m&&t.push(m)}}else{const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let M=p,f=g-1;M<f;M+=c){const m=Do(this,e,Pr,l,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){const M=Do(this,e,Pr,l,g-1,p,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Do(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(la.fromBufferAttribute(a,s),ca.fromBufferAttribute(a,r),t.distanceSqToSegment(la,ca,al,hu)>n)return;al.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(al);if(!(c<e.near||c>e.far))return{distance:c,point:hu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const uu=new F,du=new F;class h0 extends $c{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uu.fromBufferAttribute(t,s),du.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uu.distanceTo(du);e.setAttribute("lineDistance",new Gt(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class u0 extends $c{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class cf extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fu=new ct,uc=new pr,Io=new Ni,No=new F;class hf extends Vt{constructor(e=new yn,t=new cf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;fu.copy(s).invert(),uc.copy(e.ray).applyMatrix4(fu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,M=p;g<M;g++){const f=c.getX(g);No.fromBufferAttribute(d,f),pu(No,f,l,s,e,t,this)}}else{const u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=u,M=p;g<M;g++)No.fromBufferAttribute(d,g),pu(No,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function pu(i,e,t,n,s,r,o){const a=uc.distanceSqToPoint(i);if(a<t){const l=new F;uc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class uf extends on{constructor(e=[],t=ar,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ha extends on{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hr extends on{constructor(e,t,n=Pi,s,r,o,a=sn,l=sn,c,h=fs,d=1){if(h!==fs&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class df extends hr{constructor(e,t=Pi,n=ar,s,r,o=sn,a=sn,l,c=fs){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ff extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class mr extends yn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(d,2));function g(M,f,m,y,v,S,w,L,x,b,K){const E=S/x,X=w/b,W=S/2,H=w/2,B=L/2,$=x+1,Z=b+1;let _=0,P=0;const T=new F;for(let G=0;G<Z;G++){const N=G*X-H;for(let Y=0;Y<$;Y++){const te=Y*E-W;T[M]=te*y,T[f]=N*v,T[m]=B,c.push(T.x,T.y,T.z),T[M]=0,T[f]=0,T[m]=L>0?1:-1,h.push(T.x,T.y,T.z),d.push(Y/x),d.push(1-G/b),_+=1}}for(let G=0;G<b;G++)for(let N=0;N<x;N++){const Y=u+N+$*G,te=u+N+$*(G+1),z=u+(N+1)+$*(G+1),U=u+(N+1)+$*G;l.push(Y,te,U),l.push(te,z,U),P+=6}a.addGroup(p,P,K),p+=P,u+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Sa extends yn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new F,h=new Ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ur extends yn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],p=[];let g=0;const M=[],f=n/2;let m=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Gt(d,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(p,2));function y(){const S=new F,w=new F;let L=0;const x=(t-e)/n;for(let b=0;b<=r;b++){const K=[],E=b/r,X=E*(t-e)+e;for(let W=0;W<=s;W++){const H=W/s,B=H*l+a,$=Math.sin(B),Z=Math.cos(B);w.x=X*$,w.y=-E*n+f,w.z=X*Z,d.push(w.x,w.y,w.z),S.set($,x,Z).normalize(),u.push(S.x,S.y,S.z),p.push(H,1-E),K.push(g++)}M.push(K)}for(let b=0;b<s;b++)for(let K=0;K<r;K++){const E=M[K][b],X=M[K+1][b],W=M[K+1][b+1],H=M[K][b+1];(e>0||K!==0)&&(h.push(E,X,H),L+=3),(t>0||K!==r-1)&&(h.push(X,W,H),L+=3)}c.addGroup(m,L,0),m+=L}function v(S){const w=g,L=new Ke,x=new F;let b=0;const K=S===!0?e:t,E=S===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,f*E,0),u.push(0,E,0),p.push(.5,.5),g++;const X=g;for(let W=0;W<=s;W++){const B=W/s*l+a,$=Math.cos(B),Z=Math.sin(B);x.x=K*Z,x.y=f*E,x.z=K*$,d.push(x.x,x.y,x.z),u.push(0,E,0),L.x=$*.5+.5,L.y=Z*.5*E+.5,p.push(L.x,L.y),g++}for(let W=0;W<s;W++){const H=w+W,B=X+W;S===!0?h.push(B,B+1,H):h.push(B+1,B,H),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ur(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gr extends yn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,p=[],g=[],M=[],f=[];for(let m=0;m<h;m++){const y=m*u-o;for(let v=0;v<c;v++){const S=v*d-r;g.push(S,-y,0),M.push(0,0,1),f.push(v/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const v=y+c*m,S=y+c*(m+1),w=y+1+c*(m+1),L=y+1+c*m;p.push(v,S,L),p.push(S,w,L)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(M,3)),this.setAttribute("uv",new Gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.width,e.height,e.widthSegments,e.heightSegments)}}class ba extends yn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let d=e;const u=(t-e)/s,p=new F,g=new Ke;for(let M=0;M<=s;M++){for(let f=0;f<=n;f++){const m=r+f/n*o;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let M=0;M<s;M++){const f=M*(n+1);for(let m=0;m<n;m++){const y=m+f,v=y,S=y+n+1,w=y+n+2,L=y+1;a.push(v,S,L),a.push(S,w,L)}}this.setIndex(a),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class pf extends ti{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new nt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function dr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(mu(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(mu(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pn(i){const e={};for(let t=0;t<i.length;t++){const n=dr(i[t]);for(const s in n)e[s]=n[s]}return e}function mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function d0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const f0={clone:dr,merge:Pn};var p0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ji extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p0,this.fragmentShader=m0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=d0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class g0 extends Ji{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ps extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gi extends ps{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class _0 extends ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class y0 extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class x0 extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function v0(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function gu(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function M0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class _r{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class S0 extends _r{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=e,a=2*t-n;break;case Oh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:o=e,l=2*n-t;break;case Oh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),M=g*g,f=M*g,m=-u*f+2*u*M-u*g,y=(1+u)*f+(-1.5-2*u)*M+(-.5+u)*g+1,v=(-1-p)*f+(1.5+p)*M+.5*g,S=p*f-p*M;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+y*o[c+w]+v*o[l+w]+S*o[d+w];return r}}class b0 extends _r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}}class T0 extends _r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class w0 extends _r{interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){const g=(n-t)/(s-t),M=1-g;for(let f=0;f!==a;++f)r[f]=o[c+f]*M+o[l+f]*g;return r}const u=a*2,p=e-1;for(let g=0;g!==a;++g){const M=o[c+g],f=o[l+g],m=p*u+g*2,y=d[m],v=d[m+1],S=e*u+g*2,w=h[S],L=h[S+1],x=A0(n,t,y,w,s);r[g]=gf(x,M,v,L,f)}return r}}function gf(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function E0(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function A0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){const a=gf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;const l=E0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class _i{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ur(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new T0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new b0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new S0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new w0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break;case Ih:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ur(this.settings)&&(_u(this.settings.inTangents,e),_u(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ur(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&xm(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{const d=a*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){const M=t[d+g];if(M!==t[u+g]||M!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const d=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ur(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function _u(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Zr;class yr extends _i{constructor(e,t,n){super(e,t,n)}}yr.prototype.ValueTypeName="bool";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=$r;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;class _f extends _i{constructor(e,t,n,s){super(e,t,n,s)}}_f.prototype.ValueTypeName="color";class eo extends _i{constructor(e,t,n,s){super(e,t,n,s)}}eo.prototype.ValueTypeName="number";class R0 extends _r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let h=c+a;c!==h;c+=4)qn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class to extends _i{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new R0(this.times,this.values,this.getValueSize(),e)}}to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;class xr extends _i{constructor(e,t,n){super(e,t,n)}}xr.prototype.ValueTypeName="string";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=$r;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;class ua extends _i{constructor(e,t,n,s){super(e,t,n,s)}}ua.prototype.ValueTypeName="vector";class C0{constructor(e="",t=-1,n=[],s=am){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(L0(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(_i.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=v0(l);l=gu(l,1,h),c=gu(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new eo(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let u=s[d];u||(s[d]=u=[]),u.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function P0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return eo;case"vector":case"vector2":case"vector3":case"vector4":return ua;case"color":return _f;case"quaternion":return to;case"bool":case"boolean":return yr;case"string":return xr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function L0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=P0(i.type);if(i.times===void 0){const n=[],s=[];M0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ur(i.settings)&&(t.settings={inTangents:cs(i.settings.inTangents,Float32Array),outTangents:cs(i.settings.outTangents,Float32Array)}),t}const Wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(xu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!xu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xu(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class D0{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const I0=new D0;class vr{constructor(e){this.manager=e!==void 0?e:I0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}vr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hi={};class N0 extends Error{constructor(e,t){super(e),this.response=t}}class yf extends vr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Wi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:s});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Hi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0;let M=0;const f=new ReadableStream({start(m){y();function y(){d.read().then(({done:v,value:S})=>{if(v)m.close();else{M+=S.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:M,total:p});for(let L=0,x=h.length;L<x;L++){const b=h[L];b.onProgress&&b.onProgress(w)}m.enqueue(S),y()}},v=>{m.error(v)})}}});return new Response(f)}else throw new N0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Wi.add(`file:${e}`,c);const h=Hi[e];delete Hi[e];for(let d=0,u=h.length;d<u;d++){const p=h[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{const h=Hi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let d=0,u=h.length;d<u;d++){const p=h[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Hs=new WeakMap;class U0 extends vr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Wi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Hs.get(o);d===void 0&&(d=[],Hs.set(o,d)),d.push({onLoad:t,onError:s})}return o}const a=jr("img");function l(){h(),t&&t(this);const d=Hs.get(this)||[];for(let u=0;u<d.length;u++){const p=d[u];p.onLoad&&p.onLoad(this)}Hs.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Wi.remove(`image:${e}`);const u=Hs.get(this)||[];for(let p=0;p<u.length;p++){const g=u[p];g.onError&&g.onError(d)}Hs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Wi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class O0 extends vr{constructor(e){super(e)}load(e,t,n,s){const r=new on,o=new U0(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ta extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class F0 extends Ta{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ll=new ct,vu=new F,Mu=new F;class Zc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(vu),Mu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ll,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Jr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Uo=new F,Oo=new qn,vi=new F;class xf extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Oo,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Oo,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uo,Oo,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Oo,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ss=new F,Su=new Ke,bu=new Ke;class Ht extends xf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,Su,bu),t.subVectors(bu,Su)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(kr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class B0 extends Zc{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=cr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class k0 extends Ta{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new B0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class z0 extends Zc{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0}}class Xn extends Ta{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new z0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Jc extends xf{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class H0 extends Zc{constructor(){super(new Jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zo extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new H0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Hr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const cl=new WeakMap;class G0 extends vr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Wi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{cl.has(o)===!0?(s&&s(cl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Wi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),cl.set(l,c),Wi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Wi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Gs=-90,Vs=1;class dc extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ht(Gs,Vs,e,t);s.layers=this.layers,this.add(s);const r=new Ht(Gs,Vs,e,t);r.layers=this.layers,this.add(r);const o=new Ht(Gs,Vs,e,t);o.layers=this.layers,this.add(o);const a=new Ht(Gs,Vs,e,t);a.layers=this.layers,this.add(a);const l=new Ht(Gs,Vs,e,t);l.layers=this.layers,this.add(l);const c=new Ht(Gs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class V0 extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const jc="\\[\\]\\.:\\/",W0=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",X0="[^"+jc.replace("\\.","")+"]",Y0=/((?:WC+[\/:])*)/.source.replace("WC",Qc),q0=/(WCOD+)?/.source.replace("WCOD",X0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),$0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),Z0=new RegExp("^"+Y0+q0+K0+$0+"$"),J0=["material","materials","bones","map"];class j0{constructor(e,t,n){const s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Nt{constructor(e,t,n){this.path=t,this.parsedPath=n||Nt.parseTrackName(t),this.node=Nt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Nt.Composite(e,t,n):new Nt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(W0,"")}static parseTrackName(e){const t=Z0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);J0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Nt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[s];if(o===void 0){const c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Nt.Composite=j0;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Tu=new ct;class yi{constructor(e,t,n=0,s=1/0){this.ray=new pr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Wc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(e,t=!0,n=[]){return fc(e,this,n,t),n.sort(wu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fc(e[s],this,n,t);return n.sort(wu),n}}function wu(i,e){return i.distance-e.distance}function fc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)fc(r[o],e,t,!0)}}class Eu{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Q0 extends ms{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Au(i,e,t,n){const s=eg(n);switch(t){case Yd:return i*e;case Oc:return i*e/s.components*s.byteLength;case Fc:return i*e/s.components*s.byteLength;case Cs:return i*e*2/s.components*s.byteLength;case Bc:return i*e*2/s.components*s.byteLength;case qd:return i*e*3/s.components*s.byteLength;case di:return i*e*4/s.components*s.byteLength;case kc:return i*e*4/s.components*s.byteLength;case Yo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Fl:return Math.max(i,16)*Math.max(e,8)/4;case Nl:case Ol:return Math.max(i,8)*Math.max(e,8)/2;case Bl:case kl:case Hl:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zl:case na:case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sc:case rc:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ac:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eg(i){switch(i){case Vn:case Gd:return{byteLength:1,components:1};case Kr:case Vd:case Li:return{byteLength:2,components:1};case Nc:case Uc:return{byteLength:2,components:4};case Pi:case Ic:case jn:return{byteLength:4,components:1};case Wd:case Xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pc}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function tg(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],M=d[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++u,d[u]=M)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const M=d[p];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,mg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,gg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Eg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,qg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$g=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,e_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,u_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,y_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,v_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,w_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,z_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,H_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,V_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,X_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ny=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ly=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,py=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,my=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_y=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,My=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Sy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,by=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ty=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ey=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ay=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ly=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ny=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:og,alphatest_pars_fragment:ag,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:dg,beginnormal_vertex:fg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:_g,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:vg,color_fragment:Mg,color_pars_fragment:Sg,color_pars_vertex:bg,color_vertex:Tg,common:wg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Pg,colorspace_fragment:Lg,colorspace_pars_fragment:Dg,envmap_fragment:Ig,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Ug,envmap_pars_vertex:Og,envmap_physical_pars_fragment:qg,envmap_vertex:Fg,fog_vertex:Bg,fog_pars_vertex:kg,fog_fragment:zg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:Xg,lights_pars_begin:Yg,lights_toon_fragment:Kg,lights_toon_pars_fragment:$g,lights_phong_fragment:Zg,lights_phong_pars_fragment:Jg,lights_physical_fragment:jg,lights_physical_pars_fragment:Qg,lights_fragment_begin:e_,lights_fragment_maps:t_,lights_fragment_end:n_,lightprobes_pars_fragment:i_,logdepthbuf_fragment:s_,logdepthbuf_pars_fragment:r_,logdepthbuf_pars_vertex:o_,logdepthbuf_vertex:a_,map_fragment:l_,map_pars_fragment:c_,map_particle_fragment:h_,map_particle_pars_fragment:u_,metalnessmap_fragment:d_,metalnessmap_pars_fragment:f_,morphinstance_vertex:p_,morphcolor_vertex:m_,morphnormal_vertex:g_,morphtarget_pars_vertex:__,morphtarget_vertex:y_,normal_fragment_begin:x_,normal_fragment_maps:v_,normal_pars_fragment:M_,normal_pars_vertex:S_,normal_vertex:b_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:w_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:A_,iridescence_pars_fragment:R_,opaque_fragment:C_,packing:P_,premultiplied_alpha_fragment:L_,project_vertex:D_,dithering_fragment:I_,dithering_pars_fragment:N_,roughnessmap_fragment:U_,roughnessmap_pars_fragment:O_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:B_,shadowmap_vertex:k_,shadowmask_pars_fragment:z_,skinbase_vertex:H_,skinning_pars_vertex:G_,skinning_vertex:V_,skinnormal_vertex:W_,specularmap_fragment:X_,specularmap_pars_fragment:Y_,tonemapping_fragment:q_,tonemapping_pars_fragment:K_,transmission_fragment:$_,transmission_pars_fragment:Z_,uv_pars_fragment:J_,uv_pars_vertex:j_,uv_vertex:Q_,worldpos_vertex:ey,background_vert:ty,background_frag:ny,backgroundCube_vert:iy,backgroundCube_frag:sy,cube_vert:ry,cube_frag:oy,depth_vert:ay,depth_frag:ly,distance_vert:cy,distance_frag:hy,equirect_vert:uy,equirect_frag:dy,linedashed_vert:fy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:_y,meshlambert_frag:yy,meshmatcap_vert:xy,meshmatcap_frag:vy,meshnormal_vert:My,meshnormal_frag:Sy,meshphong_vert:by,meshphong_frag:Ty,meshphysical_vert:wy,meshphysical_frag:Ey,meshtoon_vert:Ay,meshtoon_frag:Ry,points_vert:Cy,points_frag:Py,shadow_vert:Ly,shadow_frag:Dy,sprite_vert:Iy,sprite_frag:Ny},Fe={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},bi={basic:{uniforms:Pn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Pn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Pn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Pn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Pn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new nt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Pn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Pn([Fe.points,Fe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Pn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Pn([Fe.common,Fe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Pn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Pn([Fe.sprite,Fe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Pn([Fe.common,Fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Pn([Fe.lights,Fe.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};bi.physical={uniforms:Pn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Fo={r:0,b:0,g:0},Uy=new ct,Mf=new at;Mf.set(-1,0,0,0,1,0,0,0,1);function Oy(i,e,t,n,s,r){const o=new nt(0);let a=s===!0?0:1,l,c,h=null,d=0,u=null;function p(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){const S=y.backgroundBlurriness>0;v=e.get(v,S)}return v}function g(y){let v=!1;const S=p(y);S===null?f(o,a):S&&S.isColor&&(f(S,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,v){const S=p(v);S&&S.isCubeTexture?(c===void 0&&(c=new Ct(new mr(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:dr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,L,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(v.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mf),c.material.toneMapped=_t.getTransfer(S.colorSpace)!==It,(h!==S||d!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ct(new gr(2,2),new Ji({name:"BackgroundMaterial",uniforms:dr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=_t.getTransfer(S.colorSpace)!==It,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,v){y.getRGB(Fo,mf(i)),t.buffers.color.setClear(Fo.r,Fo.g,Fo.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,f(o,a)},render:g,addToRenderList:M,dispose:m}}function Fy(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(X,W,H,B,$){let Z=!1;const _=d(X,B,H,W);r!==_&&(r=_,c(r.object)),Z=p(X,B,H,$),Z&&g(X,B,H,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,S(X,W,H,B),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(X){return i.bindVertexArray(X)}function h(X){return i.deleteVertexArray(X)}function d(X,W,H,B){const $=B.wireframe===!0;let Z=n[W.id];Z===void 0&&(Z={},n[W.id]=Z);const _=X.isInstancedMesh===!0?X.id:0;let P=Z[_];P===void 0&&(P={},Z[_]=P);let T=P[H.id];T===void 0&&(T={},P[H.id]=T);let G=T[$];return G===void 0&&(G=u(l()),T[$]=G),G}function u(X){const W=[],H=[],B=[];for(let $=0;$<t;$++)W[$]=0,H[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:H,attributeDivisors:B,object:X,attributes:{},index:null}}function p(X,W,H,B){const $=r.attributes,Z=W.attributes;let _=0;const P=H.getAttributes();for(const T in P)if(P[T].location>=0){const N=$[T];let Y=Z[T];if(Y===void 0&&(T==="instanceMatrix"&&X.instanceMatrix&&(Y=X.instanceMatrix),T==="instanceColor"&&X.instanceColor&&(Y=X.instanceColor)),N===void 0||N.attribute!==Y||Y&&N.data!==Y.data)return!0;_++}return r.attributesNum!==_||r.index!==B}function g(X,W,H,B){const $={},Z=W.attributes;let _=0;const P=H.getAttributes();for(const T in P)if(P[T].location>=0){let N=Z[T];N===void 0&&(T==="instanceMatrix"&&X.instanceMatrix&&(N=X.instanceMatrix),T==="instanceColor"&&X.instanceColor&&(N=X.instanceColor));const Y={};Y.attribute=N,N&&N.data&&(Y.data=N.data),$[T]=Y,_++}r.attributes=$,r.attributesNum=_,r.index=B}function M(){const X=r.newAttributes;for(let W=0,H=X.length;W<H;W++)X[W]=0}function f(X){m(X,0)}function m(X,W){const H=r.newAttributes,B=r.enabledAttributes,$=r.attributeDivisors;H[X]=1,B[X]===0&&(i.enableVertexAttribArray(X),B[X]=1),$[X]!==W&&(i.vertexAttribDivisor(X,W),$[X]=W)}function y(){const X=r.newAttributes,W=r.enabledAttributes;for(let H=0,B=W.length;H<B;H++)W[H]!==X[H]&&(i.disableVertexAttribArray(H),W[H]=0)}function v(X,W,H,B,$,Z,_){_===!0?i.vertexAttribIPointer(X,W,H,$,Z):i.vertexAttribPointer(X,W,H,B,$,Z)}function S(X,W,H,B){M();const $=B.attributes,Z=H.getAttributes(),_=W.defaultAttributeValues;for(const P in Z){const T=Z[P];if(T.location>=0){let G=$[P];if(G===void 0&&(P==="instanceMatrix"&&X.instanceMatrix&&(G=X.instanceMatrix),P==="instanceColor"&&X.instanceColor&&(G=X.instanceColor)),G!==void 0){const N=G.normalized,Y=G.itemSize,te=e.get(G);if(te===void 0)continue;const z=te.buffer,U=te.type,R=te.bytesPerElement,D=U===i.INT||U===i.UNSIGNED_INT||G.gpuType===Ic;if(G.isInterleavedBufferAttribute){const I=G.data,O=I.isInterleavedBuffer===!0?I.stride:I.itemSize,ie=G.offset;if(I.isInstancedInterleavedBuffer||I.isInstancedBufferAttribute){for(let Q=0;Q<T.locationSize;Q++)m(T.location+Q,I.meshPerAttribute);X.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let Q=0;Q<T.locationSize;Q++)f(T.location+Q);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Q=0;Q<T.locationSize;Q++)v(T.location+Q,Y/T.locationSize,U,N,O*R,(ie+Y/T.locationSize*Q)*R,D)}else{if(G.isInstancedBufferAttribute){for(let I=0;I<T.locationSize;I++)m(T.location+I,G.meshPerAttribute);X.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let I=0;I<T.locationSize;I++)f(T.location+I);i.bindBuffer(i.ARRAY_BUFFER,z);for(let I=0;I<T.locationSize;I++)v(T.location+I,Y/T.locationSize,U,N,Y*R,Y/T.locationSize*I*R,D)}}else if(_!==void 0){const N=_[P];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(T.location,N);break;case 3:i.vertexAttrib3fv(T.location,N);break;case 4:i.vertexAttrib4fv(T.location,N);break;default:i.vertexAttrib1fv(T.location,N)}}}}y()}function w(){K();for(const X in n){const W=n[X];for(const H in W){const B=W[H];for(const $ in B){const Z=B[$];for(const _ in Z)h(Z[_].object),delete Z[_];delete B[$]}}delete n[X]}}function L(X){if(n[X.id]===void 0)return;const W=n[X.id];for(const H in W){const B=W[H];for(const $ in B){const Z=B[$];for(const _ in Z)h(Z[_].object),delete Z[_];delete B[$]}}delete n[X.id]}function x(X){for(const W in n){const H=n[W];for(const B in H){const $=H[B];if($[X.id]===void 0)continue;const Z=$[X.id];for(const _ in Z)h(Z[_].object),delete Z[_];delete $[X.id]}}}function b(X){for(const W in n){const H=n[W],B=X.isInstancedMesh===!0?X.id:0,$=H[B];if($!==void 0){for(const Z in $){const _=$[Z];for(const P in _)h(_[P].object),delete _[P];delete $[Z]}delete H[B],Object.keys(H).length===0&&delete n[W]}}}function K(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:K,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:L,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:f,disableUnusedAttributes:y}}function By(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ky(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==di&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const b=x===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Vn&&x!==jn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:S,maxSamples:w,samples:L}}function zy(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new $t,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,M=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{const y=r?0:n,v=y*4;let S=m.clippingState||null;l.value=S,S=h(g,u,v,p);for(let w=0;w!==v;++w)S[w]=t[w];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){const M=d!==null?d.length:0;let f=null;if(M!==0){if(f=l.value,g!==!0||f===null){const m=p+M*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let v=0,S=p;v!==M;++v,S+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(f,S),f[S+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,f}}class eh extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new uf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new mr(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Qs});r.uniforms.tEquirect.value=t;const o=new Ct(s,r),a=t.minFilter;return t.minFilter===Ai&&(t.minFilter=_n),new dc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Ru=256,Hy=3,Gy=20,Sf=256,bf=16,Vy=3,Wy=new F,Xy=new nt;class no{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dc(1,10,null),this._boxMesh=new Ct(new mr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Wy}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Xy));const f=new dc(n,s,h);return f.position.copy(a),f.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ru,ef(e))}_fromTexture(e,t){e.mapping===ar||e.mapping===qr?this._setSize(e.image.length===0?Ru:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Cu(e,!1,!1),n=Math.log2(e)-Hy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ar||e.mapping===qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yy(),this._integrationMaterial=qy());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bf);for(let o=0;o<=n;o++){const a=no.lodToRoughness(o,n);if(o>n-Vy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Sf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ky());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Cu(i,e,t){return new eh(i,{minFilter:Ai,generateMipmaps:e,type:Li,colorSpace:Yn,depthBuffer:t})}function io(i,e,t){return new Ji({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Ln,blending:Qs,depthTest:!1,depthWrite:!1})}function Yy(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qy(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ky(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Pu(){return io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Lu(){return io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $y(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){const p=u.mapping;if(p===Ua||p===Oa)if(e.has(u)){const g=e.get(u).texture;return a(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const M=new eh(g.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,g=p===Ua||p===Oa,M=p===ar||p===qr;if(g||M){let f=t.get(u);const m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new no(i)),f=g?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{const y=u.image;return g&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new no(i)),f=g?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function a(u,p){return p===Ua?u.mapping=ar:p===Oa&&(u.mapping=qr),u}function l(u){let p=0;const g=6;for(let M=0;M<g;M++)u[M]!==void 0&&p++;return p===g}function c(u){const p=u.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Zy(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&er("WebGLRenderer: "+n+" extension not supported."),s}}}function Jy(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);const M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function h(g){const M=g.attributes;for(const f in M)e.update(M[f],i.ARRAY_BUFFER)}function d(g){const M=g.index,f=g.attributes.position;let m=0;if(f===void 0)return;const y=M!==null?M.array.length:f.array.length/3-1,v=f.count>=65535?rf:sf,S=new v(Math.ceil(y/3)*6,1),w=S.array;if(M!==null){const x=M.array;m=M.version;for(let b=0,K=0;b<y;b+=3){const E=x[b+0],X=x[b+1],W=x[b+2];w[K++]=E,w[K++]=X,w[K++]=X,w[K++]=W,w[K++]=W,w[K++]=E}}else{m=f.version;for(let x=0,b=0;x<y;x+=3){const K=x+0,E=x+1,X=x+2;w[b++]=K,w[b++]=E,w[b++]=E,w[b++]=X,w[b++]=X,w[b++]=K}}S.version=m;const L=r.get(g);L&&e.remove(L),r.set(g,S)}function u(g){const M=r.get(g);if(M){const f=g.index;f!==null&&M.version<f.version&&d(g)}else d(g);return r.get(g)}function p(){for(const g in s){const M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function jy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let M=0;for(let f=0;f<p;f++)M+=u[f];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qy(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ex(i,e,t){const n=new WeakMap,s=new Ut;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let E=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",E)};var p=E;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),M===!0&&(S=2),f===!0&&(S=3);let w=a.attributes.position.count*S,L=1;w>e.maxTextureSize&&(L=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const x=new Float32Array(w*L*4*d),b=new tf(x,w,L,d);b.type=jn,b.needsUpdate=!0;const K=S*4;for(let X=0;X<d;X++){const W=m[X],H=y[X],B=v[X],$=w*L*4*X;for(let Z=0;Z<W.count;Z++){const _=Z*K;g===!0&&(s.fromBufferAttribute(W,Z),x[$+_+0]=s.x,x[$+_+1]=s.y,x[$+_+2]=s.z,x[$+_+3]=0),M===!0&&(s.fromBufferAttribute(H,Z),x[$+_+4]=s.x,x[$+_+5]=s.y,x[$+_+6]=s.z,x[$+_+7]=0),f===!0&&(s.fromBufferAttribute(B,Z),x[$+_+8]=s.x,x[$+_+9]=s.y,x[$+_+10]=s.z,x[$+_+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:b,size:new Ke(w,L)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const M=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function tx(i,e,t,n,s){let r=new WeakMap;function o(c){const h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}const nx={[Nd]:"LINEAR_TONE_MAPPING",[Ud]:"REINHARD_TONE_MAPPING",[Od]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[Bd]:"AGX_TONE_MAPPING",[kd]:"NEUTRAL_TONE_MAPPING",[Fd]:"CUSTOM_TONE_MAPPING"};function ix(i,e,t,n,s,r){const o=new Ci(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new yn;h.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Gt([0,2,0,0,2,0],2));const d=new g0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ct(h,d),p=new Jc(-1,1,1,-1,0,1);let g=null,M=null,f=!1,m,y=null,v=[],S=!1;this.setSize=function(w,L){o.setSize(w,L),a!==null&&a.setSize(w,L),l!==null&&l.setSize(w,L);for(let x=0;x<v.length;x++){const b=v[x];b.setSize&&b.setSize(w,L)}},this.setEffects=function(w){v=w,S=v.length>0&&v[0].isRenderPass===!0;const L=o.width,x=o.height;v.length>0&&a===null&&(a=new Ci(L,x,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(L,x,{type:Li,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&v.some(K=>K.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new hr(L,x),r===!0&&(c.format=us,c.type=lr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let K=0;K<v.length;K++){const E=v[K];E.setSize&&E.setSize(L,x),b&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,L){if(f||w.toneMapping===qi&&v.length===0)return!1;if(y=L,L!==null){const x=L.width,b=L.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return S===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=qi,!0},this.hasRenderPass=function(){return S},this.end=function(w,L){w.toneMapping=m,f=!0;let x=o,b=a;for(let K=0;K<v.length;K++){const E=v[K];E.enabled!==!1&&(E.render(w,b,x,L),E.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,d.defines={},_t.getTransfer(g)===It&&(d.defines.SRGB_TRANSFER="");const K=nx[M];K&&(d.defines[K]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(y),w.render(u,p),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Tf=new on,wf=new hr(1,1),Ef=new df(1),Af=new tf,Rf=new Vm,Cf=new uf,Du=[],Iu=[],Nu=new Float32Array(16),Uu=new Float32Array(9),Ou=new Float32Array(4);function Mr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Du[s];if(r===void 0&&(r=new Float32Array(s),Du[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wa(i,e){let t=Iu[e];t===void 0&&(t=new Int32Array(e),Iu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function ox(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function lx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Ou.set(n),i.uniformMatrix2fv(this.addr,!1,Ou),ln(t,n)}}function cx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Uu.set(n),i.uniformMatrix3fv(this.addr,!1,Uu),ln(t,n)}}function hx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Nu.set(n),i.uniformMatrix4fv(this.addr,!1,Nu),ln(t,n)}}function ux(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function mx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function _x(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function yx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Ea(i){return i.version===0&&(i.compareFunction=Jd,i.needsUpdate=!0),i}function xx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ea(wf):r=Tf,t.setTexture2D(e||r,s)}function vx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rf,s)}function Mx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ea(Ef):r=Cf,t.setTextureCube(e||r,s)}function Sx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Af,s)}function bx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}function Tx(i,e){i.uniform1fv(this.addr,e)}function wx(i,e){const t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ex(i,e){const t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ax(i,e){const t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Rx(i,e){const t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cx(i,e){const t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Px(i,e){const t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lx(i,e){i.uniform1iv(this.addr,e)}function Dx(i,e){i.uniform2iv(this.addr,e)}function Ix(i,e){i.uniform3iv(this.addr,e)}function Nx(i,e){i.uniform4iv(this.addr,e)}function Ux(i,e){i.uniform1uiv(this.addr,e)}function Ox(i,e){i.uniform2uiv(this.addr,e)}function Fx(i,e){i.uniform3uiv(this.addr,e)}function Bx(i,e){i.uniform4uiv(this.addr,e)}function kx(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ea(wf):o=Tf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function zx(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rf,r[o])}function Hx(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ea(Ef):o=Cf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Gx(i,e,t){const n=this.cache,s=e.length,r=wa(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Af,r[o])}function Vx(i){switch(i){case 5126:return Tx;case 35664:return wx;case 35665:return Ex;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ix;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Ox;case 36295:return Fx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Gx}}class Wx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bx(t.type)}}class Xx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vx(t.type)}}class Yx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const hl=/(\w+)(\])?(\[|\.)?/g;function Fu(i,e){i.seq.push(e),i.map[e.id]=e}function qx(i,e,t){const n=i.name,s=n.length;for(hl.lastIndex=0;;){const r=hl.exec(n),o=hl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fu(t,c===void 0?new Wx(a,i,e):new Xx(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Yx(a),Fu(t,d)),t=d}}}class Jo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);qx(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Bu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Kx=37297;let $x=0;function Zx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ku=new at;function Jx(i){_t._getMatrix(ku,_t.workingColorSpace,i);const e=`mat3( ${ku.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Zx(i.getShaderSource(e),a)}else return r}function jx(i,e){const t=Jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Qx={[Nd]:"Linear",[Ud]:"Reinhard",[Od]:"Cineon",[Dc]:"ACESFilmic",[Bd]:"AgX",[kd]:"Neutral",[Fd]:"Custom"};function ev(i,e){const t=Qx[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bo=new F;function tv(){_t.getLuminanceCoefficients(Bo);const i=Bo.x.toFixed(4),e=Bo.y.toFixed(4),t=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function iv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Or(i){return i!==""}function Hu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(rv,ov)}function ov(i,e){const t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pc(t)}const av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(i){return i.replace(av,lv)}function lv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const cv={[Fr]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function hv(i){return cv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const uv={[qr]:"ENVMAP_MODE_REFRACTION"};function dv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const fv={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[sm]:"ENVMAP_BLENDING_MIX",[rm]:"ENVMAP_BLENDING_ADD"};function pv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fv[i.combine]||"ENVMAP_BLENDING_NONE"}function mv(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=hv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dv(t),d=pv(t),u=nv(t),p=iv(r),g=s.createProgram();let M,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Or).join(`
`),M.length>0&&(M+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Or).join(`
`),f.length>0&&(f+=`
`)):(M=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),f=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?ft.tonemapping_pars_fragment:"",t.toneMapping!==qi?ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,jx("linearToOutputTexel",t.outputColorSpace),tv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Or).join(`
`)),o=pc(o),o=Hu(o,t),o=Gu(o,t),a=pc(a),a=Hu(a,t),a=Gu(a,t),o=Vu(o),a=Vu(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,f=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=m+M+o,v=m+f+a,S=Bu(s,s.VERTEX_SHADER,y),w=Bu(s,s.FRAGMENT_SHADER,v);s.attachShader(g,S),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(E){if(i.debug.checkShaderErrors){const X=s.getProgramInfoLog(g)||"",W=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(w)||"",B=X.trim(),$=W.trim(),Z=H.trim();let _=!0,P=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(_=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,w);else{const T=zu(s,S,"vertex"),G=zu(s,w,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+T+`
`+G)}else B!==""?Je("WebGLProgram: Program Info Log:",B):($===""||Z==="")&&(P=!1);P&&(E.diagnostics={runnable:_,programLog:B,vertexShader:{log:$,prefix:M},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(S),s.deleteShader(w),x=new Jo(s,g),b=sv(s,g)}let x;this.getUniforms=function(){return x===void 0&&L(this),x};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let K=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=s.getProgramParameter(g,Kx)),K},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$x++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}let gv=0;class _v{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new yv(e),t.set(e,n)),n}}class yv{constructor(e){this.id=gv++,this.code=e,this.usedTimes=0}}function xv(i){return i===Cs||i===na||i===ia}function vv(i,e,t,n,s,r){const o=new Wc,a=new _v,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,K,E,X,W){const H=E.fog,B=X.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,_=e.get(x.envMap||$,Z),P=u[x.type];let T=n.precision;x.precision!==null&&(T=n.getMaxPrecision(x.precision),T!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",T,"instead."));const G=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,N=G!==void 0?G.length:0;let Y=0;B.morphAttributes.position!==void 0&&(Y=1),B.morphAttributes.normal!==void 0&&(Y=2),B.morphAttributes.color!==void 0&&(Y=3);let te,z,U,R;if(P){const Oe=bi[P];te=Oe.vertexShader,z=Oe.fragmentShader}else{te=x.vertexShader,z=x.fragmentShader;const Oe=a.getVertexShaderStage(x),Dt=a.getFragmentShaderStage(x);a.update(x,Oe,Dt),U=Oe.id,R=Dt.id}const D=i.getRenderTarget(),I=i.state.buffers.depth.getReversed(),O=X.isInstancedMesh===!0,ie=X.isBatchedMesh===!0,Q=!!x.map,ne=!!x.matcap,oe=!!_,he=oe&&_.isPMREMTexture===!0,ge=!!x.aoMap,_e=!!x.lightMap,le=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,De=!!x.displacementMap,tt=!!x.emissiveMap,vt=!!x.metalnessMap,$e=!!x.roughnessMap,be=x.anisotropy>0,V=x.clearcoat>0,Ie=x.diffuseRoughness>0,Xe=x.dispersion>0,Ee=x.retroreflectivity>0,ve=x.iridescence>0,gt=x.sheen>0,Ye=x.transmission>0,ze=be&&!!x.anisotropyMap,k=V&&!!x.clearcoatMap,A=V&&!!x.clearcoatNormalMap,ee=V&&!!x.clearcoatRoughnessMap,Me=Ie&&!!x.diffuseRoughnessMap,me=ve&&!!x.iridescenceMap,Ae=ve&&!!x.iridescenceThicknessMap,Ne=gt&&!!x.sheenColorMap,ue=gt&&!!x.sheenRoughnessMap,de=!!x.specularMap,Ce=!!x.specularColorMap,q=!!x.specularIntensityMap,fe=Ye&&!!x.transmissionMap,ce=Ye&&!!x.thicknessMap,Pe=!!x.gradientMap,we=!!x.alphaMap,Re=x.alphaTest>0,Ze=!!x.alphaHash,dt=!!x.extensions;let Te=qi;x.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Te=i.toneMapping);const je=he?_.isCompressedCubeTexture?_.image[0].mipmaps:_.mipmaps:null,ht={shaderID:P,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:z,defines:x.defines,customVertexShaderID:U,customFragmentShaderID:R,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:T,batching:ie,batchingColor:ie&&X._colorsTexture!==null,instancing:O,instancingColor:O&&X.instanceColor!==null,instancingMorph:O&&X.morphTexture!==null,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Q,matcap:ne,envMap:oe,envMapMode:oe&&_.mapping,envMapPMREM:he,envMapMaxLod:he?je.length-1:null,envMapSize:he?je[0].width:null,aoMap:ge,lightMap:_e,bumpMap:le,normalMap:pe,displacementMap:De,emissiveMap:tt,normalMapObjectSpace:pe&&x.normalMapType===hm,normalMapTangentSpace:pe&&x.normalMapType===sa,packedNormalMap:pe&&x.normalMapType===sa&&xv(x.normalMap.format),metalnessMap:vt,roughnessMap:$e,anisotropy:be,anisotropyMap:ze,clearcoat:V,clearcoatMap:k,clearcoatNormalMap:A,clearcoatRoughnessMap:ee,diffuseRoughness:Ie,diffuseRoughnessMap:Me,dispersion:Xe,retroreflection:Ee,iridescence:ve,iridescenceMap:me,iridescenceThicknessMap:Ae,sheen:gt,sheenColorMap:Ne,sheenRoughnessMap:ue,specularMap:de,specularColorMap:Ce,specularIntensityMap:q,transmission:Ye,transmissionMap:fe,thicknessMap:ce,gradientMap:Pe,opaque:x.transparent===!1&&x.blending===Br&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Re,alphaHash:Ze,combine:x.combine,mapUv:Q&&p(x.map.channel),aoMapUv:ge&&p(x.aoMap.channel),lightMapUv:_e&&p(x.lightMap.channel),bumpMapUv:le&&p(x.bumpMap.channel),normalMapUv:pe&&p(x.normalMap.channel),displacementMapUv:De&&p(x.displacementMap.channel),emissiveMapUv:tt&&p(x.emissiveMap.channel),metalnessMapUv:vt&&p(x.metalnessMap.channel),roughnessMapUv:$e&&p(x.roughnessMap.channel),anisotropyMapUv:ze&&p(x.anisotropyMap.channel),clearcoatMapUv:k&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ue&&p(x.sheenRoughnessMap.channel),specularMapUv:de&&p(x.specularMap.channel),specularColorMapUv:Ce&&p(x.specularColorMap.channel),specularIntensityMapUv:q&&p(x.specularIntensityMap.channel),transmissionMapUv:fe&&p(x.transmissionMap.channel),thicknessMapUv:ce&&p(x.thicknessMap.channel),alphaMapUv:we&&p(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(pe||be),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!B.attributes.uv&&(Q||we),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:I,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:Y,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:W.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:Q&&x.map.isVideoTexture===!0&&_t.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:tt&&x.emissiveMap.isVideoTexture===!0&&_t.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gn,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:dt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&x.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function M(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const K in x.defines)b.push(K),b.push(x.defines[K]);return x.isRawShaderMaterial===!1&&(f(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function f(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){const b=u[x.type];let K;if(b){const E=bi[b];K=f0.clone(E.uniforms)}else K=x.uniforms;return K}function v(x,b){let K=h.get(b);return K!==void 0?++K.usedTimes:(K=new mv(i,b,x,s),c.push(K),h.set(b,K)),K}function S(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function L(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:y,acquireProgram:v,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:L}}function Mv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Sv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,M,f,m){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:f,group:m},i[e]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=g,y.materialVariant=o(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=f,y.group=m),e++,y}function l(u,p,g,M,f,m,y){y.reversedDepth===!0&&(f=-f);const v=a(u,p,g,M,f,m);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):t.push(v)}function c(u,p,g,M,f,m){const y=a(u,p,g,M,f,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,p){t.length>1&&t.sort(u||Sv),n.length>1&&n.sort(p||Xu),s.length>1&&s.sort(p||Xu)}function d(){for(let u=e,p=i.length;u<p;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function bv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Yu,i.set(n,[o])):s>=r.length?(o=new Yu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Tv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new nt};break;case"SpotLight":t={position:new F,direction:new F,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function wv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ev=0;function Av(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Rv(i){const e=new Tv,t=wv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new ct,o=new ct;function a(c){let h=0,d=0,u=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let p=0,g=0,M=0,f=0,m=0,y=0,v=0,S=0,w=0,L=0,x=0,b=0,K=0,E=0;c.sort(Av);for(let W=0,H=c.length;W<H;W++){const B=c[W],$=B.color,Z=B.intensity,_=B.distance;let P=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Cs?P=B.shadow.map.texture:P=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=$.r*Z,d+=$.g*Z,u+=$.b*Z;else if(B.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(B.sh.coefficients[T],Z);E++}else if(B.isSunLight){const T=e.get(B);if(T.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const G=B.shadow,N=t.get(B);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=N,n.sunShadowMap[g]=P;const Y=G.getViewportCount();for(let te=0;te<Y;te++)n.sunShadowMatrix[M+te]=G.getMatrix(te),n.sunShadowCascade[M+te]=G._cascadeData[te];M+=Y,g++}n.sun[p]=T,p++}else if(B.isDirectionalLight){const T=e.get(B);if(T.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const G=B.shadow,N=t.get(B);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=B.shadow.matrix,w++}n.directional[f]=T,f++}else if(B.isSpotLight){const T=e.get(B);T.position.setFromMatrixPosition(B.matrixWorld),T.color.copy($).multiplyScalar(Z),T.distance=_,T.coneCos=Math.cos(B.angle),T.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),T.decay=B.decay,n.spot[y]=T;const G=B.shadow;if(B.map&&(n.spotLightMap[b]=B.map,b++,G.updateMatrices(B),B.castShadow&&K++),n.spotLightMatrix[y]=G.matrix,B.castShadow){const N=t.get(B);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.spotShadow[y]=N,n.spotShadowMap[y]=P,x++}y++}else if(B.isRectAreaLight){const T=e.get(B);T.color.copy($).multiplyScalar(Z),T.halfWidth.set(B.width*.5,0,0),T.halfHeight.set(0,B.height*.5,0),n.rectArea[v]=T,v++}else if(B.isPointLight){const T=e.get(B);if(T.color.copy(B.color).multiplyScalar(B.intensity),T.distance=B.distance,T.decay=B.decay,B.castShadow){const G=B.shadow,N=t.get(B);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,N.shadowCameraNear=G.camera.near,N.shadowCameraFar=G.camera.far,n.pointShadow[m]=N,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=B.shadow.matrix,L++}n.point[m]=T,m++}else if(B.isHemisphereLight){const T=e.get(B);T.skyColor.copy(B.color).multiplyScalar(Z),T.groundColor.copy(B.groundColor).multiplyScalar(Z),n.hemi[S]=T,S++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const X=n.hash;(X.sunLength!==p||X.directionalLength!==f||X.pointLength!==m||X.spotLength!==y||X.rectAreaLength!==v||X.hemiLength!==S||X.numSunShadows!==g||X.numDirectionalShadows!==w||X.numPointShadows!==L||X.numSpotShadows!==x||X.numSpotMaps!==b||X.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=f,n.spot.length=y,n.rectArea.length=v,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-K,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=K,n.numLightProbes=E,X.sunLength=p,X.directionalLength=f,X.pointLength=m,X.spotLength=y,X.rectAreaLength=v,X.hemiLength=S,X.numSunShadows=g,X.numDirectionalShadows=w,X.numPointShadows=L,X.numSpotShadows=x,X.numSpotMaps=b,X.numLightProbes=E,n.version=Ev++)}function l(c,h){let d=0,u=0,p=0,g=0,M=0,f=0;const m=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){const S=c[y];if(S.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),d++}else if(S.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(S.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(S.isRectAreaLight){const w=n.rectArea[M];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(S.isPointLight){const w=n.point[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){const w=n.hemi[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),f++}}}return{setup:a,setupView:l,state:n}}function qu(i){const e=new Rv(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Cv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new qu(i),e.set(s,[a])):r>=o.length?(a=new qu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Iv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ku=new ct,Lr=new F,ul=new F;function Nv(i,e,t){let n=new Qr;const s=new Ke,r=new Ke,o=new Ut,a=new y0,l=new x0,c={},h=t.maxTextureSize,d={[ds]:Ln,[Ln]:ds,[Gn]:Gn},u=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:Pv,fragmentShader:Lv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new yn;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ct(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let m=this.type;this.render=function(L,x,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||L.length===0)return;this.type===kp&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);const K=i.getRenderTarget(),E=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Qs),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const H=m!==this.type;H&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach($=>$.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,$=L.length;B<$;B++){const Z=L[B],_=Z.shadow;if(_===void 0){Je("WebGLShadowMap:",Z,"has no shadow.");continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;s.copy(_.mapSize);const P=_.getFrameExtents();s.multiply(P),r.copy(_.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/P.x),s.x=r.x*P.x,_.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/P.y),s.y=r.y*P.y,_.mapSize.y=r.y));const T=i.state.buffers.depth.getReversed();if(_.camera._reversedDepth=T,_.map===null||H===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===Ir){if(Z.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}_.map=new Ci(s.x,s.y,{format:Cs,type:Li,minFilter:_n,magFilter:_n,generateMipmaps:!1}),_.map.texture.name=Z.name+".shadowMap",_.map.depthTexture=new hr(s.x,s.y,jn),_.map.depthTexture.name=Z.name+".shadowMapDepth",_.map.depthTexture.format=fs,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=sn,_.map.depthTexture.magFilter=sn}else Z.isPointLight?(_.map=new eh(s.x),_.map.depthTexture=new df(s.x,Pi)):(_.map=new Ci(s.x,s.y),_.map.depthTexture=new hr(s.x,s.y,Pi)),_.map.depthTexture.name=Z.name+".shadowMap",_.map.depthTexture.format=fs,this.type===Fr?(_.map.depthTexture.compareFunction=T?Zd:$d,_.map.depthTexture.minFilter=_n,_.map.depthTexture.magFilter=_n):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=sn,_.map.depthTexture.magFilter=sn);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==s.x||_.map.height!==s.y)&&_.map.setSize(s.x,s.y);const G=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();Z.isPointLight!==!0&&_.updateMatrices(Z,b);const N=(_.camera.layers.mask&4294967294)!==0?_.camera.layers:b.layers;for(let Y=0;Y<G;Y++){const te=_.getCamera(Y);if(Z.isPointLight){const z=_.camera,U=_.matrix,R=Z.distance||z.far;R!==z.far&&(z.far=R,z.updateProjectionMatrix()),Lr.setFromMatrixPosition(Z.matrixWorld),z.position.copy(Lr),ul.copy(z.position),ul.add(Dv[Y]),z.up.copy(Iv[Y]),z.lookAt(ul),z.updateMatrixWorld(),U.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Ku.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),_._frustum.setFromProjectionMatrix(Ku,z.coordinateSystem,z.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)i.setRenderTarget(_.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(_.map),i.clear());const z=_.getViewport(Y);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),W.viewport(o)}n=_.getFrustum(Y),S(x,b,te,Z,N,this.type)}_.isPointLightShadow!==!0&&this.type===Ir&&y(_,b),_.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(K,E,X)};function y(L,x){const b=e.update(M);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null?L.mapPass=new Ci(s.x,s.y,{format:Cs,type:Li}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),u.uniforms.shadow_pass.value=L.map.depthTexture,u.uniforms.resolution.value.set(L.map.width,L.map.height),u.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,M,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value.set(L.map.width,L.map.height),p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(x,null,b,p,M,null)}function v(L,x,b,K){let E=null;const X=b.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(X!==void 0)E=X;else if(E=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const W=E.uuid,H=x.uuid;let B=c[W];B===void 0&&(B={},c[W]=B);let $=B[H];$===void 0&&($=E.clone(),B[H]=$,x.addEventListener("dispose",w)),E=$}if(E.visible=x.visible,E.wireframe=x.wireframe,K===Ir?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const W=i.properties.get(E);W.light=b}return E}function S(L,x,b,K,E,X){if(L.visible===!1)return;if(L.layers.test(E)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&X===Ir)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,L.matrixWorld);const B=e.update(L),$=L.material;if(Array.isArray($)){const Z=B.groups;for(let _=0,P=Z.length;_<P;_++){const T=Z[_],G=$[T.materialIndex];if(G&&G.visible){const N=v(L,G,K,X);L.onBeforeShadow(i,L,x,b,B,N,T),i.renderBufferDirect(b,null,B,N,L,T),L.onAfterShadow(i,L,x,b,B,N,T)}}}else if($.visible){const Z=v(L,$,K,X);L.onBeforeShadow(i,L,x,b,B,Z,null),i.renderBufferDirect(b,null,B,Z,L,null),L.onAfterShadow(i,L,x,b,B,Z,null)}}const H=L.children;for(let B=0,$=H.length;B<$;B++)S(H[B],x,b,K,E,X)}function w(L){L.target.removeEventListener("dispose",w);for(const b in c){const K=c[b],E=L.target.uuid;E in K&&(K[E].dispose(),delete K[E])}}}function Uv(i,e){function t(){let q=!1;const fe=new Ut;let ce=null;const Pe=new Ut(0,0,0,0);return{setMask:function(we){ce!==we&&!q&&(i.colorMask(we,we,we,we),ce=we)},setLocked:function(we){q=we},setClear:function(we,Re,Ze,dt,Te){Te===!0&&(we*=dt,Re*=dt,Ze*=dt),fe.set(we,Re,Ze,dt),Pe.equals(fe)===!1&&(i.clearColor(we,Re,Ze,dt),Pe.copy(fe))},reset:function(){q=!1,ce=null,Pe.set(-1,0,0,0)}}}function n(){let q=!1,fe=!1,ce=null,Pe=null,we=null;return{setReversed:function(Re){if(fe!==Re){const Ze=e.get("EXT_clip_control");Re?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),fe=Re;const dt=we;we=null,this.setClear(dt)}},getReversed:function(){return fe},setTest:function(Re){Re?I(i.DEPTH_TEST):O(i.DEPTH_TEST)},setMask:function(Re){ce!==Re&&!q&&(i.depthMask(Re),ce=Re)},setFunc:function(Re){if(fe&&(Re=Sm[Re]),Pe!==Re){switch(Re){case Al:i.depthFunc(i.NEVER);break;case Rl:i.depthFunc(i.ALWAYS);break;case Cl:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case Pl:i.depthFunc(i.EQUAL);break;case Ll:i.depthFunc(i.GEQUAL);break;case Dl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=Re}},setLocked:function(Re){q=Re},setClear:function(Re){we!==Re&&(we=Re,fe&&(Re=1-Re),i.clearDepth(Re))},reset:function(){q=!1,ce=null,Pe=null,we=null,fe=!1}}}function s(){let q=!1,fe=null,ce=null,Pe=null,we=null,Re=null,Ze=null,dt=null,Te=null;return{setTest:function(je){q||(je?I(i.STENCIL_TEST):O(i.STENCIL_TEST))},setMask:function(je){fe!==je&&!q&&(i.stencilMask(je),fe=je)},setFunc:function(je,ht,Oe){(ce!==je||Pe!==ht||we!==Oe)&&(i.stencilFunc(je,ht,Oe),ce=je,Pe=ht,we=Oe)},setOp:function(je,ht,Oe){(Re!==je||Ze!==ht||dt!==Oe)&&(i.stencilOp(je,ht,Oe),Re=je,Ze=ht,dt=Oe)},setLocked:function(je){q=je},setClear:function(je){Te!==je&&(i.clearStencil(je),Te=je)},reset:function(){q=!1,fe=null,ce=null,Pe=null,we=null,Re=null,Ze=null,dt=null,Te=null}}}const r=new t,o=new n,a=new s;let l={};const c=new WeakMap;let h={},d={},u={},p=new WeakMap,g=[],M=null,f=!1,m=null,y=null,v=null,S=null,w=null,L=null,x=null,b=new nt(0,0,0),K=0,E=!1,X=null,W=null,H=null,B=null,$=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let _=!1,P=0;const T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(T)[1]),_=P>=1):T.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),_=P>=2);let G=null,N={};const Y=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),z=new Ut().fromArray(Y),U=new Ut().fromArray(te);function R(q,fe,ce,Pe){const we=new Uint8Array(4),Re=i.createTexture();i.bindTexture(q,Re),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ce;Ze++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(fe+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Re}const D={};D[i.TEXTURE_2D]=R(i.TEXTURE_2D,i.TEXTURE_2D,1),D[i.TEXTURE_CUBE_MAP]=R(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[i.TEXTURE_2D_ARRAY]=R(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),D[i.TEXTURE_3D]=R(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),I(i.DEPTH_TEST),o.setFunc(Yr),le(!1),pe(Ch),I(i.CULL_FACE),ge(Qs);function I(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function O(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function ie(q,fe){return u[q]!==fe?(i.bindFramebuffer(q,fe),u[q]=fe,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Q(q,fe){let ce=g,Pe=!1;if(q){ce=p.get(fe),ce===void 0&&(ce=[],p.set(fe,ce));const we=q.textures;if(ce.length!==we.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ze=we.length;Re<Ze;Re++)ce[Re]=i.COLOR_ATTACHMENT0+Re;ce.length=we.length,Pe=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(ce)}function ne(q){return M!==q?(i.useProgram(q),M=q,!0):!1}const oe={[Ys]:i.FUNC_ADD,[Hp]:i.FUNC_SUBTRACT,[Gp]:i.FUNC_REVERSE_SUBTRACT};oe[Vp]=i.MIN,oe[Wp]=i.MAX;const he={[Xp]:i.ZERO,[Yp]:i.ONE,[qp]:i.SRC_COLOR,[Dd]:i.SRC_ALPHA,[Qp]:i.SRC_ALPHA_SATURATE,[Jp]:i.DST_COLOR,[$p]:i.DST_ALPHA,[Kp]:i.ONE_MINUS_SRC_COLOR,[Id]:i.ONE_MINUS_SRC_ALPHA,[jp]:i.ONE_MINUS_DST_COLOR,[Zp]:i.ONE_MINUS_DST_ALPHA,[em]:i.CONSTANT_COLOR,[tm]:i.ONE_MINUS_CONSTANT_COLOR,[nm]:i.CONSTANT_ALPHA,[im]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(q,fe,ce,Pe,we,Re,Ze,dt,Te,je){if(q===Qs){f===!0&&(O(i.BLEND),f=!1);return}if(f===!1&&(I(i.BLEND),f=!0),q!==zp){if(q!==m||je!==E){if((y!==Ys||w!==Ys)&&(i.blendEquation(i.FUNC_ADD),y=Ys,w=Ys),je)switch(q){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",q);break}else switch(q){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",q);break}v=null,S=null,L=null,x=null,b.set(0,0,0),K=0,m=q,E=je}return}we=we||fe,Re=Re||ce,Ze=Ze||Pe,(fe!==y||we!==w)&&(i.blendEquationSeparate(oe[fe],oe[we]),y=fe,w=we),(ce!==v||Pe!==S||Re!==L||Ze!==x)&&(i.blendFuncSeparate(he[ce],he[Pe],he[Re],he[Ze]),v=ce,S=Pe,L=Re,x=Ze),(dt.equals(b)===!1||Te!==K)&&(i.blendColor(dt.r,dt.g,dt.b,Te),b.copy(dt),K=Te),m=q,E=!1}function _e(q,fe){q.side===Gn?O(i.CULL_FACE):I(i.CULL_FACE);let ce=q.side===Ln;fe&&(ce=!ce),le(ce),q.blending===Br&&q.transparent===!1?ge(Qs):ge(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);const Pe=q.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),tt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?I(i.SAMPLE_ALPHA_TO_COVERAGE):O(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(q){X!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),X=q)}function pe(q){q!==Fp?(I(i.CULL_FACE),q!==W&&(q===Ch?i.cullFace(i.BACK):q===Bp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):O(i.CULL_FACE),W=q}function De(q){q!==H&&(_&&i.lineWidth(q),H=q)}function tt(q,fe,ce){q?(I(i.POLYGON_OFFSET_FILL),(B!==fe||$!==ce)&&(B=fe,$=ce,o.getReversed()&&(fe=-fe,ce=-ce),i.polygonOffset(fe,ce))):O(i.POLYGON_OFFSET_FILL)}function vt(q){q?I(i.SCISSOR_TEST):O(i.SCISSOR_TEST)}function $e(q){q===void 0&&(q=i.TEXTURE0+Z-1),G!==q&&(i.activeTexture(q),G=q)}function be(q,fe,ce){ce===void 0&&(G===null?ce=i.TEXTURE0+Z-1:ce=G);let Pe=N[ce];Pe===void 0&&(Pe={type:void 0,texture:void 0},N[ce]=Pe),(Pe.type!==q||Pe.texture!==fe)&&(G!==ce&&(i.activeTexture(ce),G=ce),i.bindTexture(q,fe||D[q]),Pe.type=q,Pe.texture=fe)}function V(){const q=N[G];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(q){rt("WebGLState:",q)}}function Xe(){try{i.compressedTexImage3D(...arguments)}catch(q){rt("WebGLState:",q)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(q){rt("WebGLState:",q)}}function ve(){try{i.texSubImage3D(...arguments)}catch(q){rt("WebGLState:",q)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){rt("WebGLState:",q)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(q){rt("WebGLState:",q)}}function ze(){try{i.texStorage2D(...arguments)}catch(q){rt("WebGLState:",q)}}function k(){try{i.texStorage3D(...arguments)}catch(q){rt("WebGLState:",q)}}function A(){try{i.texImage2D(...arguments)}catch(q){rt("WebGLState:",q)}}function ee(){try{i.texImage3D(...arguments)}catch(q){rt("WebGLState:",q)}}function Me(q){return d[q]!==void 0?d[q]:i.getParameter(q)}function me(q,fe){d[q]!==fe&&(i.pixelStorei(q,fe),d[q]=fe)}function Ae(q){z.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),z.copy(q))}function Ne(q){U.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),U.copy(q))}function ue(q,fe){let ce=c.get(fe);ce===void 0&&(ce=new WeakMap,c.set(fe,ce));let Pe=ce.get(q);Pe===void 0&&(Pe=i.getUniformBlockIndex(fe,q.name),i.uniformBlockBinding(fe,Pe,Pe),ce.set(q,Pe))}function de(q,fe,ce){const we=c.get(fe).get(q);l[we]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,ce),l[we]=ce)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,N={},u={},l={},p=new WeakMap,g=[],M=null,f=!1,m=null,y=null,v=null,S=null,w=null,L=null,x=null,b=new nt(0,0,0),K=0,E=!1,X=null,W=null,H=null,B=null,$=null,z.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:I,disable:O,bindFramebuffer:ie,drawBuffers:Q,useProgram:ne,setBlending:ge,setMaterial:_e,setFlipSided:le,setCullFace:pe,setLineWidth:De,setPolygonOffset:tt,setScissorTest:vt,activeTexture:$e,bindTexture:be,unbindTexture:V,compressedTexImage2D:Ie,compressedTexImage3D:Xe,texImage2D:A,texImage3D:ee,pixelStorei:me,getParameter:Me,updateUBOMapping:ue,uniformBlockBinding:de,texStorage2D:ze,texStorage3D:k,texSubImage2D:Ee,texSubImage3D:ve,compressedTexSubImage2D:gt,compressedTexSubImage3D:Ye,scissor:Ae,viewport:Ne,reset:Ce}}function Ov(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,h=new WeakMap,d=new Set;let u;const p=new WeakMap,g=new Set,M=new FinalizationRegistry(k=>g.delete(k));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,A){return f?new OffscreenCanvas(k,A):jr("canvas")}function y(k,A,ee){let Me=1;const me=ze(k);if((me.width>ee||me.height>ee)&&(Me=ee/Math.max(me.width,me.height)),Me<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Ae=Math.floor(Me*me.width),Ne=Math.floor(Me*me.height);u===void 0&&(u=m(Ae,Ne));const ue=A?m(Ae,Ne):u;return ue.width=Ae,ue.height=Ne,ue.getContext("2d").drawImage(k,0,0,Ae,Ne),Je("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ae+"x"+Ne+")."),ue}else return"data"in k&&Je("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),k;return k}function v(k){return k.generateMipmaps}function S(k){i.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(k,A,ee,Me,me,Ae=!1){if(k!==null){if(i[k]!==void 0)return i[k];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ne;Me&&(Ne=e.get("EXT_texture_norm16"),Ne||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=A;if(A===i.RED&&(ee===i.FLOAT&&(ue=i.R32F),ee===i.HALF_FLOAT&&(ue=i.R16F),ee===i.UNSIGNED_BYTE&&(ue=i.R8),ee===i.UNSIGNED_SHORT&&Ne&&(ue=Ne.R16_EXT),ee===i.SHORT&&Ne&&(ue=Ne.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.R8UI),ee===i.UNSIGNED_SHORT&&(ue=i.R16UI),ee===i.UNSIGNED_INT&&(ue=i.R32UI),ee===i.BYTE&&(ue=i.R8I),ee===i.SHORT&&(ue=i.R16I),ee===i.INT&&(ue=i.R32I)),A===i.RG&&(ee===i.FLOAT&&(ue=i.RG32F),ee===i.HALF_FLOAT&&(ue=i.RG16F),ee===i.UNSIGNED_BYTE&&(ue=i.RG8),ee===i.UNSIGNED_SHORT&&Ne&&(ue=Ne.RG16_EXT),ee===i.SHORT&&Ne&&(ue=Ne.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ue=i.RG16UI),ee===i.UNSIGNED_INT&&(ue=i.RG32UI),ee===i.BYTE&&(ue=i.RG8I),ee===i.SHORT&&(ue=i.RG16I),ee===i.INT&&(ue=i.RG32I)),A===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),ee===i.UNSIGNED_INT&&(ue=i.RGB32UI),ee===i.BYTE&&(ue=i.RGB8I),ee===i.SHORT&&(ue=i.RGB16I),ee===i.INT&&(ue=i.RGB32I)),A===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ue=i.RGBA32UI),ee===i.BYTE&&(ue=i.RGBA8I),ee===i.SHORT&&(ue=i.RGBA16I),ee===i.INT&&(ue=i.RGBA32I)),A===i.RGB&&(ee===i.UNSIGNED_SHORT&&Ne&&(ue=Ne.RGB16_EXT),ee===i.SHORT&&Ne&&(ue=Ne.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),A===i.RGBA){const de=Ae?ra:_t.getTransfer(me);ee===i.FLOAT&&(ue=i.RGBA32F),ee===i.HALF_FLOAT&&(ue=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ue=de===It?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Ne&&(ue=Ne.RGBA16_EXT),ee===i.SHORT&&Ne&&(ue=Ne.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function x(k,A){let ee;return k?A===null||A===Pi||A===lr?ee=i.DEPTH24_STENCIL8:A===jn?ee=i.DEPTH32F_STENCIL8:A===Kr&&(ee=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Pi||A===lr?ee=i.DEPTH_COMPONENT24:A===jn?ee=i.DEPTH_COMPONENT32F:A===Kr&&(ee=i.DEPTH_COMPONENT16),ee}function b(k,A){return v(k)===!0||k.isFramebufferTexture&&k.minFilter!==sn&&k.minFilter!==_n?Math.log2(Math.max(A.width,A.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?A.mipmaps.length:1}function K(k){const A=new WeakRef(k);n.get(k).__ref=A,g.add(A),M.register(k,A,A)}function E(k){const A=n.get(k).__ref;A!==void 0&&(g.delete(A),M.unregister(A))}function X(k){H(k.target)}function W(k){B(k.target)}function H(k){k.removeEventListener("dispose",X),E(k),Z(k),k.isVideoTexture&&h.delete(k),k.isHTMLTexture&&d.delete(k)}function B(k){k.removeEventListener("dispose",W),E(k),P(k)}function $(){for(const k of g){const A=k.deref();A!==void 0&&(A.isRenderTarget===!0?B(A):H(A))}g.clear(),d.clear()}function Z(k){const A=n.get(k);if(A.__webglInit===void 0)return;const ee=k.source,Me=p.get(ee);if(Me){const me=Me[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&_(k),Object.keys(Me).length===0&&p.delete(ee)}n.remove(k)}function _(k){const A=n.get(k);i.deleteTexture(A.__webglTexture);const ee=k.source,Me=p.get(ee);delete Me[A.__cacheKey],o.memory.textures--}function P(k){const A=n.get(k);A.__depthDisposeCallback&&A.__depthDisposeCallback();const ee=k.depthTexture;if(ee&&ee.renderTarget===k&&H(ee),k.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let Ae=0;Ae<A.__webglFramebuffer[me].length;Ae++)i.deleteFramebuffer(A.__webglFramebuffer[me][Ae]);else i.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)i.deleteFramebuffer(A.__webglFramebuffer[me]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Me=k.textures;for(let me=0,Ae=Me.length;me<Ae;me++){const Ne=n.get(Me[me]);Ne.__webglTexture&&(i.deleteTexture(Ne.__webglTexture),o.memory.textures--),n.remove(Me[me])}n.remove(k)}let T=0;function G(){T=0}function N(){return T}function Y(k){T=k}function te(){const k=T;return k>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),T+=1,k}function z(k){const A=[];return A.push(k.wrapS),A.push(k.wrapT),A.push(k.wrapR||0),A.push(k.magFilter),A.push(k.minFilter),A.push(k.anisotropy),A.push(k.internalFormat),A.push(k.format),A.push(k.type),A.push(k.generateMipmaps),A.push(k.mipmapsAutoUpdate),A.push(k.premultiplyAlpha),A.push(k.flipY),A.push(k.unpackAlignment),A.push(k.colorSpace),A.join()}function U(k,A){const ee=n.get(k);if(k.isVideoTexture&&gt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&ee.__version!==k.version){const Me=k.image;if(Me===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(ee,k,A);return}}else k.isExternalTexture&&(ee.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+A)}function R(k,A){const ee=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ee.__version!==k.version){_e(ee,k,A);return}else k.isExternalTexture&&(ee.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+A)}function D(k,A){const ee=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ee.__version!==k.version){_e(ee,k,A);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+A)}function I(k,A){const ee=n.get(k);if(k.version>0&&ee.__version!==k.version){le(ee,k,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+A)}const O={[Un]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},ie={[sn]:i.NEAREST,[Hd]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},Q={[dm]:i.NEVER,[Jd]:i.ALWAYS,[fm]:i.LESS,[$d]:i.LEQUAL,[pm]:i.EQUAL,[Zd]:i.GEQUAL,[mm]:i.GREATER,[gm]:i.NOTEQUAL};function ne(k,A){if(A.type===jn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===_n||A.magFilter===Xo||A.magFilter===Nr||A.magFilter===Ai||A.minFilter===_n||A.minFilter===Xo||A.minFilter===Nr||A.minFilter===Ai)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,O[A.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,O[A.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,O[A.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,ie[A.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,ie[A.minFilter]),A.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Q[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===sn||A.minFilter!==Nr&&A.minFilter!==Ai||A.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function oe(k,A){let ee=!1;k.__webglInit===void 0&&(k.__webglInit=!0,A.addEventListener("dispose",X),K(A));const Me=A.source;let me=p.get(Me);me===void 0&&(me={},p.set(Me,me));const Ae=z(A);if(Ae!==k.__cacheKey){me[Ae]===void 0&&(me[Ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),me[Ae].usedTimes++;const Ne=me[k.__cacheKey];Ne!==void 0&&(me[k.__cacheKey].usedTimes--,Ne.usedTimes===0&&_(A)),k.__cacheKey=Ae,k.__webglTexture=me[Ae].texture}return ee}function he(k,A,ee){return Math.floor(Math.floor(k/ee)/A)}function ge(k,A,ee,Me){const Ae=k.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ee,Me,A.data);else{Ae.sort((q,fe)=>q.start-fe.start);let Ne=0;for(let q=1;q<Ae.length;q++){const fe=Ae[Ne],ce=Ae[q],Pe=fe.start+fe.count,we=he(ce.start,A.width,4),Re=he(fe.start,A.width,4);ce.start<=Pe+1&&we===Re&&he(ce.start+ce.count-1,A.width,4)===we?fe.count=Math.max(fe.count,ce.start+ce.count-fe.start):(++Ne,Ae[Ne]=ce)}Ae.length=Ne+1;const ue=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let q=0,fe=Ae.length;q<fe;q++){const ce=Ae[q],Pe=Math.floor(ce.start/4),we=Math.ceil(ce.count/4),Re=Pe%A.width,Ze=Math.floor(Pe/A.width),dt=we,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,Re,Ze,dt,Te,ee,Me,A.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function _e(k,A,ee){let Me=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Me=i.TEXTURE_3D);const me=oe(k,A),Ae=A.source;t.bindTexture(Me,k.__webglTexture,i.TEXTURE0+ee);const Ne=n.get(Ae);if(Ae.version!==Ne.__version||me===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Te=_t.getPrimaries(_t.workingColorSpace),je=A.colorSpace===Gi?null:_t.getPrimaries(A.colorSpace),ht=A.colorSpace===Gi||Te===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let de=y(A.image,!1,s.maxTextureSize);de=Ye(A,de);const Ce=r.convert(A.format,A.colorSpace),q=r.convert(A.type);let fe=L(A.internalFormat,Ce,q,A.normalized,A.colorSpace,A.isVideoTexture);ne(Me,A);let ce;const Pe=A.mipmaps,we=A.isVideoTexture!==!0,Re=Ne.__version===void 0||me===!0,Ze=Ae.dataReady,dt=b(A,de);if(A.isDepthTexture)fe=x(A.format===us,A.type),Re&&(we?t.texStorage2D(i.TEXTURE_2D,1,fe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,fe,de.width,de.height,0,Ce,q,null));else if(A.isDataTexture)if(Pe.length>0){we&&Re&&t.texStorage2D(i.TEXTURE_2D,dt,fe,Pe[0].width,Pe[0].height);for(let Te=0,je=Pe.length;Te<je;Te++)ce=Pe[Te],we?Ze&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,ce.width,ce.height,Ce,q,ce.data):t.texImage2D(i.TEXTURE_2D,Te,fe,ce.width,ce.height,0,Ce,q,ce.data);A.generateMipmaps=!1}else we?(Re&&t.texStorage2D(i.TEXTURE_2D,dt,fe,de.width,de.height),Ze&&ge(A,de,Ce,q)):t.texImage2D(i.TEXTURE_2D,0,fe,de.width,de.height,0,Ce,q,de.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){we&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,fe,Pe[0].width,Pe[0].height,de.depth);for(let Te=0,je=Pe.length;Te<je;Te++)if(ce=Pe[Te],A.format!==di)if(Ce!==null)if(we){if(Ze)if(A.layerUpdates.size>0){const ht=Au(ce.width,ce.height,A.format,A.type);for(const Oe of A.layerUpdates){const Dt=ce.data.subarray(Oe*ht/ce.data.BYTES_PER_ELEMENT,(Oe+1)*ht/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,Oe,ce.width,ce.height,1,Ce,Dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,ce.width,ce.height,de.depth,Ce,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,fe,ce.width,ce.height,de.depth,0,ce.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,ce.width,ce.height,de.depth,Ce,q,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,fe,ce.width,ce.height,de.depth,0,Ce,q,ce.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{we&&Re&&t.texStorage2D(i.TEXTURE_2D,dt,fe,Pe[0].width,Pe[0].height);for(let Te=0,je=Pe.length;Te<je;Te++)ce=Pe[Te],A.format!==di?Ce!==null?we?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,ce.width,ce.height,Ce,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,fe,ce.width,ce.height,0,ce.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Ze&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,ce.width,ce.height,Ce,q,ce.data):t.texImage2D(i.TEXTURE_2D,Te,fe,ce.width,ce.height,0,Ce,q,ce.data)}else if(A.isDataArrayTexture)if(we){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,fe,de.width,de.height,de.depth),Ze)if(A.layerUpdates.size>0){const Te=Au(de.width,de.height,A.format,A.type);for(const je of A.layerUpdates){const ht=de.data.subarray(je*Te/de.data.BYTES_PER_ELEMENT,(je+1)*Te/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,de.width,de.height,1,Ce,q,ht)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ce,q,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,de.width,de.height,de.depth,0,Ce,q,de.data);else if(A.isData3DTexture)we?(Re&&t.texStorage3D(i.TEXTURE_3D,dt,fe,de.width,de.height,de.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ce,q,de.data)):t.texImage3D(i.TEXTURE_3D,0,fe,de.width,de.height,de.depth,0,Ce,q,de.data);else if(A.isFramebufferTexture){if(Re)if(we)t.texStorage2D(i.TEXTURE_2D,dt,fe,de.width,de.height);else{let Te=de.width,je=de.height;for(let ht=0;ht<dt;ht++)t.texImage2D(i.TEXTURE_2D,ht,fe,Te,je,0,Ce,q,null),Te>>=1,je>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){const Te=i.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),de.parentNode!==Te){Te.appendChild(de),d.add(A),Te.onpaint=je=>{const ht=je.changedElements;for(const Oe of d)ht.includes(Oe.image)&&(Oe.needsUpdate=!0)},Te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,de);else{const ht=i.RGBA,Oe=i.RGBA,Dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ht,Oe,Dt,de)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(we&&Re){const Te=ze(Pe[0]);t.texStorage2D(i.TEXTURE_2D,dt,fe,Te.width,Te.height)}for(let Te=0,je=Pe.length;Te<je;Te++)ce=Pe[Te],we?Ze&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Ce,q,ce):t.texImage2D(i.TEXTURE_2D,Te,fe,Ce,q,ce);A.generateMipmaps=!1}else if(we){if(Re){const Te=ze(de);t.texStorage2D(i.TEXTURE_2D,dt,fe,Te.width,Te.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,q,de)}else t.texImage2D(i.TEXTURE_2D,0,fe,Ce,q,de);v(A)&&A.mipmapsAutoUpdate===!0&&S(Me),Ne.__version=Ae.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function le(k,A,ee){if(A.image.length!==6)return;const Me=oe(k,A),me=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+ee);const Ae=n.get(me);if(me.version!==Ae.__version||Me===!0){t.activeTexture(i.TEXTURE0+ee);const Ne=_t.getPrimaries(_t.workingColorSpace),ue=A.colorSpace===Gi?null:_t.getPrimaries(A.colorSpace),de=A.colorSpace===Gi||Ne===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Ce=A.isCompressedTexture||A.image[0].isCompressedTexture,q=A.image[0]&&A.image[0].isDataTexture,fe=[];for(let Oe=0;Oe<6;Oe++)!Ce&&!q?fe[Oe]=y(A.image[Oe],!0,s.maxCubemapSize):fe[Oe]=q?A.image[Oe].image:A.image[Oe],fe[Oe]=Ye(A,fe[Oe]);const ce=fe[0],Pe=r.convert(A.format,A.colorSpace),we=r.convert(A.type);let Re=L(A.internalFormat,Pe,we,A.normalized,A.colorSpace);const Ze=A.isVideoTexture!==!0,dt=Ae.__version===void 0||Me===!0,Te=me.dataReady;let je=b(A,ce);ne(i.TEXTURE_CUBE_MAP,A);let ht;if(A.isDepthTexture){if(Re=x(A.format===us,A.type),dt)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,ce.width,ce.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,ce.width,ce.height,0,Pe,we,null)}else if(Ce){Ze&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Re,ce.width,ce.height);for(let Oe=0;Oe<6;Oe++){ht=fe[Oe].mipmaps;for(let Dt=0;Dt<ht.length;Dt++){const cn=ht[Dt];A.format!==di?Pe!==null?Ze?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt,0,0,cn.width,cn.height,Pe,cn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt,Re,cn.width,cn.height,0,cn.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt,0,0,cn.width,cn.height,Pe,we,cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt,Re,cn.width,cn.height,0,Pe,we,cn.data)}}}else{if(ht=A.mipmaps,Ze&&dt){ht.length>0&&je++;const Oe=ze(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Re,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(q){Ze?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,fe[Oe].width,fe[Oe].height,Pe,we,fe[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,fe[Oe].width,fe[Oe].height,0,Pe,we,fe[Oe].data);for(let Dt=0;Dt<ht.length;Dt++){const ji=ht[Dt].image[Oe].image;Ze?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt+1,0,0,ji.width,ji.height,Pe,we,ji.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt+1,Re,ji.width,ji.height,0,Pe,we,ji.data)}}else{Ze?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Pe,we,fe[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,Pe,we,fe[Oe]);for(let Dt=0;Dt<ht.length;Dt++){const cn=ht[Dt];Ze?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt+1,0,0,Pe,we,cn.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt+1,Re,Pe,we,cn.image[Oe])}}}v(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Ae.__version=me.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function pe(k,A,ee,Me,me,Ae){const Ne=r.convert(ee.format,ee.colorSpace),ue=r.convert(ee.type),de=L(ee.internalFormat,Ne,ue,ee.normalized,ee.colorSpace),Ce=n.get(A),q=n.get(ee);if(q.__renderTarget=A,!Ce.__hasExternalTextures){const fe=Math.max(1,A.width>>Ae),ce=Math.max(1,A.height>>Ae);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,Ae,de,fe,ce,A.depth,0,Ne,ue,null):t.texImage2D(me,Ae,de,fe,ce,0,Ne,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),ve(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,me,q.__webglTexture,0,Ee(A)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,me,q.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(k,A,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,k),A.depthBuffer){const Me=A.depthTexture,me=Me&&Me.isDepthTexture?Me.type:null,Ae=x(A.stencilBuffer,me),Ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(A),Ae,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(A),Ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,k)}else{const Me=A.textures;for(let me=0;me<Me.length;me++){const Ae=Me[me],Ne=r.convert(Ae.format,Ae.colorSpace),ue=r.convert(Ae.type),de=L(Ae.internalFormat,Ne,ue,Ae.normalized,Ae.colorSpace);ve(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(A),de,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(A),de,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,de,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(k,A,ee){const Me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=n.get(A.depthTexture);me.__renderTarget=A;const Ae=Me?A.depthTexture.image[0]:A.depthTexture.image;(!me.__webglTexture||Ae.width!==A.width||Ae.height!==A.height)&&(Ae.width=A.width,Ae.height=A.height,A.depthTexture.needsUpdate=!0),Me?I(A.depthTexture,0):U(A.depthTexture,0);const Ne=me.__webglTexture,ue=Ee(A),de=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Ce=A.depthTexture.format===us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===fs)ve(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,de,Ne,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,de,Ne,0);else if(A.depthTexture.format===us)ve(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,de,Ne,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,de,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(k){const A=n.get(k),ee=k.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==k.depthTexture){const Me=k.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Me){const me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Me.removeEventListener("dispose",me)};Me.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=Me}if(k.depthTexture&&!A.__autoAllocateDepthBuffer)if(ee)for(let Me=0;Me<6;Me++)tt(A.__webglFramebuffer[Me],k,Me);else k.texture.mipmaps.length>0?tt(A.__webglFramebuffer[0],k,0):tt(A.__webglFramebuffer,k,0);else if(ee){A.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Me]),A.__webglDepthbuffer[Me]===void 0)A.__webglDepthbuffer[Me]=i.createRenderbuffer(),De(A.__webglDepthbuffer[Me],k,!1);else{const me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=A.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ae)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),De(A.__webglDepthbuffer,k,!1);else{const me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(k,A,ee){const Me=n.get(k);A!==void 0&&pe(Me.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&vt(k)}function be(k){const A=k.texture,ee=n.get(k),Me=n.get(A);k.addEventListener("dispose",W),K(k);const me=k.textures,Ae=k.isWebGLCubeRenderTarget===!0,Ne=me.length>1;if(Ne||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=A.version,o.memory.textures++),Ae){ee.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0){ee.__webglFramebuffer[ue]=[];for(let de=0;de<A.mipmaps.length;de++)ee.__webglFramebuffer[ue][de]=i.createFramebuffer()}else ee.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)ee.__webglFramebuffer[ue]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let ue=0,de=me.length;ue<de;ue++){const Ce=n.get(me[ue]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&ve(k)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ue=0;ue<me.length;ue++){const de=me[ue];ee.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ue]);const Ce=r.convert(de.format,de.colorSpace),q=r.convert(de.type),fe=L(de.internalFormat,Ce,q,de.normalized,de.colorSpace,k.isXRRenderTarget===!0),ce=Ee(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,fe,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),De(ee.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),ne(i.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0)for(let de=0;de<A.mipmaps.length;de++)pe(ee.__webglFramebuffer[ue][de],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,de);else pe(ee.__webglFramebuffer[ue],k,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);v(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let ue=0,de=me.length;ue<de;ue++){const Ce=me[ue],q=n.get(Ce);let fe=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(fe=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,q.__webglTexture),ne(fe,Ce),pe(ee.__webglFramebuffer,k,Ce,i.COLOR_ATTACHMENT0+ue,fe,0),v(Ce)&&S(fe)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ue=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Me.__webglTexture),ne(ue,A),A.mipmaps.length>0)for(let de=0;de<A.mipmaps.length;de++)pe(ee.__webglFramebuffer[de],k,A,i.COLOR_ATTACHMENT0,ue,de);else pe(ee.__webglFramebuffer,k,A,i.COLOR_ATTACHMENT0,ue,0);v(A)?S(ue):A.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&vt(k)}function V(k){const A=k.textures;for(let ee=0,Me=A.length;ee<Me;ee++){const me=A[ee];if(v(me)&&me.mipmapsAutoUpdate===!0){const Ae=w(k),Ne=n.get(me).__webglTexture;t.bindTexture(Ae,Ne),S(Ae),t.unbindTexture()}}}const Ie=[];function Xe(k){if(k.samples>0){if(ve(k)===!1){const A=k.textures,ee=k.width,Me=k.height;let me=i.COLOR_BUFFER_BIT;const Ae=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(k),ue=A.length>1;if(ue)for(let Ce=0;Ce<A.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ce=0;Ce<A.length;Ce++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);const q=n.get(A[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,ee,Me,0,0,ee,Me,me,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+Ce),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Ie.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ce=0;Ce<A.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);const q=n.get(A[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){const A=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ee(k){return Math.min(s.maxSamples,k.samples)}function ve(k){const A=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function gt(k){const A=o.render.frame;h.get(k)!==A&&(h.set(k,A),k.update())}function Ye(k,A){const ee=k.colorSpace,Me=k.format,me=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ee!==Yn&&ee!==Gi&&(_t.getTransfer(ee)===It?(Me!==di||me!==Vn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",ee)),A}function ze(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=G,this.getTextureUnits=N,this.setTextureUnits=Y,this.setTexture2D=U,this.setTexture2DArray=R,this.setTexture3D=D,this.setTextureCube=I,this.rebindTextures=$e,this.setupRenderTarget=be,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ve,this.dispose=$}function Fv(i,e){function t(n,s=Gi){let r;const o=_t.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gd)return i.BYTE;if(n===Vd)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===Yd)return i.ALPHA;if(n===qd)return i.RGB;if(n===di)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Oc)return i.RED;if(n===Fc)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Yo||n===qo||n===Ko||n===$o)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Ul||n===Ol||n===Fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===kl||n===zl||n===Hl||n===Gl||n===na||n===Vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===kl)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wl||n===Xl||n===Yl||n===ql||n===Kl||n===$l||n===Zl||n===Jl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===rc||n===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===lc||n===ia||n===cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class zv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ff(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ji({vertexShader:Bv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hv extends ms{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const M=typeof XRWebGLBinding<"u",f=new zv,m={},y=t.getContextAttributes();let v=null,S=null;const w=[],L=[],x=new Ke;let b=null,K=null;const E=new Ht;E.viewport=new Ut;const X=new Ht;X.viewport=new Ut;const W=[E,X],H=new V0;let B=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let U=w[z];return U===void 0&&(U=new Wa,w[z]=U),U.getTargetRaySpace()},this.getControllerGrip=function(z){let U=w[z];return U===void 0&&(U=new Wa,w[z]=U),U.getGripSpace()},this.getHand=function(z){let U=w[z];return U===void 0&&(U=new Wa,w[z]=U),U.getHandSpace()};function Z(z){const U=L.indexOf(z.inputSource);if(U===-1)return;const R=w[U];R!==void 0&&(R.update(z.inputSource,z.frame,c||o),R.dispatchEvent({type:z.type,data:z.inputSource}))}function _(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",_),s.removeEventListener("inputsourceschange",P);for(let z=0;z<w.length;z++){const U=L[z];U!==null&&(L[z]=null,w[z].disconnect(U))}B=null,$=null,f.reset();for(const z in m)delete m[z];if(e.setRenderTarget(v),p=null,u=null,d=null,s=null,S=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),K!==null){const z=K.camera;z.fov=K.fov,z.zoom=K.zoom,z.updateProjectionMatrix(),K=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",_),s.addEventListener("inputsourceschange",P),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let R=null,D=null,I=null;y.depth&&(I=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,R=y.stencil?us:fs,D=y.stencil?lr:Pi);const O={colorFormat:t.RGBA8,depthFormat:I,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(O),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Ci(u.textureWidth,u.textureHeight,{format:di,type:Vn,depthTexture:new hr(u.textureWidth,u.textureHeight,D,void 0,void 0,void 0,void 0,void 0,void 0,R),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const R={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,R),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ci(p.framebufferWidth,p.framebufferHeight,{format:di,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function P(z){for(let U=0;U<z.removed.length;U++){const R=z.removed[U],D=L.indexOf(R);D>=0&&(L[D]=null,w[D].disconnect(R))}for(let U=0;U<z.added.length;U++){const R=z.added[U];let D=L.indexOf(R);if(D===-1){for(let O=0;O<w.length;O++)if(O>=L.length){L.push(R),D=O;break}else if(L[O]===null){L[O]=R,D=O;break}if(D===-1)break}const I=w[D];I&&I.connect(R)}}function T(z,U){U===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(U.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let U=z.near,R=z.far;f.texture!==null&&(f.depthNear>0&&(U=f.depthNear),f.depthFar>0&&(R=f.depthFar)),H.near=X.near=E.near=U,H.far=X.far=E.far=R,(B!==H.near||$!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),B=H.near,$=H.far),H.layers.mask=z.layers.mask|6,E.layers.mask=H.layers.mask&-5,X.layers.mask=H.layers.mask&-3;const D=z.parent,I=H.cameras;T(H,D);for(let O=0;O<I.length;O++)T(I[O],D);H.projectionMatrix.copy(E.projectionMatrix),H.projectionMatrixInverse.copy(E.projectionMatrixInverse),K===null&&z.isPerspectiveCamera&&(K={camera:z,fov:z.fov,zoom:z.zoom}),G(z,H,D)};function G(z,U,R){R===null?z.matrix.copy(U.matrixWorld):(z.matrix.copy(R.matrixWorld),z.matrix.invert(),z.matrix.multiply(U.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(U.projectionMatrix),z.projectionMatrixInverse.copy(U.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=cr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(H)},this.getCameraTexture=function(z){return m[z]};let N=null;function Y(z,U){if(h=U.getViewerPose(c||o),g=U,h!==null){const R=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let D=!1;R.length!==H.cameras.length&&(H.cameras.length=0,D=!0);for(let Q=0;Q<R.length;Q++){const ne=R[Q];let oe=null;if(p!==null)oe=p.getViewport(ne);else{const ge=d.getViewSubImage(u,ne);oe=ge.viewport,Q===0&&(e.setRenderTargetTextures(S,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(S))}let he=W[Q];he===void 0&&(he=new Ht,he.layers.enable(Q),he.viewport=new Ut,W[Q]=he),he.matrix.fromArray(ne.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ne.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(oe.x,oe.y,oe.width,oe.height),Q===0&&(H.matrix.copy(he.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),D===!0&&H.cameras.push(he)}const I=s.enabledFeatures;if(I&&I.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();const Q=d.getDepthInformation(R[0]);Q&&Q.isValid&&Q.texture&&f.init(Q,s.renderState)}if(I&&I.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let Q=0;Q<R.length;Q++){const ne=R[Q].camera;if(ne){let oe=m[ne];oe||(oe=new ff,m[ne]=oe);const he=d.getCameraImage(ne);oe.sourceTexture=he}}}}for(let R=0;R<w.length;R++){const D=L[R],I=w[R];D!==null&&I!==void 0&&I.update(D,U,c||o)}N&&N(z,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),g=null}const te=new vf;te.setAnimationLoop(Y),this.setAnimationLoop=function(z){N=z},this.dispose=function(){}}}const Gv=new ct,Pf=new at;Pf.set(-1,0,0,0,1,0,0,0,1);function Vv(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,mf(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,y,v,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,S)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),M(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,y,v):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ln&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ln&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const y=e.get(m),v=y.envMap,S=y.envMapRotation;v&&(f.envMap.value=v,f.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Pf),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,v){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=v*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function M(f,m){const y=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,e,t,n){let s={},r={};function o(y,v){const S=v.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,v){let S=s[y.id];S===void 0&&(g(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",f));const w=v.program;n.updateUBOMapping(y,w);const L=e.render.frame;r[y.id]!==L&&(c(y),r[y.id]=L)}function l(y){const v=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){const v=s[y.id],S=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let L=0,x=S.length;L<x;L++){const b=S[L];if(Array.isArray(b))for(let K=0,E=b.length;K<E;K++)h(b[K],L,K,w);else h(b,L,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,S,w){if(u(y,v,S,w)===!0){const L=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let K=0;K<x.length;K++){const E=x[K],X=M(E,!0);d(E,y.__data,b),b+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,y.__data)}}function d(y,v,S){typeof y=="number"||typeof y=="boolean"?v[S]=y:y.isMatrix3?(v[S]=y.elements[0],v[S+1]=y.elements[1],v[S+2]=y.elements[2],v[S+3]=0,v[S+4]=y.elements[3],v[S+5]=y.elements[4],v[S+6]=y.elements[5],v[S+7]=0,v[S+8]=y.elements[6],v[S+9]=y.elements[7],v[S+10]=y.elements[8],v[S+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-S),S):y.toArray(v,S)}function u(y,v,S,w){const L=y.value,x=v+"_"+S;if(Array.isArray(L)){w[x]===void 0&&(w[x]=[]);const b=w[x];let K=!1;for(let E=0;E<L.length;E++)p(L[E],b,E)===!0&&(K=!0);return K}return p(L,w,x)}function p(y,v,S){if(v[S]===void 0)return typeof y=="number"||typeof y=="boolean"?v[S]=y:ArrayBuffer.isView(y)?v[S]=y.slice():v[S]=y.clone(),!0;{const w=v[S];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return v[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){const v=y.uniforms;let S=0;const w=16;for(let x=0,b=v.length;x<b;x++){const K=Array.isArray(v[x])?v[x]:[v[x]];for(let E=0,X=K.length;E<X;E++){const W=K[E],H=Array.isArray(W.value)?W.value:[W.value],B=Array.isArray(v[x])||Array.isArray(W.value);let $=S;for(let _=0,P=H.length;_<P;_++){const T=H[_],G=M(T,B),N=S%w,Y=N%G.boundary,te=N+Y;S+=Y,te!==0&&w-te<G.storage&&(S+=w-te),_===0&&($=S),S+=G.storage}const Z=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new Z((S-$)/Float32Array.BYTES_PER_ELEMENT),W.__offset=$}}const L=S%w;return L>0&&(S+=w-L),y.__size=S,y.__cache={},this}function M(y,v){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(y){const v=y.target;v.removeEventListener("dispose",f),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}const Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mi=null;function Yv(){return Mi===null&&(Mi=new Yc(Xv,16,16,Cs,Li),Mi.name="DFG_LUT",Mi.minFilter=_n,Mi.magFilter=_n,Mi.wrapS=Ei,Mi.wrapT=Ei,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}class qv{constructor(e={}){const{canvas:t=vm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Vn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const M=p,f=new Set([kc,Bc,Fc]),m=new Set([Vn,Pi,Kr,lr,Nc,Uc]),y=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let w=null,L=null;const x=[],b=[];let K=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let X=!1,W=null,H=null,B=null,$=null;this._outputColorSpace=Kt;let Z=0,_=0,P=null,T=-1,G=null;const N=new Ut,Y=new Ut;let te=null;const z=new nt(0);let U=0,R=t.width,D=t.height,I=1,O=null,ie=null;const Q=new Ut(0,0,R,D),ne=new Ut(0,0,R,D);let oe=!1;const he=new Qr,ge=new Kc;let _e=!1,le=!1;const pe=new ct,De=new F,tt=new Ut,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function be(){return P===null?I:1}let V=n;function Ie(C,J){return t.getContext(C,J)}let Xe,Ee,ve,gt,Ye,ze,k,A,ee,Me,me,Ae,Ne,ue,de,Ce,q,fe,ce,Pe,we,Re,Ze;try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pc}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),V===null){const J="webgl2";if(V=Ie(J,C),V===null)throw Ie(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(C){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),rt("WebGLRenderer: "+C.message),C}function dt(){Xe=new Zy(V),Xe.init(),we=new Fv(V,Xe),Ee=new ky(V,Xe,e,we),ve=new Uv(V,Xe),Ee.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),H=V.createFramebuffer(),B=V.createFramebuffer(),$=V.createFramebuffer(),gt=new Qy(V),Ye=new Mv,ze=new Ov(V,Xe,ve,Ye,Ee,we,gt),k=new $y(E),A=new tg(V),Re=new Fy(V,A),ee=new Jy(V,A,gt,Re),Me=new tx(V,ee,A,Re,gt),fe=new ex(V,Ee,ze),de=new zy(Ye),me=new vv(E,k,Xe,Ee,Re,de),Ae=new Vv(E,Ye),Ne=new bv,ue=new Cv(Xe),q=new Oy(E,k,ve,Me,g,l),Ce=new Nv(E,Me,Ee),Ze=new Wv(V,gt,Ee,ve),ce=new By(V,Xe,gt),Pe=new jy(V,Xe,gt),gt.programs=me.programs,E.capabilities=Ee,E.extensions=Xe,E.properties=Ye,E.renderLists=Ne,E.shadowMap=Ce,E.state=ve,E.info=gt}M!==Vn&&(K=new ix(M,t.width,t.height,a,s,r));const Te=new Hv(E,V);this.xr=Te,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const C=Xe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Xe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(C){C!==void 0&&(I=C,this.setSize(R,D,!1))},this.getSize=function(C){return C.set(R,D)},this.setSize=function(C,J,ae=!0){if(Te.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}R=C,D=J,t.width=Math.floor(C*I),t.height=Math.floor(J*I),ae===!0&&(t.style.width=C+"px",t.style.height=J+"px"),K!==null&&K.setSize(t.width,t.height),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(R*I,D*I).floor()},this.setDrawingBufferSize=function(C,J,ae){R=C,D=J,I=ae,t.width=Math.floor(C*ae),t.height=Math.floor(J*ae),this.setViewport(0,0,C,J)},this.setEffects=function(C){if(M===Vn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let J=0;J<C.length;J++)if(C[J].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}K.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(N)},this.getViewport=function(C){return C.copy(Q)},this.setViewport=function(C,J,ae,se){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,J,ae,se),ve.viewport(N.copy(Q).multiplyScalar(be()).round())},this.getScissor=function(C){return C.copy(ne)},this.setScissor=function(C,J,ae,se){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,J,ae,se),ve.scissor(Y.copy(ne).multiplyScalar(be()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(C){ve.setScissorTest(oe=C)},this.setOpaqueSort=function(C){O=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,ae=!0){let se=0;if(C){let re=!1;if(P!==null){const Ue=P.texture.format;re=f.has(Ue)}if(re){const Ue=P.texture.type,He=m.has(Ue),Le=q.getClearColor(),Be=q.getClearAlpha(),qe=Le.r,lt=Le.g,yt=Le.b;He?(y[0]=qe,y[1]=lt,y[2]=yt,y[3]=Be,V.clearBufferuiv(V.COLOR,0,y)):(v[0]=qe,v[1]=lt,v[2]=yt,v[3]=Be,V.clearBufferiv(V.COLOR,0,v))}else se|=V.COLOR_BUFFER_BIT}J&&(se|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(se|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&V.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),W=C},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),q.dispose(),Ne.dispose(),ue.dispose(),ze.dispose(),Ye.dispose(),k.dispose(),Me.dispose(),ee.dispose(),Re.dispose(),Ze.dispose(),me.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",yh),Te.removeEventListener("sessionend",xh),gs.stop()};function je(C){C.preventDefault(),oa("WebGLRenderer: Context Lost."),X=!0}function ht(){oa("WebGLRenderer: Context Restored."),X=!1;const C=gt.autoReset,J=Ce.enabled,ae=Ce.autoUpdate,se=Ce.needsUpdate,re=Ce.type;dt(),gt.autoReset=C,Ce.enabled=J,Ce.autoUpdate=ae,Ce.needsUpdate=se,Ce.type=re}function Oe(C){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Dt(C){const J=C.target;J.removeEventListener("dispose",Dt),cn(J)}function cn(C){ji(C),Ye.remove(C)}function ji(C){const J=Ye.get(C).programs;J!==void 0&&(J.forEach(function(ae){me.releaseProgram(ae)}),C.isShaderMaterial&&me.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,ae,se,re,Ue){J===null&&(J=vt);const He=re.isMesh&&re.matrixWorld.determinantAffine()<0,Le=dp(C,J,ae,se,re);ve.setMaterial(se,He);let Be=ae.index,qe=1;if(se.wireframe===!0){if(Be=ee.getWireframeAttribute(ae),Be===void 0)return;qe=2}const lt=ae.drawRange,yt=ae.attributes.position;let Ge=lt.start*qe,xt=(lt.start+lt.count)*qe;Ue!==null&&(Ge=Math.max(Ge,Ue.start*qe),xt=Math.min(xt,(Ue.start+Ue.count)*qe)),Be!==null?(Ge=Math.max(Ge,0),xt=Math.min(xt,Be.count)):yt!=null&&(Ge=Math.max(Ge,0),xt=Math.min(xt,yt.count));const Zt=xt-Ge;if(Zt<0||Zt===1/0)return;Re.setup(re,se,Le,ae,Be);let kt,Ot=ce;if(Be!==null&&(kt=A.get(Be),Ot=Pe,Ot.setIndex(kt)),re.isMesh)se.wireframe===!0?(ve.setLineWidth(se.wireframeLinewidth*be()),Ot.setMode(V.LINES)):Ot.setMode(V.TRIANGLES);else if(re.isLine){let xn=se.linewidth;xn===void 0&&(xn=1),ve.setLineWidth(xn*be()),re.isLineSegments?Ot.setMode(V.LINES):re.isLineLoop?Ot.setMode(V.LINE_LOOP):Ot.setMode(V.LINE_STRIP)}else re.isPoints?Ot.setMode(V.POINTS):re.isSprite&&Ot.setMode(V.TRIANGLES);if(re.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))Ot.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const xn=re._multiDrawStarts,Ve=re._multiDrawCounts,An=re._multiDrawCount,At=Be?A.get(Be).bytesPerElement:1,_s=Ye.get(se).currentProgram.getUniforms();for(let vn=0;vn<An;vn++)_s.setValue(V,"_gl_DrawID",vn),Ot.render(xn[vn]/At,Ve[vn])}else if(re.isInstancedMesh)Ot.renderInstances(Ge,Zt,re.count);else if(ae.isInstancedBufferGeometry){const xn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ve=Math.min(ae.instanceCount,xn);Ot.renderInstances(Ge,Zt,Ve)}else Ot.render(Ge,Zt)};function _h(C,J,ae,se){W!==null&&C.isNodeMaterial&&W.setObject(se,C),_e===!0&&de.setState(C,ae,!1),C.transparent===!0&&C.side===Gn&&C.forceSinglePass===!1?(C.side=Ln,C.needsUpdate=!0,Sr(C,J,se),C.side=ds,C.needsUpdate=!0,Sr(C,J,se),C.side=Gn):Sr(C,J,se)}this.compile=function(C,J,ae=null){ae===null&&(ae=C),W!==null&&W.renderStart(C,J,ae),L=ue.get(ae),L.init(J),b.push(L),ae.traverseVisible(function(re){re.isLight&&re.layers.test(J.layers)&&(L.pushLight(re),re.castShadow&&L.pushShadow(re))}),C!==ae&&C.traverseVisible(function(re){re.isLight&&re.layers.test(J.layers)&&(L.pushLight(re),re.castShadow&&L.pushShadow(re))}),L.setupLights(),W!==null&&W.updateLights(L.state.lightsArray),le=this.localClippingEnabled,_e=de.init(this.clippingPlanes,le),_e===!0&&de.setGlobalState(this.clippingPlanes,J),W!==null&&Ce.render(L.state.shadowsArray,ae,J);const se=new Set;return C.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const Ue=re.material;if(Ue)if(Array.isArray(Ue))for(let He=0;He<Ue.length;He++){const Le=Ue[He];_h(Le,ae,J,re),se.add(Le)}else _h(Ue,ae,J,re),se.add(Ue)}),L=b.pop(),W!==null&&W.renderEnd(),se},this.compileAsync=function(C,J,ae=null){const se=this.compile(C,J,ae);return new Promise(re=>{function Ue(){if(se.forEach(function(He){const Be=Ye.get(He).currentProgram;(Be===void 0||Be.isReady())&&se.delete(He)}),se.size===0){re(C);return}setTimeout(Ue,10)}Xe.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Da=null;function hp(C){Da&&Da(C)}function yh(){gs.stop()}function xh(){gs.start()}const gs=new vf;gs.setAnimationLoop(hp),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(C){Da=C,Te.setAnimationLoop(C),C===null?gs.stop():gs.start()},Te.addEventListener("sessionstart",yh),Te.addEventListener("sessionend",xh),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;W!==null&&W.renderStart(C,J);const ae=Te.enabled===!0&&Te.isPresenting===!0,se=K!==null&&(P===null||ae)&&K.begin(E,P);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(K===null||K.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(J),J=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,J,P),L=ue.get(C,b.length),L.init(J),L.state.textureUnits=ze.getTextureUnits(),b.push(L),pe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?ge.setFromArrayCamera(J):he.setFromProjectionMatrix(pe,fi,J.reversedDepth),le=this.localClippingEnabled,_e=de.init(this.clippingPlanes,le),w=Ne.get(C,x.length),w.init(),x.push(w),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){const He=E.xr.getDepthSensingMesh();He!==null&&Ia(He,J,-1/0,E.sortObjects)}Ia(C,J,0,E.sortObjects),w.finish(),W!==null&&W.updateLights(L.state.lightsArray),E.sortObjects===!0&&w.sort(O,ie),$e=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,$e&&q.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),_e===!0&&de.beginShadows();const re=L.state.shadowsArray;if(Ce.render(re,C,J),_e===!0&&de.endShadows(),(se&&K.hasRenderPass())===!1){const He=w.opaque,Le=w.transmissive;if(L.setupLights(),J.isArrayCamera){const Be=J.cameras;if(Le.length>0)for(let qe=0,lt=Be.length;qe<lt;qe++){const yt=Be[qe];Mh(He,Le,C,yt)}$e&&q.render(C);for(let qe=0,lt=Be.length;qe<lt;qe++){const yt=Be[qe];vh(w,C,yt,yt.viewport)}}else Le.length>0&&Mh(He,Le,C,J),$e&&q.render(C),vh(w,C,J)}P!==null&&_===0&&(ze.updateMultisampleRenderTarget(P),ze.updateRenderTargetMipmap(P)),se&&K.end(E),C.isScene===!0&&C.onAfterRender(E,C,J),Re.resetDefaultState(),T=-1,G=null,b.pop(),b.length>0?(L=b[b.length-1],ze.setTextureUnits(L.state.textureUnits),_e===!0&&de.setGlobalState(E.clippingPlanes,L.state.camera)):L=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,W!==null&&W.renderEnd()};function Ia(C,J,ae,se){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)L.pushLight(C),C.castShadow&&L.pushShadow(C);else if(C.isSprite){const He=J.isArrayCamera?ge:he;if(!C.frustumCulled||C.intersectsFrustum(He)){se&&tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pe);const Le=Me.update(C),Be=C.material;Be.visible&&w.push(C,Le,Be,ae,tt.z,null,J)}}else if(C.isMesh||C.isLine||C.isPoints){const He=J.isArrayCamera?ge:he;if(!C.frustumCulled||C.intersectsFrustum(He)){const Le=Me.update(C),Be=C.material;if(se&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),tt.copy(C.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),tt.copy(Le.boundingSphere.center)),tt.applyMatrix4(C.matrixWorld).applyMatrix4(pe)),Array.isArray(Be)){const qe=Le.groups;for(let lt=0,yt=qe.length;lt<yt;lt++){const Ge=qe[lt],xt=Be[Ge.materialIndex];xt&&xt.visible&&w.push(C,Le,xt,ae,tt.z,Ge,J)}}else Be.visible&&w.push(C,Le,Be,ae,tt.z,null,J)}}}const Ue=C.children;for(let He=0,Le=Ue.length;He<Le;He++)Ia(Ue[He],J,ae,se)}function vh(C,J,ae,se){const{opaque:re,transmissive:Ue,transparent:He}=C;L.setupLightsView(ae),_e===!0&&de.setGlobalState(E.clippingPlanes,ae),se&&ve.viewport(N.copy(se)),re.length>0&&oo(re,J,ae),Ue.length>0&&oo(Ue,J,ae),He.length>0&&oo(He,J,ae),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Mh(C,J,ae,se){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[se.id]===void 0){const Ge=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[se.id]=new Ci(1,1,{generateMipmaps:!0,type:Ge?Li:Vn,minFilter:Ai,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}const Ue=L.state.transmissionRenderTarget[se.id],He=se.viewport||N;Ue.setSize(He.z*E.transmissionResolutionScale,He.w*E.transmissionResolutionScale);const Le=E.getRenderTarget(),Be=E.getActiveCubeFace(),qe=E.getActiveMipmapLevel();E.setRenderTarget(Ue),E.getClearColor(z),U=E.getClearAlpha(),U<1&&E.setClearColor(16777215,.5),E.clear(),$e&&q.render(ae);const lt=E.toneMapping;E.toneMapping=qi;const yt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),L.setupLightsView(se),_e===!0&&de.setGlobalState(E.clippingPlanes,se),oo(C,ae,se),ze.updateMultisampleRenderTarget(Ue),ze.updateRenderTargetMipmap(Ue),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let xt=0,Zt=J.length;xt<Zt;xt++){const kt=J[xt],{object:Ot,geometry:xn,material:Ve,group:An}=kt;if(Ve.side===Gn&&Ot.layers.test(se.layers)){const At=Ve.side;Ve.side=Ln,Ve.needsUpdate=!0,Sh(Ot,ae,se,xn,Ve,An),Ve.side=At,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(ze.updateMultisampleRenderTarget(Ue),ze.updateRenderTargetMipmap(Ue))}E.setRenderTarget(Le,Be,qe),E.setClearColor(z,U),yt!==void 0&&(se.viewport=yt),E.toneMapping=lt}function oo(C,J,ae){const se=J.isScene===!0?J.overrideMaterial:null;for(let re=0,Ue=C.length;re<Ue;re++){const He=C[re],{object:Le,geometry:Be,group:qe}=He;let lt=He.material;lt.allowOverride===!0&&se!==null&&(lt=se),Le.layers.test(ae.layers)&&Sh(Le,J,ae,Be,lt,qe)}}function Sh(C,J,ae,se,re,Ue){W!==null&&re.isNodeMaterial&&W.setObject(C,re),C.onBeforeRender(E,J,ae,se,re,Ue),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),re.onBeforeRender(E,J,ae,se,C,Ue),re.transparent===!0&&re.side===Gn&&re.forceSinglePass===!1?(re.side=Ln,re.needsUpdate=!0,E.renderBufferDirect(ae,J,se,re,C,Ue),re.side=ds,re.needsUpdate=!0,E.renderBufferDirect(ae,J,se,re,C,Ue),re.side=Gn):E.renderBufferDirect(ae,J,se,re,C,Ue),C.onAfterRender(E,J,ae,se,re,Ue)}function bh(C){let J=0;for(const ae of C)ae.texture!==null&&J++;return J}function Sr(C,J,ae){J.isScene!==!0&&(J=vt);const se=Ye.get(C),re=L.state.lights,Ue=L.state.shadowsArray,He=re.state.version,Le=me.getParameters(C,re.state,Ue,J,ae,L.state.lightProbeGridArray),Be=me.getProgramCacheKey(Le);let qe=se.programs;se.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?J.environment:null,se.fog=J.fog;const lt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;se.envMap=k.get(C.envMap||se.environment,lt),se.envMapRotation=se.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,qe===void 0&&(C.addEventListener("dispose",Dt),qe=new Map,se.programs=qe,se.programVariants=new Map);let yt=qe.get(Be);if(yt!==void 0){if(se.currentProgram===yt&&se.lightsStateVersion===He)return wh(C,Le),yt}else Le.uniforms=me.getUniforms(C),W!==null&&C.isNodeMaterial&&W.build(C,ae,Le),C.onBeforeCompile(Le,E),yt=me.acquireProgram(Le,Be),qe.set(Be,yt),se.uniforms=Le.uniforms;const Ge=se.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=de.uniform),wh(C,Le),se.needsLights=pp(C),se.lightsStateVersion=He,se.needsLights&&(Ge.ambientLightColor.value=re.state.ambient,Ge.lightProbe.value=re.state.probe,Ge.sunLights.value=re.state.sun,Ge.sunLightShadows.value=re.state.sunShadow,Ge.directionalLights.value=re.state.directional,Ge.directionalLightShadows.value=re.state.directionalShadow,Ge.spotLights.value=re.state.spot,Ge.spotLightShadows.value=re.state.spotShadow,Ge.rectAreaLights.value=re.state.rectArea,Ge.ltc_1.value=re.state.rectAreaLTC1,Ge.ltc_2.value=re.state.rectAreaLTC2,Ge.pointLights.value=re.state.point,Ge.pointLightShadows.value=re.state.pointShadow,Ge.hemisphereLights.value=re.state.hemi,Ge.sunShadowMatrix.value=re.state.sunShadowMatrix,Ge.sunShadowCascade.value=re.state.sunShadowCascade,Ge.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ge.spotLightMatrix.value=re.state.spotLightMatrix,Ge.spotLightMap.value=re.state.spotLightMap,Ge.pointShadowMatrix.value=re.state.pointShadowMatrix),se.numLightProbeGrids=bh(L.state.lightProbeGridArray),se.currentProgram=yt,se.uniformsList=null,yt}function up(C,J,ae,se,re){const Ue=Ye.get(C),He=Ue.currentProgram.id+","+se+","+re;let Le=Ue.programVariants.get(He);return Le===void 0?(Le=Sr(C,J,ae),Ue.programVariants.set(He,Le)):(Ue.currentProgram=Le,Ue.uniformsList=null,Ue.outputColorSpace=se,Ue.toneMapping=re),Le}function Th(C){if(C.uniformsList===null){const J=C.currentProgram.getUniforms();C.uniformsList=Jo.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function wh(C,J){const ae=Ye.get(C);ae.outputColorSpace=J.outputColorSpace,ae.batching=J.batching,ae.batchingColor=J.batchingColor,ae.instancing=J.instancing,ae.instancingColor=J.instancingColor,ae.instancingMorph=J.instancingMorph,ae.skinning=J.skinning,ae.morphTargets=J.morphTargets,ae.morphNormals=J.morphNormals,ae.morphColors=J.morphColors,ae.morphTargetsCount=J.morphTargetsCount,ae.numClippingPlanes=J.numClippingPlanes,ae.numIntersection=J.numClipIntersection,ae.vertexAlphas=J.vertexAlphas,ae.vertexTangents=J.vertexTangents,ae.toneMapping=J.toneMapping}function dp(C,J,ae,se,re){J.isScene!==!0&&(J=vt),ze.resetTextureUnits();const Ue=J.fog,He=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?J.environment:null,Le=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:_t.workingColorSpace,Be=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,qe=k.get(se.envMap||He,Be),lt=se.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,yt=!!ae.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ge=!!ae.morphAttributes.position,xt=!!ae.morphAttributes.normal,Zt=!!ae.morphAttributes.color;let kt=qi;se.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(kt=E.toneMapping);const Ot=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,xn=Ot!==void 0?Ot.length:0,Ve=Ye.get(se),An=L.state.lights;if(_e===!0&&(le===!0||C!==G)){const Xt=C===G&&se.id===T;de.setState(se,C,Xt)}let At=!1,_s=!1;se.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==An.state.version||re.isBatchedMesh&&Ve.batching===!1||!re.isBatchedMesh&&Ve.batching===!0||re.isBatchedMesh&&Ve.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ve.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ve.instancing===!1||!re.isInstancedMesh&&Ve.instancing===!0||re.isSkinnedMesh&&Ve.skinning===!1||!re.isSkinnedMesh&&Ve.skinning===!0||re.isInstancedMesh&&Ve.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ve.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ve.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ve.instancingMorph===!1&&re.morphTexture!==null||Ve.envMap!==qe||se.fog===!0&&Ve.fog!==Ue||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==de.numPlanes||Ve.numIntersection!==de.numIntersection)||Ve.vertexAlphas!==lt||Ve.vertexTangents!==yt||Ve.morphTargets!==Ge||Ve.morphNormals!==xt||Ve.morphColors!==Zt||Ve.morphTargetsCount!==xn||Ve.numLightProbeGrids!==bh(L.state.lightProbeGridArray)?At=!0:(Ve.outputColorSpace!==Le||Ve.toneMapping!==kt)&&(_s=!0):(At=!0,Ve.__version=se.version);let vn=Ve.currentProgram;(At===!0||_s===!0)&&(vn=_s===!0?up(se,J,re,Le,kt):Sr(se,J,re),W&&se.isNodeMaterial&&W.onUpdateProgram(se,vn,Ve));let ao=!1,Qi=!1,ys=!1;const St=vn.getUniforms(),gn=Ve.uniforms;if(ve.useProgram(vn.program)&&(ao=!0,Qi=!0,ys=!0),se.id!==T&&(T=se.id,Qi=!0),ao||G!==C){ve.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),St.setValue(V,"projectionMatrix",C.projectionMatrix),St.setValue(V,"viewMatrix",C.matrixWorldInverse);const hn=St.map.cameraPosition;hn!==void 0&&hn.setValue(V,De.setFromMatrixPosition(C.matrixWorld)),Ee.logarithmicDepthBuffer&&St.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&St.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),G!==C&&(G=C,Qi=!0,ys=!0)}if(Ve.needsLights&&(An.state.sunShadowMap.length>0&&St.setValue(V,"sunShadowMap",An.state.sunShadowMap,ze),An.state.directionalShadowMap.length>0&&St.setValue(V,"directionalShadowMap",An.state.directionalShadowMap,ze),An.state.spotShadowMap.length>0&&St.setValue(V,"spotShadowMap",An.state.spotShadowMap,ze),An.state.pointShadowMap.length>0&&St.setValue(V,"pointShadowMap",An.state.pointShadowMap,ze)),re.isSkinnedMesh){St.setOptional(V,re,"bindMatrix"),St.setOptional(V,re,"bindMatrixInverse");const Xt=re.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),St.setValue(V,"boneTexture",Xt.boneTexture,ze))}re.isBatchedMesh&&(St.setOptional(V,re,"batchingTexture"),St.setValue(V,"batchingTexture",re._matricesTexture,ze),St.setOptional(V,re,"batchingIdTexture"),St.setValue(V,"batchingIdTexture",re._indirectTexture,ze),St.setOptional(V,re,"batchingColorTexture"),re._colorsTexture!==null&&St.setValue(V,"batchingColorTexture",re._colorsTexture,ze));const ri=ae.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&fe.update(re,ae,vn),(Qi||Ve.receiveShadow!==re.receiveShadow)&&(Ve.receiveShadow=re.receiveShadow,St.setValue(V,"receiveShadow",re.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&J.environment!==null&&(gn.envMapIntensity.value=J.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=Yv()),Qi){if(St.setValue(V,"toneMappingExposure",E.toneMappingExposure),Ve.needsLights&&fp(gn,ys),Ue&&se.fog===!0&&Ae.refreshFogUniforms(gn,Ue),Ae.refreshMaterialUniforms(gn,se,I,D,L.state.transmissionRenderTarget[C.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Xt=S;let hn=0;for(const Ui of L.state.lightProbeGridArray)Ui.texture!==null&&(Xt.textures[hn]=Ui.texture,Xt.min[hn]=Ui.boundingBox.min,Xt.max[hn]=Ui.boundingBox.max,Xt.resolution[hn]=Ui.resolution,hn++);for(const Ui in Xt)Xt[Ui].length=hn;gn.probesSH.value=Xt.textures,gn.probesMin.value=Xt.min,gn.probesMax.value=Xt.max,gn.probesResolution.value=Xt.resolution}Jo.upload(V,Th(Ve),gn,ze)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Jo.upload(V,Th(Ve),gn,ze),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&St.setValue(V,"center",re.center),St.setValue(V,"modelViewMatrix",re.modelViewMatrix),St.setValue(V,"normalMatrix",re.normalMatrix),St.setValue(V,"modelMatrix",re.matrixWorld),se.uniformsGroups!==void 0){const Xt=se.uniformsGroups;for(let hn=0,Ui=Xt.length;hn<Ui;hn++){const Ah=Xt[hn];Ze.update(Ah,vn),Ze.bind(Ah,vn)}}return vn}function fp(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.sunLights.needsUpdate=J,C.sunLightShadows.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function pp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,J,ae){const se=Ye.get(C);se.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ye.get(C.texture).__webglTexture=J,Ye.get(C.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ae,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){const ae=Ye.get(C);ae.__webglFramebuffer=J,ae.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(C,J=0,ae=0){P=C,Z=J,_=ae;let se=null,re=!1,Ue=!1;if(C){const Le=Ye.get(C);if(Le.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(V.FRAMEBUFFER,Le.__webglFramebuffer),N.copy(C.viewport),Y.copy(C.scissor),te=C.scissorTest,ve.viewport(N),ve.scissor(Y),ve.setScissorTest(te),T=-1;return}else if(Le.__webglFramebuffer===void 0)ze.setupRenderTarget(C);else if(Le.__hasExternalTextures)ze.rebindTextures(C,Ye.get(C.texture).__webglTexture,Ye.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const lt=C.depthTexture;if(Le.__boundDepthTexture!==lt){if(lt!==null&&Ye.has(lt)&&(C.width!==lt.image.width||C.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(C)}}const Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ue=!0);const qe=Ye.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[J])?se=qe[J][ae]:se=qe[J],re=!0):C.samples>0&&ze.useMultisampledRTT(C)===!1?se=Ye.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?se=qe[ae]:se=qe,N.copy(C.viewport),Y.copy(C.scissor),te=C.scissorTest}else N.copy(Q).multiplyScalar(I).floor(),Y.copy(ne).multiplyScalar(I).floor(),te=oe;if(ae!==0&&(se=H),ve.bindFramebuffer(V.FRAMEBUFFER,se)&&ve.drawBuffers(C,se),ve.viewport(N),ve.scissor(Y),ve.setScissorTest(te),re){const Le=Ye.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+J,Le.__webglTexture,ae)}else if(Ue){const Le=J;for(let Be=0;Be<C.textures.length;Be++){const qe=Ye.get(C.textures[Be]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Be,qe.__webglTexture,ae,Le)}}else if(C!==null&&ae!==0){const Le=Ye.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Le.__webglTexture,ae)}T=-1};function Eh(C){const J=Ye.get(C);return(J.__readFormat!==C.format||J.__readType!==C.type)&&(J.__readFormat=C.format,J.__readType=C.type,J.__formatReadable=Ee.textureFormatReadable(C.format),J.__typeReadable=Ee.textureTypeReadable(C.type)),J}this.readRenderTargetPixels=function(C,J,ae,se,re,Ue,He,Le=0){if(!(C&&C.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He],Array.isArray(Be)&&(Be=Be[0])),Be){ve.bindFramebuffer(V.FRAMEBUFFER,Be);try{const qe=C.textures[Le],lt=qe.format,yt=qe.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Le);const Ge=Eh(qe);if(Ge.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-se&&ae>=0&&ae<=C.height-re&&V.readPixels(J,ae,se,re,we.convert(lt),we.convert(yt),Ue)}finally{const qe=P!==null?Ye.get(P).__webglFramebuffer:null;ve.bindFramebuffer(V.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(C,J,ae,se,re,Ue,He,Le=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He],Array.isArray(Be)&&(Be=Be[0])),Be)if(J>=0&&J<=C.width-se&&ae>=0&&ae<=C.height-re){ve.bindFramebuffer(V.FRAMEBUFFER,Be);const qe=C.textures[Le],lt=qe.format,yt=qe.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Le);const Ge=Eh(qe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,xt),V.bufferData(V.PIXEL_PACK_BUFFER,Ue.byteLength,V.STREAM_READ),V.readPixels(J,ae,se,re,we.convert(lt),we.convert(yt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Zt=P!==null?Ye.get(P).__webglFramebuffer:null;ve.bindFramebuffer(V.FRAMEBUFFER,Zt);const kt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Mm(V,kt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,xt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ue),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(xt),V.deleteSync(kt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,ae=0){const se=Math.pow(2,-ae),re=Math.floor(C.image.width*se),Ue=Math.floor(C.image.height*se),He=J!==null?J.x:0,Le=J!==null?J.y:0;ze.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,ae,0,0,He,Le,re,Ue),ve.unbindTexture()},this.copyTextureToTexture=function(C,J,ae=null,se=null,re=0,Ue=0){let He,Le,Be,qe,lt,yt,Ge,xt,Zt;const kt=C.isCompressedTexture?C.mipmaps[Ue]:C.image;if(ae!==null)He=ae.max.x-ae.min.x,Le=ae.max.y-ae.min.y,Be=ae.isBox3?ae.max.z-ae.min.z:1,qe=ae.min.x,lt=ae.min.y,yt=ae.isBox3?ae.min.z:0;else{const St=Math.pow(2,-re);He=Math.floor(kt.width*St),Le=Math.floor(kt.height*St),C.isDataArrayTexture?Be=kt.depth:C.isData3DTexture?Be=Math.floor(kt.depth*St):Be=1,qe=0,lt=0,yt=0}se!==null?(Ge=se.x,xt=se.y,Zt=se.z):(Ge=0,xt=0,Zt=0);const Ot=we.convert(J.format),xn=we.convert(J.type);let Ve;J.isData3DTexture?(ze.setTexture3D(J,0),Ve=V.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ze.setTexture2DArray(J,0),Ve=V.TEXTURE_2D_ARRAY):(ze.setTexture2D(J,0),Ve=V.TEXTURE_2D),ve.activeTexture(V.TEXTURE0),ve.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,J.flipY),ve.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),ve.pixelStorei(V.UNPACK_ALIGNMENT,J.unpackAlignment);const An=ve.getParameter(V.UNPACK_ROW_LENGTH),At=ve.getParameter(V.UNPACK_IMAGE_HEIGHT),_s=ve.getParameter(V.UNPACK_SKIP_PIXELS),vn=ve.getParameter(V.UNPACK_SKIP_ROWS),ao=ve.getParameter(V.UNPACK_SKIP_IMAGES);ve.pixelStorei(V.UNPACK_ROW_LENGTH,kt.width),ve.pixelStorei(V.UNPACK_IMAGE_HEIGHT,kt.height),ve.pixelStorei(V.UNPACK_SKIP_PIXELS,qe),ve.pixelStorei(V.UNPACK_SKIP_ROWS,lt),ve.pixelStorei(V.UNPACK_SKIP_IMAGES,yt);const Qi=C.isDataArrayTexture||C.isData3DTexture,ys=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){const St=Ye.get(C),gn=Ye.get(J),ri=Ye.get(St.__renderTarget),Xt=Ye.get(gn.__renderTarget);ve.bindFramebuffer(V.READ_FRAMEBUFFER,ri.__webglFramebuffer),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let hn=0;hn<Be;hn++)Qi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ye.get(C).__webglTexture,re,yt+hn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ye.get(J).__webglTexture,Ue,Zt+hn)),V.blitFramebuffer(qe,lt,qe+He,lt+Le,Ge,xt,Ge+He,xt+Le,V.DEPTH_BUFFER_BIT,V.NEAREST);ve.bindFramebuffer(V.READ_FRAMEBUFFER,null),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(re!==0||C.isRenderTargetTexture||Ye.has(C)){const St=Ye.get(C),gn=Ye.get(J);ve.bindFramebuffer(V.READ_FRAMEBUFFER,B),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,$);for(let ri=0;ri<Be;ri++)Qi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,St.__webglTexture,re,yt+ri):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,St.__webglTexture,re),ys?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,gn.__webglTexture,Ue,Zt+ri):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,gn.__webglTexture,Ue),re!==0?V.blitFramebuffer(qe,lt,qe+He,lt+Le,Ge,xt,Ge+He,xt+Le,V.COLOR_BUFFER_BIT,V.NEAREST):ys?V.copyTexSubImage3D(Ve,Ue,Ge,xt,Zt+ri,qe,lt,He,Le):V.copyTexSubImage2D(Ve,Ue,Ge,xt,qe,lt,He,Le);ve.bindFramebuffer(V.READ_FRAMEBUFFER,null),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ys?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Ve,Ue,Ge,xt,Zt,He,Le,Be,Ot,xn,kt.data):J.isCompressedArrayTexture?V.compressedTexSubImage3D(Ve,Ue,Ge,xt,Zt,He,Le,Be,Ot,kt.data):V.texSubImage3D(Ve,Ue,Ge,xt,Zt,He,Le,Be,Ot,xn,kt):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ue,Ge,xt,He,Le,Ot,xn,kt.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ue,Ge,xt,kt.width,kt.height,Ot,kt.data):V.texSubImage2D(V.TEXTURE_2D,Ue,Ge,xt,He,Le,Ot,xn,kt);ve.pixelStorei(V.UNPACK_ROW_LENGTH,An),ve.pixelStorei(V.UNPACK_IMAGE_HEIGHT,At),ve.pixelStorei(V.UNPACK_SKIP_PIXELS,_s),ve.pixelStorei(V.UNPACK_SKIP_ROWS,vn),ve.pixelStorei(V.UNPACK_SKIP_IMAGES,ao),Ue===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&V.generateMipmap(Ve),ve.unbindTexture()},this.initRenderTarget=function(C){Ye.get(C).__webglFramebuffer===void 0&&ze.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ze.setTextureCube(C,0):C.isData3DTexture?ze.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ze.setTexture2DArray(C,0):ze.setTexture2D(C,0),ve.unbindTexture()},this.resetState=function(){Z=0,_=0,P=null,ve.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}function $u(i,e){if(e===lm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===hc||e===Kd){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===hc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Kv(i){const e=new Map,t=new Map,n=i.clone();return Lf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Lf(i.children[n],e.children[n],t)}class $v extends vr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new eM(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new nM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new dM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new sM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new Qv(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new hM(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new Jv(t)}),this.register(function(t){return new Zu(t,mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zu(t,mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new pM(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Hr.extractUrlBase(e);o=Hr.resolveURL(c,this.path)}else o=Hr.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new yf(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Df){try{o[mt.KHR_BINARY_GLTF]=new mM(e)}catch(d){s&&s(d);return}r=JSON.parse(o[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new RM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case mt.KHR_MATERIALS_UNLIT:o[d]=new jv;break;case mt.KHR_DRACO_MESH_COMPRESSION:o[d]=new gM(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:o[d]=new _M;break;case mt.KHR_MESH_QUANTIZATION:o[d]=new yM;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Zv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Yt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Jv{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new nt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Yn);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Zo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xn(h),c.distance=d;break;case"spot":c=new k0(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class jv{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qn}extendParams(e,t,n){const s=[];e.color=new nt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Yn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Kt))}return Promise.all(s)}}class Qv{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class eM{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gi:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(r,r)}return Promise.all(s)}}class tM{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gi:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class nM{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gi:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class iM{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gi:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class sM{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gi:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new nt(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Kt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class rM{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gi:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class oM{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gi:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new nt().setRGB(r[0],r[1],r[2],Yn),Promise.all(s)}}class aM{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gi:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class lM{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gi:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new nt().setRGB(r[0],r[1],r[2],Yn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Kt)),Promise.all(s)}}class cM{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gi:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class hM{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?gi:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class uM{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class dM{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class fM{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class Zu{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(p),h,d,u,s.mode,s.filter),p})})}else return null}}class pM{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Zn.TRIANGLES&&c.mode!==Zn.TRIANGLE_STRIP&&c.mode!==Zn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,p=[];for(const g of d){const M=new ct,f=new F,m=new qn,y=new F(1,1,1),v=new af(g.geometry,g.material,u);for(let w=0;w<u;w++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&y.fromBufferAttribute(l.SCALE,w),v.setMatrixAt(w,M.compose(f,m,y));let S=null;for(const w in l)if(w==="_COLOR_0"){const L=l[w];v.instanceColor=new aa(L.array,L.itemSize,L.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(S===null){const x=v.geometry;S=new yn,S.name=x.name;for(const b in x.attributes)S.setAttribute(b,x.attributes[b]);for(const b in x.morphAttributes)S.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&S.setIndex(x.index),S.morphTargetsRelative=x.morphTargetsRelative;for(const b of x.groups)S.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(S.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(S.boundingSphere=x.boundingSphere.clone()),S.drawRange.start=x.drawRange.start,S.drawRange.count=x.drawRange.count,S.userData=Object.assign({},x.userData),v.geometry=S}const L=l[w];S.setAttribute(w,new aa(L.array,L.itemSize,L.normalized))}Vt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const Df="glTF",Dr=12,Ju={JSON:1313821514,BIN:5130562};class mM{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Dr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Df)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Dr,r=new DataView(e,Dr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Ju.JSON){const c=new Uint8Array(e,Dr+o,a);this.content=n.decode(c)}else if(l===Ju.BIN){const c=Dr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class gM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const d=mc[h]||h.toLowerCase();a[d]=o[h]}for(const h in e.attributes){const d=mc[h]||h.toLowerCase();if(o[h]!==void 0){const u=n.accessors[e.attributes[h]],p=nr[u.componentType];c[d]=p.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(p){for(const g in p.attributes){const M=p.attributes[g],f=l[g];f!==void 0&&(M.normalized=f)}d(p)},a,c,Yn,u)})})}}class _M{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class yM{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}}class If extends _r{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,d=(n-t)/h,u=d*d,p=u*d,g=e*c,M=g-c,f=-2*p+3*u,m=p-u,y=1-f,v=m-u+d;for(let S=0;S!==a;S++){const w=o[M+S+a],L=o[M+S+l]*h,x=o[g+S+a],b=o[g+S]*h;r[S]=y*w+v*L+f*x+m*b}return r}}const xM=new qn;class vM extends If{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return xM.fromArray(r).normalize().toArray(r),r}}const Zn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ju={9728:sn,9729:_n,9984:Hd,9985:Xo,9986:Nr,9987:Ai},Qu={33071:Ei,33648:ta,10497:Un},dl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},MM={CUBICSPLINE:void 0,LINEAR:Zr,STEP:$r},fl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function SM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ps({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ds})),i.DefaultMaterial}function bs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(u)}if(s){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(u)}if(r){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function TM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wM(i){let e;const t=i.extensions&&i.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pl(t.attributes):e=i.indices+":"+pl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+pl(i.targets[n]);return e}function pl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function EM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const AM=new ct;class RM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Zv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new O0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new G0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return bs(r,a,s),Si(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Hr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=dl[s.type],a=nr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new tn(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=dl[s.type],c=nr[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let M,f;if(p&&p!==d){const m=Math.floor(u/p),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let v=t.cache.get(y);v||(M=new c(a,m*p,s.count*p/h),v=new e0(M,p/h),t.cache.add(y,v)),f=new Xc(v,l,u%p/h,g)}else a===null?M=new c(s.count*l):M=new c(a,u,s.count*l),f=new tn(M,l,g);if(s.sparse!==void 0){const m=dl.SCALAR,y=nr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,w=new y(o[1],v,s.sparse.count*m),L=new c(o[2],S,s.sparse.count*l);a!==null&&(f=new tn(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let x=0,b=w.length;x<b;x++){const K=w[x];if(f.setX(K,L[x*l]),l>=2&&f.setY(K,L[x*l+1]),l>=3&&f.setZ(K,L[x*l+2]),l>=4&&f.setW(K,L[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(r.samplers||{})[o.sampler]||{};return h.magFilter=ju[u.magFilter]||_n,h.minFilter=ju[u.minFilter]||Ai,h.wrapS=Qu[u.wrapS]||Un,h.wrapT=Qu[u.wrapT]||Un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==sn&&h.minFilter!==_n,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(p,g){t.parse(u,p,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const p=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(p,g){let M=p;t.isImageBitmapLoader===!0&&(M=function(f){const m=new on(f);m.needsUpdate=!0,p(m)}),t.load(Hr.resolveURL(u,r.path),M,void 0,g)})})}const d=h.then(function(u){return c===!0&&a.revokeObjectURL(l),Si(u,o),u.userData.mimeType=o.mimeType||EM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new cf,ti.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new lf,ti.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ps}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[mt.KHR_MATERIALS_UNLIT]){const d=s[mt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new nt(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Yn),a.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Kt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Gn);const h=r.alphaMode||fl.OPAQUE;if(h===fl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===fl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Qn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qn){const d=r.emissiveFactor;a.emissive=new nt().setRGB(d[0],d[1],d[2],Yn)}return r.emissiveTexture!==void 0&&o!==Qn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Kt)),Promise.all(c).then(function(){const d=new o(a);return r.name&&(d.name=r.name),Si(d,r),t.associations.set(d,{materials:e}),r.extensions&&bs(s,d,r),d})}createUniqueName(e){const t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ed(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=wM(c),d=s[h];if(d)o.push(d.promise);else{let u;c.extensions&&c.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=ed(new yn,c,t),c.mode===Zn.TRIANGLE_STRIP?u=u.then(p=>$u(p,Kd)):c.mode===Zn.TRIANGLE_FAN&&(u=u.then(p=>$u(p,hc))),s[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?SM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let p=0,g=h.length;p<g;p++){const M=h[p],f=o[p];let m;const y=c[p];if(f.mode===Zn.TRIANGLES||f.mode===Zn.TRIANGLE_STRIP||f.mode===Zn.TRIANGLE_FAN||f.mode===void 0){const v=r.isSkinnedMesh===!0,S=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");v&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&S?new o0(M,y):new Ct(M,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(f.mode===Zn.LINES)m=new h0(M,y);else if(f.mode===Zn.LINE_STRIP)m=new $c(M,y);else if(f.mode===Zn.LINE_LOOP)m=new u0(M,y);else if(f.mode===Zn.POINTS)m=new hf(M,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&TM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Si(m,r),f.extensions&&bs(s,m,f),t.assignFinalMaterial(m),d.push(m)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&bs(s,d[0],r),d[0];const u=new et;r.extensions&&bs(s,u,r),t.associations.set(u,{meshes:e});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(j.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Jc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const d=o[c];if(d){a.push(d);const u=new ct;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new qc(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){const p=s.channels[d],g=s.samplers[p.sampler],M=p.target,f=M.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;M.node!==void 0&&(o.push(this.getDependency("node",f)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],p=d[1],g=d[2],M=d[3],f=d[4],m=[];for(let v=0,S=u.length;v<S;v++){const w=u[v],L=p[v],x=g[v],b=M[v],K=f[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const E=n._createAnimationTracks(w,L,x,b,K);if(E)for(let X=0;X<E.length;X++)m.push(E[X])}const y=new C0(r,void 0,m);return Si(y,s),y})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,AM)});for(let p=0,g=d.length;p<g;p++)h.add(d[p]);if(h.userData.pivot!==void 0&&d.length>0){const p=h.userData.pivot,g=d[0];h.pivot=new F().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new of:c.length>1?h=new et:c.length===1?h=c[0]:h=new Vt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=o),Si(h,r),r.extensions&&bs(n,h,r),r.matrix!==void 0){const d=new ct;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new et;n.name&&(r.name=s.createUniqueName(n.name)),Si(r,n),n.extensions&&bs(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++){const u=l[h];u.parent!==null?r.add(Kv(u)):r.add(u)}const c=h=>{const d=new Map;for(const[u,p]of s.associations)(u instanceof ti||u instanceof on)&&d.set(u,p);return h.traverse(u=>{const p=s.associations.get(u);p!=null&&d.set(u,p)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}rs[r.path]===rs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(rs[r.path]){case rs.weights:h=eo;break;case rs.rotation:h=to;break;case rs.translation:case rs.scale:h=ua;break;default:switch(n.itemSize){case 1:h=eo;break;case 2:case 3:default:h=ua;break}break}const d=s.interpolation!==void 0?MM[s.interpolation]:Zr,u=this._getArrayFromAccessor(n);for(let p=0,g=l.length;p<g;p++){const M=new h(l[p]+"."+rs[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),o.push(M)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=gc(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof to?vM:If;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function CM(i,e,t){const n=e.attributes,s=new ii;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){const h=gc(nr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new F,l=new F;for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){const M=gc(nr[u.componentType]);l.multiplyScalar(M)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Ni;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ed(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=mc[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return _t.workingColorSpace!==Yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),Si(i,e),CM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?bM(i,e.targets,t):i})}const td={type:"change"},th={type:"start"},Nf={type:"end"},ko=new pr,nd=new $t,PM=Math.cos(70*j.DEG2RAD),jt=new F,In=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ml=1e-6;class LM extends Q0{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:js.ROTATE,MIDDLE:js.DOLLY,RIGHT:js.PAN},this.touches={ONE:Ks.ROTATE,TWO:Ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new qn,this._lastTargetPosition=new F,this._quat=new qn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Eu,this._sphericalDelta=new Eu,this._scale=1,this._panOffset=new F,this._rotateStart=new Ke,this._rotateEnd=new Ke,this._rotateDelta=new Ke,this._panStart=new Ke,this._panEnd=new Ke,this._panDelta=new Ke,this._dollyStart=new Ke,this._dollyEnd=new Ke,this._dollyDelta=new Ke,this._dollyDirection=new F,this._mouse=new Ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=IM.bind(this),this._onPointerDown=DM.bind(this),this._onPointerUp=NM.bind(this),this._onContextMenu=HM.bind(this),this._onMouseWheel=FM.bind(this),this._onKeyDown=BM.bind(this),this._onTouchStart=kM.bind(this),this._onTouchMove=zM.bind(this),this._onMouseDown=UM.bind(this),this._onMouseMove=OM.bind(this),this._interceptControlDown=GM.bind(this),this._interceptControlUp=VM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(td),this.update(),this.state=Rt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=jt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ko.origin.copy(this.object.position),ko.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ko.direction))<PM?this.object.lookAt(this.target):(nd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ko.intersectPlane(nd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ml||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ml||this._lastTargetPosition.distanceToSquared(this.target)>ml?(this.dispatchEvent(td),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;jt.copy(s).sub(this.target);let r=jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function DM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function IM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function NM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nf),this.state=Rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function UM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Rt.DOLLY;break;case js.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}break;case js.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(th)}function OM(i){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function FM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(i.preventDefault(),this.dispatchEvent(th),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Nf))}function BM(i){this.enabled!==!1&&this._handleKeyDown(i)}function kM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ks.ROTATE:if(this.enableRotate===!1){this.state=Rt.NONE;break}this._handleTouchStartRotate(i),this.state=Rt.TOUCH_ROTATE;break;case Ks.PAN:if(this.enablePan===!1){this.state=Rt.NONE;break}this._handleTouchStartPan(i),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case Ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Rt.TOUCH_DOLLY_PAN;break;case Ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(th)}function zM(i){switch(this._trackPointer(i),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Rt.NONE}}function HM(i){this.enabled!==!1&&i.preventDefault()}function GM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function VM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class WM extends On{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new mr;e.deleteAttribute("uv");const t=new ps({side:Ln}),n=new ps,s=new Xn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ct(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new af(e,n,6),a=new Vt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new Ct(e,Ws(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Ct(e,Ws(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new Ct(e,Ws(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const d=new Ct(e,Ws(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const u=new Ct(e,Ws(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const p=new Ct(e,Ws(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ws(i){return new _0({color:0,emissive:16777215,emissiveIntensity:i})}const XM=new $v,$s=new Map,id=new WeakMap,it=1600,st=900,_c=1280,yc=720,Uf=1.25,gl=new F,YM=new Ke,da=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap"];function qM(i){i.traverse(e=>{if(e.isMesh&&(e.geometry&&(e.geometry.userData=e.geometry.userData||{},e.geometry.userData._cachedGLB=!0),e.material)){const t=Array.isArray(e.material)?e.material:[e.material];for(let n=0;n<t.length;n++){const s=t[n];if(s)for(let r=0;r<da.length;r++){const o=s[da[r]];o&&(o.userData=o.userData||{},o.userData._cachedGLB=!0)}}}})}function Of(i){if(!$s.has(i)){const e=new Promise((t,n)=>{XM.load(i,s=>{qM(s.scene),t(s)},void 0,s=>{$s.delete(i),n(s)})});$s.set(i,e)}return $s.get(i)}function Pt(i){return Of(i).then(e=>{const t=e.scene.clone(!0);return t.traverse(n=>{n.isMesh&&n.material&&(n.material=Array.isArray(n.material)?n.material.map(s=>s.clone()):n.material.clone())}),t})}const ir=[];let zo=!1;function KM(i){typeof window<"u"&&typeof window.requestIdleCallback=="function"?window.requestIdleCallback(i,{timeout:600}):setTimeout(i,90)}function Ff(){zo||ir.length!==0&&(zo=!0,KM(()=>{const i=ir.shift();if(!i){zo=!1;return}Of(i.url).catch(()=>null).finally(()=>{i.resolve(),zo=!1,ir.length>0&&Ff()})}))}function $M(i){const e=Array.isArray(i)?i:[i],t=[];for(let n=0;n<e.length;n++){const s=e[n];if(!s)continue;if($s.has(s)){t.push($s.get(s).catch(()=>null));continue}ir.some(o=>o.url===s)||t.push(new Promise(o=>{ir.push({url:s,resolve:o})}))}return ir.length>0&&Ff(),Promise.all(t)}let as=null,jo=null,ls=null,Qo=null;function nh(i,e,t,n=.94){const s=Math.min(window.devicePixelRatio||1,Uf);i.getPixelRatio()!==s&&i.setPixelRatio(s);const r=i.getSize(YM);(r.x!==e||r.y!==t)&&i.setSize(e,t,!1),i.outputColorSpace=Kt,i.toneMapping=Dc,i.toneMappingExposure=n,i.shadowMap.enabled=!0,i.shadowMap.type=Fr,i.shadowMap.autoUpdate=!0}function Bf(i,e,t,n){const s=new qv({alpha:!0,antialias:!0,powerPreference:"high-performance",stencil:!1});return nh(s,i,e,t),s._poolSlot=n,s._realDispose=typeof s.dispose=="function"?s.dispose.bind(s):()=>{},s.dispose=()=>{Fn(s)},s}function ZM(i){if(!i)return null;let e=id.get(i);if(!e){const t=new no(i),n=new WM;e=t.fromScene(n,.04).texture,n.dispose(),t.dispose(),id.set(i,e)}return e}function si(i,e=.94){as?nh(as,_c,yc,e):as=Bf(_c,yc,e,"stage");const t=as.domElement;return t.className="",t.style.width="100%",t.style.height="100%",t.style.display="block",i&&(t.parentNode!==i&&(i.innerHTML="",i.appendChild(t)),jo=i),as.setClearColor(0,0),as.clear(),as}function JM(i,e,t,n=1.24){const s=Math.max(320,Math.min(e,_c)),r=Math.max(200,Math.min(t,yc));ls?nh(ls,s,r,n):ls=Bf(s,r,n,"inspect");const o=ls.domElement;return o.className="inspect-3d-canvas",o.style.width="100%",o.style.height="100%",o.style.display="block",i&&(o.parentNode!==i&&i.appendChild(o),Qo=i),ls.setClearColor(0,0),ls.clear(),ls}function Fn(i,e=null){var n,s,r,o,a;if(!i)return;const t=i.domElement;if(i===as){(!e||e===jo)&&(t&&t.parentNode&&(!e||t.parentNode===e)&&t.parentNode.removeChild(t),(!e||e===jo)&&(jo=null)),i.setClearColor(0,0),i.clear(),(s=(n=i.renderLists)==null?void 0:n.dispose)==null||s.call(n);return}if(i===ls){(!e||e===Qo)&&(t&&t.parentNode&&(!e||t.parentNode===e)&&t.parentNode.removeChild(t),(!e||e===Qo)&&(Qo=null)),i.setClearColor(0,0),i.clear(),(o=(r=i.renderLists)==null?void 0:r.dispose)==null||o.call(r);return}t&&t.parentNode&&t.parentNode.removeChild(t),typeof i._realDispose=="function"?i._realDispose():(a=i.dispose)==null||a.call(i)}function Kn(i,e,t=.25,n=!1){const s=ZM(e);i.environment=s;const r=new F0(16768941,6041620,n?.52:.92);i.add(r);const o=new Zo(16768942,n?1.85:2.35);o.position.set(3.2,4.8,3),o.target.position.set(0,t,0),o.castShadow=!0,o.shadow.mapSize.set(512,512),o.shadow.camera.near=.5,o.shadow.camera.far=13;const a=2.2;o.shadow.camera.left=-a,o.shadow.camera.right=a,o.shadow.camera.top=a,o.shadow.camera.bottom=-a,o.shadow.bias=-6e-4,o.shadow.normalBias=.015,o.shadow.radius=2,i.add(o),i.add(o.target);const l=new Zo(16760181,n?.48:.72);l.position.set(-3.4,2,2.4),i.add(l);const c=new Zo(16771266,n?.75:.95);return c.position.set(-1.8,3.4,-3.2),i.add(c),()=>{i.environment=null}}function Tt(i){i&&(i.traverse(e=>{var t,n;if(e.geometry&&!((t=e.geometry.userData)!=null&&t._cachedGLB)&&e.geometry.dispose(),e.material){const s=Array.isArray(e.material)?e.material:[e.material];for(let r=0;r<s.length;r++){const o=s[r];if(o){for(let a=0;a<da.length;a++){const l=o[da[a]];l&&!((n=l.userData)!=null&&n._cachedGLB)&&l.dispose()}o.dispose()}}}}),i.environment=null)}function Lt(i){i.traverse(e=>{if(e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,e.material)){const t=Array.isArray(e.material)?e.material:[e.material];for(let n=0;n<t.length;n++){const s=t[n];"envMapIntensity"in s&&(s.envMapIntensity=s.metalness>.5?1.15:.42)}}})}const Et=i=>{const e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)};function Se(i,e){return gl.copy(i).project(e),{x:(gl.x*.5+.5)*it,y:(-gl.y*.5+.5)*st}}function xi(i=0,e=.46){const t=new gr(12,12),n=new pf({opacity:e}),s=new Ct(t,n);return s.rotation.x=-Math.PI/2,s.position.y=i,s.receiveShadow=!0,s}const jM=`
  attribute float aPhase;
  attribute float aZone;
  attribute float aBaseY;

  uniform float uTime;
  uniform float uIntensity;
  uniform float uRingMask;
  uniform float uUpperScale;
  uniform float uLowerScale;

  varying vec2 vUv;
  varying float vPhase;
  varying float vMask;

  void main() {
    vUv = uv;
    vPhase = aPhase;

    // Zone 2 = inner center cluster (suppressed smoothly when crucible sits in center!)
    float zoneMask = (aZone > 1.5) ? (1.0 - uRingMask) : 1.0;
    float zoneScale = (aZone > 0.5 && aZone < 1.5) ? uLowerScale : uUpperScale;
    vMask = zoneMask;

    float k = clamp(uIntensity, 0.0, 1.5);
    // Stretch upward anchored at coal bed baseY (never lifts off coals!)
    float hScale = mix(0.36, 1.44, k / 1.3) * zoneScale * zoneMask;
    float wScale = mix(0.74, 1.16, min(k, 1.3) / 1.3) * zoneMask;

    vec3 pos = position;
    float dy = pos.y - aBaseY;
    pos.y = aBaseY + dy * hScale;

    // Slight radial breathing & upward tip taper
    float hNorm = clamp(uv.y, 0.0, 1.0);
    float speed = 3.6 + k * 2.4;
    float swayAmt = (0.045 + 0.032 * k) * hNorm * hNorm * zoneScale;
    float swayX = sin(uTime * speed + aPhase * 6.2831 + hNorm * 3.8) * swayAmt
                + sin(uTime * (speed * 1.73) + aPhase * 11.3) * swayAmt * 0.42;
    float swayZ = cos(uTime * (speed * 0.91) + aPhase * 9.17 + hNorm * 3.2) * swayAmt * 0.85;

    // Keep lower firebox flames tucked gently inside brick arch (less outward Z kick)
    if (aZone > 0.5 && aZone < 1.5) {
      swayX *= 0.65;
      swayZ *= 0.35;
    }

    pos.x += swayX * wScale;
    pos.z += swayZ * wScale;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,QM=`
  uniform float uTime;
  uniform float uIntensity;

  varying vec2 vUv;
  varying float vPhase;
  varying float vMask;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.54;
    for (int i = 0; i < 4; i++) {
      v += amp * vnoise(p);
      p = p * 2.06 + vec2(11.7, 6.3);
      amp *= 0.48;
    }
    return v;
  }

  void main() {
    if (vMask < 0.01 || uIntensity < 0.004) discard;

    float k = clamp(uIntensity, 0.0, 1.5);
    float riseSpd = 2.65 + k * 1.45;

    // Domain-warped rising flame noise
    vec2 nUv = vec2(vUv.x * 2.6 + vPhase * 5.7, vUv.y * 2.4 - uTime * riseSpd);
    float warp = fbm(nUv * 0.85 + vec2(0.0, -uTime * 0.9)) - 0.5;
    float n = fbm(nUv + vec2(warp * 1.15, warp * 0.45));

    // Organic flickering teardrop tongue silhouette
    float cx = (vUv.x - 0.5) * 2.0;
    float halfW = mix(0.95, 0.24, pow(max(vUv.y, 0.0001), 0.82));
    float xMask = 1.0 - smoothstep(0.0, halfW, abs(cx + warp * 0.34 * vUv.y));
    float baseFade = smoothstep(0.0, 0.14, vUv.y);
    float topFade = 1.0 - smoothstep(0.68, 1.0, vUv.y);

    float shape = xMask * (1.0 - vUv.y * 0.62) + (n - 0.42) * 0.92;
    float alpha = smoothstep(0.14, 0.56, shape) * baseFade * topFade;

    if (alpha < 0.015) discard;

    // Blackbody fire ramp (rich fiery orange-gold core, white-yellow base, crimson tips)
    float heat = clamp(shape * 1.18 + (1.0 - vUv.y) * 0.42 + k * 0.16, 0.0, 1.35);

    vec3 colCrimson = vec3(0.92, 0.09, 0.01);
    vec3 colOrange  = vec3(1.00, 0.38, 0.02);
    vec3 colGold    = vec3(1.00, 0.80, 0.16);
    vec3 colHotCore = vec3(1.00, 0.97, 0.72);

    vec3 col = mix(colCrimson, colOrange, smoothstep(0.15, 0.55, heat));
    col = mix(col, colGold, smoothstep(0.55, 0.92, heat));
    col = mix(col, colHotCore, smoothstep(0.92, 1.28, heat));

    // Subtle organic shimmer
    float flick = 0.88 + 0.12 * sin(uTime * 15.0 + vPhase * 21.0);
    float intensityVis = smoothstep(0.0, 0.24, k);
    float hdrGain = (1.05 + 0.45 * min(k, 1.4)) * flick;

    float finalAlpha = alpha * 0.62 * intensityVis * vMask;
    gl_FragColor = vec4(col * hdrGain, finalAlpha);
  }
`,eS=`
  attribute float aSeed;
  attribute float aSpeed;
  attribute float aSize;
  attribute float aZone;

  uniform float uTime;
  uniform float uIntensity;
  uniform float uRingMask;
  uniform float uPixelRatio;

  varying float vLife;
  varying float vVis;

  void main() {
    float k = clamp(uIntensity, 0.0, 1.5);
    float spd = aSpeed * (0.72 + 0.52 * k);
    float life = fract(aSeed + uTime * spd);
    vLife = life;
    vVis = smoothstep(0.05, 0.32, k);

    vec3 p = position;
    if (aZone > 0.5) {
      // Lower firebox embers drift gently upward & slightly out of arch opening
      p.y += life * (0.38 + 0.24 * k);
      p.z += life * (0.10 + 0.08 * k);
      p.x += sin(uTime * 4.2 + aSeed * 37.0) * 0.06 * life;
    } else {
      // Upper kiln pit embers spiral upward above brick rim!
      // Push central embers slightly outward to ring when crucible occupies center
      float rad = length(p.xz);
      if (uRingMask > 0.5 && rad < 0.28) {
        vec2 dir = rad > 0.001 ? normalize(p.xz) : vec2(cos(aSeed * 6.283), sin(aSeed * 6.283));
        p.xz = dir * mix(rad, 0.34, uRingMask);
      }
      float lift = (0.72 + 0.68 * k);
      p.y += life * lift;
      float swirlAng = uTime * 2.4 + aSeed * 41.0 + life * 4.5;
      float drift = (0.06 + 0.14 * life) * (0.7 + 0.4 * k);
      p.x += cos(swirlAng) * drift;
      p.z += sin(swirlAng) * drift;
    }

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    float env = sin(life * 3.14159265);
    float pulse = 0.8 + 0.2 * sin(uTime * 19.0 + aSeed * 53.0);
    float ptSize = aSize * env * pulse * (0.75 + 0.35 * k) * uPixelRatio * (240.0 / max(1.0, -mvPos.z));
    gl_PointSize = clamp(ptSize, 0.0, 16.0) * vVis;
    gl_Position = projectionMatrix * mvPos;
  }
`,tS=`
  varying float vLife;
  varying float vVis;

  void main() {
    if (vVis < 0.01) discard;
    vec2 c = gl_PointCoord - 0.5;
    float d2 = dot(c, c);
    if (d2 > 0.25) discard;

    float core = exp(-d2 * 26.0);
    float halo = smoothstep(0.25, 0.0, d2) * 0.55;
    float fade = sin(vLife * 3.14159265);

    vec3 colHot = vec3(1.0, 0.94, 0.58);
    vec3 colMid = vec3(1.0, 0.48, 0.06);
    vec3 colDim = vec3(0.95, 0.16, 0.02);

    vec3 col = mix(colHot, colMid, smoothstep(0.0, 0.55, vLife));
    col = mix(col, colDim, smoothstep(0.55, 1.0, vLife));

    float alpha = (core + halo) * fade * vVis * 0.95;
    gl_FragColor = vec4(col * (1.25 + core * 0.8), alpha);
  }
`;function kf(i=1337){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function nS(){const i=kf(4042),e=[],t=[],n=[],s=[],r=[],o=[],a=4,l=8;function c({x:g,y:M,z:f,width:m,height:y,yaw:v,tiltX:S=0,curve:w=.045,zone:L=0}){const x=e.length/3,b=i(),K=Math.cos(v),E=Math.sin(v);for(let W=0;W<=l;W++){const H=W/l,B=H*y,$=Math.sin(S)*B;for(let Z=0;Z<=a;Z++){const _=Z/a,P=(_-.5)*m,G=(1-4*(_-.5)*(_-.5))*w*(.4+.6*H)+$,N=g+P*K-G*E,Y=M+B,te=f+P*E+G*K;e.push(N,Y,te),t.push(_,H),n.push(b),s.push(L),r.push(M)}}const X=a+1;for(let W=0;W<l;W++)for(let H=0;H<a;H++){const B=x+W*X+H,$=B+1,Z=B+X,_=Z+1;o.push(B,$,_,B,_,Z)}}const h=12;for(let g=0;g<h;g++){const M=g/h*Math.PI*2+(i()-.5)*.16,f=.31+i()*.065,m=Math.cos(M)*f,y=Math.sin(M)*f,v=g%2===0?-M+Math.PI*.5:-M+(g%4===1?.65:-.65);c({x:m,y:1+i()*.035,z:y,width:.25+i()*.09,height:.36+i()*.11,yaw:v,tiltX:-.1,curve:.045,zone:0})}const d=6;for(let g=0;g<d;g++){const M=g/d*Math.PI+(i()-.5)*.14,f=.04+i()*.13;c({x:Math.cos(M*2.1)*f,y:1.02+i()*.025,z:Math.sin(M*2.1)*f,width:.3+i()*.1,height:.42+i()*.14,yaw:M,tiltX:0,curve:.055,zone:2})}const u=[{x:0,y:.14,z:.45,w:.26,h:.38,yaw:0,tilt:.08},{x:0,y:.15,z:.48,w:.24,h:.36,yaw:.55,tilt:.06},{x:0,y:.15,z:.48,w:.24,h:.36,yaw:-.55,tilt:.06},{x:-.11,y:.14,z:.5,w:.2,h:.31,yaw:.28,tilt:.08},{x:.11,y:.14,z:.5,w:.2,h:.31,yaw:-.28,tilt:.08},{x:-.17,y:.14,z:.54,w:.16,h:.24,yaw:.42,tilt:.05},{x:.17,y:.14,z:.54,w:.16,h:.24,yaw:-.42,tilt:.05}];for(let g=0;g<u.length;g++){const M=u[g];c({x:M.x,y:M.y,z:M.z,width:M.w,height:M.h,yaw:M.yaw,tiltX:M.tilt,curve:.035,zone:1})}const p=new yn;return p.setAttribute("position",new Gt(e,3)),p.setAttribute("uv",new Gt(t,2)),p.setAttribute("aPhase",new Gt(n,1)),p.setAttribute("aZone",new Gt(s,1)),p.setAttribute("aBaseY",new Gt(r,1)),p.setIndex(o),p}function iS(){const i=kf(9001),e=38,t=14,n=e+t,s=new Float32Array(n*3),r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n),l=new Float32Array(n);for(let h=0;h<e;h++){const d=i()*Math.PI*2,u=Math.sqrt(i())*.37;s[h*3+0]=Math.cos(d)*u,s[h*3+1]=1.05+i()*.08,s[h*3+2]=Math.sin(d)*u,r[h]=i(),o[h]=.42+i()*.55,a[h]=.065+i()*.085,l[h]=0}for(let h=0;h<t;h++){const d=e+h;s[d*3+0]=(i()-.5)*.34,s[d*3+1]=.18+i()*.12,s[d*3+2]=.44+i()*.16,r[d]=i(),o[d]=.55+i()*.65,a[d]=.055+i()*.065,l[d]=1}const c=new yn;return c.setAttribute("position",new tn(s,3)),c.setAttribute("aSeed",new tn(r,1)),c.setAttribute("aSpeed",new tn(o,1)),c.setAttribute("aSize",new tn(a,1)),c.setAttribute("aZone",new tn(l,1)),c}function so(i={}){const e=new et;e.name="Kiln_Fire_3D";const t=Math.max(0,i.intensity??0),n=i.ringMode?1:0,s=i.upperScale??1,r=i.lowerScale??1,o=nS(),a={uTime:{value:0},uIntensity:{value:t},uRingMask:{value:n},uUpperScale:{value:s},uLowerScale:{value:r}},l=new Ji({vertexShader:jM,fragmentShader:QM,uniforms:a,transparent:!0,depthWrite:!1,depthTest:!0,side:Gn,blending:or}),c=new Ct(o,l);c.frustumCulled=!1,c.renderOrder=4,e.add(c);const h=iS(),d={uTime:{value:0},uIntensity:{value:t},uRingMask:{value:n},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,Uf)}},u=new Ji({vertexShader:eS,fragmentShader:tS,uniforms:d,transparent:!0,depthWrite:!1,depthTest:!0,blending:or}),p=new hf(h,u);p.frustumCulled=!1,p.renderOrder=5,e.add(p);let g=t,M=n;e.visible=g>.004;function f(S){g=Math.max(0,Number.isFinite(S)?S:0),a.uIntensity.value=g,d.uIntensity.value=g,e.visible=g>.004}function m(S,w=!1){M=S?1:0,w&&(a.uRingMask.value=M,d.uRingMask.value=M)}function y(S){if(g<=.004)return;const w=Math.min(S||.016,.05),L=1+Math.min(g,1.5)*.25;a.uTime.value+=w*L,d.uTime.value+=w*L;const x=a.uRingMask.value;if(Math.abs(M-x)>.002){const b=x+(M-x)*Math.min(1,w*8);a.uRingMask.value=b,d.uRingMask.value=b}}function v(){o.dispose(),l.dispose(),h.dispose(),u.dispose()}return{group:e,get intensity(){return g},setIntensity:f,setRingMode:m,update:y,dispose:v}}function sS(i,e,t={}){const n=e!=="chuong",s=e==="cong"?.435:.395,r=si(i,.88),o=new On,a=Kn(o,r,n?.18:.52,!0),l=new Ht(32,it/st,.1,30);n?(l.position.set(0,3.16,4.46),l.lookAt(0,.16,0),l.setViewOffset(it,st,-220,-40,it,st)):(l.position.set(0,1.52,3.65),l.lookAt(0,.5,0),l.setViewOffset(it,st,-195,-24,it,st)),l.updateMatrixWorld();const c=new gr(10,10),h=new pf({opacity:.48}),d=new Ct(c,h);d.rotation.x=-Math.PI/2,d.position.y=-.002,d.receiveShadow=!0,o.add(d);const u=new et,p=n?.42:.29,g=new ba(p-.032,p,40),M=new Qn({color:16766282,transparent:!0,opacity:.82,side:Gn,depthWrite:!1}),f=new Ct(g,M);f.rotation.x=-Math.PI/2,u.add(f),u.position.set(n?.06:.04,n?.18:.02,0),o.add(u);const m=new et;o.add(m);const y={disposed:!1,ready:!1,phase:"loading",t:0,parts:{},dragging:null,dragStartStageX:0,dragStartClose:0,thaoPos:new F,thaoTarget:new F,thaoLift:0,thaoLiftTarget:0,thaoScale:1,thaoScaleTarget:1,closeT:0,closeTarget:0,clampAnim:0,showcaseYaw:0},v={topX:-1.26,topZ:.06,botX:.06,botZ:0,thaoX:1.26,thaoY:-.08,thaoZ:.08},S={leftX:-.74,leftZ:.06,leftRotY:-1.18,rightX:.16,rightRotY:1.02,thaoX:.94,thaoY:0,thaoZ:.06},w=.48,L=.88,x=.68,b=.84,K=new yi,E=n?new $t(new F(0,1,0),-.62):new $t(new F(0,0,1),-x),X=new F,W=new Ke,H=new F;function B(G,N,Y=X){return W.set(G/it*2-1,-(N/st)*2+1),K.setFromCamera(W,l),K.ray.intersectPlane(E,Y)}function $(G){const N=B(G.x,G.y);N&&(n?y.thaoTarget.set(j.clamp(N.x,-1.55,1.55),0,j.clamp(N.z,-.3,.95)):y.thaoTarget.set(j.clamp(N.x,-1.35,1.45),j.clamp(N.y-.34,.04,.85),x))}function Z(G){return G==="thao"?(H.copy(y.thaoPos),H.y+=y.thaoLift+(n?.19:.4)*y.thaoScale):G==="target"?n?H.set(v.botX,.22,v.botZ):H.set(.06,.42,0):G==="lid"?n?H.set(v.topX,.28,v.topZ):H.set(S.leftX,.52,S.leftZ):G==="closed"&&H.set(0,n?.28:.55,0),Se(H,l)}function _(){if(n){H.set(v.topX+.02,.42,v.topZ);const te=Se(H,l);H.set((v.topX+v.botX)*.5+.02,1.4,.1);const z=Se(H,l);H.set(v.botX-.02,.36,v.botZ);const U=Se(H,l);return{from:te,ctrl:z,to:U}}H.set(S.leftX,.72,S.leftZ+.08);const G=Se(H,l);H.set((S.leftX+.06)*.5,1.44,.26);const N=Se(H,l);H.set(.04,.68,.08);const Y=Se(H,l);return{from:G,ctrl:N,to:Y}}function P(){if(y.ready){if(n){const{Mold_Bottom:G,Mold_Top:N,Thao:Y,Clamps_Funnel:te}=y.parts,z=Et(y.closeT),U=v.botX*(1-z);G.position.set(U,0,0),G.rotation.set(0,0,0),y.phase==="place_thao"||y.phase==="close_mold"&&y.closeT<.08?(Y.position.set(y.thaoPos.x,y.thaoPos.y+y.thaoLift,y.thaoPos.z),Y.scale.setScalar(y.thaoScale),Y.rotation.set(0,0,0)):(Y.position.set(U,0,0),Y.scale.setScalar(1),Y.rotation.set(0,0,0));const R=Et(Math.min(1,y.closeT/.85)),D=Et(Math.max(0,(y.closeT-.78)/.22)),I=Math.PI*(1-R),O=s*.5*(1-Math.cos(I)),ie=Math.sin(Math.PI*R)*.34+(1-D)*.12*R,Q=v.topX*(1-R)+U*R,ne=v.topZ*(1-R)+Math.sin(Math.PI*R)*.1;if(N.position.set(Q,O+ie,ne),N.rotation.set(0,0,I),te){const oe=y.phase==="clamping"||y.phase==="done";if(te.visible=oe,oe){const he=Et(y.clampAnim);te.position.set(0,(1-he)*.55,0),te.scale.setScalar(.88+.12*he)}}}else{const{Mold_Half_A:G,Mold_Half_B:N,Thao:Y,Clamps_Funnel:te}=y.parts,z=Et(y.closeT),U=y.phase==="place_thao"?S.rightRotY:.58,R=y.phase==="place_thao"?S.rightX:.12,D=U*(1-z),I=R*(1-z);N.position.set(I,0,0),N.rotation.set(0,D,0),y.phase==="place_thao"||y.phase==="close_mold"&&y.closeT<.08?(Y.position.set(y.thaoPos.x,y.thaoPos.y+y.thaoLift,y.thaoPos.z),Y.scale.setScalar(y.thaoScale)):(Y.position.set(0,0,0),Y.scale.setScalar(1));const O=S.leftRotY*(1-z),ie=S.leftX*(1-z),Q=S.leftZ*(1-z)+Math.sin(Math.PI*z)*.24,ne=Math.sin(Math.PI*z)*.08;if(G.position.set(ie,ne,Q),G.rotation.set(0,O,0),te){const oe=y.phase==="clamping"||y.phase==="done";if(te.visible=oe,oe){const he=Et(y.clampAnim);te.position.set(0,(1-he)*.65,0),te.scale.setScalar(.92+.08*he)}}}m.rotation.y=y.showcaseYaw}}function T(){y.phase==="close_mold"&&(y.phase="clamping",y.dragging=null,y.closeTarget=1,y.closeT=1,y.clampAnim=0,P(),t.onClosed&&t.onClosed(Z("closed")))}return Pt(`./models/mold_${e}.glb`).then(G=>{y.disposed||(Lt(G),m.add(G),G.traverse(N=>{(N.name==="Mold_Bottom"||N.name==="Mold_Top"||N.name==="Mold_Half_A"||N.name==="Mold_Half_B"||N.name==="Thao"||N.name==="Clamps_Funnel")&&(y.parts[N.name]=N)}),y.parts.Clamps_Funnel&&(y.parts.Clamps_Funnel.visible=!1),n?(y.thaoPos.set(v.thaoX,v.thaoY,v.thaoZ),y.thaoTarget.copy(y.thaoPos)):(y.thaoPos.set(S.thaoX,S.thaoY,S.thaoZ),y.thaoTarget.copy(y.thaoPos)),y.ready=!0,y.phase="place_thao",P(),r.render(o,l),t.onReady&&t.onReady({thaoScreen:Z("thao"),targetScreen:Z("target"),lidScreen:Z("lid"),closeArc:_()}))}).catch(G=>{console.error("Failed to load 3D mold model:",G)}),{get phase(){return y.phase},get closeProgress(){return y.closeT},getAnchorStagePos:Z,getCloseArc:_,setCloseTarget(G,N=!1){y.phase==="close_mold"&&(y.closeTarget=Math.max(0,Math.min(1,G)),t.onCloseProgress&&t.onCloseProgress(y.closeTarget),N&&y.closeTarget>=.88&&T())},down(G){if(!y.ready)return!1;if(y.phase==="place_thao"){const N=Z("thao");if(Math.hypot(G.x-N.x,G.y-N.y)<165)return y.dragging="thao",y.thaoLiftTarget=n?w:0,y.thaoScaleTarget=n?L:b,$(G),t.onGrab&&t.onGrab("thao"),!0}else if(y.phase==="close_mold"){const N=n?y.parts.Mold_Top:y.parts.Mold_Half_A;if(!N)return!1;H.copy(N.position),H.y+=n?.22:.5;const Y=Se(H,l);if(Math.hypot(G.x-Y.x,G.y-Y.y)<230)return y.dragging="lid",y.dragStartStageX=G.x,y.dragStartClose=y.closeTarget,t.onGrab&&t.onGrab("lid"),!0}return!1},move(G){if(!(!y.ready||!y.dragging)){if(y.dragging==="thao")$(G);else if(y.dragging==="lid"){const N=n?410:320,Y=Math.max(0,Math.min(1,y.dragStartClose+(G.x-y.dragStartStageX)/N));y.closeTarget=Y,t.onCloseProgress&&t.onCloseProgress(Y)}}},up(G){if(!(!y.ready||!y.dragging))if(y.dragging==="thao"){y.dragging=null,y.thaoLiftTarget=0,y.thaoScaleTarget=1;const N=Z("target"),Y=Z("thao"),te=Math.hypot(Y.x-N.x,Y.y-N.y),z=G?Math.hypot(G.x-N.x,G.y-N.y):1/0;Math.min(te,z)<220?(y.phase="close_mold",y.thaoTarget.set(n?v.botX:0,0,0),u.visible=!1,t.onThaoPlaced&&t.onThaoPlaced({targetScreen:Z("target"),lidScreen:Z("lid"),closeArc:_()})):n?y.thaoTarget.set(v.thaoX,v.thaoY,v.thaoZ):y.thaoTarget.set(S.thaoX,S.thaoY,S.thaoZ)}else y.dragging==="lid"&&(y.dragging=null,y.closeTarget>=.78&&T())},tick(G){if(y.disposed||!y.ready)return;if(y.t+=G,u.visible){const te=.94+.08*Math.sin(y.t*4.5);u.scale.set(te,1,te),M.opacity=.55+.32*Math.sin(y.t*4.5)}const N=1-Math.exp(-G*18);y.thaoPos.lerp(y.thaoTarget,N),y.thaoLift+=(y.thaoLiftTarget-y.thaoLift)*N,y.thaoScale+=(y.thaoScaleTarget-y.thaoScale)*N;const Y=1-Math.exp(-G*15);y.closeT+=(y.closeTarget-y.closeT)*Y,y.phase==="clamping"?(y.clampAnim=Math.min(1,y.clampAnim+G*2.1),y.showcaseYaw=Math.sin(y.clampAnim*Math.PI*.5)*.28,y.clampAnim>=1&&(y.phase="done",t.onClamped&&t.onClamped())):y.phase==="done"&&(y.showcaseYaw+=G*.22),P(),r.render(o,l)},destroy(){y.disposed=!0,a(),Tt(o),Fn(r,i)}}}function rS(i,e){const t=i.clientWidth||850,n=i.clientHeight||440;i.querySelectorAll(".inspect-3d-badge, .inspect-3d-actions").forEach(b=>b.remove());const s=JM(i,t,n,1.24),r=document.createElement("div");r.className="inspect-3d-badge",r.textContent="3D 360° · Kéo xoay mọi góc · Cuộn chuột phóng to",i.appendChild(r);const o=document.createElement("div");o.className="inspect-3d-actions",o.innerHTML='<button type="button" class="inspect-3d-btn" data-act="auto">⏸ Dừng xoay</button><button type="button" class="inspect-3d-btn" data-act="reset">↺ Góc chuẩn</button>',i.appendChild(o);const a=new On,l=Kn(a,s,.5),c=new Xn(16768921,3.2,8);c.position.set(1.8,1.8,2.2),a.add(c);const h=new Ht(34,t/n,.1,20),d=e==="chuong"?new F(.42,.72,2.18):new F(.62,.6,2.02),u=new F(0,.5,0);h.position.copy(d);const p=new LM(h,s.domElement);p.target.copy(u),p.enableDamping=!0,p.dampingFactor=.08,p.enablePan=!1,p.minDistance=1.25,p.maxDistance=3.4,p.autoRotate=!0,p.autoRotateSpeed=1.65,p.update();const g=new Sa(.62,40),M=new Qn({color:0,transparent:!0,opacity:.32}),f=new Ct(g,M);f.rotation.x=-Math.PI/2,f.position.y=-.02,a.add(f);let m=!1,y=0,v=!0;const S=o.querySelector('[data-act="auto"]'),w=o.querySelector('[data-act="reset"]'),L=()=>{S.textContent=p.autoRotate?"⏸ Dừng xoay":"▶ Tự xoay"};p.addEventListener("start",()=>{p.autoRotate=!1,v=!0,L()}),p.addEventListener("change",()=>{v=!0}),S.addEventListener("click",b=>{b.stopPropagation(),p.autoRotate=!p.autoRotate,v=!0,L()}),w.addEventListener("click",b=>{b.stopPropagation(),h.position.copy(d),p.target.copy(u),p.update(),v=!0}),Pt(`./models/bronze_${e}.glb`).then(b=>{m||(Lt(b),b.traverse(K=>{if(K.isMesh&&K.material){const E=Array.isArray(K.material)?K.material:[K.material];for(let X=0;X<E.length;X++)"envMapIntensity"in E[X]&&(E[X].envMapIntensity=1.45)}}),a.add(b),v=!0)}).catch(b=>{console.error("Failed to load 3D bronze model:",b)});function x(){if(m)return;y=requestAnimationFrame(x),(p.update()||p.autoRotate||v)&&(s.render(a,h),v=!1)}return x(),{destroy(){m=!0,cancelAnimationFrame(y),p.dispose(),l(),Tt(a),Fn(s,i),r.remove(),o.remove()}}}const sd=new Ke,Bt=new F,zf=new F,_l=new ii,rd=new F;function ea(i,e,t,n){sd.set(i/it*2-1,-(e/st)*2+1),n.setFromCamera(sd,t)}function Ti(i,e){let t=i.getObjectByName(e);return t||(i.traverse(n=>{!t&&n.name&&n.name.startsWith(e)&&(t=n)}),t)}function oS(i,e,t,n,s,r){const o=s-t,a=r-n,l=o*o+a*a;if(l<1e-4)return Math.hypot(i-t,e-n);const c=Math.max(0,Math.min(1,((i-t)*o+(e-n)*a)/l));return Math.hypot(i-(t+c*o),e-(n+c*a))}function aS(i,e,t={}){const n=e!=="chuong",s=si(i,.92),r=new On,o=Kn(r,s,.52,!0);r.add(xi(0,.46));const a=new Ht(32,it/st,.1,30);a.position.set(0,1.52,3.65),a.lookAt(0,.5,0),a.setViewOffset(it,st,-195,-30,it,st),a.updateMatrixWorld(!0);const l=new et;r.add(l);const c=new et;c.position.set(.46,0,-.02),l.add(c);const h=new F(-.76,0,.24),d=new F(.46,n?.54:.52,-.02),u=Se(Bt.copy(h).setY(h.y+.22),a),p=Se(Bt.copy(h).setY(h.y+.28),a),g=Se(d,a),M=Se(Bt.copy(d).add(zf.set(.62,.48,0)),a),f=new yi,m=a.position.z,y=.45,v=.88,S=.92,w=(m-v)/(m-y),L=(m-S)/(m-y),x=new $t(new F(0,0,1),-v),b=new F(.1,.55,v),K=[new F(0,-.22,.25),new F(-.18,.04,.24),new F(.16,.14,.24),new F(0,.3,.16)],E={disposed:!1,ready:!1,mode:"none",t:0,scoops:0,pats:0,hasScoop:!1,pointer:{x:1e3,y:540},pointerDirty:!1,parts:{},clayLayers:[],scoopAnim:0,throwAnim:0,throwStart:new F,throwEnd:new F,patAnim:0,patSide:0,squashPulse:0,compactLevel:0,splitMold:null,splitT:0,splitShown:!1};Promise.all([Pt(`./models/wax_clay_${e}.glb`),Pt(`./models/mold_${e}.glb`).catch(()=>null)]).then(([P,T])=>{var I;if(E.disposed){P&&Tt(P),T&&Tt(T);return}Lt(P);const G=Ti(P,"Wax_Model"),N=Ti(P,"Clay_Basin"),Y=Ti(P,"Wood_Spoon"),te=Ti(P,"Clay_Blob"),z=Ti(P,"Wood_Paddle");G&&(G.position.set(0,0,0),c.add(G));for(let O=1;O<=4;O++){const ie=Ti(P,`Clay_${O}`),Q=P.getObjectByName(`Clay_${O}_Husks`);ie&&(ie.position.set(0,0,0),ie.visible=!1,c.add(ie)),Q&&(Q.position.set(0,0,0),Q.visible=!1,c.add(Q)),E.clayLayers.push({clay:ie,husks:Q,active:!1,popT:0})}N&&(N.position.copy(h),N.scale.setScalar(1.08),l.add(N));const U=new et;Y&&(Y.position.set(0,0,0),Y.scale.setScalar(1.22),U.add(Y));let R=null;te&&(R=te.clone(!0),R.position.set(0,.045,0),R.scale.setScalar(.88),R.visible=!1,U.add(R),te.visible=!1,te.scale.setScalar(1),l.add(te)),U.visible=E.mode==="spoon",U.position.set(-.2,.65,v),U.scale.setScalar(w),l.add(U);const D=new et;if(z&&(z.position.set(0,0,0),z.rotation.set(Math.PI*.4,0,0),z.scale.setScalar(1.22),D.add(z)),D.visible=E.mode==="paddle",D.position.set(1.15,.56,S),D.scale.setScalar(L),l.add(D),E.parts={wax:G,basin:N,spoonRig:U,spoonBlob:R,flyBlob:te,paddleRig:D},T){Lt(T),T.traverse(Q=>{if(Q.isMesh&&Q.material){const ne=Array.isArray(Q.material)?Q.material:[Q.material];for(let oe=0;oe<ne.length;oe++)ne[oe].color.setRGB(.46,.32,.21),ne[oe].roughness=.86}});const O=T.getObjectByName("Thao"),ie=T.getObjectByName("Clamps_Funnel");O&&(O.visible=!1),ie&&(ie.visible=!1),T.visible=!1,l.add(T),E.splitMold=T}E.ready=!0,(I=t.onReady)==null||I.call(t,{basinScreen:{x:p.x,y:p.y},modelScreen:{x:g.x,y:g.y},ringScreen:{x:M.x,y:M.y}})}).catch(P=>console.error("[workbench3d] mountWaxClay3D load failed:",P));function X(P){E.mode=P,E.ready&&(E.parts.spoonRig&&(E.parts.spoonRig.visible=P==="spoon"),E.parts.paddleRig&&(E.parts.paddleRig.visible=P==="paddle"))}function W(P,T){ea(P,T,a,f),f.ray.intersectPlane(x,b),b.x=j.clamp(b.x,-1.48,1.48),b.y=j.clamp(b.y,.14,1.34),E.pointerDirty=!1}function H(P){var N,Y,te;if(!E.ready||E.disposed)return;E.pointer.x=P.x,E.pointer.y=P.y,W(P.x,P.y);const T=Math.hypot(P.x-u.x,P.y-u.y),G=Math.hypot(P.x-g.x,P.y-g.y);if(E.mode==="spoon"&&E.scoops<4){if(!E.hasScoop&&T<195){E.hasScoop=!0,E.scoopAnim=1,E.parts.spoonBlob&&(E.parts.spoonBlob.visible=!0),(N=t.onScoop)==null||N.call(t,{x:u.x,y:u.y},{x:g.x,y:g.y});return}if(E.hasScoop&&G<235){E.hasScoop=!1,E.scoops+=1,E.parts.spoonBlob&&(E.parts.spoonBlob.visible=!1),E.throwStart.copy(E.parts.spoonRig.position),E.throwEnd.copy(d).add(K[Math.min(3,E.scoops-1)]),E.throwAnim=1,E.parts.flyBlob&&(E.parts.flyBlob.visible=!0);const z=E.scoops-1;if(z===3){for(let R=0;R<3;R++){const D=E.clayLayers[R];D!=null&&D.clay&&(D.clay.visible=!1),D!=null&&D.husks&&(D.husks.visible=!1)}E.parts.wax&&(E.parts.wax.visible=!1)}else if(z>0){const R=E.clayLayers[z-1];R!=null&&R.clay&&(R.clay.visible=!1),R!=null&&R.husks&&(R.husks.visible=!1)}const U=E.clayLayers[z];U&&(U.active=!0,U.popT=.001,U.clay&&(U.clay.visible=!0),U.husks&&(U.husks.visible=!0)),E.squashPulse=1,(Y=t.onApplyClay)==null||Y.call(t,E.scoops,{x:g.x,y:g.y},{x:u.x,y:u.y});return}}else E.mode==="paddle"&&E.pats<3&&G<250&&E.patAnim<=.08&&(E.patSide=E.pats%3,E.pats+=1,E.patAnim=1,E.squashPulse=1.15,E.compactLevel=E.pats/3,(te=t.onPat)==null||te.call(t,E.pats,{x:P.x,y:P.y},{x:g.x,y:g.y}))}function B(P){!E.ready||E.disposed||(E.pointer.x=P.x,E.pointer.y=P.y,E.pointerDirty=!0)}function $(){E.mode="split",E.splitShown=!0,E.splitT=0,E.parts.spoonRig&&(E.parts.spoonRig.visible=!1),E.parts.paddleRig&&(E.parts.paddleRig.visible=!1),E.parts.flyBlob&&(E.parts.flyBlob.visible=!1),E.parts.basin&&(E.parts.basin.visible=!1),c.visible=!1,E.splitMold&&(E.splitMold.visible=!0)}function Z(P){var G;if(E.disposed)return;const T=Math.min(P,.05);if(E.t+=T,E.ready){E.pointerDirty&&W(E.pointer.x,E.pointer.y),E.squashPulse>0&&(E.squashPulse=Math.max(0,E.squashPulse-T*3.8));const N=Math.sin(E.squashPulse*Math.PI*2.5)*E.squashPulse*.085,Y=1-E.compactLevel*.045;c.scale.set(Y*(1+N),Y*(1-N*.85),Y*(1+N)),c.rotation.y=Math.sin(E.t*1.1)*.06;for(let D=0;D<E.clayLayers.length;D++){const I=E.clayLayers[D];if(I.active&&I.popT<1){I.popT=Math.min(1,I.popT+T*3.6);const O=Et(I.popT),ie=1+Math.sin(I.popT*Math.PI)*.09,Q=(.62+.38*O)*ie;I.clay&&I.clay.scale.set(Q,Q,Q),I.husks&&I.husks.scale.set(Q,Q,Q)}}const te=(G=E.clayLayers[3])==null?void 0:G.clay;if(te&&te.material&&E.compactLevel>0){const D=Array.isArray(te.material)?te.material:[te.material],I=j.lerp(.76,.56,E.compactLevel);for(let O=0;O<D.length;O++)D[O].roughness=I}const{spoonRig:z,flyBlob:U,paddleRig:R}=E.parts;if(z&&E.mode==="spoon"){z.visible=!0;const D=Math.min(1,T*16);if(E.scoopAnim>0){E.scoopAnim=Math.max(0,E.scoopAnim-T*3.2);const I=Math.sin(E.scoopAnim*Math.PI);Bt.set(h.x+.05,h.y+.3-I*.1,h.z+.14),z.position.lerp(Bt,Math.min(1,T*18)),z.scale.setScalar(j.lerp(z.scale.x,1,D)),z.rotation.set(.28+I*.42,-.35,-.18+I*.55)}else if(E.throwAnim>0){const I=Math.sin(E.throwAnim*Math.PI);Bt.set(d.x+.28,d.y+.24,d.z+.42),z.position.lerp(Bt,Math.min(1,T*16)),z.scale.setScalar(j.lerp(z.scale.x,1,D)),z.rotation.set(.32+I*.45,-.25,.35+I*.85)}else Bt.set(b.x+.06,b.y-.02,v),z.position.lerp(Bt,Math.min(1,T*16)),z.scale.setScalar(j.lerp(z.scale.x,w,D)),z.rotation.x=j.lerp(z.rotation.x,.32,T*10),z.rotation.y=j.lerp(z.rotation.y,-.32,T*10),z.rotation.z=j.lerp(z.rotation.z,E.hasScoop?.08:-.12,T*10)}if(U&&E.throwAnim>0){E.throwAnim=Math.max(0,E.throwAnim-T*3.6);const D=1-E.throwAnim;U.position.lerpVectors(E.throwStart,E.throwEnd,D),U.position.y+=Math.sin(D*Math.PI)*.28,U.rotation.x+=T*9,U.rotation.z+=T*7;const I=D>.82?1+(D-.82)*3.2:1;U.scale.set(I,1/I,I),E.throwAnim<=0&&(U.visible=!1)}if(R&&E.mode==="paddle"){R.visible=!0;const D=Math.min(1,T*16);if(E.patAnim>0){E.patAnim=Math.max(0,E.patAnim-T*2.9);const I=1-E.patAnim;let O=0;if(I<.32)O=-Math.sin(I/.32*Math.PI*.5)*.65;else if(I<.58){const ie=(I-.32)/.26;O=-.65+Et(ie)*1.65}else{const ie=(I-.58)/.42;O=1-Et(ie)*1}E.patSide===0?(Bt.set(d.x+.64-O*.28,d.y+.04,.3),R.rotation.set(.18,.25,Math.PI*.52+O*.48)):E.patSide===1?(Bt.set(d.x-.64+O*.28,d.y+.06,.3),R.rotation.set(.18,-.25,-Math.PI*.52-O*.48)):(Bt.set(d.x+.34-O*.14,d.y+.62-O*.22,.28),R.rotation.set(.32,.15,Math.PI*.92+O*.38)),R.position.lerp(Bt,Math.min(1,T*24)),R.scale.setScalar(j.lerp(R.scale.x,1,D))}else Bt.set(b.x+.14,b.y,S),R.position.lerp(Bt,Math.min(1,T*14)),R.scale.setScalar(j.lerp(R.scale.x,L,D)),R.rotation.x=j.lerp(R.rotation.x,.25,T*8),R.rotation.y=j.lerp(R.rotation.y,.22,T*8),R.rotation.z=j.lerp(R.rotation.z,Math.PI*.62+Math.sin(E.t*3.2)*.06,T*8)}if(E.splitShown&&E.splitMold){E.splitT=Math.min(1,E.splitT+T*1.15);const D=Et(E.splitT);if(n){const I=E.splitMold.getObjectByName("Mold_Bottom"),O=E.splitMold.getObjectByName("Mold_Top"),ie=e==="cong"?.435:.395,Q=.86;if(I&&(I.scale.setScalar(Q),I.position.set(.62*D,0,0),I.rotation.set(.32*D,0,0)),O){const ne=Math.PI*D;O.scale.setScalar(Q),O.position.set(-.68*D,ie*Q*.5*(1-Math.cos(ne))+Math.sin(Math.PI*D)*.25,0),O.rotation.set(.32*D,0,ne)}}else{const I=E.splitMold.getObjectByName("Mold_Half_A"),O=E.splitMold.getObjectByName("Mold_Half_B");I&&(I.position.set(-.56*D,0,.05*D),I.rotation.set(0,-1.12*D,0)),O&&(O.position.set(.52*D,0,.05*D),O.rotation.set(0,1.02*D,0))}}}s.render(r,a)}function _(){E.disposed=!0,o(),Tt(r),Fn(s,i)}return{setMode:X,down:H,move:B,tick:Z,showSplitRawMold:$,destroy:_}}function lS(i,e,t={}){const n=e!=="chuong",s=si(i,.9),r=new On,o=Kn(r,s,.42,!0);r.add(xi(0,.46));const a=new Ht(32,it/st,.1,30);n?(a.position.set(0,2.95,4.45),a.lookAt(0,.16,0),a.setViewOffset(it,st,-210,-40,it,st)):(a.position.set(0,1.5,3.68),a.lookAt(0,.48,0),a.setViewOffset(it,st,-190,-24,it,st)),a.updateMatrixWorld(!0);const l=new et;r.add(l);const c=n?.8:1,h=n?.82:1,d=n?.9:1.18,u=n?new F(1.08,0,.08):new F(.84,0,.16),p=new et;p.position.copy(u),l.add(p);const g=Se(Bt.copy(u).setY(u.y+(n?.22:.3)),a),M=Se(Bt.copy(u).setY(u.y+(n?.24:.32)),a),f=Se(Bt.copy(u).add(zf.set(n?.36:.45,n?.62:.72,0)),a),m={disposed:!1,ready:!1,done:!1,t:0,acc:0,need:1750,progress:0,down:!1,last:null,squashY:1,squashVel:0,leanX:0,leanZ:0,spinY:0,lump:null,thao:null};Promise.all([Pt(`./models/mold_${e}.glb`),Pt("./models/knead_clay.glb")]).then(([x,b])=>{var X,W;if(m.disposed){x&&Tt(x),b&&Tt(b);return}Lt(x),Lt(b);const K=x.getObjectByName("Thao"),E=x.getObjectByName("Clamps_Funnel");if(E&&(E.visible=!1),K&&((X=K.parent)==null||X.remove(K),K.position.set(0,n?-.05*h:0,0),K.scale.setScalar(.001),K.visible=!1,p.add(K),m.thao=K),x.traverse(H=>{if(H.isMesh&&H.material){const B=Array.isArray(H.material)?H.material:[H.material];for(let $=0;$<B.length;$++)B[$].color.setRGB(.32,.3,.25),B[$].roughness=.92}}),n){const H=x.getObjectByName("Mold_Bottom"),B=x.getObjectByName("Mold_Top"),$=e==="cong"?.435:.395;B&&(B.scale.setScalar(c),B.position.set(-1.26,$*c,.04),B.rotation.set(0,0,Math.PI)),H&&(H.scale.setScalar(c),H.position.set(-.1,0,.04),H.rotation.set(0,0,0))}else{const H=x.getObjectByName("Mold_Half_A"),B=x.getObjectByName("Mold_Half_B");H&&(H.position.set(-.88,0,.05),H.rotation.set(0,-1.08,0)),B&&(B.position.set(-.06,0,.02),B.rotation.set(0,.98,0))}l.add(x),b.position.set(0,0,0),b.scale.setScalar(d),p.add(b),m.lump=b,m.ready=!0,(W=t.onReady)==null||W.call(t,{kneadScreen:{x:M.x,y:M.y},ringScreen:{x:f.x,y:f.y}})}).catch(x=>console.error("[workbench3d] mountKnead3D load failed:",x));function y(x){!m.ready||m.done||(m.down=!0,m.last={x:x.x,y:x.y},Math.hypot(x.x-g.x,x.y-g.y)<220&&(m.squashY=.76))}function v(x){var b,K;if(!(!m.ready||!m.down||!m.last||m.done)){if(Math.hypot(x.x-g.x,x.y-g.y)<235){const E=x.x-m.last.x,X=x.y-m.last.y,W=Math.min(Math.hypot(E,X),62);W>1.5&&(m.acc+=W,m.progress=Math.min(1,m.acc/m.need),m.squashY=Math.max(.68,.86-Math.min(.18,W*.005)),m.leanX=j.clamp(m.leanX+E*.0045,-.34,.34),m.leanZ=j.clamp(m.leanZ+X*.0045,-.28,.28),m.spinY+=E*.012,(b=t.onProgress)==null||b.call(t,m.progress,x),m.progress>=1&&(m.done=!0,m.down=!1,(K=t.onComplete)==null||K.call(t,{x:g.x,y:g.y})))}m.last.x=x.x,m.last.y=x.y}}function S(){m.down=!1,m.last=null}function w(x){if(m.disposed)return;const b=Math.min(x,.05);if(m.t+=b,m.ready){const X=(1-m.squashY)*44-m.squashVel*8.5;m.squashVel+=X*b,m.squashY=j.clamp(m.squashY+m.squashVel*b,.65,1.24),m.leanX=j.lerp(m.leanX,0,Math.min(1,b*6.5)),m.leanZ=j.lerp(m.leanZ,0,Math.min(1,b*6.5));const W=Et(m.progress),H=1/Math.sqrt(Math.max(.55,m.squashY));if(m.lump){const B=Math.max(0,1-W*1.15);if(m.lump.visible=B>.02,m.lump.visible){const $=d*(.28+.72*B);m.lump.scale.set($*H,$*m.squashY,$*H),m.lump.rotation.set(m.leanZ,m.spinY,-m.leanX)}}if(m.thao){const B=Et(Math.max(0,(m.progress-.12)/.88));if(m.thao.visible=B>.02,m.thao.visible){const $=h*(.2+.8*B),Z=j.lerp(m.squashY,1,B*.65),_=1/Math.sqrt(Math.max(.6,Z));m.thao.scale.set($*_,$*Z,$*_),m.done&&(m.spinY+=b*.65),m.thao.rotation.set(m.leanZ*.45,m.spinY,-m.leanX*.45)}}}s.render(r,a)}function L(){m.disposed=!0,o(),Tt(r),Fn(s,i)}return{down:y,move:v,up:S,tick:w,destroy:L}}const cS=256,Ho=.82,od=.85,ad=.5;function hS(i){let e=i>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function uS(i,e,t){const n=hS(t);i.save(),i.globalCompositeOperation="source-over",i.clearRect(0,0,e,e),i.fillStyle="rgba(218, 200, 174, 0.56)",i.fillRect(0,0,e,e);for(let s=0;s<20;s++){const r=n()*e,o=n()*e,a=(.1+n()*.16)*e,l=s%3!==0,c=i.createRadialGradient(r,o,a*.1,r,o,a);l?(c.addColorStop(0,"rgba(236, 224, 202, 0.34)"),c.addColorStop(1,"rgba(236, 224, 202, 0)")):(c.addColorStop(0,"rgba(136, 108, 84, 0.28)"),c.addColorStop(1,"rgba(136, 108, 84, 0)")),i.fillStyle=c;for(let h=-1;h<=1;h++){const d=r+h*e;if(!(d+a<0||d-a>e))for(let u=-1;u<=1;u++){const p=o+u*e;p+a<0||p-a>e||(i.beginPath(),i.arc(d,p,a,0,Math.PI*2),i.fill())}}}for(let s=0;s<260;s++){const r=n()*e,o=n()*e,a=.8+n()*2.1;if(n()<.58){const l=.36+n()*.34;i.fillStyle=`rgba(244, 234, 214, ${l.toFixed(2)})`}else{const l=.24+n()*.26;i.fillStyle=`rgba(88, 56, 36, ${l.toFixed(2)})`}i.beginPath(),i.arc(r,o,a,0,Math.PI*2),i.fill()}i.restore()}function ld(i,e,t,n,s,r,o){const a=(t%1+1)%1,l=(n%1+1)%1,c=a*e,h=l*e,d=[0];c<s&&d.push(e),c>e-s&&d.push(-e);const u=[0];h<s&&u.push(e),h>e-s&&u.push(-e),i.save(),r==="erase"?i.globalCompositeOperation="destination-out":i.globalCompositeOperation="source-over";for(let p=0;p<d.length;p++)for(let g=0;g<u.length;g++){const M=c+d[p],f=h+u[g],m=i.createRadialGradient(M,f,s*.14,M,f,s);r==="erase"?(m.addColorStop(0,`rgba(0, 0, 0, ${o})`),m.addColorStop(.58,`rgba(0, 0, 0, ${(o*.72).toFixed(3)})`),m.addColorStop(1,"rgba(0, 0, 0, 0)")):(m.addColorStop(0,`rgba(190, 183, 171, ${o})`),m.addColorStop(.6,`rgba(182, 175, 163, ${(o*.74).toFixed(3)})`),m.addColorStop(1,"rgba(182, 175, 163, 0)")),i.fillStyle=m,i.beginPath(),i.arc(M,f,s,0,Math.PI*2),i.fill()}i.restore()}function dS(i,e,t={}){const n=e!=="chuong",s=si(i,.92),r=new On,o=Kn(r,s,.42,!0);r.add(xi(0,.46));const a=new Ht(32,it/st,.1,30);n?(a.position.set(0,2.68,4.08),a.lookAt(0,.2,0),a.setViewOffset(it,st,-195,-36,it,st)):(a.position.set(0,1.48,3.55),a.lookAt(0,.48,0),a.setViewOffset(it,st,-195,-26,it,st)),a.updateMatrixWorld(!0);const l=new et;r.add(l);const c=new yi,h=.78,d=.58,u=n?(a.position.y-d)/(a.position.y-.2):(a.position.z-h)/(a.position.z-.2),p=new $t(n?new F(0,1,0):new F(0,0,1),n?-d:-h),g=new F(0,n?d:.52,n?.55:h),M=new F(0,n?.28:.5,.2),f={disposed:!1,ready:!1,phase:"smooth",toolMode:"none",t:0,down:!1,surfaceActive:!1,rubPhase:0,strokeVelX:0,strokeVelY:0,dipAnim:0,latestPointer:{x:1e3,y:540},hoverDirty:!1,pendingStroke:null,lastRawDragPt:null,resetStrokeAfterFlush:!1,prevHitEntry:null,prevHitUV:new Ke,prevHitHalf:-1,prevHitScreen:null,moldMeshes:[],halves:[],paintEntries:[],notifiedOtherHalf:{left:!1,right:!1},tools:{},bucketPos:new F(n?1.38:1.34,0,.14)};function m(U,R,D,I){const O=cS,ie=document.createElement("canvas");ie.width=O,ie.height=O;const Q=ie.getContext("2d");let ne=!1;if(R.map&&R.map.image)try{Q.drawImage(R.map.image,0,0,O,O),Q.globalCompositeOperation="multiply",Q.fillStyle="rgb(226, 134, 96)",Q.fillRect(0,0,O,O),Q.globalCompositeOperation="source-over",ne=!0}catch{ne=!1}ne||(Q.fillStyle="#b05536",Q.fillRect(0,0,O,O));const oe=document.createElement("canvas");oe.width=O,oe.height=O;const he=oe.getContext("2d");uS(he,O,1337+D*409+I*97);const ge=document.createElement("canvas");ge.width=O,ge.height=O;const _e=ge.getContext("2d");_e.drawImage(ie,0,0),_e.drawImage(oe,0,0);const le=new ha(ge);return le.colorSpace=Kt,le.flipY=!1,le.wrapS=Un,le.wrapT=Un,le.needsUpdate=!0,R.map=le,R.color.setRGB(1,1,1),R.roughness=.98,R.normalScale&&R.normalScale.set(1.7,1.7),R.needsUpdate=!0,{halfIndex:D,mesh:U,mat:R,size:O,cleanCanvas:ie,overlayCanvas:oe,overlayCtx:he,workCanvas:ge,workCtx:_e,tex:le,dirty:!1}}function y(){for(let U=0;U<f.paintEntries.length;U++){const R=f.paintEntries[U];R.dirty&&(R.workCtx.globalCompositeOperation="source-over",R.workCtx.drawImage(R.cleanCanvas,0,0),R.workCtx.drawImage(R.overlayCanvas,0,0),R.tex.needsUpdate=!0,R.dirty=!1)}}function v(){for(let U=0;U<f.paintEntries.length;U++){const R=f.paintEntries[U];R.overlayCtx.clearRect(0,0,R.size,R.size),R.mat.roughness=.54,R.mat.normalScale&&R.mat.normalScale.set(.78,.78),R.dirty=!0}y()}function S(){for(let U=0;U<f.paintEntries.length;U++){const R=f.paintEntries[U];R.overlayCtx.save(),R.overlayCtx.globalCompositeOperation="source-over",R.overlayCtx.fillStyle="rgba(184, 177, 166, 0.78)",R.overlayCtx.fillRect(0,0,R.size,R.size),R.overlayCtx.restore(),R.mat.roughness=.78,R.dirty=!0}y()}function w(U,R,D,I,O){_l.setFromObject(U);const ie=_l.min,Q=_l.max;let ne=1/0,oe=-1/0,he=1/0,ge=-1/0;for(let $e=0;$e<2;$e++)for(let be=0;be<2;be++)for(let V=0;V<2;V++){rd.set($e?Q.x:ie.x,be?Q.y:ie.y,V?Q.z:ie.z);const Ie=Se(rd,a);Ie.x<ne&&(ne=Ie.x),Ie.x>oe&&(oe=Ie.x),Ie.y<he&&(he=Ie.y),Ie.y>ge&&(ge=Ie.y)}ne=Math.max(0,ne),oe=Math.min(it,oe),he=Math.max(0,he),ge=Math.min(st,ge);const _e=$e=>{const be=[],V=Math.max(12,(oe-ne)/$e),Ie=Math.max(12,(ge-he)/$e);for(let Xe=0;Xe<$e;Xe++){const Ee=ne+(Xe+.5)*V;for(let ve=0;ve<$e;ve++){const gt=he+(ve+.5)*Ie;ea(Ee,gt,a,c),c.intersectObjects(I,!1).length>0&&be.push({x:Ee,y:gt,cov:0})}}return{cells:be,cw:V,ch:Ie}};let le=_e(7);if(le.cells.length<8&&(le=_e(9)),le.cells.length===0){const $e=(ne+oe)*.5,be=(he+ge)*.5;le.cells.push({x:$e,y:be,cov:0})}let pe=0,De=0;for(let $e=0;$e<le.cells.length;$e++)pe+=le.cells[$e].x,De+=le.cells[$e].y;const tt={x:pe/le.cells.length,y:De/le.cells.length},vt=j.clamp(Math.max(le.cw,le.ch)*1.12,48,76);return{index:R,side:D,rootObj:U,meshes:I,entries:O,cells:le.cells,cellW:le.cw,cellH:le.ch,brushR:vt,screenCenter:tt,cov:0}}function L(){for(let U=0;U<f.halves.length;U++){const R=f.halves[U];R.cov=0;for(let D=0;D<R.cells.length;D++)R.cells[D].cov=0}f.notifiedOtherHalf.left=!1,f.notifiedOtherHalf.right=!1}function x(U){const R=f.halves[U];if(!R)return{x:1e3,y:540};let D=0,I=0,O=0;for(let ie=0;ie<R.cells.length;ie++){const Q=R.cells[ie],ne=1-Q.cov;ne>.25&&(D+=Q.x*ne,I+=Q.y*ne,O+=ne)}return O>.01?{x:D/O,y:I/O}:{x:R.screenCenter.x,y:R.screenCenter.y}}function b(){var O,ie;if(f.halves.length===0)return{progress:0,left:0,right:0,allDone:!1};let U=0,R=!0;for(let Q=0;Q<f.halves.length;Q++){const ne=f.halves[Q].cov,oe=Math.min(1,ne/Ho);U+=oe,ne<Ho&&(R=!1)}const D=((O=f.halves[0])==null?void 0:O.cov)??0,I=((ie=f.halves[1])==null?void 0:ie.cov)??D;return{progress:U/f.halves.length,left:D,right:I,allDone:R}}function K(U,R,D){const I=f.halves[U];if(!I||I.cells.length===0)return 0;const O=D!=null&&Math.hypot(R.x-D.x,R.y-D.y)<340,ie=I.brushR*.86,Q=I.brushR*1.18;let ne=0;for(let oe=0;oe<I.cells.length;oe++){const he=I.cells[oe];if(he.cov<1){const ge=O?oS(he.x,he.y,D.x,D.y,R.x,R.y):Math.hypot(he.x-R.x,he.y-R.y);ge<=ie?he.cov=1:ge<=Q&&(he.cov=Math.min(1,he.cov+.55))}ne+=he.cov}return I.cov=ne/I.cells.length,I.cov}function E(U,R){const D=f.halves[U];if(!D)return;const I=Math.min(1,D.cov/Ho);for(let O=0;O<D.entries.length;O++){const ie=D.entries[O];if(R==="smooth"){if(ie.mat.roughness=j.lerp(.98,.54,I),ie.mat.normalScale){const Q=j.lerp(1.7,.78,I);ie.mat.normalScale.set(Q,Q)}}else R==="paint"&&(ie.mat.roughness=j.lerp(.54,.78,I))}}function X(){var D,I;if(f.halves.length<2)return;const U=f.halves[0].cov,R=f.halves[1].cov;U>od&&R<ad&&!f.notifiedOtherHalf.right?(f.notifiedOtherHalf.right=!0,(D=t.onNeedOtherHalf)==null||D.call(t,"right",x(1),f.phase)):R>od&&U<ad&&!f.notifiedOtherHalf.left&&(f.notifiedOtherHalf.left=!0,(I=t.onNeedOtherHalf)==null||I.call(t,"left",x(0),f.phase))}function W(U){var I,O;if(!U||!U.object)return null;const R=(I=U.object.userData)==null?void 0:I.paintEntries;if(!R||R.length===0)return null;const D=((O=U.face)==null?void 0:O.materialIndex)??0;return R[D]||R[0]}function H(U,R,D){if(!U||!R)return;const I=D==="erase"?36:40,O=D==="erase"?.84:.62;if(f.prevHitEntry===U){let ie=R.x-f.prevHitUV.x,Q=R.y-f.prevHitUV.y;ie>.5&&(ie-=1),ie<-.5&&(ie+=1),Q>.5&&(Q-=1),Q<-.5&&(Q+=1);const ne=Math.hypot(ie,Q);if(ne>.025&&ne<.45){const oe=Math.min(5,Math.ceil(ne/.055));for(let he=1;he<oe;he++){const ge=he/oe;ld(U.overlayCtx,U.size,f.prevHitUV.x+ie*ge,f.prevHitUV.y+Q*ge,I,D,O*.82)}}}ld(U.overlayCtx,U.size,R.x,R.y,I,D,O),U.dirty=!0}Promise.all([Pt(`./models/mold_${e}.glb`),Pt("./models/tools_24.glb")]).then(([U,R])=>{var $e,be,V;if(f.disposed){U&&Tt(U),R&&Tt(R);return}Lt(U),Lt(R);const D=U.getObjectByName("Thao"),I=U.getObjectByName("Clamps_Funnel");D&&(D.visible=!1),I&&(I.visible=!1);const O=[];if(n){const Ie=U.getObjectByName("Mold_Bottom"),Xe=U.getObjectByName("Mold_Top"),Ee=e==="cong"?.435:.395,ve=.84;Xe&&(Xe.scale.setScalar(ve),Xe.position.set(-.76,Ee*ve,.04),Xe.rotation.set(.18,0,Math.PI),O.push({obj:Xe,side:"left"})),Ie&&(Ie.scale.setScalar(ve),Ie.position.set(.42,0,.04),Ie.rotation.set(.18,0,0),O.push({obj:Ie,side:"right"}))}else{const Ie=U.getObjectByName("Mold_Half_A"),Xe=U.getObjectByName("Mold_Half_B");Ie&&(Ie.position.set(-.56,0,.04),Ie.rotation.set(0,-1.04,0),O.push({obj:Ie,side:"left"})),Xe&&(Xe.position.set(.4,0,.04),Xe.rotation.set(0,1.04,0),O.push({obj:Xe,side:"right"}))}l.add(U),l.updateMatrixWorld(!0);let ie=1;const Q=new Set;for(let Ie=0;Ie<O.length;Ie++){const{obj:Xe,side:Ee}=O[Ie],ve=[],gt=[];Xe.traverse(ze=>{if(!ze.isMesh||!ze.material)return;let k;if(Array.isArray(ze.material))k=ze.material.map(ee=>{const Me=Q.has(ee)?ee.clone():ee;return Q.add(Me),Me}),ze.material=k;else{const ee=Q.has(ze.material)?ze.material.clone():ze.material;Q.add(ee),ze.material=ee,k=[ee]}const A=[];for(let ee=0;ee<k.length;ee++){const Me=m(ze,k[ee],Ie,ie++);A.push(Me),gt.push(Me),f.paintEntries.push(Me)}ze.userData.halfIndex=Ie,ze.userData.paintEntries=A,ve.push(ze),f.moldMeshes.push(ze)});const Ye=w(Xe,Ie,Ee,ve,gt);f.halves.push(Ye)}const ne=Ti(R,"Paint_Bucket"),oe=Ti(R,"Cloth_Rag"),he=Ti(R,"Tool_Miet"),ge=Ti(R,"Tool_Co");oe&&(oe.position.set(n?1.15:1.12,0,n?.34:.32),oe.rotation.set(0,-.35,0),oe.scale.setScalar(1),l.add(oe)),ne&&(ne.position.copy(f.bucketPos),ne.scale.setScalar(1.02),l.add(ne));const _e=new et;he&&(he.scale.setScalar(1.38),_e.add(he)),_e.visible=f.toolMode==="miet",_e.position.copy(g),_e.scale.setScalar(u),l.add(_e);const le=new et;ge&&(ge.scale.setScalar(1.26),le.add(ge)),le.visible=f.toolMode==="co",le.position.copy(f.bucketPos).add(Bt.set(0,.25,0)),l.add(le),f.tools={mietRig:_e,coRig:le,bucket:ne,cloth:oe},f.ready=!0;const pe=Se(Bt.set(0,n?.26:.5,.05),a),De=Se(Bt.set(.95,n?.55:.96,.05),a),tt=($e=f.halves[0])!=null&&$e.screenCenter?{x:f.halves[0].screenCenter.x,y:f.halves[0].screenCenter.y}:{x:pe.x-160,y:pe.y},vt=(be=f.halves[1])!=null&&be.screenCenter?{x:f.halves[1].screenCenter.x,y:f.halves[1].screenCenter.y}:{x:pe.x+160,y:pe.y};(V=t.onReady)==null||V.call(t,{centerScreen:{x:pe.x,y:pe.y},leftScreen:tt,rightScreen:vt,ringScreen:{x:De.x,y:De.y}})}).catch(U=>console.error("[workbench3d] mountSmoothPaint3D load failed:",U));function B(U){f.toolMode=U,U==="co"&&(f.phase!=="paint"&&f.phase!=="done"&&(f.phase="paint",L(),v()),f.dipAnim=1),f.ready&&(f.tools.mietRig&&(f.tools.mietRig.visible=U==="miet"),f.tools.coRig&&(f.tools.coRig.visible=U==="co"))}function $(){c.ray.intersectPlane(p,g)&&(g.x=j.clamp(g.x,-1.55,1.55),n?(g.y=d,g.z=j.clamp(g.z,-.85,1.65)):(g.y=j.clamp(g.y,.06,1.38),g.z=h))}function Z(U,R){ea(U,R,a,c),$()}function _(U,R){ea(U,R,a,c),$();const D=c.intersectObjects(f.moldMeshes,!1);return D.length>0?(M.copy(D[0].point),f.surfaceActive=!0,D[0]):(f.surfaceActive=!1,null)}function P(U,R){var ge,_e,le,pe,De;const D=f.phase==="smooth"&&f.toolMode==="miet",I=f.phase==="paint"&&f.toolMode==="co";if(!D&&!I)return;if(!R||!R.object){f.prevHitEntry=null,f.prevHitHalf=-1,f.prevHitScreen=null;return}const O=(ge=R.object.userData)==null?void 0:ge.halfIndex;if(O==null||!f.halves[O])return;const ie=W(R),Q=!U.strokeStart&&f.prevHitHalf===O&&f.prevHitScreen!=null;ie&&R.uv?(U.strokeStart&&(f.prevHitEntry=null),H(ie,R.uv,D?"erase":"paint"),f.prevHitEntry=ie,f.prevHitUV.copy(R.uv)):f.prevHitEntry=null,K(O,U,Q?f.prevHitScreen:null),E(O,f.phase),f.prevHitHalf=O,f.prevHitScreen={x:U.x,y:U.y},f.rubPhase+=Math.min(U.dist||20,56)*.14;const ne=b(),oe=f.halves[O].side,he={left:ne.left,right:ne.right,hitSide:oe};D?((_e=t.onSmoothProgress)==null||_e.call(t,ne.progress,U,he),ne.allDone?(f.phase="wait_paint",f.down=!1,f.pendingStroke=null,v(),(le=t.onSmoothDone)==null||le.call(t)):X()):I&&((pe=t.onPaintProgress)==null||pe.call(t,ne.progress,U,he),ne.allDone?(f.phase="done",f.down=!1,f.pendingStroke=null,S(),f.tools.coRig&&(f.tools.coRig.visible=!1),(De=t.onPaintDone)==null||De.call(t)):X())}function T(U){!f.ready||f.phase==="done"||(f.down=!0,f.resetStrokeAfterFlush=!1,f.latestPointer.x=U.x,f.latestPointer.y=U.y,f.hoverDirty=!0,f.lastRawDragPt={x:U.x,y:U.y},f.pendingStroke={x:U.x,y:U.y,dist:24,strokeStart:!0})}function G(U){if(!f.ready||(f.latestPointer.x=U.x,f.latestPointer.y=U.y,f.hoverDirty=!0,!f.down||!f.lastRawDragPt||f.phase==="done"))return;const R=U.x-f.lastRawDragPt.x,D=U.y-f.lastRawDragPt.y,I=Math.hypot(R,D);if(I>=4){f.strokeVelX=j.clamp(R*.04,-1.2,1.2),f.strokeVelY=j.clamp(D*.04,-1.2,1.2);const O=f.pendingStroke?f.pendingStroke.dist:0,ie=f.pendingStroke?f.pendingStroke.strokeStart:!1;f.pendingStroke={x:U.x,y:U.y,dist:Math.min(O+I,64),strokeStart:ie},f.lastRawDragPt.x=U.x,f.lastRawDragPt.y=U.y}}function N(){f.down=!1,f.surfaceActive=!1,f.lastRawDragPt=null,f.pendingStroke?f.resetStrokeAfterFlush=!0:(f.prevHitEntry=null,f.prevHitHalf=-1,f.prevHitScreen=null)}function Y(U){if(f.disposed)return;const R=Math.min(U,.05);if(f.t+=R,f.strokeVelX=j.lerp(f.strokeVelX,0,Math.min(1,R*10)),f.strokeVelY=j.lerp(f.strokeVelY,0,Math.min(1,R*10)),f.ready){if(f.pendingStroke){const Q=f.pendingStroke;f.pendingStroke=null,f.hoverDirty=!1;const ne=_(Q.x,Q.y);P(Q,ne),f.resetStrokeAfterFlush&&(f.resetStrokeAfterFlush=!1,f.surfaceActive=!1,f.prevHitEntry=null,f.prevHitHalf=-1,f.prevHitScreen=null)}else f.hoverDirty&&(f.hoverDirty=!1,Z(f.latestPointer.x,f.latestPointer.y));y();const{mietRig:D,coRig:I}=f.tools,O=f.down&&f.surfaceActive,ie=Math.min(1,R*16);if(D&&f.toolMode==="miet"){D.visible=!0,O?(Bt.set(M.x,M.y+.02,M.z+.03),D.position.lerp(Bt,Math.min(1,R*24)),D.scale.setScalar(j.lerp(D.scale.x,1,ie))):(D.position.lerp(g,Math.min(1,R*20)),D.scale.setScalar(j.lerp(D.scale.x,u,ie)));const Q=O?Math.sin(f.rubPhase)*.24:Math.sin(f.t*2.5)*.05;D.rotation.set((n?.35:.65)+Q*.5,-.25+f.strokeVelX*.25,-.22+Q)}if(I&&f.toolMode==="co")if(I.visible=!0,f.dipAnim>0){f.dipAnim=Math.max(0,f.dipAnim-R*1.9);const Q=Math.sin(f.dipAnim*Math.PI);Bt.set(f.bucketPos.x,f.bucketPos.y+.28-Q*.12,f.bucketPos.z),I.position.lerp(Bt,Math.min(1,R*15)),I.scale.setScalar(j.lerp(I.scale.x,1,ie)),I.rotation.set(.18,0,-.14+Q*.18)}else{O?(Bt.set(M.x,M.y+.02,M.z+.03),I.position.lerp(Bt,Math.min(1,R*24)),I.scale.setScalar(j.lerp(I.scale.x,1,ie))):(I.position.lerp(g,Math.min(1,R*20)),I.scale.setScalar(j.lerp(I.scale.x,u,ie)));const Q=O?Math.sin(f.rubPhase*1.1)*.2:Math.sin(f.t*2.2)*.04;I.rotation.set((n?.42:.72)+f.strokeVelY*.24+Q*.4,.12,-.32-f.strokeVelX*.38+Q)}}s.render(r,a)}function te(){const U=b();return{phase:f.phase,left:U.left,right:U.right,progress:U.progress,target:Ho}}function z(){f.disposed=!0,o(),Tt(r);for(let U=0;U<f.paintEntries.length;U++){const R=f.paintEntries[U];R.cleanCanvas.width=0,R.cleanCanvas.height=0,R.overlayCanvas.width=0,R.overlayCanvas.height=0,R.workCanvas.width=0,R.workCanvas.height=0}f.paintEntries.length=0,f.moldMeshes.length=0,f.halves.length=0,Fn(s,i)}return{setToolMode:B,down:T,move:G,up:N,tick:Y,getCoverage:te,destroy:z}}const cd=new Ke,We=new F,wt=new F,Jn=new F,hs=new F,Go=new F,yl=new F,fS=new F(0,0,1),pS=new F(1,0,0),As=1.08,Hf=new F(.12,.27,.62),sr={x:.02,y:-.92,z:.14},Gf=new F(.263,.163,.349),Vf=new F(.086,.285,.575);function bt(i,e){let t=i.getObjectByName(e);return t||(i.traverse(n=>{!t&&n.name&&n.name.startsWith(e)&&(t=n)}),t)}function Aa(i,e,t,n){cd.set(i/it*2-1,-(e/st)*2+1),n.setFromCamera(cd,t)}function Rs(i,e,t){return Math.max(.74,(i-e)/(i-t))}function Ra(i){const e=bt(i,"Kiln_Body");e&&e.traverse(t=>{t.isMesh&&t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach((s,r)=>{r===0?s.color.setRGB(.62,.48,.43):s.color.setRGB(.5,.42,.38),s.roughness=.94,s.normalScale&&s.normalScale.set(1.75,1.75)})})}function fn(i,e){i&&i.traverse(t=>{if(t.isMesh&&t.material){const n=Array.isArray(t.material)?t.material:[t.material];for(let s=0;s<n.length;s++){const r=n[s];r.emissive&&(r.emissive.setRGB(1,.44,.08),r.emissiveIntensity=e)}}})}function xc(i,e=1.8){i&&i.traverse(t=>{if(t.isMesh&&t.material){const n=Array.isArray(t.material)?t.material:[t.material];for(let s=0;s<n.length;s++){const r=n[s];r.color.setRGB(1,.56,.06),r.emissive.setRGB(1,.46,.04),r.emissiveIntensity=e,r.roughness=.18,r.metalness=.15}}})}function Ca(i,e=new F){const t=new Xn(16742168,0,5.5,1.5);t.position.set(e.x,e.y+1.24,e.z+.05),i.add(t);const n=new Xn(16735758,0,4.2,1.5);return n.position.set(e.x,e.y+.34,e.z+.62),i.add(n),{pitLight:t,doorLight:n}}function Wf(i){const e=bt(i,"Bellows_Bottom"),t=bt(i,"Bellows_Top"),n=bt(i,"Bellows_Accordion"),s=bt(i,"Bellows_Nozzle"),r=new et,o=new et;return o.position.set(.14,.02,0),e&&(e.position.set(0,0,0),r.add(e)),s&&(s.position.set(0,0,0),r.add(s)),n&&(n.position.set(0,.01,0),r.add(n)),t&&(t.position.set(-.14,.02,0),o.add(t)),r.add(o),r.scale.setScalar(As),{bellowsRig:r,bTopPivot:o,bAcc:n}}function Xs(i,e,t,n,s=.9,r=0,o=0,a=0,l=0){i&&i.traverse(c=>{if(c.isMesh&&c.material){const h=Array.isArray(c.material)?c.material:[c.material];for(let d=0;d<h.length;d++){const u=h[d];u.color.setRGB(e,t,n),u.roughness=s,u.emissive&&(u.emissive.setRGB(r,o,a),u.emissiveIntensity=l)}}})}function hd(i,e,t){const n=(i+1)*e,s=new Float32Array(n*3),r=new tn(s,3);r.setUsage(_m);const o=new Uint16Array(i*e*6);let a=0;for(let p=0;p<i;p++){const g=p*e,M=(p+1)*e;for(let f=0;f<e;f++){const m=(f+1)%e,y=g+f,v=g+m,S=M+f,w=M+m;o[a++]=y,o[a++]=v,o[a++]=w,o[a++]=y,o[a++]=w,o[a++]=S}}const l=new yn;l.setAttribute("position",r),l.setIndex(new tn(o,1));const c=new Ct(l,t);c.frustumCulled=!1;const h=new Float32Array(e),d=new Float32Array(e);for(let p=0;p<e;p++){const g=p/e*Math.PI*2;h[p]=Math.cos(g),d[p]=Math.sin(g)}function u(p,g,M,f){const m=r.array;let y=0;for(let v=0;v<=i;v++){const S=v/i,w=1-S,L=w*w,x=2*w*S,b=S*S,K=L*p.x+x*g.x+b*M.x,E=L*p.y+x*g.y+b*M.y,X=L*p.z+x*g.z+b*M.z;Jn.set(2*w*(g.x-p.x)+2*S*(M.x-g.x),2*w*(g.y-p.y)+2*S*(M.y-g.y),2*w*(g.z-p.z)+2*S*(M.z-g.z)),Jn.lengthSq()<1e-8?Jn.set(0,-1,0):Jn.normalize();const W=Math.abs(Jn.z)<.9?fS:pS;hs.crossVectors(Jn,W).normalize(),Go.crossVectors(Jn,hs);const H=f*(1.08-.2*S);for(let B=0;B<e;B++){const $=h[B]*H,Z=d[B]*H;m[y++]=K+hs.x*$+Go.x*Z,m[y++]=E+hs.y*$+Go.y*Z,m[y++]=X+hs.z*$+Go.z*Z}}r.needsUpdate=!0}return{mesh:c,update:u}}function ud(i,e,t="bake700",n={}){const s=e!=="chuong",r=e==="cong"?.435:.395,o=si(i,.94),a=new On,l=Kn(a,o,.72,!0);a.add(xi(0,.54));const c=new Ht(32,it/st,.1,30);c.position.set(0,2.86,3.96),c.lookAt(0,.68,0),c.setViewOffset(it,st,-110,-16,it,st);const h=new et;a.add(h);const d=new F(-.18,0,0),u=new F(d.x,1.24,d.z),p=new F(d.x,.32,d.z+.64),g=d.clone().add(Vf),M=new F(s?1.04:1.06,s?.04:0,.36),f=new F(d.x,1.54,d.z),m=new F(d.x,.8,d.z),y=s?.4:.52,v=s?.42:.48,S=new F(.86,.05,.52),w=d.clone().add(Hf),L=w.clone().add(Gf),x=1.18,b=1.12,K=y*Rs(c.position.z,x,M.z),E=As*Rs(c.position.z,b,S.z),{pitLight:X,doorLight:W}=Ca(h,d),H=so({intensity:.56,ringMode:!1}),B=new yi,$=new $t(new F(0,0,1),-x),Z=new F(.85,.95,x),_={disposed:!1,ready:!1,t:0,phase:t==="rebake500"?"intro_hover":"drag_mold",pointer:{x:1120,y:640},pointerDirty:!1,dragging:null,dragStartPos:new F,dragStartScale:y,phaseT:0,temp:80,zoneTime:0,bellowsSeated:!1,holdingBellows:!1,pumpPhase:0,bellowsSqueeze:1,fireIntensity:.56,moldSubmerged:!1,parts:{}};function P(R=0){const{halfA:D,halfB:I}=_.parts;if(s){const O=j.lerp(.72,.24,R),ie=j.lerp(.28,.14,R);D&&(D.position.set(-O,r,.02),D.rotation.set(ie,0,Math.PI)),I&&(I.position.set(O,0,.02),I.rotation.set(ie,0,0))}else{const O=j.lerp(.5,.14,R),ie=j.lerp(.84,.36,R);D&&(D.position.set(-O,0,.02),D.rotation.set(0,-ie,0)),I&&(I.position.set(O,0,.02),I.rotation.set(0,ie,0))}}function T(){return _.dragging==="bellows"||_.phase==="drag_bellows"?b:x}function G(){$.constant=-T(),Aa(_.pointer.x,_.pointer.y,c,B),B.ray.intersectPlane($,Z),Z.x=j.clamp(Z.x,-1.45,1.65),Z.y=j.clamp(Z.y,.18,2.2)}Promise.all([Pt("./models/foundry_kiln.glb"),Pt(`./models/mold_${e}.glb`),t==="bake700"?Pt("./models/tools_kiln.glb"):Promise.resolve(null)]).then(([R,D,I])=>{var be;if(_.disposed)return;Lt(R),Lt(D),Ra(R);const O=bt(R,"Kiln_Body"),ie=bt(R,"Coal_Bed_2")||bt(R,"Coal_Bed_3"),Q=bt(R,"Coal_Door"),ne=new et;ne.position.copy(d),[O,ie,Q].forEach(V=>{V&&(V.position.set(0,0,0),ne.add(V))}),fn(ie,2.4),fn(Q,2.8),ne.add(H.group),h.add(ne);const oe=D.getObjectByName("Thao"),he=D.getObjectByName("Clamps_Funnel");oe&&(oe.visible=!1),he&&(he.visible=!1);const ge=s?D.getObjectByName("Mold_Top"):D.getObjectByName("Mold_Half_A"),_e=s?D.getObjectByName("Mold_Bottom"):D.getObjectByName("Mold_Half_B"),le=new et;le.add(D),t==="rebake500"?(Xs(D,.68,.65,.6,.82,0,0,0,0),le.position.copy(f),le.scale.setScalar(v)):(Xs(D,.38,.28,.2,.93,0,0,0,0),le.position.copy(M),le.scale.setScalar(y)),h.add(le);let pe=null,De=null,tt=null;if(I){Lt(I);const V=Wf(I);pe=V.bellowsRig,De=V.bTopPivot,tt=V.bAcc,pe.position.copy(S),pe.rotation.set(.08,-.36,.06),pe.visible=!1,h.add(pe)}_.parts={kilnGroup:ne,cb2:ie,cdoor:Q,moldRig:le,moldScene:D,halfA:ge,halfB:_e,bellowsRig:pe,bTopPivot:De,bAcc:tt},P(t==="rebake500"?.65:0),_.ready=!0,o.render(a,c);const vt=We.copy(M).add(wt.set(0,s?.18:.3,0)),$e=Jn.copy(S).add(hs.set(.32,.14,0));(be=n.onReady)==null||be.call(n,{moldScreen:Se(vt,c),mouthScreen:Se(u,c),doorScreen:Se(p,c),bellowsStartScreen:Se($e,c),bellowsDockScreen:Se(L,c)})}).catch(R=>console.error("[foundry3d] mountKilnBake3D load failed:",R));function N(R){var D,I,O;if(!(!_.ready||_.disposed||t==="rebake500")){if(_.pointer.x=R.x,_.pointer.y=R.y,_.pointerDirty=!1,G(),_.phase==="drag_mold"){We.copy(_.parts.moldRig.position),We.y+=s?.18:.28;const ie=Se(We,c);Math.hypot(R.x-ie.x,R.y-ie.y)<195&&(_.dragging="mold",G(),(D=n.onGrab)==null||D.call(n,"mold"));return}if(_.phase==="drag_bellows"&&_.parts.bellowsRig){We.copy(_.parts.bellowsRig.position).add(wt.set(.3,.14,0));const ie=Se(We,c);Math.hypot(R.x-ie.x,R.y-ie.y)<220&&(_.dragging="bellows",G(),(I=n.onGrab)==null||I.call(n,"bellows"));return}if(_.phase==="pump_bellows"){const ie=Se(L,c);Math.hypot(R.x-ie.x,R.y-ie.y)<265&&(_.holdingBellows=!0,(O=n.onPumpState)==null||O.call(n,!0))}}}function Y(R){!_.ready||_.disposed||(_.pointer.x=R.x,_.pointer.y=R.y,_.pointerDirty=!0)}function te(R){var I,O,ie;if(!_.ready||_.disposed)return;if(R&&(_.pointer.x=R.x,_.pointer.y=R.y,_.pointerDirty=!1,G()),_.phase==="pump_bellows"){_.holdingBellows&&(_.holdingBellows=!1,(I=n.onPumpState)==null||I.call(n,!1));return}if(!_.dragging)return;const D=_.dragging;if(_.dragging=null,D==="mold"){We.copy(_.parts.moldRig.position),We.y+=s?.14:.22;const Q=Se(We,c),ne=Se(u,c),oe=Math.hypot(Q.x-ne.x,Q.y-ne.y),he=Math.hypot(_.pointer.x-ne.x,_.pointer.y-ne.y);Math.min(oe,he)<245&&(_.phase="sinking",_.phaseT=0,_.dragStartPos.copy(_.parts.moldRig.position),_.dragStartScale=_.parts.moldRig.scale.x,H.setRingMode(!0),(O=n.onMoldLoaded)==null||O.call(n,ne));return}if(D==="bellows"&&_.parts.bellowsRig){const Q=Se(_.parts.bellowsRig.position,c),ne=Se(p,c),oe=Math.hypot(Q.x-ne.x,Q.y-ne.y),he=Math.hypot(_.pointer.x-ne.x,_.pointer.y-ne.y);Math.min(oe,he)<320&&(_.bellowsSeated=!0,_.phase="pump_bellows",(ie=n.onBellowsDocked)==null||ie.call(n,Se(L,c)))}}function z(R){var I,O,ie,Q,ne,oe,he;if(_.disposed)return;const D=Math.min(R,.05);if(_.t+=D,_.ready){_.pointerDirty&&(_.pointerDirty=!1,G());const{cb2:ge,cdoor:_e,moldRig:le,moldScene:pe,bellowsRig:De,bTopPivot:tt,bAcc:vt}=_.parts;if(_.dragging==="mold"&&le){We.set(j.clamp(Z.x,-1.45,1.65),j.clamp(Z.y-(s?.12:.2),.14,2.05),x),le.position.lerp(We,Math.min(1,D*24));const be=j.lerp(le.scale.x,K,Math.min(1,D*18));le.scale.setScalar(be)}else if(_.dragging==="bellows"&&De){We.set(j.clamp(Z.x-.24,-1.35,1.55),j.clamp(Z.y-.06,.16,1.85),b),De.position.lerp(We,Math.min(1,D*24));const be=j.lerp(De.scale.x,E,Math.min(1,D*18));De.scale.setScalar(be),De.rotation.x=j.lerp(De.rotation.x,.06,D*12),De.rotation.y=j.lerp(De.rotation.y,-.46,D*12),De.rotation.z=j.lerp(De.rotation.z,.08,D*12)}if(_.phase==="drag_mold"&&_.dragging!=="mold"){le.position.lerp(M,Math.min(1,D*11));const be=j.lerp(le.scale.x,y,Math.min(1,D*11));le.scale.setScalar(be),P(0)}else if(_.phase==="intro_hover")_.phaseT+=D,le.position.set(f.x,f.y+Math.sin(_.t*3)*.02,f.z),_.phaseT>=.72&&(_.phase="sinking",_.phaseT=0,_.dragStartPos.copy(le.position),_.dragStartScale=le.scale.x,H.setRingMode(!0),(I=n.onMoldLoaded)==null||I.call(n,Se(u,c)));else if(_.phase==="sinking"){if(_.phaseT=Math.min(1,_.phaseT+D/1.2),_.phaseT<.38){const be=Et(_.phaseT/.38);le.position.lerpVectors(_.dragStartPos,f,be),le.position.y+=Math.sin(be*Math.PI)*(t==="rebake500"?.08:.2);const V=j.lerp(t==="rebake500"?v:_.dragStartScale,v,be);le.scale.setScalar(V),P(t==="rebake500"?.65+.35*be:be)}else{const be=Et((_.phaseT-.38)/.62);le.position.lerpVectors(f,m,be);const V=be>.68?1-Et((be-.68)/.32)*.68:1;le.scale.set(v*(1-be*.1),v*V,v*(1-be*.1)),P(1)}_.phaseT>=1&&(le.visible=!1,_.moldSubmerged=!0,H.setRingMode(!1),t==="rebake500"?(_.phase="heating500",_.phaseT=0):(_.phase="drag_bellows",De&&(De.visible=!0,De.position.copy(S).add(wt.set(.35,.08,0)),De.rotation.set(.08,-.36,.06)),Jn.copy(S).add(hs.set(.32,.14,0)),(O=n.onMoldSunk)==null||O.call(n,{bellowsStartScreen:Se(Jn,c),doorScreen:Se(p,c)})))}else if(_.phase==="heating500"){_.phaseT+=D,_.temp=Math.min(500,80+_.phaseT*210);const be=(_.temp-80)/420;_.fireIntensity=.56+.44*be,(ie=n.onTempTick)==null||ie.call(n,{temp:_.temp,zoneProgress:j.clamp(_.phaseT/2.4,0,1),holding:!1,overheat:!1,doorScreen:Se(p,c),mouthScreen:Se(u,c)}),_.phaseT>=2.4&&(_.phase="rising",_.phaseT=0,le.visible=!0,le.position.copy(m),Xs(pe,.72,.69,.64,.74,1,.36,.06,1.15),H.setRingMode(!0),(Q=n.onBakeHeated)==null||Q.call(n,Se(u,c)))}else if(_.phase==="pump_bellows"){_.temp+=_.holdingBellows?235*D:-110*D,_.temp=j.clamp(_.temp,80,900);const V=.42+(_.temp-80)/820*.92+(_.holdingBellows?.16:0);_.fireIntensity=j.lerp(_.fireIntensity,V,Math.min(1,D*8)),_.temp>=650&&_.temp<=750&&(_.zoneTime=Math.min(3,_.zoneTime+D));const Ie=_.temp>800;(ne=n.onTempTick)==null||ne.call(n,{temp:_.temp,zoneProgress:_.zoneTime/3,holding:_.holdingBellows,overheat:Ie,doorScreen:Se(g,c),mouthScreen:Se(u,c)}),_.zoneTime>=3&&(_.holdingBellows=!1,_.phase="rising",_.phaseT=0,le.visible=!0,le.position.copy(m),Xs(pe,.76,.36,.24,.88,1,.3,.04,1.65),H.setRingMode(!0),(oe=n.onBakeHeated)==null||oe.call(n,Se(u,c)))}else if(_.phase==="rising"){if(_.phaseT=Math.min(1,_.phaseT+D/2.05),_.fireIntensity=j.lerp(_.fireIntensity,.54,Math.min(1,D*3)),_.phaseT<.48){const be=Et(_.phaseT/.48);le.position.lerpVectors(m,f,be);const V=v*j.lerp(.38,1,be),Ie=v*j.lerp(.9,1,be);le.scale.set(Ie,V,Ie),P(1-.35*be)}else{const be=Et((_.phaseT-.48)/.52);le.position.lerpVectors(f,M,be),le.position.y+=Math.sin(be*Math.PI)*.18;const V=j.lerp(v,y,be);le.scale.setScalar(V),P(.65*(1-be));const Ie=(t==="rebake500"?1.15:1.65)*(1-be);t==="rebake500"?Xs(pe,.72,.69,.64,.72,1,.36,.06,Ie):Xs(pe,.75,.37,.25,.86,1,.3,.04,Ie)}_.phaseT>=1&&(_.phase="done",H.setRingMode(!1),We.copy(M).add(wt.set(0,s?.18:.3,0)),(he=n.onBakeComplete)==null||he.call(n,Se(We,c)))}else _.phase==="done"&&(_.fireIntensity=j.lerp(_.fireIntensity,.52,Math.min(1,D*2)),le.rotation.y=Math.sin(_.t*1.4)*.05);if(De&&De.visible){if(_.phase==="drag_bellows"&&_.dragging!=="bellows"?(De.position.lerp(S,Math.min(1,D*11)),De.scale.setScalar(j.lerp(De.scale.x,As,Math.min(1,D*11))),De.rotation.x=j.lerp(De.rotation.x,.08,D*10),De.rotation.y=j.lerp(De.rotation.y,-.36,D*10),De.rotation.z=j.lerp(De.rotation.z,.06,D*10)):_.bellowsSeated&&(De.position.lerp(w,Math.min(1,D*12)),De.scale.setScalar(j.lerp(De.scale.x,As,Math.min(1,D*12))),De.rotation.x=j.lerp(De.rotation.x,sr.x,D*12),De.rotation.y=j.lerp(De.rotation.y,sr.y,D*12),De.rotation.z=j.lerp(De.rotation.z,sr.z,D*12)),_.phase==="pump_bellows"&&_.holdingBellows){_.pumpPhase+=D*7.8;const be=.26+.74*(Math.sin(_.pumpPhase)*.5+.5);_.bellowsSqueeze=j.lerp(_.bellowsSqueeze,be,Math.min(1,D*18))}else _.bellowsSqueeze=j.lerp(_.bellowsSqueeze,1,Math.min(1,D*8));tt&&(tt.rotation.z=.1+.42*_.bellowsSqueeze),vt&&(vt.scale.y=.24+.76*_.bellowsSqueeze)}const $e=.9+Math.sin(_.t*16.4)*.06+Math.sin(_.t*27.8)*.04;H.setIntensity(_.fireIntensity),H.update(D),fn(ge,(1.9+_.fireIntensity*1.9)*$e),fn(_e,(2.2+_.fireIntensity*2.1)*$e),X.intensity=(3.4+_.fireIntensity*3.8)*$e,W.intensity=(2.8+_.fireIntensity*3.1)*$e}o.render(a,c)}function U(){var R;_.disposed=!0,(R=H.group.parent)==null||R.remove(H.group),H.dispose(),l(),Tt(a),Fn(o,i)}return{get phase(){return _.phase},down:N,move:Y,up:te,tick:z,destroy:U}}function mS(i,e={}){const t=si(i,.94),n=new On,s=Kn(n,t,.65,!0);n.add(xi(0,.54));const r=new Ht(32,it/st,.1,30);r.position.set(0,2.78,3.92),r.lookAt(0,.62,0),r.setViewOffset(it,st,-110,-20,it,st);const o=new et;n.add(o);const a=new F(-.18,0,0),l=new F(1.16,0,.32),c=new F(a.x,1.18,a.z),h=new F(a.x,.34,a.z+.64),{pitLight:d,doorLight:u}=Ca(o,a),p=so({intensity:0,ringMode:!1}),g=1.05,M=Rs(r.position.z,g,.68),f=new yi,m=new $t(new F(0,0,1),-g),y=new F(.6,1.05,g),v=[],S={disposed:!1,ready:!1,toolEquipped:!1,phase:"coal",t:0,pointer:{x:1120,y:600},pointerDirty:!1,scoops:0,hasCoal:!1,scoopAnim:0,pourAnim:0,fireLevel:0,fireTarget:0,igniteBurstT:0,parts:{},coalBeds:[],bedPopT:[0,0,0],fallingChunks:[],chunkProto:null};function w(){Aa(S.pointer.x,S.pointer.y,r,f),f.ray.intersectPlane(m,y),y.x=j.clamp(y.x,-1.45,1.65),y.y=j.clamp(y.y,.2,2.15)}Promise.all([Pt("./models/foundry_kiln.glb"),Pt("./models/tools_kiln.glb")]).then(([W,H])=>{var U;if(S.disposed)return;Lt(W),Lt(H),Ra(W);const B=bt(W,"Kiln_Body"),$=bt(W,"Coal_Bed_1"),Z=bt(W,"Coal_Bed_2"),_=bt(W,"Coal_Bed_3"),P=bt(W,"Coal_Door"),T=bt(W,"Coal_Basket"),G=bt(W,"Coal_Chunk"),N=new et;N.position.copy(a),[B,$,Z,_,P].forEach(R=>{R&&(R.position.set(0,0,0),N.add(R))}),[$,Z,_].forEach(R=>{R&&(R.visible=!1,fn(R,0))}),P&&(P.visible=!1,fn(P,0)),N.add(p.group),o.add(N),T&&(T.position.copy(l),T.scale.setScalar(1.16),o.add(T)),G&&(G.visible=!1,S.chunkProto=G);const Y=bt(H,"Tool_Shovel"),te=bt(H,"Shovel_Coal"),z=new et;Y&&(Y.position.set(0,0,0),Y.scale.setScalar(1.22),z.add(Y)),te&&(te.visible=!1),z.visible=!1,z.position.set(.65,1.05,g),z.scale.setScalar(M),o.add(z),S.coalBeds=[$,Z,_],S.parts={kilnGroup:N,cdoor:P,basket:T,shovelRig:z,shovelCoal:te},S.ready=!0,t.render(n,r),We.copy(l).add(wt.set(0,.34,0)),Jn.copy(c).add(hs.set(.82,.32,0)),(U=e.onReady)==null||U.call(e,{basketScreen:Se(We,r),mouthScreen:Se(c,r),doorScreen:Se(h,r),ringScreen:Se(Jn,r)})}).catch(W=>console.error("[foundry3d] mountKilnCoal3D load failed:",W));function L(){if(S.chunkProto)for(let W=0;W<14;W++){const H=S.chunkProto.clone(!0);H.visible=!0;const B=.75+Math.random()*.7;H.scale.set(B,B*.85,B),H.position.set(c.x+.14+(Math.random()-.5)*.24,c.y+.42+Math.random()*.22,c.z+(Math.random()-.5)*.22),o.add(H),S.fallingChunks.push({mesh:H,vel:new F(-.45+(Math.random()-.5)*.35,-.25-Math.random()*.55,(Math.random()-.5)*.35),rotVel:new F((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),life:.72+Math.random()*.18})}}function x(W){S.toolEquipped=W,S.parts.shovelRig&&(S.parts.shovelRig.visible=W&&S.phase==="coal")}function b(W){var Z,_,P,T;if(!S.ready||S.disposed)return;S.pointer.x=W.x,S.pointer.y=W.y,S.pointerDirty=!1,w(),We.copy(l).add(wt.set(0,.3,0));const H=Se(We,r),B=Se(c,r),$=Se(h,r);if(S.phase==="coal"&&S.scoops<3){if(!S.toolEquipped){(Z=e.onNeedShovel)==null||Z.call(e);return}if(!S.hasCoal&&Math.hypot(W.x-H.x,W.y-H.y)<195){S.hasCoal=!0,S.scoopAnim=1,S.parts.shovelCoal&&(S.parts.shovelCoal.visible=!0),(_=e.onScoopCoal)==null||_.call(e,H,B);return}if(S.hasCoal&&Math.hypot(W.x-B.x,W.y-B.y)<235){S.hasCoal=!1,S.scoops+=1,S.pourAnim=1,S.parts.shovelCoal&&(S.parts.shovelCoal.visible=!1),L();const G=S.scoops-1;v.push(setTimeout(()=>{S.disposed||(S.coalBeds.forEach((N,Y)=>{N&&(N.visible=Y===G)}),S.bedPopT[G]=.001,S.parts.cdoor&&(S.parts.cdoor.visible=!0))},260)),(P=e.onPourCoal)==null||P.call(e,S.scoops,B,H,$),S.scoops>=3&&(S.phase="ignite",v.push(setTimeout(()=>{S.disposed||S.parts.shovelRig&&(S.parts.shovelRig.visible=!1)},520)));return}}else S.phase==="ignite"&&Math.hypot(W.x-$.x,W.y-$.y)<195&&(S.phase="done",S.fireLevel=.62,S.fireTarget=1.05,S.igniteBurstT=1,fn(S.coalBeds[2],2.4),fn(S.parts.cdoor,2.8),d.intensity=4.2,u.intensity=3.4,p.setIntensity(S.fireLevel),p.update(.016),t.render(n,r),(T=e.onIgnite)==null||T.call(e,B,$))}function K(W){!S.ready||S.disposed||(S.pointer.x=W.x,S.pointer.y=W.y,S.pointerDirty=!0)}function E(W){if(S.disposed)return;const H=Math.min(W,.05);if(S.t+=H,S.ready){S.pointerDirty&&(S.pointerDirty=!1,w());for(let $=0;$<3;$++){const Z=S.coalBeds[$];if(Z&&Z.visible&&S.bedPopT[$]>0&&S.bedPopT[$]<1){S.bedPopT[$]=Math.min(1,S.bedPopT[$]+H*3.2);const _=Et(S.bedPopT[$]);Z.position.y=-.14*(1-_),Z.scale.set(.92+.08*_,.72+.28*_,.92+.08*_)}}for(let $=S.fallingChunks.length-1;$>=0;$--){const Z=S.fallingChunks[$];Z.life-=H,Z.vel.y-=5.8*H,Z.mesh.position.addScaledVector(Z.vel,H),Z.mesh.rotation.x+=Z.rotVel.x*H,Z.mesh.rotation.y+=Z.rotVel.y*H,Z.mesh.rotation.z+=Z.rotVel.z*H,(Z.mesh.position.y<.88||Z.life<=0)&&(o.remove(Z.mesh),S.fallingChunks.splice($,1))}const{shovelRig:B}=S.parts;if(B&&B.visible)if(S.scoopAnim>0){S.scoopAnim=Math.max(0,S.scoopAnim-H*2.8);const $=Math.sin(S.scoopAnim*Math.PI);We.copy(l).add(wt.set(.05,.42-$*.14,.15)),B.position.lerp(We,Math.min(1,H*18)),B.scale.setScalar(j.lerp(B.scale.x,1,Math.min(1,H*18))),B.rotation.set(.16,-.25,-.35+$*.65)}else if(S.pourAnim>0){S.pourAnim=Math.max(0,S.pourAnim-H*2.4);const $=Math.sin(S.pourAnim*Math.PI);We.copy(c).add(wt.set(.28,.46-$*.06,.12)),B.position.lerp(We,Math.min(1,H*16)),B.scale.setScalar(j.lerp(B.scale.x,1,Math.min(1,H*16))),B.rotation.set(.22+$*.55,-.18,.25+$*1.15)}else We.copy(y).add(wt.set(.09,-.02,0)),B.position.lerp(We,Math.min(1,H*16)),B.scale.setScalar(j.lerp(B.scale.x,M,Math.min(1,H*14))),B.rotation.x=j.lerp(B.rotation.x,.24,H*10),B.rotation.y=j.lerp(B.rotation.y,-.22,H*10),B.rotation.z=j.lerp(B.rotation.z,S.hasCoal?.04:-.18,H*10);if(S.fireTarget>S.fireLevel&&(S.fireLevel=Math.min(S.fireTarget,S.fireLevel+H*1.45)),S.igniteBurstT>0&&(S.igniteBurstT=Math.max(0,S.igniteBurstT-H*1.4)),S.fireLevel>.01){const $=Math.sin(S.igniteBurstT*Math.PI)*.28,Z=S.fireLevel+$,_=.88+Math.sin(S.t*17.3)*.07+Math.sin(S.t*29.1)*.05,P=Z*3.1*_;fn(S.coalBeds[2],P),fn(S.parts.cdoor,P*1.15),d.intensity=Z*5.8*_,u.intensity=Z*4.5*_,p.setIntensity(Z),p.update(H)}}t.render(n,r)}function X(){var W;S.disposed=!0;for(let H=0;H<v.length;H++)clearTimeout(v[H]);v.length=0;for(let H=0;H<S.fallingChunks.length;H++)o.remove(S.fallingChunks[H].mesh);S.fallingChunks.length=0,(W=p.group.parent)==null||W.remove(p.group),p.dispose(),s(),Tt(n),Fn(t,i)}return{setShovelEquipped:x,down:b,move:K,tick:E,destroy:X}}function dd(i,e="load",t={}){const n=si(i,.94),s=new On,r=Kn(s,n,.72,!0);s.add(xi(0,.54));const o=new Ht(32,it/st,.1,30);o.position.set(0,2.86,3.96),o.lookAt(0,.68,0),o.setViewOffset(it,st,-110,-16,it,st);const a=new et;s.add(a);const l=new F(-.18,0,0),c=new F(l.x,1.24,l.z),h=new F(l.x,.34,l.z+.62),d=l.clone().add(Vf),u=new F(l.x,.9,l.z),p=new F(l.x,1.38,l.z),g=new F(1.12,0,.36),M=new F(.96,0,.56),f=new F(1.32,0,.56),m=new F(.86,.05,.52),y=l.clone().add(Hf),v=y.clone().add(Gf),S=1.1,w=1.08,L=1.12,x=Rs(o.position.z,S,g.z),b=Rs(o.position.z,w,M.z),K=1.12*b,E=As*Rs(o.position.z,L,m.z),{pitLight:X,doorLight:W}=Ca(a,l),H=new Xn(16755240,0,3.6,1.6);H.position.set(u.x,u.y+.58,u.z+.05),a.add(H);const B=so({intensity:.68,ringMode:e==="melt"}),$=new yi,Z=new $t(new F(0,0,1),-S),_=new F(.7,.95,S),P=new F(.82,1.56,w),T={disposed:!1,ready:!1,t:0,pointer:{x:1120,y:600},pointerDirty:!1,phase:e==="melt"?"drag_bellows":"drag_crucible",dragging:null,tongsEquipped:!1,ingotsPlaced:{copper:e==="melt",tin:e==="melt"},ingotDropAnim:{copper:e==="melt"?1:0,tin:e==="melt"?1:0},ingotDropStart:{copper:new F,tin:new F},ingotDropStartScale:{copper:1.12,tin:1.12},settleTimer:0,settledNotified:!1,crucibleSeatAnim:e==="melt"?1:0,crucibleDropStartPos:g.clone(),crucibleDropStartScale:1,bellowsSeated:!1,holdingBellows:!1,pumpPhase:0,bellowsSqueeze:1,fireIntensity:.68,melt:0,parts:{}};function G(){return T.dragging==="bellows"||T.phase==="drag_bellows"?L:T.dragging==="copper"||T.dragging==="tin"||T.phase==="pick_ingots"||T.phase==="settling"?w:S}function N(){Z.constant=-G(),Aa(T.pointer.x,T.pointer.y,o,$),$.ray.intersectPlane(Z,_),_.x=j.clamp(_.x,-1.45,1.65),_.y=j.clamp(_.y,.16,2.2)}Promise.all([Pt("./models/foundry_kiln.glb"),Pt("./models/crucible_set.glb"),Pt("./models/tools_kiln.glb")]).then(([I,O,ie])=>{var Xe;if(T.disposed)return;Lt(I),Lt(O),Lt(ie),Ra(I);const Q=bt(I,"Kiln_Body"),ne=bt(I,"Coal_Bed_3"),oe=bt(I,"Coal_Door"),he=new et;he.position.copy(l),[Q,ne,oe].forEach(Ee=>{Ee&&(Ee.position.set(0,0,0),he.add(Ee))}),fn(ne,2.8),fn(oe,3.2),he.add(B.group),a.add(he);const ge=bt(O,"Crucible"),_e=bt(O,"Molten_Pool"),le=bt(O,"Ingot_Copper"),pe=bt(O,"Ingot_Tin"),De=new et;ge&&(ge.position.set(0,0,0),De.add(ge)),_e&&(xc(_e,2),_e.position.set(0,.14,0),_e.scale.setScalar(.76),_e.visible=!1,De.add(_e)),De.position.copy(e==="melt"?u:g),a.add(De);const tt=(Ee,ve,gt,Ye,ze)=>{Ee&&(Ee.scale.setScalar(1.12),ze?(Ee.position.copy(gt),Ee.rotation.set(.28,Ye,Ye>0?-.32:.32),De.add(Ee)):(Ee.position.copy(ve),Ee.rotation.set(0,Ye,0),Ee.visible=!1,a.add(Ee)))};tt(le,M,new F(-.07,.33,.02),.35,e==="melt"),tt(pe,f,new F(.07,.33,-.02),-.35,e==="melt");const vt=bt(ie,"Tool_Tongs"),$e=new et;vt&&(vt.scale.setScalar(1.25),$e.add(vt)),$e.position.set(.75,1.05,w),$e.scale.setScalar(b),$e.visible=!1,a.add($e);const{bellowsRig:be,bTopPivot:V,bAcc:Ie}=Wf(ie);be.position.copy(m),be.rotation.set(.08,-.36,.06),be.visible=e==="melt",a.add(be),T.parts={kilnGroup:he,cb3:ne,cdoor:oe,crucibleRig:De,moltenPool:_e,ingotCu:le,ingotSn:pe,tongsRig:$e,bellowsRig:be,bTopPivot:V,bAcc:Ie},T.ready=!0,n.render(s,o),(Xe=t.onReady)==null||Xe.call(t,{crucibleScreen:Se(We.copy(g).add(wt.set(0,.25,0)),o),mouthScreen:Se(c,o),potMouthScreen:Se(We.copy(u).add(wt.set(0,.48,0)),o),copperScreen:Se(We.copy(M).add(wt.set(0,.06,0)),o),tinScreen:Se(We.copy(f).add(wt.set(0,.06,0)),o),bellowsStartScreen:Se(We.copy(m).add(wt.set(.32,.14,0)),o),bellowsDockScreen:Se(v,o),doorScreen:Se(h,o)})}).catch(I=>console.error("[foundry3d] mountKilnMelt3D load failed:",I));function Y(I){T.tongsEquipped=I,T.parts.tongsRig&&(T.parts.tongsRig.visible=I&&T.phase==="pick_ingots")}function te(I){var O,ie,Q,ne,oe,he;if(!(!T.ready||T.disposed||T.phase==="settling"||T.phase==="done")){if(T.pointer.x=I.x,T.pointer.y=I.y,T.pointerDirty=!1,N(),T.phase==="drag_crucible"){const ge=Se(We.copy(T.parts.crucibleRig.position).add(wt.set(0,.25,0)),o);Math.hypot(I.x-ge.x,I.y-ge.y)<175&&(T.dragging="crucible",N(),(O=t.onGrab)==null||O.call(t,"crucible"));return}if(T.phase==="pick_ingots"){if(!T.tongsEquipped){(ie=t.onNeedTongs)==null||ie.call(t);return}const ge=Se(We.copy(M).add(wt.set(0,.06,0)),o),_e=Se(We.copy(f).add(wt.set(0,.06,0)),o);if(!T.ingotsPlaced.copper&&Math.hypot(I.x-ge.x,I.y-ge.y)<135){T.dragging="copper",N(),(Q=t.onGrab)==null||Q.call(t,"copper");return}if(!T.ingotsPlaced.tin&&Math.hypot(I.x-_e.x,I.y-_e.y)<135){T.dragging="tin",N(),(ne=t.onGrab)==null||ne.call(t,"tin");return}return}if(T.phase==="drag_bellows"){const ge=Se(We.copy(T.parts.bellowsRig.position).add(wt.set(.32,.14,0)),o);Math.hypot(I.x-ge.x,I.y-ge.y)<220&&(T.dragging="bellows",N(),(oe=t.onGrab)==null||oe.call(t,"bellows"));return}if(T.phase==="pump_bellows"){const ge=Se(v,o);Math.hypot(I.x-ge.x,I.y-ge.y)<265&&(T.holdingBellows=!0,(he=t.onPumpState)==null||he.call(t,!0))}}}function z(I){!T.ready||T.disposed||(T.pointer.x=I.x,T.pointer.y=I.y,T.pointerDirty=!0)}function U(I){var ie,Q,ne,oe;if(!T.ready||T.disposed)return;if(I&&(T.pointer.x=I.x,T.pointer.y=I.y,T.pointerDirty=!1,N()),T.phase==="pump_bellows"){T.holdingBellows&&(T.holdingBellows=!1,(ie=t.onPumpState)==null||ie.call(t,!1));return}if(!T.dragging)return;const O=T.dragging;if(T.dragging=null,O==="crucible"){const he=Se(We.copy(T.parts.crucibleRig.position).add(wt.set(0,.2,0)),o),ge=Se(c,o),_e=Math.hypot(he.x-ge.x,he.y-ge.y),le=Math.hypot(T.pointer.x-ge.x,T.pointer.y-ge.y);Math.min(_e,le)<240&&(T.phase="pick_ingots",T.crucibleSeatAnim=.001,T.crucibleDropStartPos.copy(T.parts.crucibleRig.position),T.crucibleDropStartScale=T.parts.crucibleRig.scale.x,B.setRingMode(!0),T.parts.ingotCu&&(T.parts.ingotCu.visible=!0),T.parts.ingotSn&&(T.parts.ingotSn.visible=!0),(Q=t.onCrucibleSeated)==null||Q.call(t,{potMouthScreen:Se(We.copy(u).add(wt.set(0,.48,0)),o),copperScreen:Se(We.copy(M).add(wt.set(0,.06,0)),o),tinScreen:Se(We.copy(f).add(wt.set(0,.06,0)),o)}));return}if(O==="copper"||O==="tin"){const he=Se(We.copy(u).add(wt.set(0,.48,0)),o),ge=O==="copper"?T.parts.ingotCu:T.parts.ingotSn,_e=ge?Se(ge.position,o):he,le=Math.hypot(_e.x-he.x,_e.y-he.y),pe=Math.hypot(T.pointer.x-he.x,T.pointer.y-he.y);if(Math.min(le,pe)<210){if(T.ingotsPlaced[O]=!0,T.ingotDropAnim[O]=.001,ge){T.parts.crucibleRig.updateMatrixWorld(!0);const tt=T.parts.crucibleRig.worldToLocal(ge.position.clone());T.parts.crucibleRig.add(ge),ge.position.copy(tt),T.ingotDropStart[O].copy(tt),T.ingotDropStartScale[O]=ge.scale.x}const De=(T.ingotsPlaced.copper?1:0)+(T.ingotsPlaced.tin?1:0);De>=2&&(T.phase="settling",T.settleTimer=0),(ne=t.onIngotDropped)==null||ne.call(t,O,De,he,{copperScreen:Se(We.copy(M).add(wt.set(0,.06,0)),o),tinScreen:Se(We.copy(f).add(wt.set(0,.06,0)),o)})}return}if(O==="bellows"){const he=Se(T.parts.bellowsRig.position,o),ge=Se(h,o),_e=Math.hypot(he.x-ge.x,he.y-ge.y),le=Math.hypot(T.pointer.x-ge.x,T.pointer.y-ge.y);Math.min(_e,le)<320&&(T.bellowsSeated=!0,T.phase="pump_bellows",(oe=t.onBellowsDocked)==null||oe.call(t,Se(v,o)))}}function R(I){var ie,Q,ne;if(T.disposed)return;const O=Math.min(I,.05);if(T.t+=O,T.ready){T.pointerDirty&&(T.pointerDirty=!1,N());const{crucibleRig:oe,moltenPool:he,ingotCu:ge,ingotSn:_e,tongsRig:le,bellowsRig:pe,bTopPivot:De,bAcc:tt}=T.parts;if(T.dragging==="crucible"&&oe?(We.set(j.clamp(_.x,-1.45,1.65),j.clamp(_.y-.14,.14,2.05),S),oe.position.lerp(We,Math.min(1,O*24)),oe.scale.setScalar(j.lerp(oe.scale.x,x,Math.min(1,O*18)))):T.dragging==="copper"&&ge?(We.set(_.x,Math.max(.18,_.y),w),ge.position.lerp(We,Math.min(1,O*26)),ge.scale.setScalar(j.lerp(ge.scale.x,K,Math.min(1,O*18)))):T.dragging==="tin"&&_e?(We.set(_.x,Math.max(.18,_.y),w),_e.position.lerp(We,Math.min(1,O*26)),_e.scale.setScalar(j.lerp(_e.scale.x,K,Math.min(1,O*18)))):T.dragging==="bellows"&&pe&&(We.set(j.clamp(_.x-.24,-1.35,1.55),j.clamp(_.y-.06,.16,1.85),L),pe.position.lerp(We,Math.min(1,O*24)),pe.scale.setScalar(j.lerp(pe.scale.x,E,Math.min(1,O*18))),pe.rotation.x=j.lerp(pe.rotation.x,.06,O*12),pe.rotation.y=j.lerp(pe.rotation.y,-.46,O*12),pe.rotation.z=j.lerp(pe.rotation.z,.08,O*12)),e==="load"&&T.phase==="pick_ingots"&&(!T.ingotsPlaced.copper&&T.dragging!=="copper"&&ge&&(ge.position.lerp(M,Math.min(1,O*12)),ge.scale.setScalar(j.lerp(ge.scale.x,1.12,Math.min(1,O*12)))),!T.ingotsPlaced.tin&&T.dragging!=="tin"&&_e&&(_e.position.lerp(f,Math.min(1,O*12)),_e.scale.setScalar(j.lerp(_e.scale.x,1.12,Math.min(1,O*12))))),T.phase==="drag_crucible"&&T.dragging!=="crucible")oe.position.lerp(g,Math.min(1,O*11)),oe.scale.setScalar(j.lerp(oe.scale.x,1,Math.min(1,O*11)));else if(T.crucibleSeatAnim>0&&T.crucibleSeatAnim<1)if(T.crucibleSeatAnim=Math.min(1,T.crucibleSeatAnim+O*2.15),T.crucibleSeatAnim<.44){const V=Et(T.crucibleSeatAnim/.44);oe.position.lerpVectors(T.crucibleDropStartPos,p,V),oe.position.y+=Math.sin(V*Math.PI)*.14,oe.scale.setScalar(j.lerp(T.crucibleDropStartScale,1,V))}else{const V=Et((T.crucibleSeatAnim-.44)/.56);oe.position.lerpVectors(p,u,V),oe.scale.setScalar(1)}else T.phase!=="drag_crucible"&&(oe.position.lerp(u,Math.min(1,O*12)),oe.scale.setScalar(j.lerp(oe.scale.x,1,Math.min(1,O*12))));for(let V=0;V<2;V++){const Ie=V===0?"copper":"tin";if(T.ingotDropAnim[Ie]>0&&T.ingotDropAnim[Ie]<1){T.ingotDropAnim[Ie]=Math.min(1,T.ingotDropAnim[Ie]+O*2.25);const Xe=T.ingotDropAnim[Ie],Ee=V===0?ge:_e;if(!Ee)continue;const ve=V===0?-.07:.07,gt=V===0?.02:-.02,Ye=V===0?.35:-.35,ze=V===0?.32:-.32;if(Xe<.34){const k=Et(Xe/.34);We.set(ve,.64,gt),Ee.position.lerpVectors(T.ingotDropStart[Ie],We,k),Ee.position.y+=Math.sin(k*Math.PI)*.1,Ee.scale.setScalar(j.lerp(T.ingotDropStartScale[Ie],1.12,k)),Ee.rotation.set(.28*k,Ye,ze*k)}else{const k=(Xe-.34)/.66;let A;if(k<.78){const ee=k/.78;A=j.lerp(.64,.33,ee*ee)}else{const ee=(k-.78)/.22;A=.33+Math.sin(ee*Math.PI)*.022}Ee.position.set(ve,A,gt),Ee.scale.setScalar(1.12),Ee.rotation.set(.28,Ye,ze)}}}if(le&&le.visible)if(le.scale.setScalar(j.lerp(le.scale.x,b,Math.min(1,O*14))),T.phase==="settling")le.position.lerp(P,Math.min(1,O*7.5)),le.rotation.x=j.lerp(le.rotation.x,.14,O*8),le.rotation.y=j.lerp(le.rotation.y,-.32,O*8),le.rotation.z=j.lerp(le.rotation.z,.42,O*8);else{const V=T.dragging==="copper"&&ge?ge.position:T.dragging==="tin"&&_e?_e.position:_;le.position.lerp(V,Math.min(1,O*20)),le.rotation.set(.28,-.22,T.dragging?-.18:.12)}if(T.phase==="settling"&&(T.settleTimer+=O,T.ingotDropAnim.copper>=1&&T.ingotDropAnim.tin>=1&&T.settleTimer>=.48&&!T.settledNotified)){T.settledNotified=!0,T.phase="done",le&&(le.visible=!1);const Ie=Se(We.copy(u).add(wt.set(0,.48,0)),o);(ie=t.onAllIngotsSettled)==null||ie.call(t,Ie)}if(pe&&pe.visible){if(T.phase==="drag_bellows"&&T.dragging!=="bellows"?(pe.position.lerp(m,Math.min(1,O*11)),pe.scale.setScalar(j.lerp(pe.scale.x,As,Math.min(1,O*11))),pe.rotation.x=j.lerp(pe.rotation.x,.08,O*10),pe.rotation.y=j.lerp(pe.rotation.y,-.36,O*10),pe.rotation.z=j.lerp(pe.rotation.z,.06,O*10)):T.bellowsSeated&&(pe.position.lerp(y,Math.min(1,O*12)),pe.scale.setScalar(j.lerp(pe.scale.x,As,Math.min(1,O*12))),pe.rotation.x=j.lerp(pe.rotation.x,sr.x,O*12),pe.rotation.y=j.lerp(pe.rotation.y,sr.y,O*12),pe.rotation.z=j.lerp(pe.rotation.z,sr.z,O*12)),T.phase==="pump_bellows"&&T.holdingBellows){T.pumpPhase+=O*7.8;const V=.26+.74*(Math.sin(T.pumpPhase)*.5+.5);T.bellowsSqueeze=j.lerp(T.bellowsSqueeze,V,Math.min(1,O*18))}else T.bellowsSqueeze=j.lerp(T.bellowsSqueeze,1,Math.min(1,O*8));De&&(De.rotation.z=.1+.42*T.bellowsSqueeze),tt&&(tt.scale.y=.24+.76*T.bellowsSqueeze)}if(e==="melt"&&T.phase==="pump_bellows"){T.melt+=T.holdingBellows?.155*O:-.015*O,T.melt=j.clamp(T.melt,0,1),(Q=t.onMeltTick)==null||Q.call(t,T.melt,T.holdingBellows,Se(d,o),Se(We.copy(u).add(wt.set(0,.48,0)),o));const V=Et(T.melt),Ie=[ge,_e];for(let Xe=0;Xe<Ie.length;Xe++){const Ee=Ie[Xe];Ee&&(Ee.position.y=j.lerp(.33,.14,V),Ee.scale.setScalar(1.12*Math.max(.05,1-V*.65)),Ee.visible=T.melt<.88,Ee.traverse(ve=>{ve.isMesh&&ve.material&&ve.material.emissive&&(ve.material.emissive.setRGB(1,.36+.35*V,.04),ve.material.emissiveIntensity=V*3.4)}))}if(he){const Xe=Et(Math.max(0,(T.melt-.18)/.82));he.visible=Xe>.02,he.visible&&(he.position.y=j.lerp(.14,.445,Xe),he.scale.setScalar(j.lerp(.76,1.01,Xe)),he.rotation.y+=O*(.45+Xe*1.1)),H.intensity=Xe*4.2}T.melt>=1&&(T.phase="done",T.holdingBellows=!1,(ne=t.onMeltComplete)==null||ne.call(t,Se(We.copy(u).add(wt.set(0,.48,0)),o)))}else e==="melt"&&T.phase==="done"&&he&&he.visible&&(he.rotation.y+=O*.9);const vt=e==="melt"&&T.holdingBellows?1.32:e==="melt"?.68+T.melt*.32:.68;T.fireIntensity=j.lerp(T.fireIntensity,vt,Math.min(1,O*7)),B.setIntensity(T.fireIntensity),B.update(O);const $e=.72+T.fireIntensity*.56,be=(.9+Math.sin(T.t*16.4)*.06+Math.sin(T.t*27.8)*.04)*$e;fn(T.parts.cb3,2.8*be),fn(T.parts.cdoor,3.2*be),X.intensity=5.6*be,W.intensity=4.4*be}n.render(s,o)}function D(){var I;T.disposed=!0,(I=B.group.parent)==null||I.remove(B.group),B.dispose(),r(),Tt(s),Fn(n,i)}return{setTongsEquipped:Y,down:te,move:z,up:U,tick:R,destroy:D}}function fd(i,e,t="pour",n={}){const s=e!=="chuong",r=si(i,.94),o=new On,a=Kn(o,r,.72,!0);o.add(xi(0,.54));const l=new Ht(32,it/st,.1,30);l.position.set(0,2.75,4.42),l.lookAt(0,.72,0),l.setViewOffset(it,st,-100,-14,it,st);const c=new et;o.add(c);const h=new F(-.62,0,0),d=new F(h.x,.9,h.z),u=new F(h.x,1.39,h.z),p=new F(1.14,0,.12),g=new F(p.x,s?.94:1.18,p.z),{pitLight:M,doorLight:f}=Ca(c,h),m=so({intensity:.78,ringMode:!0}),y=new Xn(16755238,4.4,3.8,1.5);y.position.set(u.x,u.y+.16,u.z+.08),c.add(y);const v=new Xn(16750618,0,3.6,1.5);v.position.copy(g).add(new F(0,.12,.12)),c.add(v);const S=new et;S.visible=!1;const w=new Qn({color:16774592}),L=new Qn({color:16746516,transparent:!0,opacity:.72,blending:or,depthWrite:!1}),x=hd(18,10,w),b=hd(18,10,L);S.add(b.mesh,x.mesh);const K=new Sa(.085,24);K.rotateX(-Math.PI/2);const E=new Qn({color:16764736,transparent:!0,opacity:0}),X=new Ct(K,E);X.position.copy(g).add(new F(0,-.015,0)),c.add(S,X);const W=1.08,H=Rs(l.position.z,W,.3),B=new yi,$=new $t(new F(0,0,1),-W),Z=new F(.55,1.38,W),_={disposed:!1,ready:!1,t:0,active:t==="pour",ladleVisible:t==="pour",lv:t==="pour"?1:0,fill:0,pointer:{x:1200,y:360},pointerDirty:!1,pointerDown:!1,scoopAnim:0,pourTilt:0,pourFlow:0,spillTimer:0,warnedSpill:!1,refillNotified:!1,done:!1,parts:{}};function P(){Aa(_.pointer.x,_.pointer.y,l,B),B.ray.intersectPlane($,Z),Z.x=j.clamp(Z.x,-1.55,1.7),Z.y=j.clamp(Z.y,.25,2.2)}function T(R,D,I,O){if(I<=.02){S.visible=!1;return}S.visible=!0;const ie=Math.sin(O*22)*.005*I;yl.set(j.lerp(R.x,D.x,.38)+ie,j.lerp(R.y,D.y,.22)+.03,j.lerp(R.z,D.z,.45));const Q=(.014+.005*Math.sin(O*18))*I,ne=Q*1.85;x.update(R,yl,D,Q),b.update(R,yl,D,ne)}Promise.all([Pt("./models/foundry_kiln.glb"),Pt("./models/crucible_set.glb"),Pt(`./models/mold_${e}.glb`),Pt("./models/ladle_3d.glb")]).then(([R,D,I,O])=>{var Xe;if(_.disposed)return;Lt(R),Lt(D),Lt(I),Lt(O),Ra(R);const ie=bt(R,"Kiln_Body"),Q=bt(R,"Coal_Bed_3"),ne=bt(R,"Coal_Door"),oe=new et;oe.position.copy(h),[ie,Q,ne].forEach(Ee=>{Ee&&(Ee.position.set(0,0,0),oe.add(Ee))}),fn(Q,3.2),fn(ne,3.4),oe.add(m.group),c.add(oe);const he=bt(D,"Crucible"),ge=bt(D,"Molten_Pool"),_e=new et;he&&_e.add(he),ge&&(xc(ge,2.2),ge.position.set(0,.445,0),ge.scale.setScalar(1.01),_e.add(ge)),_e.position.copy(d),c.add(_e);const le=new et;le.position.copy(p);const pe=I.getObjectByName("Thao");pe&&(pe.visible=!1);let De=.96,tt=0;if(s){tt=.42,De=1.04;const Ee=new ur(.6,.65,tt,28),ve=new ps({color:4928294,roughness:.94,metalness:.02}),gt=new Ct(Ee,ve);gt.position.y=tt*.5,gt.castShadow=!0,gt.receiveShadow=!0,le.add(gt)}I.traverse(Ee=>{Ee.isMesh&&Ee.material&&!Ee.name.includes("Clamps")&&(Array.isArray(Ee.material)?Ee.material:[Ee.material]).forEach(gt=>{gt.metalness<.4&&gt.color.setRGB(.66,.4,.31)})}),I.position.set(0,tt,0),I.scale.setScalar(De),I.rotation.y=-.22,le.add(I),c.add(le),le.updateMatrixWorld(!0);const vt=I.getObjectByName("Clamps_Funnel");let $e=null;if(vt&&vt.traverse(Ee=>{if(!$e&&Ee.isMesh&&Ee.material){const ve=Array.isArray(Ee.material)?Ee.material[0]:Ee.material;ve&&(ve.metalness??0)<.4&&($e=Ee)}}),$e){const Ee=new ii().setFromObject($e);g.set((Ee.min.x+Ee.max.x)*.5,Ee.max.y-.012,(Ee.min.z+Ee.max.z)*.5)}else g.set(s?-.49:0,s?.525:1.29,s?-.08:0).applyMatrix4(I.matrixWorld);X.scale.setScalar(s?.94:1.04),X.position.set(g.x,g.y-.008,g.z),v.position.set(g.x,g.y+.14,g.z+.1);const be=bt(O,"Ladle_Body"),V=bt(O,"Ladle_Molten"),Ie=new et;be&&(be.position.set(0,0,0),be.scale.setScalar(1.25),Ie.add(be)),V&&(xc(V,2.3),V.visible=_.lv>.02),Ie.visible=_.ladleVisible,Ie.position.set(.55,1.48,W),Ie.scale.setScalar(H),c.add(Ie),_.parts={cb3:Q,cdoor:ne,moltenPool:ge,moldRig:le,ladleRig:Ie,ladleMolten:V},_.ready=!0,r.render(o,l),(Xe=n.onReady)==null||Xe.call(n,{potScreen:Se(u,l),funnelScreen:Se(g,l),ringScreen:Se(We.set(p.x+.68,s?1.06:g.y+.06,p.z),l)})}).catch(R=>console.error("[foundry3d] mountKilnPour3D load failed:",R));function G(R){_.active=R,_.ladleVisible=R,_.parts.ladleRig&&(_.parts.ladleRig.visible=R)}function N(R){var O,ie,Q;if(!_.ready||_.disposed||_.done)return;_.pointer.x=R.x,_.pointer.y=R.y,_.pointerDirty=!1,P(),_.pointerDown=!0;const D=Se(u,l),I=Math.hypot(R.x-D.x,R.y-D.y);if(t==="scoop"){if(!_.active){(O=n.onNeedLadle)==null||O.call(n);return}I<195&&_.scoopAnim<=0&&(_.scoopAnim=1,_.lv=1,_.done=!0,_.parts.ladleMolten&&(_.parts.ladleMolten.visible=!0),(ie=n.onScoopComplete)==null||ie.call(n,D));return}t==="pour"&&_.active&&_.lv<=.01&&I<205&&(_.scoopAnim=1,_.lv=1,_.refillNotified=!1,_.parts.ladleMolten&&(_.parts.ladleMolten.visible=!0),(Q=n.onRefill)==null||Q.call(n,D,Se(g,l)))}function Y(R){!_.ready||_.disposed||(_.pointer.x=R.x,_.pointer.y=R.y,_.pointerDirty=!0)}function te(){_.pointerDown=!1,_.warnedSpill=!1,_.spillTimer=0}function z(R){var I,O,ie,Q,ne;if(_.disposed)return;const D=Math.min(R,.05);if(_.t+=D,_.ready){_.pointerDirty&&(_.pointerDirty=!1,P());const{cb3:oe,cdoor:he,moltenPool:ge,ladleRig:_e,ladleMolten:le}=_.parts;ge&&(ge.rotation.y+=D*.55),m.update(D);const pe=.92+Math.sin(_.t*15.8)*.05+Math.sin(_.t*26.3)*.03;fn(oe,3.1*pe),fn(he,3.4*pe),M.intensity=5.4*pe,f.intensity=4.2*pe,y.intensity=4.4*pe;const De=Se(g,l),tt=t==="pour"&&_.active&&!_.done&&_.pointerDown&&_.lv>.005&&_.scoopAnim<=0&&Math.hypot(_.pointer.x-De.x,_.pointer.y-(De.y-30))<210,vt=tt?1:0;_.pourTilt=j.lerp(_.pourTilt,vt,Math.min(1,D*11));const $e=tt?1:0;if(_.pourFlow=j.lerp(_.pourFlow,$e,Math.min(1,D*13)),_e&&_e.visible){if(_.scoopAnim>0){_.scoopAnim=Math.max(0,_.scoopAnim-D*2);const be=Math.sin(_.scoopAnim*Math.PI);We.copy(u).add(wt.set(.08,.24-be*.22,.04)),_e.position.lerp(We,Math.min(1,D*14)),_e.scale.setScalar(j.lerp(_e.scale.x,1,Math.min(1,D*16))),_e.rotation.set(.18,-.15,-.25+be*.58)}else tt||_.pourTilt>.08?(We.set(g.x+(s?.3:.32),g.y+(s?.41:.44)-_.pourTilt*.04,g.z+.05),_e.position.lerp(We,Math.min(1,D*14)),_e.scale.setScalar(j.lerp(_e.scale.x,1,Math.min(1,D*16))),_e.rotation.set(.22*(1-_.pourTilt)+.14*_.pourTilt,-.12,.05+_.pourTilt*.62)):(We.copy(Z).add(wt.set(.14,.04,0)),_e.position.lerp(We,Math.min(1,D*16)),_e.scale.setScalar(j.lerp(_e.scale.x,H,Math.min(1,D*14))),_e.rotation.set(j.lerp(_e.rotation.x,.24,D*10),j.lerp(_e.rotation.y,-.15,D*10),j.lerp(_e.rotation.z,.04,D*10)));le&&(le.visible=_.lv>.015,le.visible&&(le.position.y=j.lerp(-.11,0,_.lv),le.scale.setScalar(j.lerp(.62,1,_.lv)),le.rotation.y+=D*.85))}_.pourFlow>.02&&_e?(_e.updateMatrixWorld(!0),We.set(-.28,-.02,0).applyMatrix4(_e.matrixWorld),wt.set(g.x,g.y-.015,g.z),T(We,wt,_.pourFlow,_.t)):S.visible=!1,E.opacity=Math.min(.95,_.pourFlow*.95+(_.fill>.85?(_.fill-.85)*4.5:0)),v.intensity=(_.pourFlow*3.1+_.fill*.9)*pe,t==="pour"&&_.active&&!_.done&&(tt?(_.lv=Math.max(0,_.lv-.4*D),_.fill=Math.min(1,_.fill+.25*D),_.spillTimer=0,(I=n.onPourTick)==null||I.call(n,{pouring:!0,lv:_.lv,fill:_.fill,flow:_.pourFlow,funnelScreen:De})):((O=n.onPourTick)==null||O.call(n,{pouring:!1,lv:_.lv,fill:_.fill,flow:_.pourFlow,funnelScreen:De}),_.pointerDown&&_.lv>.01?(_.spillTimer+=D,_.spillTimer>.78&&!_.warnedSpill&&(_.warnedSpill=!0,(ie=n.onSpillWarn)==null||ie.call(n))):_.spillTimer=0),_.lv<=.005&&_.fill<.995&&!_.refillNotified&&(_.refillNotified=!0,(Q=n.onNeedRefill)==null||Q.call(n,Se(u,l))),_.fill>=.995&&(_.done=!0,_.pointerDown=!1,_.parts.ladleRig&&(_.parts.ladleRig.visible=!1),S.visible=!1,(ne=n.onPourComplete)==null||ne.call(n,De)))}r.render(o,l)}function U(){var R;_.disposed=!0,(R=m.group.parent)==null||R.remove(m.group),m.dispose(),a(),Tt(o),Fn(r,i)}return{setLadleActive:G,down:N,move:Y,up:te,tick:z,destroy:U}}const Xf=256,pd=new Ke,Gr=new ii,md=new F,ni=new F,Yf=new F,Vi=new F,gd=new F,_d=new qn,yd=new F(0,1,0);function fr(i,e,t,n){pd.set(i/it*2-1,-(e/st)*2+1),n.setFromCamera(pd,t)}function wn(i,e){if(!i)return null;let t=i.getObjectByName(e);return t||(i.traverse(n=>{!t&&n.name&&n.name.startsWith(e)&&(t=n)}),t)}function qf(i){let e=i>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function Kf(i,e,t){const n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,o=n*n+s*s+r*r;if(o<1e-6)return Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z);const a=Math.max(0,Math.min(1,((i.x-e.x)*n+(i.y-e.y)*s+(i.z-e.z)*r)/o)),l=e.x+n*a,c=e.y+s*a,h=e.z+r*a;return Math.hypot(i.x-l,i.y-c,i.z-h)}function gS(i){const e=wn(i,"Kiln_Body");e&&e.traverse(t=>{t.isMesh&&t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach((s,r)=>{r===0?s.color.setRGB(.62,.48,.43):s.color.setRGB(.5,.42,.38),s.roughness=.94,s.normalScale&&s.normalScale.set(1.75,1.75)})})}function Vo(i,e){i&&i.traverse(t=>{t.isMesh&&t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(s=>{s.emissive&&(s.emissive.setRGB(1,.42,.07),s.emissiveIntensity=e)})})}function fa(i,e,t,n,s,r,o,a="38, 38, 38"){const l=(t%1+1)%1,c=(n%1+1)%1,h=l*e,d=c*e,u=[0];h<s&&u.push(e),h>e-s&&u.push(-e);const p=[0];d<s&&p.push(e),d>e-s&&p.push(-e),i.save(),i.globalCompositeOperation=r==="erase"?"destination-out":"source-over";for(let g=0;g<u.length;g++)for(let M=0;M<p.length;M++){const f=h+u[g],m=d+p[M],y=i.createRadialGradient(f,m,s*.14,f,m,s);r==="erase"?(y.addColorStop(0,`rgba(0, 0, 0, ${o})`),y.addColorStop(.6,`rgba(0, 0, 0, ${(o*.72).toFixed(3)})`),y.addColorStop(1,"rgba(0, 0, 0, 0)")):(y.addColorStop(0,`rgba(${a}, ${o})`),y.addColorStop(.62,`rgba(${a}, ${(o*.74).toFixed(3)})`),y.addColorStop(1,`rgba(${a}, 0)`)),i.fillStyle=y,i.beginPath(),i.arc(f,m,s,0,Math.PI*2),i.fill()}i.restore()}function $f(i,e,t,n,s=7){i.updateMatrixWorld(!0),Gr.setFromObject(i);const r=Gr.min,o=Gr.max;let a=1/0,l=-1/0,c=1/0,h=-1/0;for(let p=0;p<2;p++)for(let g=0;g<2;g++)for(let M=0;M<2;M++){md.set(p?o.x:r.x,g?o.y:r.y,M?o.z:r.z);const f=Se(md,t);f.x<a&&(a=f.x),f.x>l&&(l=f.x),f.y<c&&(c=f.y),f.y>h&&(h=f.y)}a=Math.max(0,a),l=Math.min(it,l),c=Math.max(0,c),h=Math.min(st,h);const d=p=>{const g=[],M=Math.max(12,(l-a)/p),f=Math.max(12,(h-c)/p);for(let m=0;m<p;m++){const y=a+(m+.5)*M;for(let v=0;v<p;v++){const S=c+(v+.5)*f;fr(y,S,t,n);const w=n.intersectObjects(e,!1);if(w.length>0){const L=i.worldToLocal(w[0].point.clone());g.push({localPt:L,cov:0})}}}return g};let u=d(s);return u.length<10&&(u=d(s+2)),u.length===0&&u.push({localPt:new F(0,.5,.15),cov:0}),u}function _S(i,e,t={}){const n=e!=="chuong",s=si(i,.94),r=new On,o=Kn(r,s,.65,!0);r.add(xi(0,.54));const a=new Ht(32,it/st,.1,30);a.position.set(0,2.28,4.32),a.lookAt(0,.64,0),a.setViewOffset(it,st,-100,-14,it,st),a.updateMatrixWorld(!0);const l=new et;r.add(l);const c=new F(-.66,0,-.04),h=new F(1.06,0,.16),d=n?.36:0,u=1.02,p=new F(h.x,d+(n?.25:.52),h.z),g=new F(h.x,d+(n?.56:1.18),h.z),M=new Xn(16742168,2.4,5,1.5);M.position.set(c.x,1.24,c.z+.05),l.add(M);const f=new Xn(16735758,1.9,4,1.5);f.position.set(c.x,.34,c.z+.62),l.add(f);const m=new Xn(16733458,3.4,3.6,1.5);m.position.set(h.x,p.y+.12,h.z+.36),l.add(m);const y=so({intensity:.36,ringMode:!1,upperScale:.72,lowerScale:.85}),v=1.08,S=h.z+.36,w=(a.position.z-v)/(a.position.z-S),L=new yi,x=new $t(new F(0,0,1),-v),b=new F(h.x+.32,p.y+.18,v),K=3.2,E={disposed:!1,ready:!1,t:0,phase:"cooling",coolTime:0,hammerEquipped:!1,hits:0,swinging:!1,swingT:0,swingImpactFired:!1,swingTarget:p.clone(),swingHitScreen:{x:1260,y:540},moldShake:0,unveilAnim:0,latestPointer:{x:1260,y:520},pointerDirty:!1,flyingPieces:[],hotMats:[],parts:{}};function X(N){const Y=Math.max(0,Math.min(1,N));for(let te=0;te<E.hotMats.length;te++){const z=E.hotMats[te];z.emissive&&(z.emissive.setRGB(1,.28+.1*Y,.04),z.emissiveIntensity=Y*1.55)}m.intensity=Y*3.4}function W(N,Y,te,z=.065,U=!1){if(!N)return;l.updateMatrixWorld(!0),N.visible=!0;let R=N;if(U){Gr.setFromObject(N);const D=new et;Gr.getCenter(D.position),l.add(D),D.updateMatrixWorld(!0),D.attach(N),R=D}else l.attach(N);E.flyingPieces.push({mesh:R,vel:Y,rotVel:te,floorY:z,settled:!1})}function H(N,Y){if(!N)return;N.visible=!0,l.updateMatrixWorld(!0);const te=[...N.children],z=p;for(let U=0;U<te.length;U++){const R=te[U];R.visible=!0,l.attach(R);const D=R.position.x-z.x,I=R.position.y-z.y,O=R.position.z-z.z,ie=Math.hypot(D,O);let Q,ne,oe;if(ie<.08)Q=.72+(Math.random()-.5)*.4,ne=2.95+Math.random()*.55,oe=.65+Math.random()*.35;else{const ge=D/ie,_e=O/ie,le=(Y?1.55:1.75)+Math.random()*.85;Q=ge*le,oe=_e*le,_e>.25&&(Q+=(ge>=0?1:-1)*(.85+Math.random()*.45),oe*=.65),ne=(Y?1.95:1.35)+Math.max(0,I)*1.1+Math.random()*.85}const he=new F((Math.random()-.5)*14,(Math.random()-.5)*12,(Math.random()-.5)*14);E.flyingPieces.push({mesh:R,vel:new F(Q,ne,oe),rotVel:he,floorY:.055+Math.random()*.035,settled:!1})}}function B(){var ie,Q,ne,oe;E.hits+=1;const N=E.hits,Y=Se(p,a),te={x:E.swingHitScreen.x,y:E.swingHitScreen.y},{clamps:z,shellIntact:U,cracks1:R,chunksUpper:D,chunksLower:I,rawWrapper:O}=E.parts;N===1?(E.moldShake=1,R&&(R.visible=!0),z&&W(z,new F(2.25,2.95,.48),new F(-5.6,4.2,-7.8),.16,!0),(ie=t.onHit)==null||ie.call(t,1,te,Y)):N===2?(E.moldShake=1.35,U&&(U.visible=!1),O&&(O.visible=!0),I&&(I.visible=!0),H(D,!0),(Q=t.onHit)==null||Q.call(t,2,te,Y)):N>=3&&(E.moldShake=1.65,E.phase="done",E.unveilAnim=.001,H(I,!1),O&&(O.visible=!0),(ne=t.onHit)==null||ne.call(t,3,te,Y),(oe=t.onComplete)==null||oe.call(t,Y))}Promise.all([Pt("./models/foundry_kiln.glb"),Pt(`./models/cracked_mold_${e}.glb`),Pt(`./models/raw_bronze_${e}.glb`),Pt("./models/tools_finish.glb")]).then(([N,Y,te,z])=>{var $e;if(E.disposed){Tt(N),Tt(Y),Tt(te),Tt(z);return}Lt(N),Lt(Y),Lt(te),Lt(z),gS(N);const U=wn(N,"Kiln_Body"),R=wn(N,"Coal_Bed_3"),D=wn(N,"Coal_Door"),I=new et;I.position.copy(c),[U,R,D].forEach(be=>{be&&(be.position.set(0,0,0),I.add(be))}),Vo(R,1.35),Vo(D,1.55),I.add(y.group),l.add(I);const O=new et;if(O.position.copy(h),l.add(O),n){const be=new ur(.6,.65,d,28),V=new ps({color:4928294,roughness:.94,metalness:.02}),Ie=new Ct(be,V);Ie.position.y=d*.5,Ie.castShadow=!0,Ie.receiveShadow=!0,O.add(Ie)}const ie=new et;ie.position.set(0,d,0),ie.scale.setScalar(u),ie.rotation.y=-.16,O.add(ie);const Q=wn(Y,"Mold_Clamps"),ne=wn(Y,"Mold_Shell_Intact"),oe=wn(Y,"Mold_Cracks_1"),he=wn(Y,"Mold_Chunks_Upper"),ge=wn(Y,"Mold_Chunks_Lower");oe&&(oe.visible=!1),he&&(he.visible=!1),ge&&(ge.visible=!1),ne&&ne.traverse(be=>{be===oe||be.name&&be.name.startsWith("Mold_Cracks")||be.isMesh&&be.material&&(Array.isArray(be.material)?be.material:[be.material]).forEach(Ie=>E.hotMats.push(Ie))}),Q&&Q.traverse(be=>{be.isMesh&&be.material&&(Array.isArray(be.material)?be.material:[be.material]).forEach(Ie=>E.hotMats.push(Ie))}),X(1),ie.add(Y);const _e=new et;n?(te.position.set(0,-.5,0),_e.add(te),_e.rotation.set(-Math.PI*.5,0,0),_e.position.set(0,.2,0)):(te.position.set(0,.01,0),_e.add(te)),_e.visible=!1,ie.add(_e);const le=wn(z,"Tool_Hammer"),pe=new et;le&&(le.position.set(0,0,0),le.scale.setScalar(1.26),pe.add(le)),pe.visible=!1,pe.position.copy(b),pe.scale.setScalar(w),l.add(pe),Tt(z),E.parts={cb3:R,cdoor:D,moldHolder:ie,clamps:Q,shellIntact:ne,cracks1:oe,chunksUpper:he,chunksLower:ge,rawWrapper:_e,hammerRig:pe},E.ready=!0,s.render(r,a);const De=Se(p,a),tt=Se(g,a),vt=Se(g.clone().add(new F(.58,-.05,0)),a);($e=t.onReady)==null||$e.call(t,{moldScreen:De,moldTopScreen:tt,ringScreen:vt,kilnScreen:Se(new F(c.x,1.15,c.z),a)})}).catch(N=>console.error("[finish3d] mountBreakMold3D load failed:",N));function $(N){E.hammerEquipped=!!N,E.parts.hammerRig&&(E.parts.hammerRig.visible=E.hammerEquipped&&E.phase==="hammer")}function Z(N){var te;if(!E.ready||E.disposed||(E.latestPointer.x=N.x,E.latestPointer.y=N.y,E.pointerDirty=!0,E.phase!=="hammer"||E.swinging||E.hits>=3))return;if(!E.hammerEquipped){(te=t.onNeedHammer)==null||te.call(t);return}const Y=Se(p,a);if(Math.hypot(N.x-Y.x,N.y-Y.y)<255){E.swinging=!0,E.swingT=0,E.swingImpactFired=!1,E.swingHitScreen.x=N.x,E.swingHitScreen.y=N.y;const z=j.clamp((N.x-Y.x)/380,-.25,.25),U=n?.16:.22;E.swingTarget.set(p.x+z,p.y+U,p.z+.28)}}function _(N){!E.ready||E.disposed||(E.latestPointer.x=N.x,E.latestPointer.y=N.y,E.pointerDirty=!0)}function P(){}function T(N){var te,z;if(E.disposed)return;const Y=Math.min(N,.05);if(E.t+=Y,E.ready){E.pointerDirty&&(E.pointerDirty=!1,fr(E.latestPointer.x,E.latestPointer.y,a,L),L.ray.intersectPlane(x,ni)&&b.set(j.clamp(ni.x,-1.15,1.85),j.clamp(ni.y,.22,1.66),v));const U=Math.min(1,E.coolTime/K),R=j.lerp(.36,.2,U);y.setIntensity(R),y.update(Y);const D=.9+Math.sin(E.t*14.2)*.06+Math.sin(E.t*23.7)*.04,I=j.lerp(1.4,.72,U)*D;if(Vo(E.parts.cb3,I),Vo(E.parts.cdoor,I*1.15),M.intensity=I*1.7,f.intensity=I*1.3,E.phase==="cooling"){E.coolTime+=Y;const ne=Math.min(1,E.coolTime/K);X(1-Et(ne)),(te=t.onCoolTick)==null||te.call(t,ne,Se(g,a)),ne>=1&&(E.phase="hammer",X(0),(z=t.onCoolComplete)==null||z.call(t,Se(p,a)))}const{hammerRig:O,moldHolder:ie,rawWrapper:Q}=E.parts;if(O)if(E.swinging){O.visible=!0,E.swingT=Math.min(1,E.swingT+Y*2.95);const ne=E.swingT,oe=E.swingTarget.z+.08;let he=0,ge=-.38,_e=v,le=w;if(ne<.24){const pe=Et(ne/.24);he=pe*.34,ge=j.lerp(-.38,-1.18,pe),_e=j.lerp(v,v+.08,pe),le=w}else if(ne<.44){const pe=Et((ne-.24)/.2);he=(1-pe)*.34-pe*.06,ge=j.lerp(-1.18,.48,pe),_e=j.lerp(v+.08,oe,pe),le=j.lerp(w,1,pe)}else{const pe=Et((ne-.44)/.56);he=-.06*(1-pe)+Math.sin(pe*Math.PI)*.16,ge=j.lerp(.48,-.38,pe),_e=j.lerp(oe,v,pe),le=j.lerp(1,w,pe)}O.position.set(E.swingTarget.x+.08,E.swingTarget.y+he,_e),O.rotation.set(.16,-.22,ge),O.scale.setScalar(le),ne>=.42&&!E.swingImpactFired&&(E.swingImpactFired=!0,B()),ne>=1&&(E.swinging=!1,E.phase==="done"&&(O.visible=!1))}else if(E.hammerEquipped&&E.phase==="hammer"){O.visible=!0,O.position.lerp(b,Math.min(1,Y*16));const ne=j.lerp(O.scale.x,w,Math.min(1,Y*14));O.scale.setScalar(ne),O.rotation.x=j.lerp(O.rotation.x,.18,Y*12),O.rotation.y=j.lerp(O.rotation.y,-.24,Y*12),O.rotation.z=j.lerp(O.rotation.z,-.38+Math.sin(E.t*3.4)*.06,Y*10)}else O.visible=!1;if(ie)if(E.moldShake>0){E.moldShake=Math.max(0,E.moldShake-Y*3.8);const ne=E.moldShake*E.moldShake;ie.position.set(Math.sin(E.t*68)*.032*ne,d,Math.cos(E.t*59)*.024*ne),ie.rotation.z=Math.sin(E.t*52)*.045*ne}else ie.position.set(0,d,0),ie.rotation.z=0;if(E.unveilAnim>0&&Q){E.unveilAnim=Math.min(1,E.unveilAnim+Y*1.45);const ne=Et(E.unveilAnim);n?(Q.rotation.x=j.lerp(-Math.PI*.5,-.34,ne),Q.position.y=j.lerp(.2,.56,ne),Q.rotation.y=Math.sin(E.t*1.2)*.14*ne):Q.rotation.y+=Y*.55*ne}for(let ne=0;ne<E.flyingPieces.length;ne++){const oe=E.flyingPieces[ne];oe.settled||(oe.vel.y-=9.8*Y,oe.mesh.position.addScaledVector(oe.vel,Y),oe.mesh.rotation.x+=oe.rotVel.x*Y,oe.mesh.rotation.y+=oe.rotVel.y*Y,oe.mesh.rotation.z+=oe.rotVel.z*Y,oe.mesh.position.y<=oe.floorY&&oe.vel.y<0&&(oe.mesh.position.y=oe.floorY,Math.abs(oe.vel.y)<.35&&Math.hypot(oe.vel.x,oe.vel.z)<.16?(oe.vel.set(0,0,0),oe.rotVel.set(0,0,0),oe.settled=!0):(oe.vel.y=Math.abs(oe.vel.y)*.32,oe.vel.x*=.68,oe.vel.z*=.68,oe.rotVel.multiplyScalar(.55))))}}s.render(r,a)}function G(){E.disposed=!0,y.dispose(),o(),Tt(r),Fn(s,i)}return{setHammerEquipped:$,down:Z,move:_,up:P,tick:T,destroy:G}}function yS(i,e,t){const n=qf(t);i.save(),i.globalCompositeOperation="source-over",i.clearRect(0,0,e,e),i.fillStyle="rgba(42, 33, 25, 0.72)",i.fillRect(0,0,e,e);for(let s=0;s<24;s++){const r=n()*e,o=n()*e,a=(.09+n()*.18)*e,l=i.createRadialGradient(r,o,a*.12,r,o,a);s%3===0?(l.addColorStop(0,"rgba(92, 74, 56, 0.42)"),l.addColorStop(1,"rgba(92, 74, 56, 0)")):(l.addColorStop(0,"rgba(24, 18, 14, 0.55)"),l.addColorStop(1,"rgba(24, 18, 14, 0)")),i.fillStyle=l;for(let c=-1;c<=1;c++){const h=r+c*e;if(!(h+a<0||h-a>e))for(let d=-1;d<=1;d++){const u=o+d*e;u+a<0||u-a>e||(i.beginPath(),i.arc(h,u,a,0,Math.PI*2),i.fill())}}}for(let s=0;s<240;s++){const r=n()*e,o=n()*e,a=.8+n()*2;i.fillStyle=n()<.65?"rgba(20, 15, 11, 0.55)":"rgba(132, 108, 82, 0.35)",i.beginPath(),i.arc(r,o,a,0,Math.PI*2),i.fill()}i.restore()}function xS(i,e,t={}){const n=e!=="chuong",s=.8,r=si(i,1.02),o=new On,a=Kn(o,r,.52,!1);o.add(xi(0,.46));const l=new Ht(32,it/st,.1,30);l.position.set(0,1.06,3.08),l.lookAt(0,.52,0),l.setViewOffset(it,st,-195,-24,it,st),l.updateMatrixWorld(!0);const c=new et;o.add(c);const h=new et;h.position.set(0,0,0),c.add(h);const d=.78,u=.28,p=(l.position.z-d)/(l.position.z-u),g=new yi,M=new $t(new F(0,0,1),-d),f=new F(.22,.56,d),m=new F(.18,.56,u),y=new F(0,0,1),v={disposed:!1,ready:!1,done:!1,toolEquipped:!1,t:0,down:!1,hitOnSurface:!1,rubPhase:0,strokeVelX:0,strokeVelY:0,coverage:0,progress:0,latestPointer:{x:1e3,y:520},hoverDirty:!1,pendingStroke:null,lastRawDragPt:null,resetStrokeAfterFlush:!1,prevHitEntry:null,prevHitUV:new Ke,prevLocalHit:null,bodyMeshes:[],rayTargets:[],paintEntries:[],cells:[],burrsObj:null,fileRig:null};function S(_,P,T){const G=Xf,N=document.createElement("canvas");N.width=G,N.height=G;const Y=N.getContext("2d");let te=!1;if(P.map&&P.map.image)try{Y.drawImage(P.map.image,0,0,G,G),Y.globalCompositeOperation="screen",Y.fillStyle="rgba(138, 108, 62, 0.54)",Y.fillRect(0,0,G,G),Y.globalCompositeOperation="source-over",Y.fillStyle="rgba(178, 142, 84, 0.24)",Y.fillRect(0,0,G,G),te=!0}catch{te=!1}te||(Y.fillStyle="#b48d52",Y.fillRect(0,0,G,G));const z=document.createElement("canvas");z.width=G,z.height=G;const U=z.getContext("2d");yS(U,G,4201+T*131);const R=document.createElement("canvas");R.width=G,R.height=G;const D=R.getContext("2d");D.drawImage(N,0,0),D.drawImage(z,0,0);const I=new ha(R);return I.colorSpace=Kt,I.flipY=!1,I.wrapS=Un,I.wrapT=Un,I.needsUpdate=!0,P.map=I,P.color.setRGB(1,1,1),P.roughness=.9,P.metalness=.45,"envMapIntensity"in P&&(P.envMapIntensity=.45),P.needsUpdate=!0,{mesh:_,mat:P,size:G,cleanCanvas:N,overlayCanvas:z,overlayCtx:U,workCanvas:R,workCtx:D,tex:I,dirty:!1}}function w(){for(let _=0;_<v.paintEntries.length;_++){const P=v.paintEntries[_];P.dirty&&(P.workCtx.globalCompositeOperation="source-over",P.workCtx.drawImage(P.cleanCanvas,0,0),P.workCtx.drawImage(P.overlayCanvas,0,0),P.tex.needsUpdate=!0,P.dirty=!1)}}function L(){for(let _=0;_<v.paintEntries.length;_++){const P=v.paintEntries[_];P.overlayCtx.clearRect(0,0,P.size,P.size),P.mat.roughness=.66,P.mat.metalness=.78,"envMapIntensity"in P.mat&&(P.mat.envMapIntensity=.76),P.dirty=!0}w(),v.burrsObj&&(v.burrsObj.visible=!1)}function x(_){var G,N;if(!_||!_.object)return null;const P=(G=_.object.userData)==null?void 0:G.paintEntries;if(!P||P.length===0)return null;const T=((N=_.face)==null?void 0:N.materialIndex)??0;return P[T]||P[0]}function b(_,P){if(!_||!P)return;const T=38,G=.86;if(v.prevHitEntry===_){let N=P.x-v.prevHitUV.x,Y=P.y-v.prevHitUV.y;N>.5&&(N-=1),N<-.5&&(N+=1),Y>.5&&(Y-=1),Y<-.5&&(Y+=1);const te=Math.hypot(N,Y);if(te>.022&&te<.45){const z=Math.min(5,Math.ceil(te/.055));for(let U=1;U<z;U++){const R=U/z;fa(_.overlayCtx,_.size,v.prevHitUV.x+N*R,v.prevHitUV.y+Y*R,T,"erase",G*.82)}}}fa(_.overlayCtx,_.size,P.x,P.y,T,"erase",G),_.dirty=!0,v.prevHitEntry=_,v.prevHitUV.copy(P)}function K(_){h.updateMatrixWorld(!0);const P=h.worldToLocal(Yf.copy(_)),T=v.prevLocalHit!=null&&P.distanceTo(v.prevLocalHit)<.75,G=n?.16:.15,N=n?.24:.22;let Y=0;for(let te=0;te<v.cells.length;te++){const z=v.cells[te];if(z.cov<1){const U=T?Kf(z.localPt,v.prevLocalHit,P):z.localPt.distanceTo(P);U<=G?z.cov=1:U<=N&&(z.cov=Math.min(1,z.cov+.58))}Y+=z.cov}return v.prevLocalHit?v.prevLocalHit.copy(P):v.prevLocalHit=P.clone(),v.coverage=Y/v.cells.length,v.progress=Math.min(1,v.coverage/s),v.progress}function E(_){if(v.burrsObj)if(_>=.98)v.burrsObj.visible=!1;else{v.burrsObj.visible=!0;const P=j.lerp(1,.83,Et(_));v.burrsObj.scale.setScalar(P)}for(let P=0;P<v.paintEntries.length;P++){const T=v.paintEntries[P].mat;T.roughness=j.lerp(.9,.66,_),T.metalness=j.lerp(.45,.78,_),"envMapIntensity"in T&&(T.envMapIntensity=j.lerp(.45,.76,_))}}Promise.all([Pt(`./models/raw_bronze_${e}.glb`),Pt("./models/tools_finish.glb")]).then(([_,P])=>{var D;if(v.disposed){Tt(_),Tt(P);return}Lt(_),Lt(P);const T=wn(_,"Bronze_Raw"),G=wn(_,"Bronze_Burrs");h.add(_),h.rotation.y=.14;let N=0;(T||_).traverse(I=>{if(!I.isMesh||I===G)return;v.bodyMeshes.push(I),v.rayTargets.push(I);const O=Array.isArray(I.material)?I.material:[I.material],ie=[];for(let Q=0;Q<O.length;Q++){const ne=S(I,O[Q],N++);ie.push(ne),v.paintEntries.push(ne)}I.userData.paintEntries=ie}),G&&(v.burrsObj=G,G.traverse(I=>{I.isMesh&&v.rayTargets.push(I)})),v.cells=$f(h,v.bodyMeshes,l,g,7);const te=wn(P,"Tool_File"),z=new et;te&&(te.position.set(0,0,0),te.scale.setScalar(1.28),z.add(te)),z.visible=!1,z.position.copy(f),z.scale.setScalar(p),c.add(z),v.fileRig=z,Tt(P),v.ready=!0,r.render(o,l);const U=Se(new F(0,.52,.12),l),R=Se(new F(.68,.92,.05),l);(D=t.onReady)==null||D.call(t,{centerScreen:U,ringScreen:R})}).catch(_=>console.error("[finish3d] mountFileBronze3D load failed:",_));function X(_){v.toolEquipped=!!_,v.fileRig&&(v.fileRig.visible=v.toolEquipped&&!v.done)}function W(_){var P;if(!(!v.ready||v.done)){if(v.latestPointer.x=_.x,v.latestPointer.y=_.y,v.hoverDirty=!0,!v.toolEquipped){(P=t.onNeedTool)==null||P.call(t);return}v.down=!0,v.lastRawDragPt={x:_.x,y:_.y},v.prevHitEntry=null,v.prevLocalHit=null,v.pendingStroke={x:_.x,y:_.y,dist:18,strokeStart:!0}}}function H(_){if(!v.ready||(v.latestPointer.x=_.x,v.latestPointer.y=_.y,v.hoverDirty=!0,!v.down||v.done||!v.toolEquipped))return;if(!v.lastRawDragPt){v.lastRawDragPt={x:_.x,y:_.y};return}const P=_.x-v.lastRawDragPt.x,T=_.y-v.lastRawDragPt.y,G=Math.min(Math.hypot(P,T),72);G>1.2&&(v.strokeVelX=j.clamp(P*.04,-1.2,1.2),v.strokeVelY=j.clamp(T*.04,-1.2,1.2),v.rubPhase+=G*.2,v.pendingStroke?(v.pendingStroke.x=_.x,v.pendingStroke.y=_.y,v.pendingStroke.dist+=G):v.pendingStroke={x:_.x,y:_.y,dist:G,strokeStart:!1},v.lastRawDragPt.x=_.x,v.lastRawDragPt.y=_.y)}function B(){v.down=!1,v.hitOnSurface=!1,v.lastRawDragPt=null,v.resetStrokeAfterFlush=!0}function $(_){var T,G;if(v.disposed)return;const P=Math.min(_,.05);if(v.t+=P,v.strokeVelX=j.lerp(v.strokeVelX,0,Math.min(1,P*10)),v.strokeVelY=j.lerp(v.strokeVelY,0,Math.min(1,P*10)),v.ready){if(v.done)h.rotation.y+=P*.42;else{const N=.14+Math.sin(v.t*.72)*(v.down?.03:.1);h.rotation.y=j.lerp(h.rotation.y,N,Math.min(1,P*5))}if(v.pendingStroke||v.hoverDirty){const N=v.pendingStroke;v.pendingStroke=null,v.hoverDirty=!1;const Y=N?N.x:v.latestPointer.x,te=N?N.y:v.latestPointer.y;fr(Y,te,l,g),g.ray.intersectPlane(M,ni)&&f.set(j.clamp(ni.x,-1.08,1.08),j.clamp(ni.y,.08,1.12),d);let z=null;if(v.down||N){const U=g.intersectObjects(v.rayTargets,!1);z=U.length>0?U[0]:null}if(v.hitOnSurface=!!z,z&&(m.copy(z.point),z.face&&y.copy(z.face.normal).transformDirection(z.object.matrixWorld).normalize()),N&&!v.done&&v.toolEquipped&&z){const U=x(z);if(U&&z.uv)b(U,z.uv);else if(v.bodyMeshes.length>0){const D=g.intersectObjects(v.bodyMeshes,!1);if(D.length>0&&D[0].uv){const I=x(D[0]);I&&b(I,D[0].uv)}}const R=K(z.point);E(R),w(),(T=t.onProgress)==null||T.call(t,R,{x:Y,y:te}),v.coverage>=s&&(v.done=!0,v.down=!1,v.hitOnSurface=!1,L(),v.fileRig&&(v.fileRig.visible=!1),(G=t.onComplete)==null||G.call(t,Se(new F(0,.52,.1),l)))}}if(v.resetStrokeAfterFlush&&(v.resetStrokeAfterFlush=!1,v.prevHitEntry=null,v.prevLocalHit=null),v.fileRig&&v.toolEquipped&&!v.done)if(v.fileRig.visible=!0,v.down&&v.hitOnSurface){const Y=Math.sin(v.rubPhase*1.35)*.085;Vi.copy(m).addScaledVector(y,.025),Vi.x+=Y*.85,Vi.y+=Y*.35,Vi.z+=.02,v.fileRig.position.lerp(Vi,Math.min(1,P*22));const te=j.lerp(v.fileRig.scale.x,1,Math.min(1,P*16));v.fileRig.scale.setScalar(te),v.fileRig.rotation.set(.18+v.strokeVelY*.22,-.28+v.strokeVelX*.25,-.36+Math.sin(v.rubPhase*1.35)*.12)}else{v.fileRig.position.lerp(f,Math.min(1,P*18));const Y=j.lerp(v.fileRig.scale.x,p,Math.min(1,P*14));v.fileRig.scale.setScalar(Y),v.fileRig.rotation.set(j.lerp(v.fileRig.rotation.x,.16,P*12),j.lerp(v.fileRig.rotation.y,-.28,P*12),j.lerp(v.fileRig.rotation.z,-.34+Math.sin(v.t*2.6)*.05,P*12))}}r.render(o,l)}function Z(){v.disposed=!0,a(),Tt(o),Fn(r,i)}return{setToolEquipped:X,down:W,move:H,up:B,tick:$,getCoverage:()=>({coverage:v.coverage,progress:v.progress,target:s}),destroy:Z}}function vS(i,e,t){const n=qf(t);i.save(),i.globalCompositeOperation="source-over",i.clearRect(0,0,e,e),i.fillStyle="rgba(116, 98, 72, 0.56)",i.fillRect(0,0,e,e);for(let s=0;s<18;s++){const r=n()*e,o=n()*e,a=(.12+n()*.18)*e,l=i.createRadialGradient(r,o,a*.1,r,o,a);l.addColorStop(0,s%2===0?"rgba(146, 126, 96, 0.28)":"rgba(78, 64, 46, 0.26)"),l.addColorStop(1,"rgba(116, 98, 72, 0)"),i.fillStyle=l,i.beginPath(),i.arc(r,o,a,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(165, 145, 114, 0.16)",i.lineWidth=1;for(let s=0;s<55;s++){const r=n()*e;i.beginPath(),i.moveTo(0,r),i.lineTo(e,r+(n()-.5)*14),i.stroke()}i.restore()}function MS(i,e,t={}){const n=e!=="chuong",s=.82,r=si(i,1.12),o=new On,a=Kn(o,r,.52,!1);o.add(xi(0,.44));const l=new Xn(16769690,1.1,7.5,1.4);l.position.set(1.6,1.8,2.3),o.add(l);const c=new Ht(32,it/st,.1,30);c.position.set(0,1.06,3.08),c.lookAt(0,.52,0),c.setViewOffset(it,st,-195,-24,it,st),c.updateMatrixWorld(!0);const h=new et;o.add(h);const d=new et;h.add(d);const u=.78,p=.28,g=(c.position.z-u)/(c.position.z-p),M=new yi,f=new $t(new F(0,0,1),-u),m=new F(.22,.54,u),y=new F(.18,.54,p),v=new F(0,0,1),S=new qn().setFromUnitVectors(yd,new F(0,.24,.97).normalize()),w={disposed:!1,ready:!1,done:!1,toolEquipped:!1,t:0,down:!1,hitOnSurface:!1,rubPhase:0,coverage:0,progress:0,latestPointer:{x:1e3,y:520},hoverDirty:!1,pendingStroke:null,lastRawDragPt:null,resetStrokeAfterFlush:!1,prevHitEntry:null,prevHitUV:new Ke,prevLocalHit:null,bodyMeshes:[],paintEntries:[],cells:[],clothRig:null};function L(P,T,G){const N=Xf,Y=document.createElement("canvas");Y.width=N,Y.height=N;const te=Y.getContext("2d");let z=!1;if(T.map&&T.map.image)try{te.drawImage(T.map.image,0,0,N,N),te.globalCompositeOperation="screen",te.fillStyle="rgba(255, 198, 72, 0.14)",te.fillRect(0,0,N,N),te.globalCompositeOperation="source-over",z=!0}catch{z=!1}z||(te.fillStyle="#d9a441",te.fillRect(0,0,N,N));const U=document.createElement("canvas");U.width=N,U.height=N;const R=U.getContext("2d");vS(R,N,7711+G*173);const D=document.createElement("canvas");D.width=N,D.height=N;const I=D.getContext("2d");I.drawImage(Y,0,0),I.drawImage(U,0,0);const O=new ha(D);O.colorSpace=Kt,O.flipY=!1,O.wrapS=Un,O.wrapT=Un,O.needsUpdate=!0;const ie=document.createElement("canvas");ie.width=N,ie.height=N;const Q=ie.getContext("2d");Q.fillStyle="rgb(178, 178, 178)",Q.fillRect(0,0,N,N);const ne=new ha(ie);return ne.colorSpace=Gi,ne.flipY=!1,ne.wrapS=Un,ne.wrapT=Un,ne.needsUpdate=!0,T.map=O,T.roughnessMap=ne,T.roughness=1,T.metalness=.84,T.color.setRGB(1,1,1),"envMapIntensity"in T&&(T.envMapIntensity=.72),T.needsUpdate=!0,{mesh:P,mat:T,size:N,cleanCanvas:Y,overlayCanvas:U,overlayCtx:R,workCanvas:D,workCtx:I,workTex:O,roughCanvas:ie,roughCtx:Q,roughTex:ne,dirty:!1}}function x(){for(let P=0;P<w.paintEntries.length;P++){const T=w.paintEntries[P];T.dirty&&(T.workCtx.globalCompositeOperation="source-over",T.workCtx.drawImage(T.cleanCanvas,0,0),T.workCtx.drawImage(T.overlayCanvas,0,0),T.workTex.needsUpdate=!0,T.roughTex.needsUpdate=!0,T.dirty=!1)}}function b(){for(let P=0;P<w.paintEntries.length;P++){const T=w.paintEntries[P];T.overlayCtx.clearRect(0,0,T.size,T.size),T.roughCtx.fillStyle="rgb(40, 40, 40)",T.roughCtx.fillRect(0,0,T.size,T.size),T.mat.metalness=.96,"envMapIntensity"in T.mat&&(T.mat.envMapIntensity=1.62),T.dirty=!0}x(),l.intensity=3.6}function K(P){var N,Y;if(!P||!P.object)return null;const T=(N=P.object.userData)==null?void 0:N.paintEntries;if(!T||T.length===0)return null;const G=((Y=P.face)==null?void 0:Y.materialIndex)??0;return T[G]||T[0]}function E(P,T){if(!P||!T)return;const G=42,N=.85,Y=(te,z,U)=>{fa(P.overlayCtx,P.size,te,z,G,"erase",U),fa(P.roughCtx,P.size,te,z,G,"paint",U*.92,"38, 38, 38")};if(w.prevHitEntry===P){let te=T.x-w.prevHitUV.x,z=T.y-w.prevHitUV.y;te>.5&&(te-=1),te<-.5&&(te+=1),z>.5&&(z-=1),z<-.5&&(z+=1);const U=Math.hypot(te,z);if(U>.022&&U<.45){const R=Math.min(5,Math.ceil(U/.055));for(let D=1;D<R;D++){const I=D/R;Y(w.prevHitUV.x+te*I,w.prevHitUV.y+z*I,N*.82)}}}Y(T.x,T.y,N),P.dirty=!0,w.prevHitEntry=P,w.prevHitUV.copy(T)}function X(P){d.updateMatrixWorld(!0);const T=d.worldToLocal(Yf.copy(P)),G=w.prevLocalHit!=null&&T.distanceTo(w.prevLocalHit)<.75,N=n?.16:.15,Y=n?.24:.22;let te=0;for(let z=0;z<w.cells.length;z++){const U=w.cells[z];if(U.cov<1){const R=G?Kf(U.localPt,w.prevLocalHit,T):U.localPt.distanceTo(T);R<=N?U.cov=1:R<=Y&&(U.cov=Math.min(1,U.cov+.58))}te+=U.cov}return w.prevLocalHit?w.prevLocalHit.copy(T):w.prevLocalHit=T.clone(),w.coverage=te/w.cells.length,w.progress=Math.min(1,w.coverage/s),w.progress}Promise.all([Pt(`./models/bronze_${e}.glb`),Pt("./models/tools_finish.glb")]).then(([P,T])=>{var U;if(w.disposed){Tt(P),Tt(T);return}Lt(P),Lt(T),d.add(P),d.rotation.y=.14;let G=0;P.traverse(R=>{if(!R.isMesh)return;w.bodyMeshes.push(R);const D=Array.isArray(R.material)?R.material:[R.material],I=[];for(let O=0;O<D.length;O++){const ie=L(R,D[O],G++);I.push(ie),w.paintEntries.push(ie)}R.userData.paintEntries=I}),w.cells=$f(d,w.bodyMeshes,c,M,7);const N=wn(T,"Tool_Cloth"),Y=new et;N&&(N.position.set(0,0,0),N.scale.setScalar(1.24),Y.add(N)),Y.visible=!1,Y.position.copy(m),Y.quaternion.copy(S),Y.scale.setScalar(g),h.add(Y),w.clothRig=Y,Tt(T),w.ready=!0,r.render(o,c);const te=Se(new F(0,.52,.12),c),z=Se(new F(.68,.92,.05),c);(U=t.onReady)==null||U.call(t,{centerScreen:te,ringScreen:z})}).catch(P=>console.error("[finish3d] mountPolishBronze3D load failed:",P));function W(P){w.toolEquipped=!!P,w.clothRig&&(w.clothRig.visible=w.toolEquipped&&!w.done)}function H(P){var T;if(!(!w.ready||w.done)){if(w.latestPointer.x=P.x,w.latestPointer.y=P.y,w.hoverDirty=!0,!w.toolEquipped){(T=t.onNeedTool)==null||T.call(t);return}w.down=!0,w.lastRawDragPt={x:P.x,y:P.y},w.prevHitEntry=null,w.prevLocalHit=null,w.pendingStroke={x:P.x,y:P.y,dist:18,strokeStart:!0}}}function B(P){if(!w.ready||(w.latestPointer.x=P.x,w.latestPointer.y=P.y,w.hoverDirty=!0,!w.down||w.done||!w.toolEquipped))return;if(!w.lastRawDragPt){w.lastRawDragPt={x:P.x,y:P.y};return}const T=P.x-w.lastRawDragPt.x,G=P.y-w.lastRawDragPt.y,N=Math.min(Math.hypot(T,G),72);N>1.2&&(w.rubPhase+=N*.16,w.pendingStroke?(w.pendingStroke.x=P.x,w.pendingStroke.y=P.y,w.pendingStroke.dist+=N):w.pendingStroke={x:P.x,y:P.y,dist:N,strokeStart:!1},w.lastRawDragPt.x=P.x,w.lastRawDragPt.y=P.y)}function $(){w.down=!1,w.hitOnSurface=!1,w.lastRawDragPt=null,w.resetStrokeAfterFlush=!0}function Z(P){var G,N;if(w.disposed)return;const T=Math.min(P,.05);if(w.t+=T,w.ready){if(l.position.x=1.5+Math.sin(w.t*1.15)*.65,l.position.y=1.65+Math.cos(w.t*.85)*.28,w.done)d.rotation.y+=T*.58;else{const Y=.14+Math.sin(w.t*.75)*(w.down?.03:.11);d.rotation.y=j.lerp(d.rotation.y,Y,Math.min(1,T*5))}if(w.pendingStroke||w.hoverDirty){const Y=w.pendingStroke;w.pendingStroke=null,w.hoverDirty=!1;const te=Y?Y.x:w.latestPointer.x,z=Y?Y.y:w.latestPointer.y;fr(te,z,c,M),M.ray.intersectPlane(f,ni)&&m.set(j.clamp(ni.x,-1.08,1.08),j.clamp(ni.y,.08,1.12),u);let U=null;if(w.down||Y){const R=M.intersectObjects(w.bodyMeshes,!1);U=R.length>0?R[0]:null}if(w.hitOnSurface=!!U,U&&(y.copy(U.point),U.face&&v.copy(U.face.normal).transformDirection(U.object.matrixWorld).normalize()),Y&&!w.done&&w.toolEquipped&&U){const R=K(U);R&&U.uv&&E(R,U.uv);const D=X(U.point);for(let I=0;I<w.paintEntries.length;I++){const O=w.paintEntries[I].mat;O.metalness=j.lerp(.84,.96,D),"envMapIntensity"in O&&(O.envMapIntensity=j.lerp(.72,1.62,D))}l.intensity=j.lerp(1.1,3.6,D),x(),(G=t.onProgress)==null||G.call(t,D,{x:te,y:z}),w.coverage>=s&&(w.done=!0,w.down=!1,w.hitOnSurface=!1,b(),w.clothRig&&(w.clothRig.visible=!1),(N=t.onComplete)==null||N.call(t,Se(new F(0,.52,.1),c)))}}w.resetStrokeAfterFlush&&(w.resetStrokeAfterFlush=!1,w.prevHitEntry=null,w.prevLocalHit=null),w.clothRig&&w.toolEquipped&&!w.done&&(w.clothRig.visible=!0,w.down&&w.hitOnSurface?(Vi.copy(y).addScaledVector(v,.008),Vi.x+=Math.cos(w.rubPhase)*.036,Vi.y+=Math.sin(w.rubPhase)*.036,w.clothRig.position.lerp(Vi,Math.min(1,T*22)),gd.copy(v).normalize(),_d.setFromUnitVectors(yd,gd),w.clothRig.quaternion.slerp(_d,Math.min(1,T*16)),w.clothRig.scale.set(j.lerp(w.clothRig.scale.x,1.12,T*14),j.lerp(w.clothRig.scale.y,.78,T*14),j.lerp(w.clothRig.scale.z,1.12,T*14))):(w.clothRig.position.lerp(m,Math.min(1,T*18)),w.clothRig.quaternion.slerp(S,Math.min(1,T*14)),w.clothRig.scale.set(j.lerp(w.clothRig.scale.x,g,T*14),j.lerp(w.clothRig.scale.y,g,T*14),j.lerp(w.clothRig.scale.z,g,T*14))))}r.render(o,c)}function _(){w.disposed=!0,a(),Tt(o),Fn(r,i)}return{setToolEquipped:W,down:H,move:B,up:$,tick:Z,getCoverage:()=>({coverage:w.coverage,progress:w.progress,target:s}),destroy:_}}function SS(i,e,t={}){const n=e!=="chuong",s=si(i,1.16),r=new On,o=Kn(r,s,.85,!1);r.add(xi(0,.42));const a=new Xn(16770204,3.4,8.5,1.4);a.position.set(1.6,1.9,2.5),r.add(a);const l=new Ht(30,it/st,.1,30);l.position.set(0,1.1,5.15),l.lookAt(0,.88,0),l.setViewOffset(it,st,-310,-16,it,st),l.updateMatrixWorld(!0);const c=new et;r.add(c);const h=n?1.512:1.455,d=new et;d.position.set(0,h,0),c.add(d);const u=new et;d.add(u);const p=new F(0,n?.85:.88,.08),g=[],M=new ba(.08,.115,36);for(let _=0;_<4;_++){const P=new Qn({color:16770186,transparent:!0,opacity:0,side:Gn,blending:or,depthWrite:!1}),T=new Ct(M,P);T.visible=!1,c.add(T),g.push({mesh:T,mat:P,age:0,dur:.95,active:!1})}let f=0;function m(_){const P=g[f%g.length];f++,P.active=!0,P.age=0,P.mesh.visible=!0,P.mesh.position.set(_.x,_.y,Math.max(.18,_.z+.08)),P.mesh.scale.setScalar(.5),P.mat.opacity=.92}const y=.92,S=(l.position.z-y)/(l.position.z-.25),w=new yi,L=new $t(new F(0,0,1),-y),x=new F(.48,.92,y),b={disposed:!1,ready:!1,malletEquipped:!0,t:0,strikes:0,latestPointer:{x:1120,y:520},pointerDirty:!1,swinging:!1,swingT:0,swingImpactFired:!1,swingTarget:p.clone(),pendingStrikeInfo:null,angZ:0,angZV:0,angX:0,angXV:0,twistY:0,twistYV:0,vibAmp:0,vibPhase:0,instMeshes:[],malletRig:null};function K(){const _=new ps({color:9118488,roughness:.78,metalness:.05});if(n){const T=new ur(.011,.011,.25,10);[-.23,.23].forEach(G=>{const N=new Ct(T,_);N.position.set(G,-.25*.5,0),N.castShadow=!0,d.add(N)})}else{const P=new ur(.015,.015,.075,10),T=new Ct(P,_);T.position.set(0,-.032,0),T.castShadow=!0,d.add(T)}}Promise.all([Pt(`./models/bronze_${e}.glb`),Pt("./models/tools_finish.glb")]).then(([_,P])=>{var te;if(b.disposed){Tt(_),Tt(P);return}Lt(_),Lt(P);const T=wn(P,"Hang_Frame");T&&(T.position.set(0,0,0),c.add(T)),_.traverse(z=>{z.isMesh&&(b.instMeshes.push(z),z.material&&(Array.isArray(z.material)?z.material:[z.material]).forEach(R=>{"envMapIntensity"in R&&(R.envMapIntensity=1.55)}))}),n?_.position.set(0,-1.16,0):_.position.set(0,-1.02,0),u.add(_),K();const G=wn(P,"Tool_Mallet"),N=new et;G&&(G.position.set(0,0,0),G.scale.setScalar(1.26),N.add(G)),N.visible=b.malletEquipped,N.position.copy(x),N.scale.setScalar(S),c.add(N),b.malletRig=N,Tt(P),b.ready=!0,s.render(r,l);const Y=Se(p,l);(te=t.onReady)==null||te.call(t,{instrumentScreen:Y})}).catch(_=>console.error("[finish3d] mountSoundTest3D load failed:",_));function E(_){b.malletEquipped=!!_,b.malletRig&&(b.malletRig.visible=b.malletEquipped)}function X(){var T;const _=b.pendingStrikeInfo;if(!_)return;b.strikes+=1;const P=_.vel;n?(b.angXV-=1.65*P,b.angZV+=(_.offX>=0?-1:1)*(.62*P),b.twistYV+=_.offX*2.2*P):(b.angXV-=1.45*P,b.angZV+=(_.offX>=0?-1:1)*(1.28*P),b.twistYV+=_.offX*1.4*P),b.vibAmp=Math.min(1.4,b.vibAmp+.95*P),m(b.swingTarget),(T=t.onStrike)==null||T.call(t,{hitScreen:_.hitScreen,offX:_.offX,offCenter:_.offCenter,vel:P,strikes:b.strikes})}function W(_){var R;if(!b.ready||b.disposed)return;if(b.latestPointer.x=_.x,b.latestPointer.y=_.y,b.pointerDirty=!0,!b.malletEquipped){(R=t.onNeedMallet)==null||R.call(t);return}fr(_.x,_.y,l,w);const P=w.intersectObjects(b.instMeshes,!1),T=Se(p,l),G=Math.hypot(_.x-T.x,_.y-T.y);if(P.length===0&&G>210)return;const N=P.length>0?P[0].point.clone():p.clone(),Y=j.clamp((N.x-p.x)/.44,-1,1),te=j.clamp((N.y-p.y)/.44,-1,1),z=Math.min(1,Math.hypot(Y,te)),U=.82+Math.random()*.18;b.swinging=!0,b.swingT=0,b.swingImpactFired=!1,b.swingTarget.copy(N),b.pendingStrikeInfo={hitScreen:Se(N,l),offX:Y,offCenter:z,vel:U}}function H(_){!b.ready||b.disposed||(b.latestPointer.x=_.x,b.latestPointer.y=_.y,b.pointerDirty=!0)}function B(){}function $(_){if(b.disposed)return;const P=Math.min(_,.05);if(b.t+=P,b.ready){if(b.pointerDirty&&(b.pointerDirty=!1,fr(b.latestPointer.x,b.latestPointer.y,l,w),w.ray.intersectPlane(L,ni)&&x.set(j.clamp(ni.x,-1.25,1.35),j.clamp(ni.y,.24,1.65),y)),a.position.x=1.5+Math.sin(b.t*.9)*.45,b.malletRig)if(b.swinging){b.malletRig.visible=!0,b.swingT=Math.min(1,b.swingT+P*3.1);const z=b.swingT,U=b.swingTarget.z+.08;let R=y,D=-.38,I=S;if(z<.22){const O=Et(z/.22);R=j.lerp(y,y+.16,O),D=j.lerp(-.38,-.74,O),I=S}else if(z<.44){const O=Et((z-.22)/.22);R=j.lerp(y+.16,U,O),D=j.lerp(-.74,.22,O),I=j.lerp(S,1,O)}else{const O=Et((z-.44)/.56);R=j.lerp(U,y,O),D=j.lerp(.22,-.38,O),I=j.lerp(1,S,O)}b.malletRig.position.set(b.swingTarget.x+.08,b.swingTarget.y,R),b.malletRig.rotation.set(.12,D,-.18),b.malletRig.scale.setScalar(I),z>=.42&&!b.swingImpactFired&&(b.swingImpactFired=!0,X()),z>=1&&(b.swinging=!1)}else if(b.malletEquipped){b.malletRig.visible=!0,b.malletRig.position.lerp(x,Math.min(1,P*15));const z=j.lerp(b.malletRig.scale.x,S,Math.min(1,P*14));b.malletRig.scale.setScalar(z),b.malletRig.rotation.x=j.lerp(b.malletRig.rotation.x,.14,P*10),b.malletRig.rotation.y=j.lerp(b.malletRig.rotation.y,-.38,P*10),b.malletRig.rotation.z=j.lerp(b.malletRig.rotation.z,-.2+Math.sin(b.t*2.8)*.05,P*10)}else b.malletRig.visible=!1;const T=n?22:18,G=n?1.85:1.35;b.angXV+=(-T*b.angX-G*b.angXV)*P,b.angX+=b.angXV*P;const N=n?20:16,Y=n?1.95:1.25;b.angZV+=(-N*b.angZ-Y*b.angZV)*P,b.angZ+=b.angZV*P;const te=1.65;if(b.twistYV+=(-14*b.twistY-te*b.twistYV)*P,b.twistY+=b.twistYV*P,d.rotation.set(b.angX,b.twistY,b.angZ),b.vibAmp>.002){b.vibAmp*=Math.exp(-P*3.1),b.vibPhase+=P*(n?54:68);const z=Math.sin(b.vibPhase)*b.vibAmp*.016;u.scale.set(1+z,1-z*.7,1+z*1.15)}else b.vibAmp=0,u.scale.set(1,1,1);for(let z=0;z<g.length;z++){const U=g[z];if(!U.active)continue;U.age+=P;const R=U.age/U.dur;if(R>=1)U.active=!1,U.mesh.visible=!1;else{const D=1-(1-R)*(1-R);U.mesh.scale.setScalar(.55+D*7.2),U.mat.opacity=(1-R)*(1-R)*.85}}}s.render(r,l)}function Z(){b.disposed=!0,M.dispose();for(let _=0;_<g.length;_++)g[_].mat.dispose();o(),Tt(r),Fn(s,i)}return{setMalletEquipped:E,down:W,move:H,up:B,tick:$,destroy:Z}}let ut=null,ws=null,Vr=!1;function Nn(){ut&&(ut.destroy(),ut=null);const i=document.createElement("div");return i.className="mold3d-host",Di.appendChild(i),i}const xe=i=>document.querySelector(i),mi=xe("#stage"),xd=xe("#cameraRig"),xl=xe("#impactFlash"),vd=xe("#heatWarn"),Di=xe("#scene"),ro=xe("#fx"),Ri=xe("#hand"),ui=xe("#loadEl"),Zs=xe("#chuNam"),Ts=xe("#bubble"),rr=xe("#dock"),Md=xe("#curtain"),ih=xe("#liveMc"),bS=xe("#liveMcBody"),TS=xe("#liveMcTitle"),vc=xe("#liveMcPct"),Pa=xe("#btnToggleMc"),ye=new Tp,ke=new Np(xe("#vfxCanvas")),$i={},Mc={},Zf="duc_dong_pk_v1";function sh(){try{return JSON.parse(localStorage.getItem(Zf)||"{}")}catch{return{}}}function Jf(i){const t={...sh(),...i};try{localStorage.setItem(Zf,JSON.stringify(t))}catch{}return t}let Js=1,Sc=0,bc=0;function jf(){Js=Math.min(window.innerWidth/bl,window.innerHeight/Tl),Sc=(window.innerWidth-bl*Js)/2,bc=(window.innerHeight-Tl*Js)/2,mi.style.transform=`translate(${Sc}px, ${bc}px) scale(${Js})`}window.addEventListener("resize",jf);jf();const zt={trauma:0,zoom:1,hitStop:0,t:0};function Qt(i=.25,e=0,t=!1,n=0){zt.trauma=Math.min(1,Math.max(zt.trauma,i)),e&&(zt.zoom=Math.max(zt.zoom,1+e)),n>0&&(zt.hitStop=Math.max(zt.hitStop,n)),t&&xl&&(xl.classList.add("flash"),requestAnimationFrame(()=>requestAnimationFrame(()=>xl.classList.remove("flash"))))}function pa(i){vd&&vd.classList.toggle("on",!!i)}function ci(i,e,t){const n=En("fx-pop",{left:`${i}px`,top:`${e}px`});n.textContent=t,setTimeout(()=>n.remove(),960)}function wS(i){if(zt.t+=i,zt.trauma=Math.max(0,zt.trauma-i*2.15),zt.zoom+=(1-zt.zoom)*Math.min(1,i*11),zt.trauma>.004||Math.abs(zt.zoom-1)>5e-4){const e=zt.trauma*zt.trauma,t=Math.sin(zt.t*58)*19*e+(Math.random()-.5)*8*e,n=Math.cos(zt.t*49)*15*e+(Math.random()-.5)*6*e,s=Math.sin(zt.t*42)*1.45*e;xd.style.transform=`translate3d(${t.toFixed(1)}px, ${n.toFixed(1)}px, 0) rotate(${s.toFixed(2)}deg) scale(${zt.zoom.toFixed(4)})`}else xd.style.transform=""}let Qf="ws";function rh(i){Qf=i,xe("#bgWs").classList.toggle("active",i==="ws"),xe("#bgBench").classList.toggle("active",i==="bench"),xe("#bgKiln").classList.toggle("active",i==="kiln"),ke.setAmbientSun(i==="bench"||i==="ws"),pa(!1)}function oh(){ut&&(ut.destroy(),ut=null),Vr=!1,mi.querySelectorAll(".mold3d-pill, .mold3d-bar").forEach(i=>i.remove()),Di.innerHTML="",ro.innerHTML="",ke.clear(),pa(!1),LS(),dn(),Pa.style.display="none",xe("#bMc").style.display="none",xe("#bInspect").style.display="none"}function ep(i){const e=new Image;return e.src=nn(i),e.draggable=!1,e.alt="",e}function ma(i,e,t,n,s={}){const r=s.w||n*($i[i]||1),o=document.createElement("div");o.className="spr"+(s.cls?" "+s.cls:"");const a={el:o,x:e,y:t,w:r,h:n,ox:e,oy:t,name:i};return s.noImg||(a.img=ep(i),o.appendChild(a.img)),Es(a),(s.parent||Di).appendChild(o),a}function Es(i){i.el.style.left=`${i.x-i.w/2}px`,i.el.style.top=`${i.y-i.h/2}px`,i.el.style.width=`${i.w}px`,i.el.style.height=`${i.h}px`}function Sd(i,e,t=0){const n=ep(e);return n.style.opacity=String(t),i.el.appendChild(n),n}function ES(i,e){i.el.classList.remove(e),i.el.offsetWidth,i.el.classList.add(e)}const Tc=(i,e,t=0)=>i.x>e.x-e.w/2-t&&i.x<e.x+e.w/2+t&&i.y>e.y-e.h/2-t&&i.y<e.y+e.h/2+t,bd=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y);function En(i,e,t=ro){const n=document.createElement("div");return n.className=i,Object.assign(n.style,e),t.appendChild(n),n}function AS(i){const e=En("tshadow",{left:`${i.x-i.w*.45}px`,top:`${i.y+i.h/2-16}px`,width:`${i.w*.9}px`,height:"30px"},Di);return Di.insertBefore(e,i.el),i.sh=e,e}function os(i,e,t,n={}){const s=ma(i,e,(n.base||_p)-t/2,t,n);return AS(s),s}let Wr=null,wc=null,tp=null;function qt(i,e){var n;Wr={x:i,y:e},(n=xe("#bHint"))==null||n.classList.add("glow");const t=En("hintwrap",{left:`${i}px`,top:`${e}px`});return t.innerHTML='<div class="hintring"></div><svg class="hint-arrow" viewBox="0 0 56 64" aria-hidden="true"><defs><linearGradient id="haG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff5a8"/><stop offset="45%" stop-color="#ffbe26"/><stop offset="100%" stop-color="#ea580c"/></linearGradient></defs><path d="M28 60 L6 33 L19 33 L19 6 Q19 3 22 3 L34 3 Q37 3 37 6 L37 33 L50 33 Z" fill="url(#haG)" stroke="#fff8ea" stroke-width="3.5" stroke-linejoin="round"/></svg>',t}function RS(i,e){var h;Wr=null;const{from:t,ctrl:n,to:s}=i,r=.25*t.x+.5*n.x+.25*s.x,o=.25*t.y+.5*n.y+.25*s.y,a=Math.atan2(s.y-n.y,s.x-n.x)*180/Math.PI,l=`M ${t.x.toFixed(1)} ${t.y.toFixed(1)} Q ${n.x.toFixed(1)} ${n.y.toFixed(1)} ${s.x.toFixed(1)} ${s.y.toFixed(1)}`;(h=xe("#bHint"))==null||h.classList.add("glow");const c=En("flip-guide",{});return c.innerHTML=`<svg class="flip-guide-svg" viewBox="0 0 ${bl} ${Tl}" aria-hidden="true"><path class="flip-guide-outline" d="${l}"/><path class="flip-guide-path" d="${l}"/><circle class="flip-guide-start" cx="${t.x.toFixed(1)}" cy="${t.y.toFixed(1)}" r="10"/><g transform="translate(${s.x.toFixed(1)}, ${s.y.toFixed(1)}) rotate(${a.toFixed(1)})"><path class="flip-guide-head" d="M 18 0 L -22 -18 L -11 0 L -22 18 Z"/></g></svg><div class="flip-guide-label" style="left:${r.toFixed(1)}px;top:${(o-34).toFixed(1)}px">${e}</div>`,c}function zn(i,e){const t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("viewBox","0 0 74 74"),t.setAttribute("class","ring"),t.style.left=`${i}px`,t.style.top=`${e}px`,t.innerHTML='<circle cx="37" cy="37" r="30" fill="rgba(59,36,18,.78)" stroke="#5b4026" stroke-width="8"/><circle class="fg" cx="37" cy="37" r="30" fill="none" stroke="#ffcf3a" stroke-width="8" stroke-linecap="round" stroke-dasharray="188.5" stroke-dashoffset="188.5" transform="rotate(-90 37 37)"/><text x="37" y="44" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">0%</text>',ro.appendChild(t);const n=t.querySelector(".fg"),s=t.querySelector("text");return{set(r){const o=Math.max(0,Math.min(1,r));n.setAttribute("stroke-dashoffset",String(188.5*(1-o))),s.textContent=`${Math.round(o*100)}%`,o>=1&&n.setAttribute("stroke","#7ddc7d")},el:t,remove(){t.remove()}}}function vl(i,e,t,n){const s=En("gauge",{left:`${i-26}px`,top:`${e}px`,height:`${t}px`}),r=En("gauge-tube",{},s),o=t-6,a=u=>o*(1-u/n.max),l=Math.max(0,a(n.zone[1])),c=Math.min(o,a(n.zone[0]));En("gz"+(n.zone[1]>=n.max*.995?" at-top":""),{top:`${l}px`,height:`${Math.max(8,c-l)}px`},r);const h=En("gf",{height:"0px"},r),d=En("gv",{},s);return(n.ticks||[]).forEach(u=>{const p=Math.max(12,Math.min(t-12,3+a(u[0])));En("gt",{top:`${p}px`},s).textContent=u[1]}),{set(u){const p=Math.max(0,Math.min(n.max,u));h.style.height=`${o*p/n.max}px`,d.textContent=n.fmt?n.fmt(u):""},el:s}}function Qe(i,e=2,t={}){e===2&&!t.warn&&(wc=i,t.voice&&(tp=t.voice)),Zs.src=nn(`bac${e}`),Ts.innerHTML=i,Ts.classList.toggle("warn",!!t.warn),Ts.classList.remove("pop"),Ts.offsetWidth,Ts.classList.add("pop"),Zs.classList.remove("talk"),Zs.offsetWidth,Zs.classList.add("talk"),t.voice&&ye.playVoice(t.voice)}function CS(){const i=ma("lo_chay",510,478,330),e=En("walllight",{left:"180px",top:"150px",width:"660px",height:"560px"},Di);return e.style.zIndex="1",e.style.setProperty("--k","0.52"),En("fire",{left:"420px",top:"300px",width:"180px",height:"90px"},Di).style.setProperty("--k","0.52"),ma("be",735,590,130,{cls:"flipx"}),ke.setAmbientKiln({x:510,y:360,intensity:.45}),i}let mn=null,ga=0,qs=0,np=null,_a=null,wi=null;const ya=new Set,Wt={x:mp,y:gp+140,down:!1},Ft={x:0,y:0,tx:0,ty:0,w:0,h:0,tilt:0,snap:!0};function Ml(i){qs=i}function Hn(i){Vr=!!i,Ri.style.display=mn&&!Vr?"block":"none",mi.classList.toggle("nocur",!!(mn&&!Vr))}function Ec(i,e,t,n){if(!i){wi=null,ui.style.display="none";return}wi={h:e,w:e*($i[i]||1),fx:t,fy:n},ui.src=nn(i),ui.style.height=`${e}px`,ui.style.width=`${wi.w}px`,ui.style.display="block",Xi()}function Mt(i){mn=i,_a=null,Ec(null);const e=!!(i&&!Vr);if(Ri.style.display=e?"block":"none",mi.classList.toggle("nocur",e),i){const t=Xr[i];Ri.src=nn(i),Ri.style.width=`${t.w}px`,Ri.style.transformOrigin=`${t.ax*100}% ${t.ay*100}%`,Ft.snap=!0,Xi()}ah()}function Xi(){if(!mn)return;const i=Xr[mn],e=_a||i.w,t=e/($i[mn]||1.35),n=np||Wt;Ft.w=e,Ft.h=t,Ft.tx=n.x-i.ax*e,Ft.ty=n.y-i.ay*t,Ri.style.width=`${e}px`,Ft.snap&&(Ft.x=Ft.tx,Ft.y=Ft.ty,Ft.snap=!1,ip(0))}function ip(i){if(!mn)return;const e=i?1-Math.exp(-i*30):1,t=Ft.tx-Ft.x;Ft.x+=t*e,Ft.y+=(Ft.ty-Ft.y)*e;const n=Math.max(-10,Math.min(10,t*.065));Ft.tilt+=(n-Ft.tilt)*(i?1-Math.exp(-i*14):1),i&&Math.abs(qs)>.05?qs*=Math.exp(-i*10.5):Math.abs(qs)<=.05&&(qs=0),Ri.style.transform=`translate3d(${Ft.x}px, ${Ft.y}px, 0) rotate(${ga+qs+Ft.tilt}deg) scale(${Wt.down?.95:1})`,wi&&(ui.style.left=`${Ft.x+wi.fx*Ft.w-wi.w/2}px`,ui.style.top=`${Ft.y+wi.fy*Ft.h-wi.h*.62}px`,ui.style.transform=`rotate(${Ft.tilt*.6}deg)`)}let en=null;function dn(){en=null,rr.classList.remove("show"),rr.innerHTML=""}function ah(){en&&rr.querySelectorAll(".dock-item").forEach(i=>{var n;const e=i.dataset.tool,t=mn===e||en.aliases&&((n=en.aliases[e])==null?void 0:n.includes(mn));i.classList.toggle("active",t),i.classList.toggle("suggest",!t&&e===en.need)})}function Cn(i,e,t={}){en={ids:i,need:e,onPick:t.onPick||null,aliases:t.aliases||null},rr.innerHTML=i.map(n=>{const s=Xr[n];return`<button type="button" class="dock-item" data-tool="${n}">
        <img src="${nn(s.icon)}" alt="${s.label}">
        <span>${s.label}</span>
      </button>`}).join(""),rr.querySelectorAll(".dock-item").forEach(n=>{n.addEventListener("click",s=>{var o;s.stopPropagation(),ye.init();const r=n.dataset.tool;if(r===en.need)ye.play("pop"),Mt(r),en.onPick&&en.onPick(r);else{ye.play("warn"),ye.playRemind("tool"),n.classList.remove("wrong"),n.offsetWidth,n.classList.add("wrong");const a=((o=Xr[en.need])==null?void 0:o.label)||"dụng cụ đúng";Qe(`Chưa đúng dụng cụ rồi cháu ơi! Bước này cần chọn <b>${a}</b> ở khay bên dưới nhé!`,4,{warn:!0})}})}),rr.classList.add("show"),t.autoEquip?Mt(e):Mt(null),ah()}function Tn(i){var t,n;if(mn===i||en&&en.aliases&&((t=en.aliases[i])!=null&&t.includes(mn)))return!0;ye.play("warn"),ye.playRemind("tool");const e=((n=Xr[i])==null?void 0:n.label)||"dụng cụ phù hợp";return Qe(`Cháu hãy chọn <b>${e}</b> ở khay dụng cụ phía dưới trước đã nhé!`,4,{warn:!0}),ah(),!1}let Yi=null;function PS(i,e=0,t=!1){TS.textContent=`Mặt cắt ${ei[i].name}`,vc.textContent=`${Math.round(e*100)}%`,Yi=Ld(bS,null,i,{livePour:!0,compact:!0,initialFill:e}),La(t)}function La(i){ih.classList.toggle("show",i),xe("#bMc").classList.toggle("active",i),Pa.style.display=Yi&&!i?"block":"none"}function LS(){ih.classList.remove("show"),xe("#bMc").classList.remove("active"),Pa.style.display="none",Yi&&(Yi.destroy(),Yi=null)}xe("#liveMcClose").addEventListener("click",i=>{i.stopPropagation(),ye.play("pop"),La(!1)});Pa.addEventListener("click",i=>{i.stopPropagation(),ye.play("pop"),La(!0)});xe("#bMc").addEventListener("click",i=>{i.stopPropagation(),ye.play("pop"),La(!ih.classList.contains("show"))});const lh=xe("#inspectOv"),DS=xe("#inspectObj"),IS=xe("#inspectViewport");function NS(){var e;const i=ei[pn];Dn=!0,Mt(null),(e=ut==null?void 0:ut.setMalletEquipped)==null||e.call(ut,!1),xe("#inspectTitle").textContent=`Quan sát 3D chi tiết chiếc ${i.name} đồng`,xe("#inspectSub").textContent="Kéo xoay tự do 360° mọi góc độ (kể cả mặt sau & lòng trong) · Cuộn chuột để phóng to",xe("#inspectCallout").innerHTML=`<b>Góc nhìn nghệ nhân:</b> ${i.inspectNote}`,DS.style.display="none",lh.classList.add("show"),ye.play("pop"),ws&&(ws.destroy(),ws=null),requestAnimationFrame(()=>{ws=rS(IS,pn)})}function sp(){var i,e;ws&&(ws.destroy(),ws=null),lh.classList.remove("show"),Dn=!1,(i=pi[Wn])!=null&&i.t.startsWith("5.4")&&(Hn(!0),Mt("tay_dui"),(e=ut==null?void 0:ut.setMalletEquipped)==null||e.call(ut,!0)),ye.play("pop")}xe("#bInspect").addEventListener("click",i=>{i.stopPropagation(),NS()});xe("#inspectClose").addEventListener("click",sp);function US(i,e={}){const t=Array.isArray(i)?i:[i],n=e.ringAt||{x:t[t.length-1].stageX+t[t.length-1].w/2,y:t[t.length-1].stageY-t[t.length-1].h/2},s=zn(n.x,n.y),r=e.hint===!1?null:qt(t[0].stageX,t[0].stageY);let o=!1;const a=l=>{if(o||e.needTool&&mn!==e.needTool)return;let c=!1,h=0;for(const u of t){const p=u.dab(l.x,l.y);p.hit&&(c=!0),h+=p.progress}const d=h/t.length;c&&(r&&r.parentNode&&r.remove(),s.set(d),e.snd&&ye.canThrottle("brush",145)&&ye.play(e.snd),e.fx&&ye.canThrottle("brushfx",60)&&e.fx(l),d>=.995&&(o=!0,t.forEach(u=>u.revealAll()),s.set(1),setTimeout(()=>s.remove(),420),e.end&&e.end()))};return{down(l){e.needTool&&!Tn(e.needTool)||(t.forEach(c=>c.resetStroke()),a(l))},move(l){!Wt.down||o||a(l)},up(){t.forEach(l=>l.resetStroke())}}}function OS(i,e,t,n={}){let s=null,r={x:0,y:0},o=null,a=n.hint?qt(n.hint.x,n.hint.y):null;const l=c=>{o==="palm"?(s.x=c.x,s.y=c.y,Es(s)):(s.tx=c.x+r.x,s.ty=c.y+r.y,ya.add(s))};return{down(c){if(!(n.needTool&&!Tn(n.needTool))&&(s=i.find(h=>!h.used&&Tc(c,h,16)),!!s))if(ye.play("pop"),s.sh&&(s.sh.style.opacity="0"),o=n.carry||(mn==="tay_cho"?s.h<=140?"palm":"hold":mn==="tay_gang_cho"?"hold":"free"),o==="palm"){s.el.style.visibility="hidden",Ri.src=nn("tay_voc"),mn="tay_voc";const h=$i[s.name]||1,d=420*.36;Ec(s.name,Math.min(d/h,120),.5,.5),l(c)}else o==="hold"?(r={x:0,y:-s.h*.08},s.el.style.zIndex="41",_a=Math.max(380,Math.min(720,s.w*1.38)),l(c),s.el.classList.add("lift"),Xi()):(r=n.snap?{x:0,y:0}:{x:s.x-c.x,y:s.y-c.y},l(c),s.el.classList.add("lift"))},move(c){s&&l(c)},up(c){if(!s)return;const h=o;if(ya.delete(s),s.tx!=null&&h!=="palm"&&(s.x=s.tx,s.y=s.ty,Es(s)),s.tx=s.ty=null,s.el.classList.remove("lift"),h==="palm"){const d=parseFloat(ui.style.left)+wi.w/2,u=parseFloat(ui.style.top)+wi.h/2;Ec(null),mn="tay_cho",Ri.src=nn("tay_cho"),s.el.style.visibility="visible",s.x=d,s.y=u,Es(s),ga=14,Xi(),setTimeout(()=>{ga=0,Xi()},260)}if(h==="hold"&&(_a=null,s.el.style.zIndex="",Xi()),e(s,c)){s.sh&&(s.sh.remove(),s.sh=null),s.used=!0,a&&(a.remove(),a=null);const d=i.find(u=>!u.used);d&&n.hint&&(a=qt(d.x,d.y)),t(s)}else{s.el.classList.add("back"),s.x=s.ox,s.y=s.oy,Es(s);const d=s;setTimeout(()=>{d.el.classList.remove("back"),d.sh&&(d.sh.style.opacity="1")},320)}s=null}}}let pn="chuong",ch="chuông",pi=[],Wn=0,rn=null,Dn=!0;function FS(){xe("#steps").innerHTML=Rd.map((i,e)=>`<div class="chip" data-i="${e}"><span class="n">${e+1}</span><img src="${nn(i.i(pn))}" alt="">${i.t}</div>`).join("")}function BS(){const i=pi[Wn].step;document.querySelectorAll(".chip").forEach((t,n)=>{t.className="chip"+(n<i?" ok":n===i?" on":"")});const e=pi.map((t,n)=>[t,n]).filter(([t])=>t.step===i);xe("#sub").innerHTML=`${pi[Wn].t} `+e.map(([,t])=>`<i class="${t<Wn?"ok":t===Wn?"on":""}"></i>`).join("")}function kS(i,e){const t=[];e<=2?t.push(`./models/wax_clay_${i}.glb`,`./models/mold_${i}.glb`,"./models/knead_clay.glb"):e<=4?t.push(`./models/mold_${i}.glb`,"./models/knead_clay.glb","./models/foundry_kiln.glb","./models/tools_kiln.glb"):e<=8?t.push("./models/foundry_kiln.glb","./models/tools_kiln.glb",`./models/mold_${i}.glb`,"./models/tools_24.glb","./models/crucible_set.glb"):e<=10?t.push("./models/foundry_kiln.glb","./models/tools_kiln.glb","./models/crucible_set.glb","./models/ladle_3d.glb"):e<=12?t.push("./models/ladle_3d.glb",`./models/cracked_mold_${i}.glb`,`./models/raw_bronze_${i}.glb`,"./models/tools_finish.glb"):t.push(`./models/cracked_mold_${i}.glb`,`./models/raw_bronze_${i}.glb`,`./models/bronze_${i}.glb`,"./models/tools_finish.glb"),$M(t)}function Ac(i){Wn=i,Jf({savedProd:pn,savedActIndex:Wn}),ye.stopLoops(),ya.clear(),ga=0,np=null,Mt(null),oh(),rh(pi[i].sc),Wt.down=!1,BS(),rn=pi[i].run()||{},rn.fin=!1,rn.inputLocked=!1,Dn=!1,kS(pn,i),[...Di.querySelectorAll(".spr")].forEach((e,t)=>{e.classList.add("enter"),e.style.animationDelay=`${t*45}ms`,setTimeout(()=>{e.classList.remove("enter"),e.style.animationDelay=""},520+t*45)})}function xa(i){Qf!==pi[i].sc?(Md.classList.add("on"),setTimeout(()=>{Ac(i),requestAnimationFrame(()=>Md.classList.remove("on"))},280)):Ac(i)}function bn(i,e=5){if(!rn||rn.fin)return;rn.fin=!0,rn.inputLocked=!0,Wt.down=!1,ye.stopLoops(),ye.play("ok"),Qe(i||"Khéo tay lắm cháu ơi!",e);const t=pi[Wn],n=pi[Wn+1],s=!n||n.step!==t.step;setTimeout(()=>{n&&(s?zS(t.step,()=>xa(Wn+1)):xa(Wn+1))},1600)}function zS(i,e){Dn=!0,Mt(null),dn(),ye.play("big"),ye.playPraise("stage"),ke.confetti(800,260,38),Qt(.18,.012),xe("#scArtisan").src=nn("bac6"),xe("#scPill").textContent=`HOÀN THÀNH CÔNG ĐOẠN ${i+1}/5`,xe("#scTitle").textContent=`Xuất sắc! Đã xong bước ${i+1}: ${Rd[i].t}`,xe("#scKnow").textContent=Mp[i],xe("#stepcard").classList.add("show");const t=document.querySelectorAll(".chip");t[i]&&(t[i].className="chip ok"),xe("#scNext").onclick=()=>{ye.play("pop"),xe("#stepcard").classList.remove("show"),e()}}const HS=()=>rn&&!Dn?rn.ph:null,hh=()=>rn&&!Dn&&!rn.inputLocked&&!rn.fin?rn.ph:null;function Td(i,e={}){Dn=!0,Mt(null),dn();const t=Cd[pn],n=!!e.prePour;xe("#mcBadge").textContent=n?"TRƯỚC KHI RÓT ĐỒNG · XEM MẶT CẮT KHUÔN":"KHÁM PHÁ CẤU TẠO KHUÔN ĐÚC",xe("#mcT").textContent=`Mặt cắt khuôn đúc ${ch}`,xe("#mcP").innerHTML=t.summary,xe("#mcOk").textContent=n?"Đã hiểu · Bắt đầu rót đồng ▶":"Đã hiểu · Tiếp tục ▶";const s=xe("#mcNote");s.textContent="Chạm vào các chấm tròn số trên hình hoặc danh sách bên cạnh để xem tên & tác dụng từng bộ phận!";const r=Ld(xe("#mcStage"),s,pn,{livePour:!1,initialFill:1,partsEl:xe("#mcParts"),defaultPin:pn==="cong"?4:pn==="chieng"?3:2,onPinClick:()=>ye.play("pop")});xe("#mc").classList.add("show"),n&&ye.playVoice("guide_2_5_mc");const o=()=>{ye.play("pop"),r.destroy(),xe("#mc").classList.remove("show"),Dn=!1,i&&i()};xe("#mcOk").onclick=o,xe("#mcCloseX").onclick=o}function rp(i){const e=ei[i].name,t=ei[i],n=[],s=(r,o,a,l)=>n.push({step:r,t:o,sc:a,run:l});return s(0,"1.1 Múc & đắp sáp","bench",()=>{const r={},o=os("khay_sap",1380,175,{base:745}),a=os(`sap_${i}_tho`,Na-40,390);a.el.style.opacity="0.18",a.el.style.transformOrigin="50% 100%",a.el.style.transform="scale(0.45)",a.el.style.transition="transform 0.35s cubic-bezier(.2,.9,.3,1.15), opacity 0.35s ease";const l=zn(a.x+a.w/2,a.y-a.h/2);let c=!1,h=0,d=null;const u=(p,g)=>{d&&d.remove(),d=qt(p,g)};return Qe("Bước đầu tiên là đắp khối sáp ong! Cháu chọn <b>Thìa xúc</b> bên dưới, xúc 3 lần từ bát sáp đắp vào giữa bàn nhé!",2,{voice:"guide_1_1"}),Cn(["tay_muc","tay_que","tay_miet"],"tay_muc",{aliases:{tay_muc:["tay_muc_sap"]},onPick:()=>{Qe("Giờ chạm vào <b>bát sáp vàng</b> bên phải để xúc sáp ong, rồi đắp vào giữa bàn!",2),u(o.x,o.y-10)}}),r.ph={down(p){if(Tn("tay_muc")){if(!c&&Tc(p,o,24)){c=!0,Mt("tay_muc_sap"),Ml(-24),ye.play("clay"),ke.burst(o.x,o.y-20,{n:8,colors:["#f2c95d","#e0a938","#ffe799"],gravity:320}),u(a.x,a.y),h===0&&Qe("Tuyệt! Cháu chạm vào <b>giữa bàn</b> để đắp sáp thành phôi mẫu nhé!",2);return}if(c&&Tc(p,a,55)){c=!1,Mt("tay_muc"),Ml(28),h++,ye.play("clay");const g=[.68,.86,1][h-1];a.el.style.opacity=String([.55,.82,1][h-1]),a.el.style.transform=`scale(${g})`,ke.burst(p.x,p.y,{n:10,colors:["#f4cb62","#df9f28","#fff0b3"],gravity:380}),l.set(h/3),h<3?(u(o.x,o.y-10),Qe(`Đã đắp ${h}/3 phần sáp. Xúc thêm ${3-h} lần nữa cho đủ khối nhé!`,2)):(d&&d.remove(),l.remove(),ke.sparkles(a.x,a.y,12,65),bn(`Khối sáp ong để đúc chiếc ${e} đã đầy đặn rồi!`))}}}},r}),s(0,"1.2 Nắn & miết trơn mẫu","bench",()=>{const r={},a=400*($i[`sap_${i}_tron`]||$i[`sap_${i}_tho`]||1),l=os(`sap_${i}_tho`,Na,400,{w:a,noImg:!0}),c=new Up({stageX:l.x,stageY:l.y,w:l.w,h:l.h,baseImg:Mc[`sap_${i}_tho`],revealImg:Mc[`sap_${i}_tron`],brushRadius:56,threshold:.82});return l.el.appendChild(c.canvas),Qe("Khối sáp vẫn còn sần sùi. Cháu chọn <b>Cây miết gỗ</b> rồi <b>miết khắp mặt mẫu sáp</b> để làm phẳng mượt nhé!",2,{voice:"guide_1_2"}),Cn(["tay_muc","tay_miet","tay_que"],"tay_miet",{onPick:()=>{Qe("Giữ chuột hoặc tay <b>miết đều khắp bề mặt</b> — nơi nào miết qua sẽ lập tức phẳng mịn!",2)}}),r.ph=US(c,{needTool:"tay_miet",snd:"clay",fx:h=>ke.burst(h.x,h.y,{n:3,colors:["#f6d98a","#e8b648"],spdMin:35,spdMax:95,gravity:260,rMin:2.5,rMax:5.5}),end:()=>{ke.sparkles(l.x,l.y,14,70),bn(`Mẫu sáp chiếc ${e} đã phẳng mịn và cân đối lắm!`)}}),r}),s(0,"1.3 Khắc hoa văn","bench",()=>{const r={},a=os(`sap_${i}_tron`,Na,400,{w:400*($i[`sap_${i}_hv`]||1)}),l=Sd(a,`sap_${i}_hv`,1),c=Math.round(a.w*(i==="chuong"?.27:.31)),h=[],d=()=>{const M=h.length?h.map(([f,m])=>`radial-gradient(circle ${c}px at ${f*100}% ${m*100}%, #000 66%, transparent 100%)`).join(","):"linear-gradient(transparent, transparent)";l.style.webkitMaskImage=M,l.style.maskImage=M};d();const u=t.dots.map(([M,f])=>({fx:M,fy:f,x:a.x-a.w/2+M*a.w,y:a.y-a.h/2+f*a.h,ok:!1}));u.forEach(M=>{M.el=En("dot",{left:`${M.x}px`,top:`${M.y}px`})});const p=zn(a.x+a.w/2,a.y-a.h/2);Qe("Chọn <b>Que khắc</b> rồi <b>chạm từng chấm sáng vàng</b> một để chạm khắc hoa văn Phước Kiều nhé!",2,{voice:"guide_1_3"}),Cn(["tay_muc","tay_miet","tay_que"],"tay_que");const g=M=>{if(!Tn("tay_que"))return;const f=u.find(y=>!y.ok&&bd(M,y)<58);if(!f)return;f.ok=!0,f.el.remove(),h.push([f.fx,f.fy]),d(),ye.play("carve"),Qt(.18,.01),ES(a,"bump"),ci(f.x,f.y-26,`${h.length}/${u.length}`),ke.burst(f.x,f.y,{n:10,colors:["#fae39d","#e5b13a","#fff9d6"],spdMin:45,spdMax:135,gravity:310});const m=h.length/u.length;if(p.set(m),m>=1){const y=Sd(a,`sap_${i}_hv`,0);requestAnimationFrame(()=>{y.style.transition="opacity 0.55s ease",y.style.opacity="1"}),ke.sparkles(a.x,a.y,16,80),bn(i==="chuong"?"Hoa sen và dải hoa văn cổ trên thân chuông nổi lên sắc nét quá!":"Hoa văn truyền thống quanh vành đã hiện lên thật sắc sảo!")}};return r.ph={down:g},r}),s(1,"2.1 Trộn & đắp khuôn","bench",()=>{const r={},o=()=>{Di.querySelectorAll(".spr, .tshadow").forEach(v=>v.remove()),ro.innerHTML="",Hn(!0),Mt(null);let g=null,M=null,f={basinScreen:{x:760,y:630},modelScreen:{x:1120,y:520}};const m=v=>{M&&M.remove(),M=qt(v.x,v.y)},y=aS(Nn(),i,{onReady(v){f=v,g=zn(v.ringScreen.x,v.ringScreen.y)},onScoop(v,S){ye.play("clay"),ke.burst(v.x,v.y-16,{n:8,colors:["#724725","#9c6c42","#d2ab6d"],gravity:320}),m(S)},onApplyClay(v,S,w){ye.play("clay"),Qt(.14,.007),ke.burst(S.x,S.y,{n:12,colors:["#784b26","#9b6b42","#c89b56"],gravity:360}),g&&g.set(v/7),v<4?(m(w),v===1&&Qe("Đất bám kín quanh mẫu sáp 3D rồi! Xúc thêm cho kín đều nhé!",2)):(M&&(M.remove(),M=null),y.setMode("none"),setTimeout(()=>{Qe("Đắp kín rồi! Giờ cháu chọn <b>Bàn vỗ gỗ</b> ở khay dưới để vỗ chặt đất khuôn (3 lần) nhé!",2,{voice:"guide_2_1_vo"}),Cn(["tay_muc","tay_vo","tay_miet"],"tay_vo",{onPick:()=>{y.setMode("paddle"),m(f.modelScreen)}})},340))},onPat(v,S,w){M&&(M.remove(),M=null),ye.play("pat"),Qt(.24,.013),ci(S.x,S.y-34,"Bốp!"),ke.burst(w.x,w.y,{n:10,colors:["#8a5a32","#b98658","#d2ab6d"],gravity:320}),g&&g.set((4+v)/7),v>=3&&setTimeout(()=>{g&&(g.remove(),g=null),dn(),Mt(null),Qe("Chú Năm cắt đôi khối đất, tách mẫu sáp ra. Ta đã có <b>khuôn âm bản hai nửa 3D</b>!",3,{voice:"guide_2_1_split"}),y.showSplitRawMold(),ke.sparkles(w.x-100,w.y,16,85),setTimeout(()=>bn("Khuôn sống hai nửa 3D đã thành hình chuẩn xác!"),2200)},580)}});ut=y,Qe("Đất khuôn trộn nhuyễn rồi! Cháu chọn <b>Thìa gỗ</b> ở khay dưới, xúc đất trong chậu đắp 4 lần quanh mẫu sáp 3D!",2,{voice:"guide_2_1_dap"}),Cn(["tay_muc","tay_vo","tay_miet"],"tay_muc",{onPick:()=>{y.setMode("spoon"),m(f.basinScreen)}}),r.ph={down(v){if(mn!=="tay_muc"&&mn!=="tay_vo"){Tn((en==null?void 0:en.need)||"tay_muc");return}y.down(v)},move(v){y.move(v)},tick(v){y.tick(v)}}};if(new URLSearchParams(window.location.search).get("sub")==="2")return o(),r;const l={x:675,y:648};os("chau_dat",l.x,185,{base:745});const c=ma("dat",l.x,l.y-8,86);c.el.style.zIndex="6",c.el.style.opacity="0",c.el.style.transition="opacity 0.4s ease, transform 0.4s ease";let h=.6;const d=[os("dat",1320,96,{base:685}),os("chau",1485,92,{base:685}),os("giaygio",1425,128,{base:820})],u=["đất sét","trấu","giấy gió"];let p=0;return Qe("Bắt đầu làm khuôn! Cháu vốc <b>đất sét, trấu và giấy gió</b> bỏ vào chậu gốm để trộn đều nhé!",2,{voice:"guide_2_1_mix"}),Mt("tay_cho"),dn(),r.ph=OS(d,g=>bd(g,l)<210,g=>{if(p++,ye.play("pat"),g.el.style.transition="transform 0.35s, opacity 0.35s, left 0.35s, top 0.35s",g.x=l.x,g.y=l.y-10,Es(g),g.el.style.transform="scale(0.3)",g.el.style.opacity="0",ke.burst(l.x,l.y-24,{n:10,colors:["#8a5730","#c89b56","#d8cab0"],gravity:320}),c.el.style.opacity="1",h=.72+p*.32,c.el.style.transform=`scale(${h})`,p<3){const M=d.filter(f=>f.used).map(f=>u[d.indexOf(f)]).join(", ");Qe(`Đã cho ${M} vào chậu. Cháu vốc nốt nguyên liệu còn lại nhé!`,2)}else r.ph=null,setTimeout(()=>{ke.burst(l.x,l.y-24,{n:14,colors:["#754624","#a87444"],gravity:300}),o()},680)},{hint:{x:d[0].x,y:d[0].y}}),r}),s(1,"2.2 Làm thao (lõi trong)","bench",()=>{const r={};let o=null,a=null;Mt("tay_nhao"),dn(),Qe("Giờ làm <b>thao</b> (lõi trong khuôn) giúp sản phẩm <b>rỗng ruột</b> nên ngân vang. Cháu dùng tay <b>xoa nhào khối đất 3D bên phải</b> nhé!",2,{voice:"guide_2_2"});const l=lS(Nn(),i,{onReady({kneadScreen:c,ringScreen:h}){o=zn(h.x,h.y),a=qt(c.x,c.y)},onProgress(c,h){a&&(a.remove(),a=null),o&&o.set(c),ye.canThrottle("rub",145)&&(ye.play("clay"),Ml((Math.random()-.5)*14)),ye.canThrottle("rubfx",68)&&ke.burst(h.x,h.y,{n:3,colors:["#7d5a3c","#a17a56","#cfb07a"],gravity:280})},onComplete(c){a&&(a.remove(),a=null),o&&(o.set(1),setTimeout(()=>o.remove(),420)),Mt(null),ke.sparkles(c.x,c.y,14,65),bn("Lõi thao 3D đã nặn xong, kích thước vừa khít lòng khuôn!")}});return ut=l,r.ph={down(c){l.down(c)},move(c){l.move(c)},up(){l.up()},tick(c){l.tick(c)}},r}),s(1,"2.3 Xúc than & nhóm lửa","kiln",()=>{const r={};Hn(!0);let o=null,a=null,l={basketScreen:{x:1290,y:710}};const c=d=>{a&&a.remove(),a=qt(d.x,d.y)},h=mS(Nn(),{onReady(d){l=d,o=zn(d.ringScreen.x,d.ringScreen.y)},onNeedShovel(){Tn("xeng_rong")},onScoopCoal(d,u){ye.play("coal_pour"),ke.burst(d.x,d.y-18,{n:10,colors:["#2b2623","#49423d","#1b1816"],gravity:360}),c(u),Qe("Đưa xẻng than 3D lên <b>miệng lò</b> rồi chạm để đổ than vào nhé!",2)},onPourCoal(d,u,p,g){ye.play("coal_pour"),Qt(.18,.008),ke.burst(u.x,u.y-14,{n:12,colors:["#322c28","#524942","#1f1b18"],gravity:340}),o&&o.set(d/4),d<3?(Qe(`Tốt lắm! Lớp than ${d}/3 đã dày lên trong lò — đổ thêm ${3-d} xẻng nữa nhé!`,2),c(p)):(a&&(a.remove(),a=null),setTimeout(()=>{dn(),Hn(!1),Mt("tay_gang_cho"),c(g),Qe("Lò đầy ắp than 3D rồi! Cháu <b>chạm vào cửa lò vòm gạch</b> bên dưới để nhóm lửa cháy bùng nhé!",2,{voice:"guide_3_1_light"})},680))},onIgnite(d,u){a&&(a.remove(),a=null),o&&o.set(1),Mt(null),ye.play("fire_whoosh"),Qt(.48,.026,!0),ci(d.x,d.y-50,"Bùng!"),ke.setAmbientKiln({x:d.x,y:d.y-14,intensity:.72}),ke.burst(d.x,d.y-20,{n:22,colors:["#fff4b0","#ffaa24","#ff5900"],glow:!0,spdMin:80,spdMax:240,gravity:160}),ke.burst(u.x,u.y,{n:14,colors:["#ffdd88","#ff8814","#ff4500"],glow:!0,spdMin:50,spdMax:160,gravity:120}),bn("Ngọn lửa lò Phước Kiều 3D đã cháy bùng đỏ rực rồi! Giờ mình đưa khuôn vào nung thôi!")}});return ut=h,Qe("Trước khi nung khuôn, lò đang trống! Cháu chọn <b>Xẻng xúc than</b> ở khay dưới, xúc 3 xẻng từ sọt đổ vào miệng lò 3D nhé!",2,{voice:"guide_3_1_coal"}),Cn(["xeng_rong","tay_kep","tay_bua"],"xeng_rong",{aliases:{xeng_rong:["xeng_day"]},onPick:()=>{h.setShovelEquipped(!0),c(l.basketScreen)}}),r.ph={down(d){h.down(d)},move(d){h.move(d)},tick(d){h.tick(d)}},r}),s(1,"2.4 Nung khuôn 700°C","kiln",()=>{const r={};let o=null,a=null,l=null,c=!1;const h=u=>{o&&o.remove(),o=qt(u.x,u.y)};Mt("tay_gang_cho"),dn(),Qe("Lò lửa đang cháy đỏ rực rồi! Chú Năm chuẩn bị sẵn găng chịu nhiệt, cháu <b>kéo khuôn sống 3D thả vào miệng lò</b> nhé!",2,{voice:"guide_2_3_load"});const d=ud(Nn(),i,"bake700",{onReady({moldScreen:u,mouthScreen:p}){h(u),ke.setAmbientKiln({x:p.x,y:p.y-14,intensity:.48})},onGrab(){ye.play("pop"),o&&(o.remove(),o=null)},onMoldLoaded(u){ye.play("pat"),Qt(.16,.008),ke.burst(u.x,u.y,{n:14,colors:["#fff2a6","#ffb347","#ff7a00"],glow:!0,spdMin:70,spdMax:210,gravity:220})},onMoldSunk({bellowsStartScreen:u}){Mt("tay_gang_cho"),h(u),Qe("Giờ cháu kéo <b>ống bễ 3D</b> lại sát cửa lò để thổi lửa lên 700°C!",2,{voice:"guide_2_3_bellows"})},onBellowsDocked(u){ye.play("pat"),Mt(null),a=vl(1480,230,380,{max:900,zone:[650,750],ticks:[[900,"900°C"],[700,"700°C"],[500,"500°C"],[0,"0°C"]],fmt:p=>`${Math.round(p)}°C`}),a.set(80),l=zn(1480,690),h(u),Qe("Bấm giữ <b>ống bễ 3D</b> để thổi lửa. Giữ nhiệt độ ổn định trong vùng xanh khoảng <b>700°C</b> nhé!",2,{voice:"guide_2_3_fire"})},onPumpState(u){u&&o&&(o.remove(),o=null)},onTempTick({temp:u,zoneProgress:p,holding:g,overheat:M,doorScreen:f,mouthScreen:m}){a&&a.set(u),l&&l.set(p),ye.setLoop("fire",g?.9:.25),ke.setAmbientKiln({x:m.x,y:m.y-14,intensity:.35+.65*u/900}),g&&ye.canThrottle("blow",135)&&ke.burst(f.x,f.y,{n:4,colors:["#fff6d2","#ffcf66","#ff8814"],dir:Math.PI*.9,spread:.45,spdMin:80,spdMax:180,gravity:-35,lifeMin:.24,lifeMax:.46}),g&&u>450&&(zt.trauma=Math.max(zt.trauma,.08*(u/900))),pa(M),M&&!c&&(c=!0,ye.play("warn"),ye.playRemind("hot"),Qt(.32,.014),Qe("Ôi, <b>nóng quá 800°C rồi</b>! Khuôn dễ bị nứt đấy, cháu thả tay cho lửa dịu bớt nhé!",4,{warn:!0})),u<760&&c&&(c=!1)},onBakeHeated(u){r.inputLocked=!0,Wt.down=!1,pa(!1),ye.setLoop("fire",0),l&&l.set(1),Qe("Đủ lửa 700°C rồi! Chú Năm nhấc khuôn 3D ra khỏi lò nhé…",3),ke.burst(u.x,u.y,{n:14,colors:["#fff2a6","#ffb347","#ff7a00"],glow:!0,gravity:220})},onBakeComplete(u){l&&(l.remove(),l=null),ke.sparkles(u.x,u.y,16,75),bn("Khuôn 3D đã nung chín cứng chắc, chuyển sang màu đỏ gạch rồi!")}});return ut=d,r.ph={down(u){d.down(u)},move(u){d.move(u)},up(u){d.up(u)},tick(u){d.tick(u)}},r}),s(1,"2.5 Lau nhẵn & quét sơn","bench",()=>{const r={};Hn(!0);let o=null,a=null,l=null,c={centerScreen:{x:1e3,y:540},leftScreen:{x:860,y:540},ringScreen:{x:1270,y:360}};const h=u=>{a&&a.remove(),a=qt(u.x,u.y)},d=dS(Nn(),i,{onReady(u){c=u,o=zn(u.ringScreen.x,u.ringScreen.y)},onNeedOtherHalf(u,p,g){l=u,h(p);const M=u==="left"?"trái":"phải";Qe(g==="smooth"?`Nửa này nhẵn lắm rồi! Cháu nhớ lau nhẵn đều sang <b>nửa khuôn bên ${M}</b> nữa nhé!`:`Nửa này quét đều rồi! Cháu nhớ quét sơn chịu nhiệt kín sang <b>nửa khuôn bên ${M}</b> nữa nhé!`,2)},onSmoothProgress(u,p,g){a&&(!l||(g==null?void 0:g.hitSide)===l)&&(a.remove(),a=null,l=null),o&&o.set(u),ye.canThrottle("rub",140)&&ye.play("polish"),ye.canThrottle("rubfx",65)&&ke.burst(p.x,p.y,{n:3,colors:["#d9b48a","#e9d3b0"],gravity:240})},onSmoothDone(){l=null,a&&(a.remove(),a=null),o&&(o.set(1),setTimeout(()=>{o.remove(),o=zn(c.ringScreen.x,c.ringScreen.y)},360)),d.setToolMode("none"),Qe("Nhẵn mịn cả hai nửa rồi! Giờ cháu chọn <b>Cọ sơn</b> ở khay dưới, quét đều lớp sơn chịu nhiệt khắp <b>cả hai nửa khuôn 3D</b> nhé!",2,{voice:"guide_2_4_paint"}),Cn(["tay_miet","tay_co","tay_giua"],"tay_co",{onPick:()=>{d.setToolMode("co"),h(c.leftScreen||c.centerScreen)}})},onPaintProgress(u,p,g){a&&(!l||(g==null?void 0:g.hitSide)===l)&&(a.remove(),a=null,l=null),o&&o.set(u),ye.canThrottle("brush",145)&&ye.play("polish"),ye.canThrottle("brushfx",62)&&ke.burst(p.x,p.y,{n:3,colors:["#e8dfd1","#c7bfb0"],gravity:180,rMin:2,rMax:4.5})},onPaintDone(){r.inputLocked=!0,Wt.down=!1,l=null,a&&(a.remove(),a=null),o&&(o.set(1),setTimeout(()=>o.remove(),400)),Mt(null),dn(),ke.sparkles(c.centerScreen.x,c.centerScreen.y,16,80),Qe("Quét kín đẹp lắm! Chú Năm đưa khuôn 3D vào lò <b>nung lại ở 500°C</b> cho lớp sơn chịu nhiệt bám chắc.",3,{voice:"guide_2_4_rebake"}),setTimeout(()=>{if(rn!==r||r.fin)return;oh(),rh("kiln");const u=vl(1480,230,380,{max:900,zone:[450,550],ticks:[[900,"900°C"],[700,"700°C"],[500,"500°C"],[0,"0°C"]],fmt:g=>`${Math.round(g)}°C`});u.set(80);const p=ud(Nn(),i,"rebake500",{onReady({mouthScreen:g}){ke.setAmbientKiln({x:g.x,y:g.y-14,intensity:.5})},onMoldLoaded(g){ye.setLoop("fire",.45),ke.burst(g.x,g.y,{n:12,colors:["#fff2a6","#ffb347","#ff7a00"],glow:!0,gravity:220})},onTempTick({temp:g,mouthScreen:M}){u.set(g),ke.setAmbientKiln({x:M.x,y:M.y-14,intensity:.45+.35*g/500})},onBakeHeated(){ye.setLoop("fire",0)},onBakeComplete(g){ke.sparkles(g.x,g.y,16,75),bn("Khuôn 3D đã nhẵn mịn, chắc chắn và chịu được nhiệt độ cực cao!")}});ut=p,r.ph={tick(g){p.tick(g)}}},950)}});return ut=d,Qe("Khuôn mới nung còn nhám. Cháu chọn <b>Cây miết gỗ</b> để lau nhẵn khắp <b>cả hai nửa khuôn 3D</b> trước nhé!",2,{voice:"guide_2_4_smooth"}),Cn(["tay_miet","tay_co","tay_giua"],"tay_miet",{onPick:()=>{d.setToolMode("miet"),h(c.leftScreen||c.centerScreen)}}),r.ph={down(u){const p=(en==null?void 0:en.need)||"tay_miet";Tn(p)&&d.down(u)},move(u){d.move(u)},up(){d.up()},tick(u){d.tick(u)}},r}),s(1,"2.6 Đặt thao & ghép khuôn","bench",()=>{const r={},o=i!=="chuong",a=document.createElement("div");a.className="mold3d-host",Di.appendChild(a);let l=null,c=null,h=null,d=null,u=null;const p=m=>{l&&l.remove(),l=qt(m.x,m.y)},g=()=>{if(!c)return;const m=c;c=null,m.classList.add("hide"),setTimeout(()=>m.remove(),260)},M=En("mold3d-pill",{},mi);M.textContent=o?"Kéo lõi thao bên phải đặt vào giữa lòng khuôn đang nằm ngửa":"Kéo lõi thao bên phải đặt vào giữa lòng nửa khuôn",Mt("tay_cho"),Qe(o?"Khuôn nằm ngửa vững chắc trên bàn rồi! Cháu <b>kéo lõi thao</b> bên phải đặt ngay ngắn vào giữa lòng khuôn nhé!":"Cháu <b>kéo lõi thao</b> đặt ngay ngắn vào giữa lòng <b>nửa khuôn bên phải</b> nào!",2,{voice:"guide_2_5_thao"});const f=sS(a,i,{onReady({thaoScreen:m}){p(m)},onGrab(){ye.play("pop"),l&&(l.remove(),l=null)},onThaoPlaced({targetScreen:m,closeArc:y}){var S;ye.play("pat"),Qt(.18,.01),ci(m.x,m.y-40,"Vừa khít!"),ke.burst(m.x,m.y,{n:12,colors:["#c69f78","#9c7858","#e6d3b8"],gravity:260}),M.remove(),h=En("mold3d-bar",{},mi),h.innerHTML=`<span>${o?"Úp nắp khuôn 3D:":"Đóng 2 nửa khuôn 3D:"}</span><input type="range" min="0" max="100" value="0" aria-label="Đóng mở khuôn 3D"><span class="m3d-tag">0%</span>`,d=h.querySelector("input"),u=h.querySelector(".m3d-tag"),d.addEventListener("pointerdown",w=>w.stopPropagation()),d.addEventListener("input",w=>{w.stopPropagation(),l&&(l.remove(),l=null);const L=Number(d.value)/100;f.setCloseTarget(L,!1)}),d.addEventListener("change",w=>{w.stopPropagation();const L=Number(d.value)/100;f.setCloseTarget(L,!0)}),l&&(l.remove(),l=null),g();const v=y||((S=f.getCloseArc)==null?void 0:S.call(f));v&&(c=RS(v,o?"Kéo xoay úp sang phải ↻":"Kéo gập đóng khuôn ↻")),Qe(o?"Thao nằm giữa lòng khuôn, chừa <b>khe hở đều</b> xung quanh! Giờ cháu <b>kéo nửa khuôn trái úp 3D xuống</b> (hoặc kéo thanh đóng mở bên dưới) nhé!":"Thao nằm chính giữa lòng khuôn, chừa <b>khe hở đều</b> xung quanh! Giờ cháu <b>kéo nửa khuôn trái gập 3D khép lại</b> (hoặc kéo thanh bên dưới) nhé!",2,{voice:"guide_2_5_close"})},onCloseProgress(m){const y=Math.round(m*100);d&&(d.value=String(y)),u&&(u.textContent=`${y}%`),m>.35&&g()},onClosed(m){l&&(l.remove(),l=null),g(),h&&(h.remove(),h=null),Mt(null),ye.play("pat"),Qt(.32,.016),ci(m.x,m.y-50,"Khít khuôn!"),ke.burst(m.x,m.y,{n:18,colors:["#c46a42","#e0a07a","#8c4424"],spdMin:60,spdMax:210,gravity:320}),setTimeout(()=>{ye.play("clink"),Qt(.16,.008),Qe("Chú Năm lắp phễu rót và <b>đai sắt</b> kẹp thật chắc! Hãy cùng xem mặt cắt bên trong khuôn đúc nhé!",3,{voice:"guide_2_5_mc"})},320)},onClamped(){setTimeout(()=>{Td(()=>bn("Khuôn đúc 3D đã hoàn chỉnh, sẵn sàng đón đồng nóng chảy!"))},1150)}});return ut=f,r.ph={down(m){f.down(m)},move(m){f.move(m)},up(m){f.up(m)},tick(m){f.tick(m)}},r}),s(2,"3.1 Cho đồng & thiếc vào nồi","kiln",()=>{const r={};let o=null,a={};const l=h=>{o&&o.remove(),o=qt(h.x,h.y)};Mt("tay_gang_cho"),dn(),Qe("Lò than đã cháy rực sẵn sàng! Cháu kéo <b>nồi đất nung 3D</b> đặt lọt vào lòng lò đang cháy đỏ nhé!",2,{voice:"guide_3_2_pot"});const c=dd(Nn(),"load",{onReady(h){a=h,l(h.crucibleScreen),ke.setAmbientKiln({x:h.mouthScreen.x,y:h.mouthScreen.y-16,intensity:.58})},onGrab(){ye.play("pop"),o&&(o.remove(),o=null)},onNeedTongs(){Tn("tay_kep")},onCrucibleSeated(h){a={...a,...h},ye.play("pat"),Qt(.18,.01),ci(h.potMouthScreen.x,h.potMouthScreen.y-42,"Vừa khít!"),ke.burst(h.potMouthScreen.x,h.potMouthScreen.y,{n:12,colors:["#ffdf88","#ff9922","#ff5900"],glow:!0,gravity:220}),Hn(!0),Qe("Nồi đặt gọn trong lò rồi! Giờ cháu chọn <b>Kìm sắt</b> ở khay dưới để gắp thỏi <b>đồng</b> và thỏi <b>thiếc</b> thả vào nồi nấu chung nhé!",2,{voice:"guide_3_2_ingots"}),Cn(["xeng_rong","tay_kep","tay_bua"],"tay_kep",{onPick:()=>{c.setTongsEquipped(!0),l(a.copperScreen)}})},onIngotDropped(h,d,u,p){ye.play("clink"),Qt(.18,.01),ci(u.x,u.y-36,"Keng!"),ke.burst(u.x,u.y,{n:10,colors:["#ffdf88","#ff9922"],glow:!0,gravity:240}),d>=2?(r.inputLocked=!0,Wt.down=!1,o&&(o.remove(),o=null),dn(),Mt(null)):(l(h==="copper"?p.tinScreen:p.copperScreen),Qe("Tuyệt! Cháu dùng kìm gắp nốt thỏi còn lại bỏ vào nồi nhé!",2))},onAllIngotsSettled(h){ke.sparkles(h.x,h.y,12,55),bn("Thỏi đồng và thiếc 3D đã nằm gọn trong nồi đúng tỉ lệ gia truyền!")}});return ut=c,r.ph={down(h){c.down(h)},move(h){c.move(h)},up(h){c.up(h)},tick(h){c.tick(h)}},r}),s(2,"3.2 Thổi bễ nấu đồng","kiln",()=>{const r={};let o=null,a=null;const l=h=>{o&&o.remove(),o=qt(h.x,h.y)};Mt("tay_gang_cho"),dn(),Qe("Cháu kéo <b>ống bễ 3D</b> bên phải lại sát cửa lò để chuẩn bị thổi lửa thật mạnh nhé!",2,{voice:"guide_3_3_bellows"});const c=dd(Nn(),"melt",{onReady(h){l(h.bellowsStartScreen),ke.setAmbientKiln({x:h.mouthScreen.x,y:h.mouthScreen.y-14,intensity:.56})},onGrab(){ye.play("pop"),o&&(o.remove(),o=null)},onBellowsDocked(h){ye.play("pat"),Mt(null),a=vl(1480,230,380,{max:1,zone:[.9,1],ticks:[[1,"Chảy lỏng"],[0,"Còn rắn"]],fmt:d=>d>=1?"Chảy lỏng!":`${Math.round(d*100)}%`}),l(h),Qe("Bấm giữ <b>ống bễ 3D</b> thật đều tay để bễ thụt thổi gió, nung đồng và thiếc chảy lỏng hoàn toàn!",2,{voice:"guide_3_3_melt"})},onPumpState(h){h&&o&&(o.remove(),o=null)},onMeltTick(h,d,u,p){a&&a.set(h),ye.setLoop("fire",d?.95:.28),ke.setAmbientKiln({x:p.x,y:p.y-10,intensity:.5+.5*(d?1:h)}),d&&ye.canThrottle("blow",135)&&ke.burst(u.x,u.y,{n:5,colors:["#fff6d2","#ffcf66","#ff8814"],dir:Math.PI*.92,spread:.45,spdMin:80,spdMax:185,gravity:-35,lifeMin:.24,lifeMax:.48}),d&&(zt.trauma=Math.max(zt.trauma,.06+.08*h))},onMeltComplete(h){r.inputLocked=!0,Wt.down=!1,ye.setLoop("fire",0),Qt(.28,.018,!0),ke.sparkles(h.x,h.y,18,70),bn("Đồng 3D đã chảy lỏng sáng rực như vàng nóng!")}});return ut=c,r.ph={down(h){c.down(h)},move(h){c.move(h)},up(h){c.up(h)},tick(h){c.tick(h)}},r}),s(3,"4.1 Múc đồng nóng chảy","kiln",()=>{const r={};Hn(!0);let o=null,a={potScreen:{x:760,y:310}};const l=fd(Nn(),i,"scoop",{onReady(c){a=c,ke.setAmbientKiln({x:c.potScreen.x,y:c.potScreen.y-16,intensity:.65})},onNeedLadle(){Tn("tay_gang_gao_rong")},onScoopComplete(c){o&&(o.remove(),o=null),ye.play("molten_scoop"),ke.burst(c.x,c.y-14,{n:18,colors:["#fff6c2","#ffcf3a","#ff7700"],glow:!0,spdMin:60,spdMax:190,gravity:320}),dn(),Mt(null),bn("Gáo sắt 3D đã múc đầy đồng nóng chảy! Cẩn thận đưa sang khuôn nhé!")}});return ut=l,Qe("Chuẩn bị rót đồng! Cháu chọn <b>Gáo múc đồng</b> ở khay dưới rồi chạm vào nồi đồng 3D đang sáng rực!",2,{voice:"guide_4_1"}),Cn(["tay_gang_gao_rong","tay_kep","tay_bua"],"tay_gang_gao_rong",{onPick:()=>{l.setLadleActive(!0),o=qt(a.potScreen.x,a.potScreen.y-14)}}),r.ph={down(c){l.down(c)},move(c){l.move(c)},tick(c){l.tick(c)}},r}),s(3,"4.2 Rót đồng vào khuôn","kiln",()=>{const r={};Hn(!0);let o=null,a=null,l={funnelScreen:{x:1320,y:410}};const c=En("ladle-bar",{left:"985px",top:"122px"});c.innerHTML='<div>Mức đồng trong gáo</div><div class="track"><div class="fill"></div></div>';const h=c.querySelector(".fill");xe("#bMc").style.display="flex",PS(i,0,!1);let d=!1;const u=fd(Nn(),i,"pour",{onReady(M){l=M,a=zn(M.ringScreen.x,M.ringScreen.y),ke.setAmbientKiln({x:M.potScreen.x,y:M.potScreen.y-16,intensity:.68}),d&&(o&&o.remove(),o=qt(M.funnelScreen.x,M.funnelScreen.y-18))},onPourTick({pouring:M,lv:f,fill:m,flow:y,funnelScreen:v}){h.style.width=`${Math.round(f*100)}%`,a&&a.set(m),vc.textContent=`${Math.round(m*100)}%`,Yi&&Yi.setFill(m,M),M?(o&&(o.remove(),o=null),ye.setLoop("pour",.85),ke.setPourSplash({x:v.x,y:v.y+4,flow:y})):(ye.setLoop("pour",0),ke.setPourSplash(y>.05?{x:v.x,y:v.y+4,flow:y}:null))},onSpillWarn(){ye.play("warn"),ye.playRemind("spill"),Qe("Cẩn thận cháu ơi! Rót lệch ra ngoài <b>rất nguy hiểm</b>. Đưa mũi gáo 3D đúng miệng phễu nhé!",4,{warn:!0})},onNeedRefill(M){ke.setPourSplash(null),ye.setLoop("pour",0),Qe("Hết đồng trong gáo rồi! Cháu <b>chạm lại vào nồi đồng nóng 3D</b> bên trái để múc thêm nhé!",2,{voice:"guide_4_2_refill"}),o&&o.remove(),o=qt(M.x,M.y-16)},onRefill(M,f){h.style.width="100%",ye.play("molten_scoop"),ke.burst(M.x,M.y-14,{n:14,colors:["#fff4b8","#ff9d1a"],glow:!0,gravity:320}),Qe("Đầy gáo rồi! Đưa sang <b>miệng phễu khuôn 3D</b> rót tiếp cho đầy nhé!",2),o&&o.remove(),o=qt(f.x,f.y-18)},onPourComplete(M){r.inputLocked=!0,Wt.down=!1,ke.setPourSplash(null),ye.setLoop("pour",0),vc.textContent="100%",Yi&&Yi.setFill(1,!1),a&&a.set(1),ke.sparkles(M.x,M.y,20,75),bn("Khuôn 3D đã đầy đồng nóng chảy! Cháu rót chuẩn như nghệ nhân thực thụ!")}});ut=u;const p=()=>{d=!0,u.setLadleActive(!0),o&&o.remove(),o=qt(l.funnelScreen.x,l.funnelScreen.y-18),Qe("Đưa mũi gáo 3D sát <b>miệng phễu</b> rồi <b>bấm giữ</b> để nghiêng gáo rót dòng đồng 3D từ từ! Bấm <b>Xem mặt cắt</b> góc trên trái bất kỳ lúc nào nhé!",2,{voice:"guide_4_2"})};return new URLSearchParams(window.location.search).get("skipmc")==="1"?p():(u.setLadleActive(!1),Td(p,{prePour:!0})),r.ph={down(M){u.down(M)},move(M){u.move(M)},up(){u.up()},tick(M){u.tick(M)}},r}),s(4,"5.1 Làm nguội & phá khuôn","kiln",()=>{const r={};Hn(!0),Mt(null),dn();let o=null,a=null;const l=h=>{a&&a.remove(),a=qt(h.x,h.y)};Qe("Phải <b>chờ đồng trong khuôn 3D nguội</b> và đông cứng lại hoàn toàn đã nhé…",3,{voice:"guide_5_1_cool"});const c=_S(Nn(),i,{onReady(h){o=zn(h.ringScreen.x,h.ringScreen.y),ke.setAmbientKiln({x:h.kilnScreen.x,y:h.kilnScreen.y-12,intensity:.28})},onCoolTick(h,d){o&&o.set(h),ye.canThrottle("steam",180)&&ke.steam(d.x,d.y,68)},onCoolComplete(h){o&&(o.remove(),o=null),Qe("Đồng đã đông cứng rồi! Cháu chọn <b>Búa phá khuôn</b> ở khay dưới rồi gõ 3 nhát thật dứt khoát để tách vỏ đất 3D nhé!",2,{voice:"guide_5_1_hammer"}),Cn(["tay_bua","tay_giua","tay_khan"],"tay_bua",{onPick:()=>{c.setHammerEquipped(!0),l(h)}})},onNeedHammer(){Tn("tay_bua")},onHit(h,d,u){a&&(a.remove(),a=null),h===1?(ye.play("crack"),Qt(.36,.018),ci(d.x,d.y-34,"Cốp!"),ke.burst(d.x,d.y,{n:12,colors:["#b5603a","#d88c66","#7b3a1d"],gravity:460}),Qe("Đai sắt bung ra và nứt vỏ khuôn 3D rồi! Gõ mạnh thêm 2 nhát nữa nhé!",2)):h===2?(ye.play("crack"),Qt(.56,.028),ci(d.x,d.y-34,"Rắc!"),ke.shatterMold(d.x,d.y,10,860),Qe("Lộ phần đồng thô 3D bên trong rồi! Gõ thêm 1 nhát nữa bung hết vỏ khuôn!",2)):h>=3&&(r.inputLocked=!0,Wt.down=!1,dn(),Mt(null),ye.play("shatter"),Qt(.95,.044,!0,.045),ci(u.x,u.y-54,"Vỡ khuôn!"),ke.shatterMold(u.x,u.y,22,865),ke.sparkles(u.x,u.y,16,75))},onComplete(){bn(`Chiếc ${e} thô 3D đã lộ diện! Bề mặt còn chút ba-via và lớp xỉ đen, mình đem đi hoàn thiện nào!`)}});return ut=c,r.ph={down(h){c.down(h)},move(h){c.move(h)},up(){c.up()},tick(h){c.tick(h)}},r}),s(4,"5.2 Gọt giũa ba-via","bench",()=>{const r={};Hn(!0);let o=null,a=null,l={centerScreen:{x:1e3,y:520}};const c=xS(Nn(),i,{onReady(h){l=h,o=zn(h.ringScreen.x,h.ringScreen.y)},onNeedTool(){Tn("tay_giua")},onProgress(h,d){a&&(a.remove(),a=null),o&&o.set(h),ye.canThrottle("file",135)&&ye.play("file_rasp"),ye.canThrottle("filefx",62)&&ke.burst(d.x,d.y,{n:4,colors:["#ffe8a6","#d8b06a","#fff6d8"],glow:!0,spdMin:55,spdMax:165,gravity:420,rMin:2,rMax:4.5})},onComplete(h){r.inputLocked=!0,Wt.down=!1,a&&(a.remove(),a=null),o&&(o.set(1),setTimeout(()=>o.remove(),420)),dn(),Mt(null),ke.sparkles(h.x,h.y,12,65),bn("Ba-via và gờ thừa đã được giũa sạch gọn rồi! Mặt đồng còn hơi mờ lì, giờ mình đem đánh bóng nhé!")}});return ut=c,Qe("Cháu chọn <b>Giũa đồng</b> rồi <b>giũa đều khắp mép và bề mặt 3D</b> để gọt sạch ba-via và lớp xỉ đen nhé!",2,{voice:"guide_5_2"}),Cn(["tay_bua","tay_giua","tay_khan"],"tay_giua",{onPick:()=>{c.setToolEquipped(!0),a=qt(l.centerScreen.x,l.centerScreen.y)}}),r.ph={down(h){Tn("tay_giua")&&c.down(h)},move(h){c.move(h)},up(){c.up()},tick(h){c.tick(h)}},r}),s(4,"5.3 Đánh bóng sáng rực","bench",()=>{const r={};Hn(!0);let o=null,a=null,l={centerScreen:{x:1e3,y:520}};const c=MS(Nn(),i,{onReady(h){l=h,o=zn(h.ringScreen.x,h.ringScreen.y)},onNeedTool(){Tn("tay_khan")},onProgress(h,d){a&&(a.remove(),a=null),o&&o.set(h),ye.canThrottle("polish",140)&&ye.play("polish"),ye.canThrottle("polishfx",68)&&ke.sparkles(d.x,d.y,2,26)},onComplete(h){r.inputLocked=!0,Wt.down=!1,a&&(a.remove(),a=null),o&&(o.set(1),setTimeout(()=>o.remove(),420)),dn(),Mt(null),ke.sparkles(h.x,h.y-45,22,95),ke.sparkles(h.x-75,h.y+40,12,65),bn(`Tuyệt đẹp! Chiếc ${e} đồng 3D sáng bóng ánh vàng gương Phước Kiều rồi!`,6)}});return ut=c,Qe("Bước cuối trên bàn thợ! Cháu chọn <b>Khăn đánh bóng</b>, chà thật đều khắp bề mặt 3D để đồng ánh vàng rực rỡ nhé!",2,{voice:"guide_5_3"}),Cn(["tay_giua","tay_khan","tay_dui"],"tay_khan",{onPick:()=>{c.setToolEquipped(!0),a=qt(l.centerScreen.x,l.centerScreen.y)}}),r.ph={down(h){Tn("tay_khan")&&c.down(h)},move(h){c.move(h)},up(){c.up()},tick(h){c.tick(h)}},r}),s(4,"5.4 Thử âm & quan sát","ws",()=>{const r={};Hn(!0);const o=xe("#bInspect");o.style.display="flex",o.classList.add("glow");let a=null;const l=SS(Nn(),i,{onReady({instrumentScreen:c}){a=qt(c.x,c.y)},onNeedMallet(){Tn("tay_dui")},onStrike({hitScreen:c,offCenter:h,vel:d,strikes:u}){a&&(a.remove(),a=null),ye.strikeInstrument(i,d,h),Qt(.32,.022,!0),ci(c.x,c.y-44,i==="chuong"?"Boong~":i==="cong"?"Ùm~":"Xoang~"),ke.ripple(c.x,c.y,"rgba(255, 232, 140, 0.95)",275,1.15),setTimeout(()=>ke.ripple(c.x,c.y,"rgba(255, 195, 70, 0.72)",355,1.35),140),ke.sparkles(c.x,c.y,10,42),u===1&&Qe(t.soundPraise,6),u===3&&!r.shown&&(r.shown=!0,setTimeout(GS,1350))}});return ut=l,Qe(`Thành công rồi! Cháu dùng <b>Dùi gõ thử 3D</b> gõ nghe tiếng ${e}, hoặc bấm biểu tượng <b>con mắt</b> góc phải trên để xoay ngắm 360° nhé!`,1,{voice:"guide_5_4"}),Cn(["tay_dui"],"tay_dui",{autoEquip:!0,onPick:()=>{l.setMalletEquipped(!0)}}),l.setMalletEquipped(!0),r.ph={down(c){Tn("tay_dui")&&l.down(c)},move(c){l.move(c)},up(){l.up()},tick(c){l.tick(c)}},r}),n}let wd=0;function GS(){Dn=!0,Mt(null),dn(),ye.play("big"),ye.playPraise(pn),ke.confetti(800,260,56),Qt(.24,.016,!0);const i=sh(),e=new Set(i.completed||[]);e.add(pn);const t=[...e];Jf({completed:t,savedProd:null,savedActIndex:0}),document.querySelectorAll(".chip").forEach(o=>{o.className="chip ok"}),xe("#sub").innerHTML=`Hoàn thành 5/5 công đoạn · Bộ sưu tập: ${t.length}/3 sản phẩm!`,xe("#fArtisan").src=nn("bac_full"),xe("#fTitle").textContent=`Chúc mừng! Cháu đã đúc xong chiếc ${ch} đồng!`,xe("#fText").innerHTML=`<div class="ba">
      <div><img src="${nn(`sap_${pn}_tho`)}" alt=""><b>Lúc đầu</b><i>khối sáp ong</i></div>
      <div><img src="${nn(`bong_${pn}`)}" alt=""><b>Thành phẩm</b><i>${ei[pn].cap} · ${ei[pn].badge}</i></div>
    </div>Cháu đã hoàn thành trọn vẹn <b>5 công đoạn</b> của nghệ nhân Phước Kiều (<b>Bộ sưu tập: ${t.length}/3 sản phẩm</b>).`;const n=Rh[wd%Rh.length];wd++;const s=xe("#fQuiz");let r=!1;s.innerHTML=`<div class="fquiz-q">${n.q}</div><div class="fquiz-opts">${n.opts.map((o,a)=>`<button type="button" class="fquiz-opt" data-idx="${a}">${o.t}</button>`).join("")}</div><div class="fquiz-fb" id="fQuizFb"></div>`,s.querySelectorAll(".fquiz-opt").forEach(o=>{o.addEventListener("click",()=>{if(r)return;const a=Number(o.dataset.idx),l=n.opts[a],c=xe("#fQuizFb");l.ok?(r=!0,o.classList.add("right"),ye.play("ok"),ye.playPraise("quiz"),c.innerHTML=`✓ ${n.explain}`):(o.classList.add("wrong"),ye.play("warn"),ye.playRemind("quiz"),c.innerHTML="Chưa chính xác lắm, cháu thử chọn lại một đáp án khác nhé!")})}),xe("#final").classList.add("show"),Qe("Cháu giỏi lắm! Chú Năm tặng danh hiệu Nghệ nhân nhí Phước Kiều cho cháu!",6)}xe("#fAgain").addEventListener("click",()=>{var i;ye.play("pop"),xe("#final").classList.remove("show"),Dn=!1,Hn(!0),Cn(["tay_dui"],"tay_dui",{autoEquip:!0,onPick:()=>{var e;return(e=ut==null?void 0:ut.setMalletEquipped)==null?void 0:e.call(ut,!0)}}),(i=ut==null?void 0:ut.setMalletEquipped)==null||i.call(ut,!0)});xe("#fOther").addEventListener("click",()=>{ye.play("pop"),xe("#final").classList.remove("show"),uh()});function uh(){var n;Dn=!0,rn=null,Mt(null),ye.stopLoops(),ye.stopVoice(),oh(),rh("ws"),CS(),Ts.style.display="none",Zs.style.display="none",xe("#steps").innerHTML="",xe("#sub").innerHTML="",xe("#sub").style.display="none",xe("#introArtisan").src=nn("bac_full");const i=sh(),e=new Set(i.completed||[]),t=xe("#resumeBar");if(i.savedProd&&ei[i.savedProd]&&Number.isInteger(i.savedActIndex)&&i.savedActIndex>0){const s=rp(i.savedProd),r=Math.min(i.savedActIndex,s.length-1),o=((n=s[r])==null?void 0:n.t)||"tiếp tục";xe("#resumeText").innerHTML=`Đang làm dở: <b>${ei[i.savedProd].cap} đồng</b> (${o})`,t.style.display="flex",xe("#btnResumeSave").onclick=()=>{ye.init(),ye.play("pop"),Rc(i.savedProd,r)}}else t.style.display="none";xe("#picks").innerHTML=Object.values(ei).map(s=>`
      <div class="pick" data-p="${s.id}">
        ${e.has(s.id)?'<span class="done-tag">Đã đúc ✓</span>':""}
        <img src="${nn(`bong_${s.id}`)}" alt="${s.cap}">
        <span>${s.cap}</span>
        <small>${s.badge}</small>
      </div>`).join(""),xe("#picks").querySelectorAll(".pick").forEach(s=>{s.addEventListener("click",()=>{ye.init(),ye.play("pop"),Rc(s.dataset.p,0)})}),xe("#collectionBar").innerHTML=e.size===3?"🏆 Tuyệt vời! Cháu đã đúc đủ cả <b>3/3 sản phẩm</b> truyền thống làng Phước Kiều!":`Bộ sưu tập nghệ nhân nhí: <b>${e.size}/3 sản phẩm</b> (Chuông · Cồng có núm · Chiêng mặt phẳng)`,xe("#intro").classList.add("show"),ye.playVoice("guide_intro")}xe("#intro").addEventListener("pointerdown",i=>{i.target.closest(".pick, button")||(ye.init(),ye.playVoice("guide_intro"))});function Rc(i,e=0){pn=i,ch=ei[pn].name,xe("#intro").classList.remove("show"),Ts.style.display="",Zs.style.display="",xe("#sub").style.display="",FS(),pi=rp(pn),Ac(Math.max(0,Math.min(e,pi.length-1)))}function op(i){return{x:(i.clientX-Sc)/Js,y:(i.clientY-bc)/Js}}const VS=i=>i.target.closest&&i.target.closest("#tools, #steps, #dock, #liveMc, #btnToggleMc, .mold3d-bar, .ov");mi.addEventListener("pointerdown",i=>{if(VS(i))return;ye.init();const e=op(i);Wt.x=e.x,Wt.y=e.y,Wt.down=!0;try{mi.setPointerCapture(i.pointerId)}catch{}Xi();const t=hh();t&&t.down&&t.down(Wt)});mi.addEventListener("pointermove",i=>{const e=!!(i.target.closest&&i.target.closest("#dock, #tools, .mold3d-bar"));Ri.classList.toggle("over-ui",e),ui.classList.toggle("over-ui",e);const t=op(i);Wt.x=t.x,Wt.y=t.y,Xi();const n=hh();n&&n.move&&n.move(Wt)});const ap=()=>{if(!Wt.down)return;Wt.down=!1,Xi();const i=hh();i&&i.up&&i.up(Wt)};mi.addEventListener("pointerup",ap);mi.addEventListener("pointercancel",ap);function lp(){if(!rn||Dn)return;const i=[...ro.querySelectorAll(".hintwrap, .flip-guide")];if(i.length)i.forEach(e=>{e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash")});else if(Wr&&!rn.fin){const e=qt(Wr.x,Wr.y);setTimeout(()=>e.remove(),2500)}wc&&Qe(wc,2,{voice:tp}),ye.play("pop")}function cp(){Dn||!rn||(Dn=!0,ye.stopLoops(),Wt.down=!1,xe("#pause").classList.add("show"))}function dh(){xe("#pause").classList.remove("show"),Dn=!1}xe("#bHint").addEventListener("click",i=>{i.stopPropagation(),lp()});xe("#bRedo").addEventListener("click",i=>{i.stopPropagation(),rn&&(ye.play("pop"),xa(Wn))});xe("#bPause").addEventListener("click",i=>{i.stopPropagation(),cp()});xe("#pResume").addEventListener("click",()=>{ye.play("pop"),dh()});xe("#pRedo").addEventListener("click",()=>{ye.play("pop"),dh(),xa(Wn)});xe("#pOther").addEventListener("click",()=>{ye.play("pop"),xe("#pause").classList.remove("show"),uh()});xe("#bSound").addEventListener("click",i=>{i.stopPropagation();const e=ye.toggleSound();xe("#bSound").classList.toggle("off",!e)});xe("#bMusic").addEventListener("click",i=>{i.stopPropagation();const e=ye.toggleMusic();xe("#bMusic").classList.toggle("off",!e)});xe("#bVoice").addEventListener("click",i=>{i.stopPropagation();const e=ye.toggleVoice();xe("#bVoice").classList.toggle("off",!e)});xe("#bFull").addEventListener("click",i=>{i.stopPropagation();const e=document;e.fullscreenElement?e.exitFullscreen&&e.exitFullscreen():(e.documentElement.requestFullscreen||e.documentElement.webkitRequestFullscreen||(()=>{})).call(e.documentElement)});window.addEventListener("keydown",i=>{const e=i.key.toLowerCase();e==="h"&&!i.repeat&&lp(),e==="escape"&&(lh.classList.contains("show")?sp():xe("#pause").classList.contains("show")?dh():cp()),e==="m"&&xe("#bSound").click(),e==="b"&&xe("#bMusic").click(),e==="v"&&xe("#bVoice").click()});let Ed=performance.now();function Cc(i){const e=Math.min(.05,(i-Ed)/1e3);if(Ed=i,wS(e),zt.hitStop>0){zt.hitStop=Math.max(0,zt.hitStop-e),requestAnimationFrame(Cc);return}const t=HS();t&&t.tick&&t.tick(e),ip(e);const n=1-Math.exp(-e*26);ya.forEach(s=>{s.x+=(s.tx-s.x)*n,s.y+=(s.ty-s.y)*n,Es(s)}),ke.update(e),ke.render(),requestAnimationFrame(Cc)}requestAnimationFrame(Cc);const Sl=vp();let Wo=0;const Ad=xe("#loadBar");Promise.all(Sl.map(i=>new Promise(e=>{const t=new Image;t.onload=()=>{Mc[i]=t,$i[i]=t.naturalWidth/t.naturalHeight,Wo++,Ad.style.width=`${Wo/Sl.length*100}%`,e()},t.onerror=()=>{$i[i]=1,Wo++,Ad.style.width=`${Wo/Sl.length*100}%`,e()},t.src=nn(i)}))).then(()=>{xe("#bgWs").style.backgroundImage=`url(${nn("bg_ws_new")})`,xe("#bgKiln").style.backgroundImage=`url(${nn("bg_kiln")})`,xe("#bgBench").style.backgroundImage=`url(${nn("bg_bench")})`,xe("#loading").remove();const i=new URLSearchParams(window.location.search),e=i.get("prod"),t=parseInt(i.get("act")??"",10);e&&ei[e]&&Number.isInteger(t)&&t>=0?Rc(e,t):uh()});
