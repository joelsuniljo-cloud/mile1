
export function mountReel(root,{compact=false}={}){
let raf,visible=!compact; const $=s=>root.querySelector(s),c=$('canvas'),g=c.getContext('2d'),b=$('button'),names=['Plan for 2027','LUME','Khalli Walli','Green Share Herbals','Illumea','City Ride','The Chair'],ids=['plan-for-2027','product-1','ai-film','product-2','saas-explainer','avatar-1','avatar-6'],total=ids.length,film=document.createElement('canvas'),f=film.getContext('2d');if(!g||!f)return;film.width=900;film.height=600;
let w,h,step,offset=0,px=.5,py=.55,x=.5,y=.55,down=false,last,vel=0,hover=false,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,prev=0,active=-1,progress=0;
const clips=ids.map(id=>{let v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload=compact?'none':'metadata';v.src='/previews/'+id+'.mp4';let im=new Image;im.src='/media/'+id+'.webp';return {v,im}});
function playback(){b.textContent=paused?'▶':'Ⅱ';b.setAttribute('aria-label',paused?'Play reel':'Pause reel');clips.forEach(({v})=>paused||!visible||document.hidden?v.pause():v.play().catch(()=>{}))}
playback();b.onclick=()=>{paused=!paused;playback()};
function resize(){w=c.clientWidth;h=c.clientHeight;let d=Math.min(devicePixelRatio,2);c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);step=compact?Math.min(h*.88,Math.max(w*.51,180)):Math.min(h*.46,Math.max(w*.32,245))}resize(); const ro=new ResizeObserver(resize);ro.observe(c);
const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;playback()});io.observe(c);
document.addEventListener('visibilitychange',playback);
c.onpointerdown=e=>{down=true;last=e.clientX;vel=0;c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{const rect=c.getBoundingClientRect();px=(e.clientX-rect.left)/w;py=(e.clientY-rect.top)/h;hover=true;if(down){vel=(last-e.clientX)/step;offset+=vel;last=e.clientX}};
c.onpointerup=c.onpointercancel=()=>down=false;c.onpointerleave=()=>{hover=false;px=.5;py=.55};
c.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();offset=Math.round(offset)+(e.key==='ArrowRight'?1:-1);vel=0;paused=true;playback()}};
function frame(n,k){f.fillStyle='#0b0c10';f.fillRect(0,0,900,600);let {v,im}=clips[n],m=v.readyState>=2?v:im,W=m.videoWidth||m.naturalWidth,H=m.videoHeight||m.naturalHeight;
if(W){let z=Math.max(874/W,462/H);f.save();f.beginPath();f.rect(13,69,874,462);f.clip();f.drawImage(m,450-W*z/2,300-H*z/2,W*z,H*z);f.restore()}
f.fillStyle='#c7c9c5';for(let i=0;i<18;i++)for(let t of [13,554]){f.beginPath();f.rect(i*50+8,t,31,32,5);f.fill()}
f.fillStyle='#ebbb79';f.font='bold 16px monospace';f.fillText('M1  •  35 MM     '+String((k%99+99)%99).padStart(2,'0')+' A     ▶     '+names[n].toUpperCase(),22,64);f.fillText('MILE 1    /    STUDIO                                  EXP.  24 FPS',24,548)}
function draw(t){raf=requestAnimationFrame(draw);if(!visible||!w||!h||t-prev<32)return;let dt=Math.min(55,t-prev);prev=t;progress=compact?0:Math.min(1,Math.max(0,-root.getBoundingClientRect().top)/Math.max(1,root.offsetHeight-h));root.style.setProperty('--film',progress);let q=1-progress;x+=(px-x)*.13;y+=(py-y)*.13;
if(!down){offset+=vel;vel*=.88;if(!paused&&!hover)offset+=dt*.000115*q;else if(!paused&&hover)offset+=(x-.5)*.022*q;else if(!paused)offset+=(Math.round(offset)-offset)*.08}
let cur=((Math.round(offset)%total)+total)%total;if(active!==cur){active=cur;$('output').textContent=String(cur+1).padStart(2,'0')+' / '+String(total).padStart(2,'0')+'　'+names[cur];if($('.reelName'))$('.reelName').textContent=names[cur];$('a').href='/work/'+ids[cur]}
if(!compact){$('.reelIntro').style.opacity=Math.max(0,1-progress*2);$('.reelNow').style.opacity=Math.max(0,progress*2-1);$('.reelHint').textContent=progress>.65?'Drag to scrub   /   ↑ Rewind':'Drag the film   /   Scroll to unwind ↓';}
g.clearRect(0,0,w,h);
function point(u){let a=u/w,phase=(a-.5)*5.6+(x-.5)*2.1,mag=Math.exp(-Math.pow((a-x)*3,2));let mid=h*(compact?.46:.66)+q*(Math.sin(phase)*h*.064+(y-.55)*h*.13*mag);let size=step*.29*(1+q*(.23*Math.cos(phase)+.13*mag));return [mid-size,mid+size]}
let center=Math.floor(offset),count=Math.ceil(w/step/2)+2;
for(let k=center-count;k<=center+count;k++){let left=w/2+(k-offset-.5)*step;if(left>w||left+step<0)continue;frame((k%total+total)%total,k);
for(let i=0;i<225;i++){let u=left+i*step/225,sw=step/225,[a,bottom]=point(u),[a2,b2]=point(u+sw);g.save();g.translate(u,a);g.transform(sw/4,(a2-a)/4,0,(bottom-a)/600,0,0);g.drawImage(film,i*4,0,4,600,0,0,4+1.6/sw,600);g.restore()}
}
let grad=g.createLinearGradient(0,0,w,0);grad.addColorStop(0,'#030409bb');grad.addColorStop(.5,'#00000000');grad.addColorStop(1,'#030409aa');g.fillStyle=grad;g.fillRect(0,0,w,h);
if(progress>.4){g.globalAlpha=(progress-.4)/.6;g.fillStyle='#456aff';g.fillRect(w/2,h*.46,2,h*.38);g.fillRect(w/2-5,h*.46,12,8);g.globalAlpha=1}}

raf=requestAnimationFrame(draw);
return ()=>{cancelAnimationFrame(raf);ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',playback);clips.forEach(({v})=>{v.pause();v.removeAttribute('src');v.load()})}
}