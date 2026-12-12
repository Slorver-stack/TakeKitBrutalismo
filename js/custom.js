/* Take Kit · Personalizador de agarradores
   Aplica diseños (20 propios o una imagen que sube el cliente) sobre las 7 vistas de cada agarrador. */
(function(){
const root=document.getElementById('tkc');if(!root)return;
const WA=root.dataset.wa||'59157722734';
const S=720,TILE=240;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const css=`
#tkc{--bg:var(--tk-bg,#fff);--ink:var(--tk-ink,#46303A);--acc:var(--tk-acc,#F5A25D);--acc2:var(--tk-acc2,#F5CB52);--card:var(--tk-card,#FCF7EE);--bd:var(--tk-bd,2px);--rad:var(--tk-rad,0px);--sh:var(--tk-sh,6px 6px 0 var(--ink));--fd:var(--tk-fd,inherit);--fb:var(--tk-fb,inherit);color:var(--ink);font-family:var(--fb)}
#tkc *{box-sizing:border-box}
.tkc{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:28px;align-items:start;max-width:1240px;margin:0 auto}
@media(max-width:900px){.tkc{grid-template-columns:1fr}}
.tkc-stage{position:sticky;top:84px;border:var(--bd) solid var(--ink);border-radius:var(--rad);background:var(--card);box-shadow:var(--sh);overflow:hidden;aspect-ratio:1;cursor:grab;touch-action:pan-y;background-image:radial-gradient(circle at 50% 55%,#fff 0,var(--card) 70%)}
@media(max-width:900px){.tkc-stage{position:relative;top:0}}
.tkc-stage:active{cursor:grabbing}
.tkc-stage canvas{width:100%;height:100%;display:block;filter:drop-shadow(0 14px 10px rgba(70,48,58,.25))}
.tkc-hint{position:absolute;left:12px;top:12px;background:var(--ink);color:#fff;font:700 12px var(--fb);padding:5px 10px;border-radius:calc(var(--rad)/3);text-transform:uppercase;pointer-events:none;transition:opacity .4s}
.tkc-name{position:absolute;left:12px;bottom:12px;right:12px;display:flex;justify-content:space-between;gap:8px;align-items:end;pointer-events:none}
.tkc-name b{background:#fff;border:var(--bd) solid var(--ink);padding:6px 12px;border-radius:calc(var(--rad)/2);font:700 14px var(--fb)}
.tkc-name span{background:var(--acc2);border:var(--bd) solid var(--ink);padding:4px 10px;border-radius:calc(var(--rad)/2);font:700 12px var(--fb)}
.tkc-rot{position:absolute;right:12px;top:12px;display:flex;gap:6px}
.tkc-rot button{width:40px;height:40px;border:var(--bd) solid var(--ink);background:#fff;border-radius:calc(var(--rad)/2);font-size:18px;cursor:pointer}
.tkc-panel{display:grid;gap:20px}
.tkc-step{border:var(--bd) solid var(--ink);border-radius:var(--rad);background:#fff;padding:16px 18px;box-shadow:var(--sh)}
.tkc-step h4{font:400 clamp(22px,2.4vw,30px)/1 var(--fd);margin:0 0 4px;display:flex;gap:10px;align-items:center;text-transform:var(--tk-tt,none)}
.tkc-step h4 i{font-style:normal;display:inline-grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--ink);color:var(--acc2);font:700 15px var(--fb);flex:none}
.tkc-step p.s{font-size:13px;margin:0 0 12px;opacity:.8}
.tkc-seg{display:flex;flex-wrap:wrap;gap:8px}
.tkc-seg button,.tkc-btn{font:700 14px var(--fb);border:var(--bd) solid var(--ink);background:var(--card);color:var(--ink);padding:10px 16px;border-radius:calc(var(--rad)/1.6);cursor:pointer;transition:transform .15s,box-shadow .15s}
.tkc-seg button:hover,.tkc-btn:hover{transform:translate(-2px,-2px);box-shadow:3px 3px 0 var(--ink)}
.tkc-seg button.on{background:var(--ink);color:#fff}
.tkc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:10px;max-height:330px;overflow:auto;padding:4px 4px 8px}
.tkc-sw{border:var(--bd) solid var(--ink);background:#fff;padding:0;border-radius:calc(var(--rad)/2);cursor:pointer;overflow:hidden;text-align:center;font:700 11px/1.15 var(--fb);color:var(--ink);transition:transform .15s}
.tkc-sw:hover{transform:translateY(-3px) rotate(-1deg)}
.tkc-sw canvas{display:block;width:100%;aspect-ratio:1}
.tkc-sw span{display:block;padding:5px 3px}
.tkc-sw.on{outline:3px solid var(--acc);outline-offset:2px;background:var(--acc2)}
.tkc-up{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.tkc-up input[type=file]{display:none}
.tkc-btn.pri{background:var(--acc);box-shadow:3px 3px 0 var(--ink)}
.tkc-rng{display:flex;align-items:center;gap:12px;margin-top:12px;font:700 13px var(--fb)}
.tkc-rng input{flex:1;accent-color:var(--acc)}
.tkc-imp{display:none;align-items:center;gap:10px;margin-top:12px;font-size:13px}
.tkc-imp.on{display:flex}
.tkc-imp img{width:54px;height:54px;object-fit:cover;border:var(--bd) solid var(--ink);border-radius:calc(var(--rad)/3)}
.tkc-send{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.tkc-send .go{flex:1;min-width:220px;justify-content:center;font-size:16px;padding:15px 18px;background:#25D366;color:#10351f;border:var(--bd) solid var(--ink);border-radius:calc(var(--rad)/1.6);font-weight:700;box-shadow:4px 4px 0 var(--ink);cursor:pointer}
.tkc-send .go:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--ink)}
.tkc-note{font-size:12.5px;opacity:.85;margin-top:10px;line-height:1.4}
.tkc-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(30px);background:var(--ink);color:#fff;padding:12px 18px;border-radius:calc(var(--rad)/1.5 + 2px);font:700 14px var(--fb);z-index:200;opacity:0;transition:.3s;max-width:90vw;text-align:center}
.tkc-toast.on{opacity:1;transform:translateX(-50%)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- 20 diseños (se dibujan en un mosaico repetible) ---------- */
function rep(c,fn){for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){c.save();c.translate(dx*TILE,dy*TILE);fn();c.restore();}}
function flower(c,x,y,r,n,col,mid,rot=0){c.fillStyle=col;for(let i=0;i<n;i++){const a=rot+i*Math.PI*2/n;c.beginPath();c.ellipse(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.42,r*.26,a,0,7);c.fill();}c.fillStyle=mid;c.beginPath();c.arc(x,y,r*.3,0,7);c.fill();}
function leaf(c,x,y,l,a,col){c.save();c.translate(x,y);c.rotate(a);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.5,-l*.38,l,0);c.quadraticCurveTo(l*.5,l*.38,0,0);c.fill();c.restore();}
function heart(c,x,y,s,col){c.fillStyle=col;c.beginPath();c.moveTo(x,y+s*.35);c.bezierCurveTo(x-s*.9,y-s*.2,x-s*.4,y-s*.8,x,y-s*.3);c.bezierCurveTo(x+s*.4,y-s*.8,x+s*.9,y-s*.2,x,y+s*.35);c.fill();}
function star(c,x,y,r,col,n=5){c.fillStyle=col;c.beginPath();for(let i=0;i<n*2;i++){const rr=i%2?r*.45:r,a=i*Math.PI/n-Math.PI/2;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fill();}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();}
function bg(c,col){c.fillStyle=col;c.fillRect(0,0,TILE,TILE);}
const D=[
 /* MUJERES */
 {id:'flores-rosas',n:'Flores rosas',cat:'mujeres',f:c=>{bg(c,'#FBE6E2');rep(c,()=>{[[60,60],[170,120],[90,190]].forEach(([x,y],i)=>{leaf(c,x+10,y+8,40,.6+i,'#8FC48B');leaf(c,x-8,y+10,36,2.6+i,'#A9D3A3');flower(c,x,y,32,5,i==1?'#F29AA8':'#F7B3BE','#F5CB52',i);});dot(c,200,30,6,'#F29AA8');dot(c,20,140,5,'#F7B3BE');});}},
 {id:'margaritas',n:'Margaritas',cat:'mujeres',f:c=>{bg(c,'#E5F2DD');rep(c,()=>{[[55,70],[165,55],[120,170]].forEach(([x,y],i)=>{leaf(c,x,y+20,34,1.2+i,'#8FC48B');flower(c,x,y,30,10,'#fff','#F5CB52',i*.3);});dot(c,20,180,5,'#fff');dot(c,210,150,5,'#fff');});}},
 {id:'lavanda',n:'Lavanda',cat:'mujeres',f:c=>{bg(c,'#F4EEFB');rep(c,()=>{[40,120,200].forEach((x,k)=>{c.strokeStyle='#8FC48B';c.lineWidth=3;c.beginPath();c.moveTo(x,230);c.lineTo(x+8,60+k*12);c.stroke();for(let i=0;i<7;i++){const y=60+k*12+i*14;dot(c,x+8+(i%2?-7:7),y,6,i%2?'#B79BE0':'#C9B4EA');}});});}},
 {id:'corazones',n:'Corazones',cat:'mujeres',f:c=>{bg(c,'#FFE9EE');rep(c,()=>{[[50,50,22,'#F29AA8'],[150,40,16,'#E8707F'],[110,120,26,'#F7B3BE'],[30,170,18,'#E8707F'],[190,180,22,'#F29AA8']].forEach(a=>heart(c,...a));});}},
 {id:'mariposas',n:'Mariposas',cat:'mujeres',f:c=>{bg(c,'#FFF4D6');rep(c,()=>{[[60,70,'#F29AA8'],[170,150,'#F5A25D'],[160,40,'#B79BE0']].forEach(([x,y,col])=>{c.fillStyle=col;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sy])=>{c.beginPath();c.ellipse(x+sx*14,y+sy*10,sy<0?16:11,sy<0?12:9,sx*sy*.5,0,7);c.fill();});c.fillStyle='#46303A';c.fillRect(x-2,y-14,4,28);});dot(c,100,200,4,'#F5A25D');});}},
 {id:'lunares-rosa',n:'Lunares rosa',cat:'mujeres',f:c=>{bg(c,'#F29AA8');rep(c,()=>{for(let i=0;i<3;i++)for(let j=0;j<3;j++)dot(c,i*80+(j%2?40:0)+20,j*80+20,18,'#FFF4F0');});}},
 {id:'hojas-pastel',n:'Hojas pastel',cat:'mujeres',f:c=>{bg(c,'#FCF7EE');rep(c,()=>{[[40,50,0.8,'#A9D3A3'],[150,40,2.2,'#F7B3BE'],[90,130,-0.6,'#F5CB52'],[190,150,1.8,'#8FC48B'],[30,180,0.2,'#F3C6B4']].forEach(([x,y,a,col])=>leaf(c,x,y,70,a,col));});}},
 /* HOMBRES */
 {id:'rayas-marino',n:'Rayas marino',cat:'hombres',f:c=>{bg(c,'#FFFFFF');c.fillStyle='#24385E';for(let i=0;i<4;i++)c.fillRect(0,i*60+8,TILE,26);c.fillStyle='#C9A24B';for(let i=0;i<4;i++)c.fillRect(0,i*60+40,TILE,4);}},
 {id:'escoces-verde',n:'Escocés verde',cat:'hombres',f:c=>{bg(c,'#3C5A33');c.fillStyle='rgba(20,30,20,.55)';c.fillRect(0,60,TILE,50);c.fillRect(60,0,50,TILE);c.fillStyle='rgba(245,203,82,.9)';c.fillRect(0,170,TILE,6);c.fillRect(170,0,6,TILE);c.fillStyle='rgba(255,255,255,.7)';c.fillRect(0,20,TILE,2);c.fillRect(20,0,2,TILE);}},
 {id:'geometrico-tierra',n:'Geométrico tierra',cat:'hombres',f:c=>{bg(c,'#EBDDCB');rep(c,()=>{const t=(x,y,col,fl)=>{c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x+60,y);c.lineTo(x+30,y+(fl?-52:52));c.fill();};t(20,20,'#8B5E3C',0);t(80,72,'#C9A24B',1);t(140,20,'#3C5A33',0);t(20,140,'#C9A24B',0);t(140,140,'#8B5E3C',0);t(80,192,'#3C5A33',1);});}},
 {id:'camuflaje',n:'Camuflaje',cat:'hombres',f:c=>{bg(c,'#8A8B5A');rep(c,()=>{[['#5A6338',[60,60,50,30,.3]],['#B8A77A',[160,50,44,26,-.4]],['#4A3F2A',[110,130,52,28,.9]],['#5A6338',[200,170,40,24,.1]],['#B8A77A',[40,190,46,24,-.7]]].forEach(([col,[x,y,rx,ry,a]])=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,a,0,7);c.fill();});});}},
 {id:'ondas-azules',n:'Ondas azules',cat:'hombres',f:c=>{bg(c,'#DCEBF7');c.lineWidth=7;for(let k=0;k<6;k++){c.strokeStyle=k%2?'#3E7CB1':'#24385E';c.beginPath();for(let x=-10;x<=TILE+10;x+=8){const y=k*42+14+Math.sin(x/TILE*Math.PI*2*2)*16;x<0?c.moveTo(x,y):c.lineTo(x,y);}c.stroke();}}},
 {id:'cuadros-grises',n:'Cuadros grises',cat:'hombres',f:c=>{bg(c,'#F2F2F0');c.fillStyle='rgba(90,95,105,.55)';for(let i=0;i<6;i++)c.fillRect(i*40,0,20,TILE);for(let i=0;i<6;i++)c.fillRect(0,i*40,TILE,20);}},
 {id:'rombos-cafe',n:'Rombos café',cat:'hombres',f:c=>{bg(c,'#6B4A33');rep(c,()=>{[[60,60,'#C9A24B'],[180,60,'#EBDDCB'],[60,180,'#EBDDCB'],[180,180,'#C9A24B']].forEach(([x,y,col])=>{c.fillStyle=col;c.beginPath();c.moveTo(x,y-40);c.lineTo(x+30,y);c.lineTo(x,y+40);c.lineTo(x-30,y);c.fill();});});}},
 /* AMBOS */
 {id:'girasoles',n:'Girasoles',cat:'ambos',f:c=>{bg(c,'#DCEBC4');rep(c,()=>{[[60,70],[170,150]].forEach(([x,y],i)=>{leaf(c,x,y+30,40,1.4,'#6E9E5E');flower(c,x,y,40,12,'#F5CB52','#6B4A33',i*.2);});flower(c,190,40,20,10,'#F8D775','#6B4A33');});}},
 {id:'hojas-verdes',n:'Hojas verdes',cat:'ambos',f:c=>{bg(c,'#A9D3A3');rep(c,()=>{[[30,40,.5],[120,30,2],[190,110,1.2],[70,130,-.5],[150,190,2.6],[20,200,0]].forEach(([x,y,a],i)=>leaf(c,x,y,64,a,i%2?'#3C5A33':'#6E9E5E'));});}},
 {id:'cielo-estrellado',n:'Cielo estrellado',cat:'ambos',f:c=>{bg(c,'#2E4A7A');rep(c,()=>{[[50,50,16],[170,70,11],[110,150,18],[30,190,9],[200,200,13],[120,20,7]].forEach(([x,y,r])=>star(c,x,y,r,'#F8D775'));dot(c,80,100,3,'#fff');dot(c,190,140,3,'#fff');dot(c,20,110,3,'#fff');});}},
 {id:'arcoiris',n:'Arcoíris suave',cat:'ambos',f:c=>{const cols=['#F29AA8','#F5A25D','#F5CB52','#8FC48B','#8FB8E0','#B79BE0'];cols.forEach((col,i)=>{c.fillStyle=col;c.fillRect(0,i*TILE/6,TILE,TILE/6+1);});}},
 {id:'fibra-coco',n:'Fibra de coco',cat:'ambos',f:c=>{bg(c,'#B88A5A');let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<520;i++){c.strokeStyle=['#7A5636','#D1A877','#946A42','#5E4128'][i%4];c.lineWidth=1+r()*1.6;const x=r()*TILE,y=r()*TILE,a=r()*Math.PI,l=14+r()*30;rep(c,()=>{c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke();});}}},
 {id:'sol-puntos',n:'Sol y puntos',cat:'ambos',f:c=>{bg(c,'#F5A25D');rep(c,()=>{[[60,60],[170,150]].forEach(([x,y])=>{c.strokeStyle='#F8D775';c.lineWidth=5;for(let i=0;i<10;i++){const a=i*Math.PI/5;c.beginPath();c.moveTo(x+Math.cos(a)*24,y+Math.sin(a)*24);c.lineTo(x+Math.cos(a)*38,y+Math.sin(a)*38);c.stroke();}dot(c,x,y,18,'#F8D775');});[[170,40],[40,170],[110,110],[210,210]].forEach(([x,y])=>dot(c,x,y,8,'#FCF7EE'));});}}
];
D.forEach(d=>{const cv=document.createElement('canvas');cv.width=cv.height=TILE;d.f(cv.getContext('2d'));d.tile=cv;});
const CAT={mujeres:'Mujeres',hombres:'Hombres',ambos:'Ambos'};

/* ---------- interfaz ---------- */
root.innerHTML=`<div class="tkc">
 <div class="tkc-stage" id="tkc-stage" tabindex="0" role="img" aria-label="Agarrador con tu diseño. Arrastra para girarlo.">
  <canvas id="tkc-cv" width="${S}" height="${S}"></canvas>
  <span class="tkc-hint" id="tkc-hint">↔ Arrastra para girar</span>
  <div class="tkc-rot"><button type="button" id="tkc-l" aria-label="Girar a la izquierda">⟲</button><button type="button" id="tkc-r" aria-label="Girar a la derecha">⟳</button></div>
  <div class="tkc-name"><b id="tkc-nm">Madera natural</b><span id="tkc-vw">Vista 1 de 7</span></div>
 </div>
 <div class="tkc-panel">
  <div class="tkc-step"><h4><i>1</i>Elige tu agarrador</h4><div class="tkc-seg" id="tkc-g"><button type="button" class="on" data-g="1">Agarrador 1</button><button type="button" data-g="2">Agarrador 2</button></div></div>
  <div class="tkc-step"><h4><i>2</i>¿Para quién es?</h4><p class="s">Filtra los diseños para encontrar más rápido el tuyo.</p><div class="tkc-seg" id="tkc-c"><button type="button" class="on" data-c="mujeres">Mujeres</button><button type="button" data-c="hombres">Hombres</button><button type="button" data-c="ambos">Ambos</button></div></div>
  <div class="tkc-step"><h4><i>3</i>Escoge un diseño</h4><p class="s">20 diseños de nuestro taller. Toca uno y míralo girar.</p><div class="tkc-grid" id="tkc-grid"></div>
   <div class="tkc-rng"><label for="tkc-sz">Tamaño del dibujo</label><input type="range" id="tkc-sz" min="50" max="220" value="100"><output id="tkc-szo">100%</output></div></div>
  <div class="tkc-step"><h4><i>4</i>¿Tienes tu propia idea?</h4><p class="s">Importa tu dibujo, foto o patrón (JPG, PNG o WebP) y lo aplicamos al agarrador automáticamente. Después te decimos qué se puede hacer.</p>
   <div class="tkc-up"><label class="tkc-btn pri" for="tkc-file">⬆ Importar mi diseño</label><input type="file" id="tkc-file" accept="image/png,image/jpeg,image/webp"><button type="button" class="tkc-btn" id="tkc-orig">Volver a madera natural</button></div>
   <div class="tkc-imp" id="tkc-imp"><img id="tkc-impi" alt="Tu diseño importado"><span>Tu diseño está aplicado. Ajusta el tamaño con la barra de arriba.</span></div></div>
  <div class="tkc-step"><h4><i>5</i>Envíanos tu diseño</h4><p class="s">Te llega a nuestro WhatsApp la consulta «Quisiera cotizar este diseño» con la imagen de tu agarrador.</p>
   <div class="tkc-send"><button type="button" class="go" id="tkc-go">💬 Enviar por WhatsApp</button><button type="button" class="tkc-btn" id="tkc-dl">⬇ Descargar imagen</button></div>
   <p class="tkc-note">Vista previa referencial: el color final puede variar un poco al hacerse a mano. Confirmamos por WhatsApp si el diseño es viable y el precio.</p></div>
 </div></div><div class="tkc-toast" id="tkc-toast" role="status"></div>`;
const $=id=>document.getElementById(id);
const cv=$('tkc-cv'),cx=cv.getContext('2d'),stage=$('tkc-stage');
let g=1,cat='mujeres',design=null,imp=null,impURL='',scale=1,pos=0,vel=0,drag=false,lx=0,auto=!reduce,target=null,visible=true,dirty=true;
const N=7,imgs={},raw={},cache={};
function loadG(n){if(imgs[n])return imgs[n];imgs[n]=[];return imgs[n]=Array.from({length:N},(_,i)=>{const im=new Image();im.onload=()=>{delete raw[n+'-'+i];delete cache[n+'|'+i];dirty=true;};im.src='img/g/g'+n+'-'+(i+1)+'.webp';return im;});}
function rawData(n,i){const k=n+'-'+i;if(raw[k])return raw[k];const im=imgs[n][i];if(!im.complete||!im.naturalWidth)return null;const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,S,S);return raw[k]=x.getImageData(0,0,S,S);}
let patCv=null,patKey='',patPx=null;
function pattern(){const key=(design?design.id:imp?'imp':'')+'|'+scale+'|'+impURL;if(patKey===key)return patCv;patKey=key;for(const k in cache)delete cache[k];const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');
 const src=imp?imp:design.tile;let tw;if(imp){tw=S*.5*scale;const r=imp.naturalHeight/imp.naturalWidth;const th=tw*r;x.fillStyle='#fff';x.fillRect(0,0,S,S);const nx=Math.ceil(S/tw)+1,ny=Math.ceil(S/th)+1;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)x.drawImage(src,i*tw,j*th,tw,th);}
 else{tw=200*scale;const nx=Math.ceil(S/tw)+1;for(let i=0;i<nx;i++)for(let j=0;j<nx;j++)x.drawImage(src,i*tw,j*tw,tw,tw);}
 patPx=x.getImageData(0,0,S,S).data;return patCv=c;}
function frame(i){const k=g+'|'+i+'|'+patKey+'|'+(design?design.id:'0');
 if(!design&&!imp){const im=imgs[g][i];return im.complete&&im.naturalWidth?im:null;}
 const rd=rawData(g,i);if(!rd)return null;const pc=pattern();const key=g+'|'+i+'|'+patKey;if(cache[key])return cache[key];
 const px=patPx,src=rd.data,out=new ImageData(S,S),o=out.data;
 for(let p=0;p<src.length;p+=4){const a=src[p+3];if(!a){continue;}const l=(src[p]*.3+src[p+1]*.59+src[p+2]*.11)/255;let sh=l/.5;sh=sh<.35?.35:sh>1.1?1.1:sh;sh=(.22+sh*.78)*.9;
  o[p]=Math.min(255,px[p]*sh);o[p+1]=Math.min(255,px[p+1]*sh);o[p+2]=Math.min(255,px[p+2]*sh);o[p+3]=a;}
 const c=document.createElement('canvas');c.width=c.height=S;c.getContext('2d').putImageData(out,0,0);return cache[key]=c;}
function draw(){const p=((pos%N)+N)%N,i0=Math.floor(p),i1=(i0+1)%N,f=p-i0,a=Math.min(1,Math.max(0,(f-.46)/.08));
 cx.clearRect(0,0,S,S);const A=frame(i0);if(A)cx.drawImage(A,0,0,S,S);if(a>0){const B=frame(i1);if(B){cx.globalAlpha=a;cx.drawImage(B,0,0,S,S);cx.globalAlpha=1;}}
 $('tkc-vw').textContent='Vista '+(Math.round(p)%N+1)+' de '+N;}
function tick(){if(visible){if(!drag){if(target!==null){const d=target-pos;pos+=d*.14;if(Math.abs(d)<.003){pos=target;target=null;}}else if(Math.abs(vel)>.0008){pos+=vel;vel*=.93;}else if(auto)pos+=.008;}draw();}requestAnimationFrame(tick);}
new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(stage);
function stopAuto(){auto=false;}
stage.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;vel=0;target=null;stopAuto();stage.setPointerCapture(e.pointerId);$('tkc-hint').style.opacity=0;});
stage.addEventListener('pointermove',e=>{if(drag){const dx=e.clientX-lx;lx=e.clientX;pos-=dx/90;vel=-dx/90;}});
stage.addEventListener('pointerup',()=>drag=false);stage.addEventListener('pointercancel',()=>drag=false);
stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){stopAuto();target=Math.round(pos)+1;}if(e.key==='ArrowLeft'){stopAuto();target=Math.round(pos)-1;}});
$('tkc-l').onclick=()=>{stopAuto();target=Math.round(pos)-1;};$('tkc-r').onclick=()=>{stopAuto();target=Math.round(pos)+1;};
/* controles */
function seg(id,fn){$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$(id).querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));fn(b);});}
seg('tkc-g',b=>{g=+b.dataset.g;loadG(g);pos=0;target=null;});
seg('tkc-c',b=>{cat=b.dataset.c;grid();});
function label(){const nm=imp?'Mi diseño importado':design?design.n+' · '+CAT[design.cat]:'Madera natural';$('tkc-nm').textContent=nm;}
function grid(){const gr=$('tkc-grid');gr.innerHTML='';D.filter(d=>d.cat===cat).forEach(d=>{const b=document.createElement('button');b.type='button';b.className='tkc-sw'+(design===d&&!imp?' on':'');b.dataset.id=d.id;const c=document.createElement('canvas');c.width=c.height=96;c.getContext('2d').drawImage(d.tile,0,0,96,96);b.appendChild(c);const s=document.createElement('span');s.textContent=d.n;b.appendChild(s);gr.appendChild(b);});}
$('tkc-grid').addEventListener('click',e=>{const b=e.target.closest('.tkc-sw');if(!b)return;design=D.find(d=>d.id===b.dataset.id);imp=null;$('tkc-imp').classList.remove('on');patKey='';grid();label();});
$('tkc-sz').addEventListener('input',e=>{scale=e.target.value/100;$('tkc-szo').textContent=e.target.value+'%';});
$('tkc-orig').onclick=()=>{design=null;imp=null;patKey='';$('tkc-imp').classList.remove('on');grid();label();};
$('tkc-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;if(f.size>12e6){toast('La imagen pesa mucho (máx. 12 MB).');return;}
 const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{imp=im;impURL=u;design=null;patKey='';$('tkc-impi').src=u;$('tkc-imp').classList.add('on');if(Math.min(im.naturalWidth,im.naturalHeight)<300)toast('Tu imagen es pequeña: puede verse borrosa. Si puedes, súbela más grande.');grid();label();};
 im.onerror=()=>toast('No pudimos abrir esa imagen. Prueba con JPG o PNG.');im.src=u;});
function toast(t){const e=$('tkc-toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),5200);}
/* imagen para enviar: 3 vistas + etiqueta + idea original */
function sheet(){const W=1200,H=760,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#FCF7EE';x.fillRect(0,0,W,H);
 const vs=[[0,60,40,620],[2,660,40,260],[3,920,40,260]];vs.forEach(([i,px,py,sz])=>{const f=frame(i);if(f)x.drawImage(f,px,py,sz,sz);});
 const f4=frame(5);if(f4)x.drawImage(f4,660,300,260,260);const f5=frame(1);if(f5)x.drawImage(f5,920,300,260,260);
 x.fillStyle='#46303A';x.fillRect(0,640,W,120);x.fillStyle='#fff';x.font='700 34px sans-serif';x.fillText('TAKE KIT · Agarrador '+g+' · '+$('tkc-nm').textContent,40,695);x.font='22px sans-serif';x.fillStyle='#F5CB52';x.fillText('Solicitud de cotización · ECO-INNOVA S.R.L.'+(imp?' · idea original abajo a la derecha':''),40,732);
 if(imp){const r=imp.naturalHeight/imp.naturalWidth,w=200,h=Math.min(200,w*r);x.strokeStyle='#46303A';x.lineWidth=4;x.drawImage(imp,980,420,w,h);x.strokeRect(980,420,w,h);}
 return c;}
function msg(){return 'Hola ECO-INNOVA, quisiera cotizar este diseño de Take Kit:\n• Agarrador '+g+'\n• Diseño: '+(imp?'imagen propia (importada)':design?design.n+' ('+CAT[design.cat]+')':'madera natural')+'\n• Tamaño del dibujo: '+Math.round(scale*100)+'%\nTe comparto la imagen de cómo quedaría.';}
$('tkc-go').addEventListener('click',()=>{const c=sheet(),text=msg();const url='https://wa.me/'+WA+'?text='+encodeURIComponent(text);
 const blobP=new Promise(r=>c.toBlob(r,'image/png'));
 (async()=>{try{const blob=await blobP,file=new File([blob],'mi-diseno-take-kit.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text});return;}
 }catch(e){if(e&&e.name==='AbortError')return;}
 let copied=false;try{await navigator.clipboard.write([new ClipboardItem({'image/png':blobP})]);copied=true;}catch(e){}
 window.open(url,'_blank','noopener');
 toast(copied?'¡Listo! Copié la imagen de tu diseño: pégala (Ctrl+V o mantener pulsado) en el chat de WhatsApp.':'Se abrió WhatsApp con tu mensaje. Descarga la imagen con el botón y adjúntala al chat.');})();});
$('tkc-dl').addEventListener('click',()=>{sheet().toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='mi-diseno-take-kit.png';document.body.appendChild(a);a.click();a.remove();toast('Imagen lista. Si no se descargó, mantén pulsado sobre ella o usa «Enviar por WhatsApp».');},'image/png');});
window.tkcSelect=function(cc){const b=$('tkc-c').querySelector('[data-c="'+cc+'"]');if(b)b.click();};
loadG(1);loadG(2);grid();label();requestAnimationFrame(tick);
})();
