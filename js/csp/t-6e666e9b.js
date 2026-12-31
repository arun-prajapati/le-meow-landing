
'use strict';
const $=id=>document.getElementById(id),deg=Math.PI/180,clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
const canvas=$('view'),sphere=$('sphere'),seek=$('seek'),dialog=$('library'),regular=$('regular');
const spaces=[...$('chapters').children],clips=[...$('clips').children];
const scenes=[
 {file:'reception',yaw:-40,pitch:-11},
 {file:'arch',yaw:-34,pitch:-3},
 {file:'studio',yaw:0,pitch:-6}
];
const films=[['guided','Guided walkthrough'],['visit','Original site footage'],['limewash','Original limewash footage']];
const image=scenes.map(s=>{let p=new Image();p.decoding='async';p.src='assets/'+s.file+'.jpg';return p});
let duration=36,current=0,staticView=true,pending=null,yaw=-40,pitch=-11,zoom=1,dirty=true,uploaded=null,frame=0,mediaFrame=0,previousTime=-1;
let sx=1,sy=1,g=null,renderGPU=null,ctx=null,cache=null,softData=null,lastSoft=0,noticeTimer=0,failed=false;
const vert='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
const frag='precision highp float;varying vec2 v;uniform sampler2D source;uniform vec2 span;uniform vec2 look;void main(){vec2 d=v*span;float c=cos(look.y),s=sin(look.y);vec3 r=normalize(vec3(d.x,c*d.y+s,c-s*d.y));float u=fract(.5+(atan(r.x,r.z)+look.x)*.15915494309);float t=.5-asin(clamp(r.y,-1.,1.))*.31830988618;vec4 pic=texture2D(source,vec2(u,t));float edge=min(u,1.-u);if(edge<.005){pic=mix(pic,texture2D(source,vec2(1.-u,t)),.5*(1.-smoothstep(0.,.005,edge)));}gl_FragColor=pic;}';
function setup(){
 try{
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
  if(!gl)return;
  const program=gl.createProgram();
  for(const [type,code] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
   const shader=gl.createShader(type);gl.shaderSource(shader,code);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error('Shader unavailable');
   gl.attachShader(program,shader);
  }
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Projection unavailable');
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  let pos=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  const look=gl.getUniformLocation(program,'look'),span=gl.getUniformLocation(program,'span');
  gl.uniform1i(gl.getUniformLocation(program,'source'),0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  for(const wrap of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,wrap,gl.CLAMP_TO_EDGE);
  for(const filter of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,filter,gl.LINEAR);
  const maxTex=gl.getParameter(gl.MAX_TEXTURE_SIZE);
  renderGPU=(source,w,h)=>{
   let scale=Math.min(window.devicePixelRatio||1,2,1920/Math.max(w,h));
   let W=Math.max(1,Math.round(w*scale)),H=Math.max(1,Math.round(h*scale));
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;gl.viewport(0,0,W,H)}
   if(source!==uploaded||dirty){
    if((source.videoWidth||source.naturalWidth)>maxTex)throw Error('Texture too large');
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
    uploaded=source;dirty=false;
   }
   gl.uniform2f(look,yaw*deg,pitch*deg);gl.uniform2f(span,sx,sy);gl.drawArrays(gl.TRIANGLES,0,3);
  };
  g=gl;
 }catch(e){g=null}
}
function software(source,w,h){
 if(!ctx){
  const soft=document.createElement('canvas');soft.style.pointerEvents='none';canvas.after(soft);canvas.style.opacity=0;
  ctx=soft.getContext('2d',{alpha:false});cache=document.createElement('canvas');cache.width=2048;cache.height=1024;
  uploaded=null;
 }
 const W=Math.max(1,Math.round(w*896/Math.max(w,h))),H=Math.max(1,Math.round(h*896/Math.max(w,h)));
 if(!softData||ctx.canvas.width!==W||ctx.canvas.height!==H){
  ctx.canvas.width=W;ctx.canvas.height=H;
  const out=ctx.createImageData(W,H);
  softData={out,pixels:new Uint32Array(out.data.buffer),map:new Uint32Array(W*H),frac:new Uint16Array(W*H)};uploaded=null;
 }
 if(source!==uploaded||dirty){
  const buf=cache.getContext('2d',{willReadFrequently:true});buf.drawImage(source,0,0,2048,1024);
  softData.src=new Uint32Array(buf.getImageData(0,0,2048,1024).data.buffer);
  uploaded=source;dirty=false;
 }
 const {out,pixels,map,src,frac}=softData,key=[yaw,pitch,sx,sy].join('/');
 if(softData.key!==key){
  const c=Math.cos(pitch*deg),s=Math.sin(pitch*deg),dist=1024/Math.PI;
  for(let j=0,k=0;j<H;j++){
   const y=(1-(j+.5)*2/H)*sy,b=y*c+s,z=c-y*s;
   for(let i=0;i<W;i++,k++){
    const x=((i+.5)*2/W-1)*sx;
    const u=(2048*(1.5+yaw/360)+dist*Math.atan2(x,z)-.5)%2048;
    const v=clamp(511.5-dist*Math.atan2(b,Math.sqrt(x*x+z*z)),0,1022.999);
    map[k]=(v|0)*2048+(u|0);
    frac[k]=(((v%1)*256|0)<<8)|((u%1)*256|0);
   }
  }
  softData.key=key;
 }
 function interp(l,r,k){
  const a=256-k;
  return (((((l&16711935)*a+(r&16711935)*k)>>>8)&16711935) | ((((l&65280)*a+(r&65280)*k)>>>8)&65280) | 0xff000000)>>>0;
 }
 for(let i=0;i<map.length;i++){
  const x=map[i],nx=(x&2047)===2047?x-2047:x+1,q=frac[i],f=q&255;
  pixels[i]=interp(interp(src[x],src[nx],f),interp(src[x+2048],src[nx+2048],f),q>>>8);
 }
 ctx.putImageData(out,0,0);
}
function draw(){
 frame=0;
 let source=staticView?image[current]:sphere;
 if(staticView?!source.naturalWidth:(!sphere.videoWidth||sphere.readyState<2||sphere.seeking||pending!==null))return;
 const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),aspect=w/h;
 sx=clamp(1.06*Math.pow(aspect/1.7,.43),.59,1.42)/zoom;
 sy=Math.min(1.36/zoom,sx/aspect);sx=sy*aspect;
 try{
  if(g){try{renderGPU(source,w,h);return}catch(e){g=null}}
  software(source,w,h);
 }catch(e){unavailable()}
}
function paint(){if(!frame)frame=requestAnimationFrame(draw)}
function hideHint(){$('hint').style.opacity=0}
function message(s,delay=3200){
 hideHint();clearTimeout(noticeTimer);$('notice').textContent=s;$('notice').hidden=!s;
 if(s&&delay)noticeTimer=setTimeout(()=>$('notice').hidden=true,delay);
}
function unavailable(){
 if(failed)return;
 failed=true;sphere.pause();staticView=true;pending=null;reset();
 $('playLabel').textContent='Watch tour';seek.disabled=true;$('restart').hidden=true;
 message('360° playback is unavailable here. Watch the guided tour instead.',5000);
}
function reset(){
 yaw=staticView?scenes[current].yaw:0;pitch=staticView?scenes[current].pitch:-6;zoom=1;paint();
}
function select(i){
 current=i;
 $('room').textContent=spaces[i].textContent;
 spaces.forEach((button,j)=>button.setAttribute('aria-current',String(j===i)));
 canvas.setAttribute('aria-label',spaces[i].textContent+' · 360° reconstruction. Drag or use arrow keys to look around.');
}
function stamp(t){
 const n=Math.floor(t+.001);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
}
function update(t){
 t=clamp(t,0,duration);
 seek.value=t;seek.style.setProperty('--progress',(100*t/duration)+'%');
 $('time').textContent=stamp(t);seek.setAttribute('aria-valuetext',stamp(t)+' of '+stamp(duration));
 const i=Math.min(2,Math.floor(t*3/duration));
 if(i!==current)select(i);
}
function atScene(i){return i?duration*i/3+1:0}
function state(){
 if(failed)return;
 const pause=sphere.paused||sphere.ended;
 $('playLabel').textContent=pause?(sphere.ended&&!staticView?'Replay 360°':'Play 360°'):'Pause';
 $('playIcon').setAttribute('d',pause?'M5 2v20l16-10z':'M5 3h5v18H5zM14 3h5v18h-5z');
}
function movieView(){
 if(staticView){
  yaw=(yaw-scenes[current].yaw+540)%360-180;
  pitch=clamp(pitch-scenes[current].pitch-6,-80,80);
  staticView=false;dirty=true;
 }
}
function jumpTo(t){
 movieView();update(t);pending=t;
 if(sphere.readyState>=1){
  sphere.currentTime=t;pending=null;
 }else if(sphere.networkState===0)sphere.load();
 dirty=true;paint();
}
function start(restart=false){
 message('');
 if(failed){openFilms();return}
 if(restart||(!staticView&&sphere.ended)){jumpTo(0);reset()}
 else if(staticView)jumpTo(atScene(current));
 sphere.muted=true;
 const p=sphere.play();
 if(p)p.catch(e=>{if(e.name==='NotSupportedError')unavailable();else if(e.name!=='AbortError')message('Tap Play 360° to start playback.');state()});
 state();
}
function onFrame(){
 mediaFrame=0;
 if(!staticView&&!failed){
  if(g||performance.now()-lastSoft>54){
   if(previousTime!==sphere.currentTime||sphere.requestVideoFrameCallback){dirty=true;previousTime=sphere.currentTime;paint()}
   lastSoft=performance.now();
  }
  if(!sphere.paused&&!sphere.ended)schedule();
 }
}
function schedule(){
 if(mediaFrame)return;
 mediaFrame=sphere.requestVideoFrameCallback?sphere.requestVideoFrameCallback(onFrame):requestAnimationFrame(onFrame);
}
function seekReady(){
 if(staticView||pending!==null)return;
 dirty=true;paint();update(sphere.currentTime);
}
sphere.addEventListener('loadedmetadata',()=>{
 if(Number.isFinite(sphere.duration)&&sphere.duration>0){
  duration=sphere.duration;seek.max=duration;$('length').textContent=stamp(duration);
 }
 if(pending!==null){sphere.currentTime=clamp(pending,0,duration);pending=null}
 else if(staticView)update(atScene(current));
});
sphere.addEventListener('playing',()=>{message('');state();seekReady();schedule()});
sphere.addEventListener('play',state);
sphere.addEventListener('timeupdate',()=>{
 if(staticView||pending!==null||sphere.seeking)return;
 update(sphere.currentTime);
 if(Math.abs(sphere.currentTime-previousTime)>.18){dirty=true;paint()}
});
sphere.addEventListener('pause',()=>{message('');state();seekReady()});
sphere.addEventListener('ended',()=>{state();clean(false);seekReady()});
sphere.addEventListener('waiting',()=>{if(!sphere.paused&&!staticView)message('Loading 360° video…',0)});
sphere.addEventListener('seeked',()=>{message('');seekReady();if(!sphere.paused)schedule()});
sphere.addEventListener('loadeddata',seekReady);
sphere.addEventListener('error',unavailable);
$('play').onclick=()=>{if(sphere.paused||sphere.ended||failed)start();else sphere.pause()};
$('restart').onclick=()=>start(true);
seek.oninput=()=>{hideHint();jumpTo(Number(seek.value))};
spaces.forEach((button,i)=>button.onclick=()=>{
 message('');
 if(!sphere.paused&&!failed){jumpTo(atScene(i));reset()}
 else{staticView=true;pending=null;select(i);update(atScene(i));reset();state()}
});
function clean(on){
 hideHint();$('stage').classList.toggle('clean',on);$('show').hidden=!on;
}
$('show').onclick=()=>clean(false);$('hide').onclick=()=>clean(true);
$('center').onclick=reset;
function magnify(n){zoom=clamp(zoom*n,.76,2.5);paint()}
function turn(x,y){
 yaw=((yaw+x)%360+540)%360-180;pitch=clamp(pitch+y,-80,80);paint();
}
$('plus').onclick=()=>magnify(1.2);$('minus').onclick=()=>magnify(1/1.2);
const pointers=new Map();
function distance(){const [a,b]=pointers.values();return Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))}
canvas.onpointerdown=e=>{
 hideHint();canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);
};
canvas.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return;
 const [x,y]=pointers.get(e.pointerId),d=pointers.size===2?distance():1;
 pointers.set(e.pointerId,[e.clientX,e.clientY]);
 if(pointers.size===2)magnify(distance()/d);
 else if(pointers.size===1)turn((x-e.clientX)*2*Math.atan(sx)/deg/canvas.clientWidth,(e.clientY-y)*2*Math.atan(sy)/deg/canvas.clientHeight);
};
for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,e=>pointers.delete(e.pointerId));
canvas.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0012))},{passive:false});
canvas.ondblclick=()=>magnify(zoom>1.1?1/zoom:1.55);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();g=null;uploaded=null;paint()});
function watch(i){
 regular.pause();$('problem').hidden=true;
 clips.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 const path='assets/'+films[i][0]+'.mp4';
 $('download').href=path;$('download').download='Orchard_Pilates_'+films[i][0]+'.mp4';
 $('filmInfo').textContent=films[i][1];regular.setAttribute('aria-label',films[i][1]);
 regular.muted=true;regular.src=path;
 const p=regular.play();if(p)p.catch(e=>{if(e.name==='NotSupportedError')$('problem').hidden=false});
}
function openFilms(){
 hideHint();sphere.pause();if(!dialog.open)dialog.showModal();watch(0);
}
regular.onerror=()=>{if(dialog.open)$('problem').hidden=false};
$('films').onclick=openFilms;
clips.forEach((b,i)=>b.onclick=()=>watch(i));
$('close').onclick=()=>dialog.close();dialog.onclose=()=>{regular.pause();regular.removeAttribute('src');regular.load()};
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
window.addEventListener('keydown',e=>{
 if(dialog.open||e.target===seek)return;
 const moves={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,7],ArrowDown:[0,-7]};
 if(e.key in moves){e.preventDefault();hideHint();turn(...moves[e.key])}
 if(e.key==='Escape')clean(false);
 if(e.key==='='||e.key==='+')magnify(1.1);if(e.key==='-')magnify(.9);
 if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();$('play').click()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){sphere.pause();regular.pause()}else paint()});
window.addEventListener('resize',paint);
setup();
image.forEach((im,i)=>{im.onload=()=>{if(staticView&&current===i)paint()}});
if(sphere.error)unavailable();
reset();setTimeout(hideHint,5200);
