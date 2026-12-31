
'use strict';
const media=Array.from(document.querySelectorAll('#alt img'),i=>i.getAttribute('src'));
const $=id=>document.getElementById(id),app=$('app'),cv=$('view'),deg=Math.PI/180,cap=(v,a,b)=>Math.max(a,Math.min(v,b)),two=n=>String(n).padStart(2,'0');
const rooms=[
 {name:'Stair landing',short:'Landing',xy:[652,1435],start:[11,13],path:[[25,13],[10,11],[-56,-4]],links:[[1,-67,-15]]},
 {name:'Reception & lounge',short:'Reception',xy:[488,1280],start:[36,-9],path:[[-45,9],[1,-4],[47,-8],[107,-6]],links:[[0,-106,-14],[2,120,-17],[3,149,-21]]},
 {name:'Consultation',short:'Consultation',xy:[688,1231],start:[-9,-12],path:[[-24,-16],[-5,-7],[18,5]],links:[[1,156,-10],[3,103,-18]]},
 {name:'Treatment corridor',short:'Corridor',xy:[768,1345],start:[-17,-6],path:[[22,-7],[0,-4],[-32,-5]],links:[[4,-36,-21],[1,-164,-14]]},
 {name:'Treatment room',short:'Treatment',xy:[823,1244],start:[-44,-16],path:[[-67,-13],[-20,-22],[12,-20],[44,-12]],links:[[3,135,-15]]}
];
const vertex=`attribute vec2 a;
varying vec2 v;
void main(){v=a;gl_Position=vec4(a,0.0,1.0);}`;
const fragment=`precision highp float;
varying vec2 v;
uniform sampler2D photo;
uniform vec2 span;
uniform vec2 angle;
void main(){
 vec2 t=span*v;
 float cp=cos(angle.y),sp=sin(angle.y);
 vec3 ray=normalize(vec3(t.x,t.y*cp+sp,cp-t.y*sp));
 float u=fract(0.5+(atan(ray.x,ray.z)+angle.x)*0.15915494309);
 float y=0.5-asin(clamp(ray.y,-1.,1.))*0.31830988618;
 vec4 c=texture2D(photo,vec2(u,y));
 float d=min(u,1.0-u);
 if(d<0.008){
  vec4 opposite=texture2D(photo,vec2(1.0-u,y));
  c=mix(c,opposite,0.5*(1.0-smoothstep(0.0,0.008,d)));
 }
 gl_FragColor=c;
}`;
let gl,prog,tex,sa,aa,src=-1,cur=0,yaw=11,pitch=13,zoom=1,w=1,h=1,sx=1,sy=1,ready=false,frame=0,enter=0,change=0;
let guide=false,gStart=0,autoFrame=0,autoCount=0,hidden=false,pointers=new Map(),pinch;
const btns=[],pins=[],opts=[],viewpoints=[],img=media.map((s,i)=>{let im=new Image();im.onload=()=>{if(i===cur)redraw()};im.src=s;return im});

const films=[$('filmWalk'),$('filmReal')],choices=[$('pickWalk'),$('pickReal')],msg=$('msg');
const descriptions=['AI reconstruction · 24 sec','Original footage · 18 sec'];
let video=films[0];
function filmFailure(v){
 if(video!==v)return;
 $('filmerror').textContent=v===films[0]?"The walkthrough could not play. Select On site to try the original film.":'This player could not open the on-site film. Try the Walkthrough option.';
 $('filmerror').hidden=false;
}
function playFilm(index){
 const v=films[index];
 $('filmerror').hidden=true;
 films.forEach((item,i)=>{item.pause();item.hidden=index!==i;choices[i].setAttribute('aria-pressed',String(index===i))});
 video=v;msg.textContent=descriptions[index];
 if(v.error)v.load();
 v.currentTime=0;
 const started=v.play();
 if(started)started.catch(e=>{if(e.name==='NotSupportedError')filmFailure(v)});
}
films.forEach((v,i)=>{
 v.hidden=i!==0;
 $('film').append(v);
 v.addEventListener('error',()=>filmFailure(v));
 choices[i].onclick=()=>playFilm(i);
});

function setup(){
 try{gl=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:true});}catch(e){gl=null}
 if(!gl)return;
 try{
 const shader=(type,code)=>{let s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
 prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(prog);
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error('Unable to link shader');
 gl.useProgram(prog);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 let loc=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 aa=gl.getUniformLocation(prog,'angle');sa=gl.getUniformLocation(prog,'span');
 gl.uniform1i(gl.getUniformLocation(prog,'photo'),0);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 for(const f of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,f,gl.CLAMP_TO_EDGE);
 for(const f of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,f,gl.LINEAR);
 src=-1;
 }catch(e){gl=null}
}
let soft=null,pix=null,out=null;
function software(im){
 if(!soft){
  soft=document.createElement('canvas');cv.after(soft);soft.style.pointerEvents='none';cv.style.opacity='0';
 }
 const ctx=soft.getContext('2d',{alpha:false}),factor=Math.min(1,820/Math.max(w,h));
 const W=Math.round(w*factor),H=Math.round(h*factor);
 if(soft.width!==W||soft.height!==H||!out){soft.width=W;soft.height=H;out=ctx.createImageData(W,H)}
 const iw=im.naturalWidth,ih=im.naturalHeight;
 if(src!==cur||!pix){let buff=document.createElement('canvas');buff.width=iw;buff.height=ih;let c=buff.getContext('2d');c.drawImage(im,0,0);pix=new Uint32Array(c.getImageData(0,0,iw,ih).data.buffer);src=cur}
 const p=new Uint32Array(out.data.buffer),cp=Math.cos(pitch*deg),sp=Math.sin(pitch*deg),d=iw/(2*Math.PI);
 for(let j=0,k=0;j<H;j++){
  const y=(1-(j+.5)*2/H)*sy,b=y*cp+sp,z=cp-y*sp;
  for(let i=0;i<W;i++,k++){
   const x=((i+.5)*2/W-1)*sx;
   const u=Math.floor(iw*(1.5+yaw/360)+d*Math.atan2(x,z))%iw;
   const v=cap(Math.floor(ih/2-d*Math.atan2(b,Math.sqrt(x*x+z*z))),0,ih-1);
   p[k]=pix[v*iw+u];
  }
 }
 ctx.putImageData(out,0,0);
}
function paint(){
 frame=0;
 const im=img[cur];if(!im.naturalWidth)return;
 w=Math.max(1,cv.clientWidth);h=Math.max(1,cv.clientHeight);
 const aspect=w/h;
 sx=cap(1.19*Math.pow(aspect/1.67,.39),.617,1.48)/zoom;
 sy=Math.min(1.48/zoom,sx/aspect);sx=sy*aspect;
 if(gl){
  const d=Math.min(window.devicePixelRatio||1,2.0,2060/Math.max(w,h));
  if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
  gl.viewport(0,0,cv.width,cv.height);
  if(src!==cur){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);src=cur}
  gl.uniform2f(sa,sx,sy);gl.uniform2f(aa,yaw*deg,pitch*deg);
  gl.drawArrays(gl.TRIANGLES,0,3);
 }else software(im);
 const cp=Math.cos(pitch*deg),sp=Math.sin(pitch*deg);
 const limit=$('name').getBoundingClientRect().top-56;
 let prevX=-999,prevY=-999;
 for(const item of viewpoints){
  let [el,az,elv]=item,delta=(az-yaw)*deg,ry=Math.sin(elv*deg),rx=Math.sin(delta)*Math.cos(elv*deg),rz=Math.cos(delta)*Math.cos(elv*deg),depth=sp*ry+cp*rz;
  let x=w*.5*(1+rx/(depth*sx)),y=h*.5*(1-(cp*ry-sp*rz)/(depth*sy));
  const show=depth>.05&&x>54&&x<w-54&&y>104&&y<limit&&(Math.abs(prevX-x)>110||Math.abs(prevY-y)>73);
  el.hidden=!show;if(show){el.style.left=x+'px';el.style.top=y+'px';prevX=x;prevY=y}
 }
}
function redraw(){if(!frame)frame=requestAnimationFrame(paint)}
function stop(){if(guide)$('veil').classList.remove('active');guide=false;cancelAnimationFrame(autoFrame);app.classList.remove('running');$('guide').setAttribute('aria-pressed','false');$('guide').innerHTML='<svg class="ic"><use href="#play"/></svg>Guided tour'}
function quiet(){stop();$('clue').style.opacity=0}
function select(i,manual=true){
 if(manual)quiet();
 cur=(i+rooms.length)%rooms.length;
 const r=rooms[cur];[yaw,pitch]=r.start;zoom=1;
 $('name').textContent=r.name;$('count').textContent=two(cur+1)+' / '+two(rooms.length);
 cv.setAttribute('aria-label',r.name+' · 360 degree reconstruction. Use arrow keys or drag to pan.');
 btns.forEach((b,j)=>{b.setAttribute('aria-current',String(cur===j));pins[j].setAttribute('aria-current',String(cur===j));opts[j].classList.toggle('current',cur===j)});
 $('points').replaceChildren();viewpoints.length=0;
 for(const [target,a,b] of r.links){
  const el=document.createElement('button');el.hidden=true;
  el.innerHTML='<i><svg class="ic"><use href="#up"/></svg></i><span>'+rooms[target].short+'</span>';
  el.onclick=()=>go(target);$('points').append(el);viewpoints.push([el,a,b]);
 }
 redraw()
}
function go(i){quiet();clearTimeout(change);clearTimeout(enter);
 $('veil').classList.add('active');
 change=setTimeout(()=>{select(i);enter=setTimeout(()=>$('veil').classList.remove('active'),60)},165)
}
function auto(t){
 if(!guide)return;
 let dt=Math.max(0,(t-gStart)/7400);
 if(dt>=1){
  if(++autoCount>=rooms.length){stop();$('veil').classList.remove('active');return}
  select((cur+1)%rooms.length,false);gStart=t;dt=0;
 }
 const path=rooms[cur].path,s=dt*(path.length-1),k=Math.min(path.length-2,Math.floor(s)),u=.5-.5*Math.cos((s-k)*Math.PI);
 yaw=path[k][0]*(1-u)+path[k+1][0]*u;pitch=path[k][1]*(1-u)+path[k+1][1]*u;
 $('veil').classList.toggle('active',dt>.972&&autoCount<rooms.length-1);
 redraw();autoFrame=requestAnimationFrame(auto)
}
function toggleGuide(){const run=!guide;quiet();$('veil').classList.remove('active');clearTimeout(change);if(!run)return;
 guide=true;zoom=1;autoCount=0;gStart=performance.now();app.classList.add('running');
 $('guide').innerHTML='<svg class="ic"><use href="#pause"/></svg>Pause tour';$('guide').setAttribute('aria-pressed','true');autoFrame=requestAnimationFrame(auto)
}
function clearView(value){quiet();hidden=value;app.classList.toggle('clear',hidden);$('return').hidden=!hidden;redraw()}
function closeModal(d){if(d===$('film'))video.pause();if(d.close)d.close();else d.removeAttribute('open')}
function modal(d){
 quiet();if(d.showModal)d.showModal();else d.setAttribute('open','');
 if(d===$('film')){playFilm(0)}
 else{$('mapScroll').scrollLeft=($('mapArea').scrollWidth*(rooms[cur].xy[0]-106)/1046)-$('mapScroll').clientWidth/2}
}
function ui(){
 rooms.forEach((r,i)=>{
 const b=document.createElement('button');b.innerHTML='<span class="num">'+two(i+1)+'</span><span>'+r.short+'</span>';b.setAttribute('aria-label',r.name);b.onclick=()=>go(i);
 $('path').append(b);btns.push(b);
 const pin=document.createElement('button');pin.className='pin';pin.style.left=(r.xy[0]-106)/10.46+'%';pin.style.top=(r.xy[1]-1156)/3.24+'%';
 pin.setAttribute('aria-label',r.name);pin.innerHTML='<b>'+String.fromCharCode(65+i)+'</b>';
 const opt=document.createElement('button');opt.innerHTML='<span class="tag">'+String.fromCharCode(65+i)+'</span>'+r.short;
 pin.onclick=opt.onclick=()=>{closeModal($('plan'));go(i)};$('mapArea').append(pin);$('options').append(opt);opts.push(opt);pins.push(pin)
 });
 for(const d of [$('plan'),$('film')]){
  d.querySelector('.close').onclick=()=>closeModal(d);
  d.addEventListener('close',()=>{if(d===$('film'))video.pause()});
  d.onclick=e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal(d)}}
 }
 $('openplan').onclick=()=>modal($('plan'));$('openfilm').onclick=()=>modal($('film'));
 $('next').onclick=()=>go(cur+1);$('prev').onclick=()=>go(cur-1);
 $('hide').onclick=()=>clearView(true);$('return').onclick=()=>clearView(false);$('guide').onclick=toggleGuide;
 $('zoomin').onclick=()=>magnify(1.16);$('zoomout').onclick=()=>magnify(1/1.16);
}
function magnify(scale){quiet();zoom=cap(zoom*scale,.77,2.3);redraw()}
function turn(dx,dy){yaw=((yaw+dx+540)%360)-180;pitch=cap(pitch+dy,-77,77);redraw()}
function dist(){const p=[...pointers.values()];return Math.max(1,Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]))}
cv.addEventListener('pointerdown',e=>{quiet();cv.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);if(pointers.size===2)pinch=dist()});
cv.addEventListener('pointermove',e=>{
 if(!pointers.has(e.pointerId))return;
 const [x,y]=pointers.get(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);
 if(pointers.size===2){let length=dist();magnify(length/pinch);pinch=length}
 else if(pointers.size===1)turn((x-e.clientX)*2*Math.atan(sx)/deg/w,(e.clientY-y)*2*Math.atan(sy)/deg/h);
});
for(const name of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(name,e=>pointers.delete(e.pointerId));
cv.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0012))},{passive:false});
cv.addEventListener('dblclick',()=>magnify(zoom>1.2?1/zoom:1.55));
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;src=-1;redraw()});
window.addEventListener('keydown',e=>{
 if($('plan').hasAttribute('open')||$('film').hasAttribute('open'))return;
 const move={ArrowRight:[8,0],ArrowLeft:[-8,0],ArrowUp:[0,6],ArrowDown:[0,-6]};
 if(e.key in move){e.preventDefault();quiet();turn(...move[e.key])}
 if(e.key==='+'||e.key==='=')magnify(1.12);if(e.key==='-')magnify(.89);
 if(e.key==='Escape')clearView(false);if(e.key==='PageDown')go(cur+1);if(e.key==='PageUp')go(cur-1);
});
window.addEventListener('resize',redraw);document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();video.pause();$('veil').classList.remove('active')}});
ui();setup();select(0,false);$('alt').hidden=true;setTimeout(()=>$('clue').style.opacity=0,4300);
