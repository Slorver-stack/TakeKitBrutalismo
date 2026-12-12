

(function(){
const root=document.getElementById('g3d');if(!root)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const stage=document.getElementById('g3d-stage'),obj=document.getElementById('g3d-obj'),rng=document.getElementById('g3d-rng'),cap=document.getElementById('g3d-cap'),hint=document.getElementById('g3d-hint'),ths=document.getElementById('g3d-ths'),autoB=document.getElementById('g3d-auto');
const LAB={1:JSON.parse(root.dataset.lab1),2:JSON.parse(root.dataset.lab2)};
const N=7;let g=1,pos=0,vel=0,drag=false,lx=0,auto=!reduce,idleT=0,target=null;
const frames={1:[...obj.querySelectorAll('.g1')],2:[...obj.querySelectorAll('.g2')]};
function setGripper(n){g=n;pos=0;target=null;root.querySelectorAll('.g3d-tabs button').forEach(b=>b.classList.toggle('on',+b.dataset.g===n));
 ths.innerHTML=LAB[n].map((l,i)=>'<button type="button" class="g3d-th" data-i="'+i+'" aria-label="'+l+'"><img src="img/g/g'+n+'-'+(i+1)+'.webp" alt=""></button>').join('');render();}
function render(){
 const p=((pos%N)+N)%N,i0=Math.floor(p),i1=(i0+1)%N,f=p-i0;
 [1,2].forEach(k=>frames[k].forEach((im,i)=>{im.style.opacity=(k===g)?(i===i0?1-f*0.0+(0):(i===i1?f:0)):0;}));
 // el cuadro actual siempre visible, el siguiente aparece con la fracción (fundido suave)
 const a=Math.min(1,Math.max(0,(f-.42)/.16));frames[g].forEach((im,i)=>{im.style.opacity=i===i0?1:(i===i1?a:0);});
 rng.value=p;const k=Math.round(p)%N;cap.textContent='Vista '+(k+1)+' de '+N+' · '+LAB[g][k];
 ths.querySelectorAll('.g3d-th').forEach((t,i)=>t.classList.toggle('on',i===k));
}
function tick(){
 if(!drag){
  if(target!==null){const d=target-pos;pos+=d*0.14;if(Math.abs(d)<0.003){pos=target;target=null;}}
  else if(Math.abs(vel)>0.0008){pos+=vel;vel*=0.93;}
  else if(auto){pos+=0.009;}
 }
 render();requestAnimationFrame(tick);
}
const PX=95;
stage.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;vel=0;target=null;stopAuto();stage.setPointerCapture(e.pointerId);hint.style.opacity=0;});
stage.addEventListener('pointermove',e=>{
 const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 if(!reduce)obj.style.transform='rotateX('+(-y*8).toFixed(2)+'deg) rotateY('+(x*10).toFixed(2)+'deg)';
 if(drag){const dx=e.clientX-lx;lx=e.clientX;pos-=dx/PX;vel=-dx/PX;}
});
stage.addEventListener('pointerup',()=>{drag=false;});stage.addEventListener('pointercancel',()=>{drag=false;});
stage.addEventListener('pointerleave',()=>{obj.style.transform='';});
stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){step(1);e.preventDefault();}if(e.key==='ArrowLeft'){step(-1);e.preventDefault();}});
function step(d){stopAuto();target=Math.round(pos)+d;vel=0;}
function stopAuto(){auto=false;autoB.setAttribute('aria-pressed','false');autoB.textContent='▶';}
document.getElementById('g3d-l').onclick=()=>step(-1);document.getElementById('g3d-r').onclick=()=>step(1);
autoB.onclick=()=>{auto=!auto;autoB.setAttribute('aria-pressed',auto);autoB.textContent=auto?'⏸':'▶';if(auto)hint.style.opacity=0;};
rng.addEventListener('input',()=>{stopAuto();vel=0;target=null;pos=+rng.value;});
ths.addEventListener('click',e=>{const b=e.target.closest('.g3d-th');if(!b)return;stopAuto();vel=0;const i=+b.dataset.i,p=((pos%N)+N)%N;let d=i-p;if(d>N/2)d-=N;if(d<-N/2)d+=N;target=pos+d;});
root.querySelectorAll('.g3d-tabs button').forEach(b=>b.addEventListener('click',()=>setGripper(+b.dataset.g)));
autoB.textContent=auto?'⏸':'▶';autoB.setAttribute('aria-pressed',auto);
setGripper(1);requestAnimationFrame(tick);
})();
