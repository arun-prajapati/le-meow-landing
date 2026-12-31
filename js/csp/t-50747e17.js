const SCENES=[{"id":"pool","name":"Pool Terrace","level":"g","area":"99.45","note":"The terrace runs between the dining room and the pool. The curved screen follows the edge of the floor above, with a timber finish on the aluminium fins.","yaw":0,"pitch":-1,"fov":154,"links":[["living",32,-21],["dining",-42,-22],["deck",68,28]],"xy":[37.64,30.228],"ref":true},{"id":"living","name":"Family Living","level":"g","area":"118.96","note":"A cluster of low seats faces the media wall. The courtyard brings daylight into the middle of the house and separates the living room from the pool.","yaw":-1,"pitch":-8,"fov":119,"links":[["piano",-139,-8],["pool",103,-12],["dining",-85,-4]],"xy":[55.057,57.691],"ref":false},{"id":"piano","name":"Piano Gallery","level":"g","area":null,"note":"The grand piano sits below an opening to the floor above, between family living and the dry kitchen.","yaw":0,"pitch":-2,"fov":127,"links":[["living",88,-15],["dining",-65,-6],["lounge",-171,-11],["pond",157,-8]],"xy":[37.739,58.47],"ref":false},{"id":"dining","name":"Dining Room","level":"g","area":"55.91","note":"The ten-seat table sits between the wine cellar and the dry kitchen. The terrace is just beyond the dining area.","yaw":-2,"pitch":-7,"fov":114,"links":[["pool",57,-9],["piano",165,-10],["living",124,-9]],"xy":[19.232,40.94],"ref":false},{"id":"drive","name":"Arrival Court","level":"b","area":null,"note":"From the covered car park, a glazed entrance leads across a small pond. The planting sits beneath an opening in the ceiling.","yaw":-7,"pitch":-7,"fov":113,"links":[["pond",0,-10],["pool",116,-12]],"xy":[85.448,50.829],"ref":true},{"id":"pond","name":"Entrance Pond","level":"b","area":"24.76","note":"Pale stone slabs cross the water beside the entrance. The plans show a second, larger pond along the basement corridor.","yaw":-32,"pitch":-10,"fov":116,"links":[["gym",-151,-11],["drive",11,-18],["living",117,-11],["spa",-116,-6]],"xy":[70.619,51.358],"ref":true},{"id":"gym","name":"Private Gym","level":"b","area":"66.13","note":"The gym opens towards a planted light well. A broad, dark inlay runs along the floor, following the curve of the ceiling lights.","yaw":3,"pitch":-10,"fov":123,"links":[["spa",-26,-15],["pond",133,-13],["cinema",-59,-8]],"xy":[47.249,68.274],"ref":true},{"id":"spa","name":"Massage Room","level":"b","area":"20.18","note":"The massage room sits across the corridor from the gym. This view places the stone vanity from the design render here as a proposed detail.","yaw":-29,"pitch":-7,"fov":111,"links":[["cinema",-93,-11],["gym",-122,-12]],"xy":[35.33,37.261],"ref":true},{"id":"cinema","name":"Home Theatre","level":"b","area":"84.33","note":"Two curved rows of seating face the screen. A bar pantry opens off the rear of the room.","yaw":-23,"pitch":-9,"fov":129,"links":[["spa",124,-11],["pond",-130,-12]],"xy":[20.407,34.97],"ref":false},{"id":"lounge","name":"Family Lounge","level":"f","area":"48.33","note":"A second lounge occupies the landing between the guest rooms and the main suite. A narrow terrace runs along one side.","yaw":0,"pitch":-7,"fov":113,"links":[["suite",-89,-11],["living",143,-9],["penthouse",158,-20]],"xy":[57.986,66.059],"ref":false},{"id":"suite","name":"Main Bedroom","level":"f","area":"25.51","note":"The bedroom adjoins the private living room, the study and a walk-in wardrobe. The study looks out onto its own terrace.","yaw":4,"pitch":-7,"fov":113,"links":[["study",105,-10],["lounge",-80,-11]],"xy":[22.501,69.695],"ref":false},{"id":"study","name":"Garden Study","level":"f","area":"14.39","note":"A desk and two chairs sit within the curved corner of the study. The adjoining terrace wraps around the room.","yaw":1,"pitch":-6,"fov":115,"links":[["suite",-86,-10],["lounge",108,-12]],"xy":[20.264,42.021],"ref":false},{"id":"penthouse","name":"Attic Living","level":"a","area":"44.54","note":"A long sofa and a corner desk face the glazed edge of the house. A terrace runs around two sides of the room.","yaw":1,"pitch":-7,"fov":116,"links":[["deck",-8,-7],["bath",-103,-9],["study",117,-11]],"xy":[76.139,45.099],"ref":false},{"id":"bath","name":"Master Bath","level":"a","area":"29.90","note":"The freestanding bath sits between two dressing rooms and the outer wall. A separate shower and sauna complete the suite.","yaw":0,"pitch":-11,"fov":119,"links":[["penthouse",-151,-15],["study",-115,-12]],"xy":[19.587,66.319],"ref":false},{"id":"deck","name":"Sky Terrace","level":"a","area":"62.27","note":"The larger of the two attic terraces opens directly from the living room. The seating follows the outer edge of the house.","yaw":3,"pitch":-1,"fov":136,"links":[["penthouse",-111,-11],["pool",73,-10]],"xy":[81.911,17.273],"ref":false}], ASSET={"a.png":"assets/a.png","b.png":"assets/b.png","bath.webp":"assets/bath.webp","cinema.webp":"assets/cinema.webp","deck.webp":"assets/deck.webp","dining.webp":"assets/dining.webp","drive.jpg":"assets/drive.jpg","drive.webp":"assets/drive.webp","f.png":"assets/f.png","g.png":"assets/g.png","gym.jpg":"assets/gym.jpg","gym.webp":"assets/gym.webp","living.webp":"assets/living.webp","lounge.webp":"assets/lounge.webp","penthouse.webp":"assets/penthouse.webp","piano.webp":"assets/piano.webp","pond.jpg":"assets/pond.jpg","pond.webp":"assets/pond.webp","pool.jpg":"assets/pool.jpg","pool.webp":"assets/pool.webp","spa.jpg":"assets/spa.jpg","spa.webp":"assets/spa.webp","study.webp":"assets/study.webp","suite.webp":"assets/suite.webp","t-bath.webp":"assets/t-bath.webp","t-cinema.webp":"assets/t-cinema.webp","t-deck.webp":"assets/t-deck.webp","t-dining.webp":"assets/t-dining.webp","t-drive.webp":"assets/t-drive.webp","t-gym.webp":"assets/t-gym.webp","t-living.webp":"assets/t-living.webp","t-lounge.webp":"assets/t-lounge.webp","t-penthouse.webp":"assets/t-penthouse.webp","t-piano.webp":"assets/t-piano.webp","t-pond.webp":"assets/t-pond.webp","t-pool.webp":"assets/t-pool.webp","t-spa.webp":"assets/t-spa.webp","t-study.webp":"assets/t-study.webp","t-suite.webp":"assets/t-suite.webp"};
'use strict';
// The renderer samples a 2:1 panorama using a wide cylindrical projection.
// The same projection and its inverse drive the canvas fallback and navigation points.
const $ = id=>document.getElementById(id), rad=Math.PI/180, clamp=(x,l,h)=>Math.max(l,Math.min(h,x)),wrap=x=>((x+180)%360+360)%360-180;
const stage=$('stage'), main=$('tour'), S=SCENES, N=S.length;
let canvas=$('view'), gl,tex,cam,degree,shape,quick,ctx,raw,source,w=0,h=0,index=-1, requested=0;
let yaw=0,pitch=0,zoom=1,hx,hy,k,ak,curve,frame=0,lastTime=0, guided=false,tourTime=0,transitioning=false,spin=0,stops=[], displayed=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const levelNames = {b:'Basement',g:'Ground floor',f:'First floor',a:'Attic'};
function context2D(){
 gl=null;const replacement=document.createElement('canvas');replacement.id='view';canvas.replaceWith(replacement);canvas=replacement;
 ctx=canvas.getContext('2d',{alpha:false});if(source){upload(source);resize()}
}
function initGL(){
 try{
 gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
 if(!gl) return context2D();
 const program=gl.createProgram();
 function shader(type,src){let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(program,sh)}
 shader(gl.VERTEX_SHADER,'attribute vec2 a; varying vec2 pt; void main(){pt=a;gl_Position=vec4(a,0.,1.);}');
 shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec2 pt;
 uniform sampler2D image;
 uniform vec4 camera;
 uniform vec3 lens;
 uniform vec2 dimensions;
 uniform float quick;
 // Five bilinear taps approximate cubic interpolation for high-density displays.
 vec3 sampleHouse(vec2 uv){
   if(quick>.5)return texture2D(image,uv).rgb;
   vec2 xy=uv*dimensions-0.5;
   vec2 f=fract(xy),base=floor(xy);
   vec2 f2=f*f,f3=f2*f;
   vec2 a=-0.5*f+f2-0.5*f3;
   vec2 b=1.-2.5*f2+1.5*f3;
   vec2 c=0.5*f+2.*f2-1.5*f3;
   vec2 d=-0.5*f2+0.5*f3;
   vec2 e=b+c;
   vec2 mid=(base+0.5+c/e)/dimensions;
   vec2 lo=(base-0.5)/dimensions, hi=(base+2.5)/dimensions;
   vec3 val=texture2D(image,mid).rgb*e.x*e.y;
   val+=texture2D(image,vec2(lo.x,mid.y)).rgb*a.x*e.y+texture2D(image,vec2(hi.x,mid.y)).rgb*d.x*e.y;
   val+=texture2D(image,vec2(mid.x,lo.y)).rgb*e.x*a.y+texture2D(image,vec2(mid.x,hi.y)).rgb*e.x*d.y;
   return val/(1.-(a.x+d.x)*(a.y+d.y));
 }
 void main(){
   vec2 a=atan(pt*lens.x)/lens.y*camera.zw;
   float mult=1.-lens.z*(1.-cos(a.x*0.015707963));
   vec2 uv=vec2(fract(0.5+(a.x+camera.x)/360.),clamp(0.5-(a.y*mult+camera.y)/180.,0.001,0.999));
   vec3 col=sampleHouse(uv);
   float t=min(uv.x,1.-uv.x);
   if(t<.0025)col=mix(.5*(col+sampleHouse(vec2(1.-uv.x,uv.y))),col,smoothstep(.0,.0025,t));
   gl_FragColor=vec4(col,1.);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 let V=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,V);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);let loc=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 cam=gl.getUniformLocation(program,'camera');degree=gl.getUniformLocation(program,'lens');shape=gl.getUniformLocation(program,'dimensions');quick=gl.getUniformLocation(program,'quick');
 tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 for(let d of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,d,gl.CLAMP_TO_EDGE);
 for(let d of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,d,gl.LINEAR);
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();context2D()},{once:true});
 }catch(e){context2D()}
}
function upload(image){
 source=image;
 if(gl){
  gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
  gl.uniform2f(shape,image.width,image.height);
 }else{
  const buf=document.createElement('canvas');buf.width=image.width;buf.height=image.height;
  const q=buf.getContext('2d',{willReadFrequently:true});q.drawImage(image,0,0);raw=q.getImageData(0,0,buf.width,buf.height).data;
 }
}
function setLens(){
 const s=S[index<0?0:index], ar=w/h, ext=s.id==='pool';
 const v=clamp(s.fov+Math.max(0,1.55-ar)*40,80,166);
 const maximum=(ext?306:249);
 hy=Math.min(v/zoom,maximum/ar/zoom,172,336/ar)/2;
 hx=hy*ar;k=(ext?.27:.58)*clamp(hx/62,.5,1);ak=Math.atan(k);curve=ext?.025:.23;
 yaw=wrap(yaw);pitch=clamp(pitch,-90+hy,90-hy);
}
function resize(){
 w=Math.max(1,stage.clientWidth);h=Math.max(1,stage.clientHeight);
 let factor=Math.min(devicePixelRatio||1,gl?2:1.2,Math.sqrt((gl?3300000:1450000)/(w*h)));
 canvas.width=Math.ceil(w*factor);canvas.height=Math.ceil(h*factor);
 if(gl)gl.viewport(0,0,canvas.width,canvas.height);else displayed=null;
 setLens();if(source)render();
}
function drawCPU(){
 const cw=canvas.width,ch=canvas.height,sw=source.width,sh=source.height;
 if(!displayed){
 displayed={output:ctx.createImageData(cw,ch),lon:new Float32Array(cw),mul:new Float32Array(cw),lat:new Float32Array(ch)};
 }
 const {output,lon,mul,lat}=displayed, out=output.data;
 for(let x=0;x<cw;x++){
 const d=hx*Math.atan(k*(2*(x+.5)/cw-1))/ak;
 lon[x]=Math.max(0,Math.min(sw-1.002,(.5+wrap(d+yaw)/360)*sw-.5));
 mul[x]=(1-curve*(1-Math.cos(d*.9*rad)))*sh/180;
 }
 for(let y=0;y<ch;y++)lat[y]=hy*Math.atan(k*(1-2*(y+.5)/ch))/ak;
 const mid=sh*(.5-pitch/180)-.5;let i=0;
 for(let y=0;y<ch;y++){
 const a=lat[y];for(let x=0;x<cw;x++){
 let X=lon[x],Y=Math.min(sh-1.002,Math.max(0,mid-a*mul[x]));const L=X|0,T=Y|0;
 let j=(T*sw+L)*4,l=j+sw*4,fx=X-L,fy=Y-T,A=(1-fx)*(1-fy),B=fx*(1-fy),C=(1-fx)*fy,D=fx*fy;
 for(let c=0;c<3;c++)out[i++]=raw[j+c]*A+raw[j+c+4]*B+raw[l+c]*C+raw[l+c+4]*D;
 out[i++]=255;
 }}
 ctx.putImageData(output,0,0);
}
function render(){
 if(!source)return;
 setLens();
 if(gl){gl.uniform1f(quick,(guided||pts.size||spin)?1:0);gl.uniform4f(cam,yaw,pitch,hx,hy);gl.uniform3f(degree,k,ak,curve);gl.drawArrays(gl.TRIANGLES,0,3)}else drawCPU();
 positionStops();
 $('out').disabled=zoom<=.771||hx>=167.99||hy>=85.99;$('in').disabled=zoom>=2.74;
}
function positionStops(){
 let placed=[];
 for(const [el,lon,lat] of stops){
 const d=wrap(lon-yaw),dy=(lat-pitch)/(1-curve*(1-Math.cos(d*.9*rad)));
 const x=w*.5*(1+Math.tan(d/hx*ak)/k),y=h*.5*(1-Math.tan(dy/hy*ak)/k);
 const visible=Math.abs(d)<=hx&&Math.abs(dy)<=hy&&x>26&&x<w-26&&y>Math.min(119,h*.23)&&y<h-Math.min(h*.3,195)&&!placed.some(([px,py])=>Math.abs(px-x)<65&&Math.abs(py-y)<58);
 el.hidden=!visible;
 if(visible){
  el.style.left=x+'px';el.style.top=y+'px';
  el.classList.toggle('label',x>67&&x<w-67&&y>125&&placed.length<(w<630?1:3)&&!placed.some(([px,py])=>Math.abs(px-x)<138&&Math.abs(py-y)<96));placed.push([x,y]);
 }
 }
}
function loadImage(src){
 return new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(new Error('Image unavailable'));i.src=src})
}
const images=new Map();
function getScene(n){
 if(!images.has(n)){
 const src=ASSET[S[n].id+'.webp'];
 images.set(n,loadImage(src).catch(e=>{images.delete(n);throw e}));
 }
 return images.get(n);
}
function preload(n){
 const keep=[n,(n+1)%N,(n+N-1)%N];
 for(let a of images.keys())if(!keep.includes(a))images.delete(a);
 if(!navigator.connection?.saveData)for(const i of keep.slice(1))getScene(i).catch(()=>{});
}


const paths={
 plan:'<path d="M3 3h18v18H3zM3 13h4m3 0h4V3m0 10v3m0 3v2m0-11h7"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M11 11h1v5h1M12 7.7h.05" stroke-width="1.9"/>',
 full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
 normal:'<path d="M9 4v5H4m11-5v5h5M4 15h5v5m6 0v-5h5"/>',
 close:'<path d="M5 5l14 14M19 5 5 19"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 reset:'<path d="M3.75 11a8.35 8.35 0 1 1 1.6 6.1M3.75 5v6h5.8"/>',
 play:'<path d="m6 4 13 8-13 8Z" fill="currentColor"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',
 eye:'<path d="M3 3l18 18M9.5 5.5a10 10 0 0 1 2.5-.3c6 0 10 6.8 10 6.8a19 19 0 0 1-3.5 4.2M15 18.3c-1 .3-2 .5-3 .5-6 0-10-6.8-10-6.8a18 18 0 0 1 4-4.6m3.9 2.5a3 3 0 0 0 4.2 4.2"/>',
 show:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 orbit:'<path d="M10 18c-5-.4-9-2.5-9-5 0-2.9 5-5 11-5s11 2.1 11 5c0 2.3-3 4.1-7.3 4.8M7 14.5 10.6 18 7 21"/><path d="M11.5 4a7 12 0 0 1 3 10" opacity=".72"/>'
};
const icon=id=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+paths[id]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const ord=n=>String(n+1).padStart(2,'0'), strip=$('strip'),scrollBox=$('scroll'), modal=$('modal'),content=$('content');
const portraitStart={pool:49,drive:-9,pond:-13,gym:-8,spa:-10,living:-10,piano:-2,dining:0,cinema:-77,lounge:-12,suite:-18,study:-6,penthouse:0,bath:-14,deck:16};
const initialYaw=s=>(w/h<.81?portraitStart[s.id]:s.yaw)??s.yaw;
const num=id=>S.findIndex(s=>s.id===id);
let currentTicket=0,loadTimer,historyReady=false;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const hintsOff=()=>$('hint').classList.add('off');
if(matchMedia('(pointer:coarse)').matches)$('hintText').textContent='360°  ·  Swipe to explore';
function announceMargins(){scrollBox.classList.toggle('end',scrollBox.scrollWidth-scrollBox.scrollLeft<=scrollBox.clientWidth+6)}
scrollBox.onscroll=announceMargins;
scrollBox.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();scrollBox.scrollLeft+=e.deltaY}},{passive:false});
function alignStrip(instant=false){
 const chosen=strip.children[Math.max(0,index)],X=chosen.offsetLeft-strip.offsetLeft+chosen.offsetWidth/2-scrollBox.clientWidth/2;
 scrollBox.scrollTo({left:Math.max(0,X),behavior:reduced||instant?'instant':'smooth'});announceMargins();
}
function buildStops(s){
 $('markers').replaceChildren();
 stops=s.links.map(([target,lon,lat])=>{
 const el=document.createElement('button');el.className='spot';const i=num(target);
 el.innerHTML='<i></i><span>'+S[i].name+'</span>';el.setAttribute('aria-label','Visit '+S[i].name);
 el.onclick=()=>go(i);$('markers').append(el);return [el,lon,lat];
 });
}
function updateLabel(i,first){
 const s=S[i];$('level').textContent=levelNames[s.level];$('count').textContent=ord(i)+' / '+N;$('name').textContent=s.name;
 stage.setAttribute('aria-label',s.name+' panorama. Drag or use the arrow keys to look around. Use plus and minus to zoom.');
 document.title=s.name+' · Singapore House 360°';
 for(const [n,tile] of Array.from(strip.children).entries())tile.setAttribute('aria-current',String(n===i));
 alignStrip(first);
 if(!first&&!reduced&&$('label').animate)$('label').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:430,easing:'ease-out'});
}
async function go(i,fromTour=false,viaHistory=false){
 i=(i+N)%N;
 if(!fromTour){stopTour();if(index!==-1)hintsOff()}
 spin=0;const ticket=++currentTicket,first=index===-1;requested=i;transitioning=true;
 $('fail').hidden=true;clearTimeout(loadTimer);
 loadTimer=setTimeout(()=>{if(ticket===currentTicket)$('loading').hidden=false},first?120:360);
 if(!first)main.classList.add('changing');
 try{
 const [img]=await Promise.all([getScene(i),sleep((first||reduced)?0:165)]);
 if(ticket!==currentTicket)return;
 index=i;const s=S[i];yaw=initialYaw(s);pitch=s.pitch;zoom=1;tourTime=0;
 if(guided&&!reduced){setLens();yaw-=Math.min(20,Math.max(9,hx*.27))}
 upload(img);buildStops(s);updateLabel(i,first);render();
 stage.style.backgroundImage='none';
 if(!viaHistory&&location.hash!=='#'+s.id){
 try{history[first||fromTour?'replaceState':'pushState'](null,'','#'+s.id)}catch{}
 }
 historyReady=true;
 preload(i);
 if(first)setTimeout(hintsOff,7800);
 }catch(e){console.error(e);$('fail').hidden=false;stopTour()}
 finally{if(ticket===currentTicket){clearTimeout(loadTimer);$('loading').hidden=true;transitioning=false;main.classList.remove('changing');if(guided)tickStart()}}
}
S.forEach((s,i)=>{
 const el=document.createElement('button');el.className='tile';el.setAttribute('aria-label',s.name+' · '+levelNames[s.level]);el.title=s.name+' · '+levelNames[s.level];
 el.innerHTML='<img alt="" draggable="false" src="'+ASSET['t-'+s.id+'.webp']+'"><strong>'+s.name+'</strong>';
 el.onclick=()=>go(i);strip.appendChild(el);
});
$('prev').onclick=()=>go(requested-1);$('next').onclick=()=>go(requested+1);$('retry').onclick=()=>go(requested);
window.onhashchange=()=>{if(historyReady){const n=num(location.hash.slice(1));if(modal.open)modal.close();go(n<0?0:n,false,true)}};
const controls=v=>{main.classList.toggle('clean',!v);hintsOff()};
$('hide').onclick=()=>controls(false);$('show').onclick=()=>controls(true);
if(!document.fullscreenEnabled&&!document.webkitFullscreenEnabled)$('full').hidden=true;
$('full').onclick=async()=>{
 try{
 const root=document.documentElement;
 if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);
 else await(root.requestFullscreen||root.webkitRequestFullscreen).call(root);
 }catch{$('full').hidden=true;controls(false)}
};
function checkFull(){const f=!!(document.fullscreenElement||document.webkitFullscreenElement);$('full').innerHTML=icon(f?'normal':'full');$('full').setAttribute('aria-label',$('full').title=f?'Exit full screen':'Full screen');resize()}
document.onfullscreenchange=document.onwebkitfullscreenchange=checkFull;
let tourFrom,tourSweep;
function playUI(){
 $('play').setAttribute('aria-pressed',String(guided));$('play').setAttribute('aria-label',$('play').title=guided?'Pause guided tour':'Play guided tour');
 $('playIcon').innerHTML=icon(guided?'pause':'play');$('playText').textContent=guided?'Pause':'Auto tour';$('play').querySelector('i').style.transform='scaleX(0)';
}
function stopTour(){if(!guided)return;guided=false;playUI();if(source)render()}
function guidedTour(){
 if(guided)return stopTour();
 if(transitioning||index<0)return;
 guided=true;hintsOff();spin=0;playUI();tourTime=0;tickStart()
}
$('play').onclick=guidedTour;
function tickStart(){tourFrom=yaw;tourSweep=Math.min(40,Math.max(19,hx*.54));queue()}
function queue(){if(!frame){lastTime=performance.now();frame=requestAnimationFrame(tick)}}
function tick(t){
 const elapsed=Math.max(0,t-lastTime),dt=Math.min(elapsed,95);lastTime=t;
 if(guided&&!transitioning){
 tourTime+=elapsed;const progress=Math.min(tourTime/8500,1);
 if(!reduced)yaw=tourFrom+tourSweep*(.5-.5*Math.cos(Math.PI*progress));
 $('play').querySelector('i').style.transform='scaleX('+progress+')';render();
 if(progress>=1){
 if(index===N-1)stopTour();else go(index+1,true);
 }
 }else if(Math.abs(spin)>.002&&!transitioning){
 yaw+=spin*dt;spin*=Math.pow(.92,dt/16.67);render()
 }else{if(spin&&!transitioning){spin=0;render()}else spin=0}
 if((guided&&!transitioning)||spin)frame=requestAnimationFrame(tick);else frame=0
}
function manual(){stopTour();spin=0;hintsOff()}
function zoomBy(scale){manual();if(scale<1&&$('out').disabled)return;zoom=clamp(zoom*scale,.77,2.75);render()}
$('in').onclick=()=>zoomBy(1.22);$('out').onclick=()=>zoomBy(1/1.22);
function reset(){if(index<0)return;manual();yaw=initialYaw(S[index]);pitch=S[index].pitch;zoom=1;render()}
$('reset').onclick=reset;
stage.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(clamp(-e.deltaY*.0014,-.45,.45)))},{passive:false});
let lastPointerType;
function toggleZoom(){zoom>1.1?reset():zoomBy(1.5)}
stage.ondblclick=e=>{e.preventDefault();if(lastPointerType!=='touch')toggleZoom()};
stage.oncontextmenu=e=>e.preventDefault();
const pts=new Map();let previous,dist,velocity=0,moved=0,lastTap=0;
function gesture(){
 const [p,q]=pts.values();
 if(!q)return {...p,d:0};
 return {x:(p.x+q.x)/2,y:(p.y+q.y)/2,d:Math.hypot(p.x-q.x,p.y-q.y),t:performance.now()};
}
function point(e){return {x:e.clientX,y:e.clientY,t:performance.now()}}
stage.onpointerdown=e=>{
 if(e.button!==0||!source)return;
 lastPointerType=e.pointerType;manual();stage.setPointerCapture(e.pointerId);pts.set(e.pointerId,point(e));previous=gesture();velocity=0;moved=0
};
stage.onpointermove=e=>{
 if(!pts.has(e.pointerId))return;
 pts.set(e.pointerId,point(e));const now=gesture(),dx=now.x-previous.x,dy=now.y-previous.y,dt=Math.max(5,now.t-previous.t);
 if(now.d&&previous.d){if(now.d>previous.d||!$('out').disabled)zoom=clamp(zoom*now.d/previous.d,.77,2.75);velocity=0;moved+=10}
 const delta=-dx*hx*2/w*ak/k;
 yaw+=delta;pitch+=dy*hy*2/h*ak/k;moved+=Math.abs(dx)+Math.abs(dy);
 if(!now.d)velocity=.4*velocity+.6*delta/dt;
 previous=now;deferDrag()
};
let dragFrame=0;
function deferDrag(){if(!dragFrame)dragFrame=requestAnimationFrame(()=>{dragFrame=0;render()})}
function release(e){
 if(!pts.delete(e.pointerId))return;
 if(pts.size){previous=gesture();velocity=0;moved+=10;return}
 if(moved<5&&e.type==='pointerup'){
  if(main.classList.contains('clean'))controls(true);
  else if(e.pointerType==='touch'){
   const tm=performance.now();
   if(lastTap&&tm-lastTap.t<350&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<30){toggleZoom();lastTap=null}
   else lastTap={t:tm,x:e.clientX,y:e.clientY}
  }
 }
 if(moved>=5){lastTap=null;deferDrag()}
 if(!reduced&&moved>6&&performance.now()-previous.t<80&&e.type==='pointerup'){spin=clamp(velocity,-.23,.23);queue()}
}
stage.onlostpointercapture=stage.onpointercancel=stage.onpointerup=release;
document.addEventListener('keydown',e=>{
 if(modal.open||e.altKey||e.ctrlKey||e.metaKey)return;
 const key=e.key;
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(key)){
 e.preventDefault();manual();yaw+=key==='ArrowLeft'?-8:key==='ArrowRight'?8:0;pitch+=key==='ArrowUp'?6:key==='ArrowDown'?-6:0;render();return}
 if(['=','+','-','0','PageUp','PageDown','Escape','m','M','i','I','h','H'].includes(key)){
 e.preventDefault();
 if(key==='PageUp')go(requested-1);else if(key==='PageDown')go(requested+1);else if(key==='0')reset();
 else if(key==='Escape')controls(true);else if(key.toLowerCase()==='h')controls(main.classList.contains('clean'));
 else if(key.toLowerCase()==='m')$('floor').click();else if(key.toLowerCase()==='i')$('about').click();else zoomBy(key==='-'?1/1.2:1.2)
 }
});
function openPanel(kicker,title){
 manual();$('over').textContent=kicker;$('heading').textContent=title;
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
modal.querySelector('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
function choose(n){modal.close();controls(true);go(n)}
function mapPanel(level){
 openPanel('Singapore House','Floor plan');
 content.innerHTML='<div class="options" role="group" aria-label="Choose a floor"></div><div class="planframe"><div class="plan"><img alt="'+levelNames[level]+' furniture plan" src="'+ASSET[level+'.png']+'"></div></div><div id="legend"></div><p class="credits">Select a numbered viewpoint to open its panorama. Locations are approximate. Furniture plans by TRUSH DESIGN, 18 April 2024.</p>';
 const tabs=content.querySelector('.options'),map=content.querySelector('.plan');
 for(let [l,title] of Object.entries(levelNames)){
 let b=document.createElement('button');b.textContent=title;b.setAttribute('aria-pressed',String(l===level));if(l===level)b.className='active';
 b.onclick=()=>{mapPanel(l);content.querySelector('.active').focus({preventScroll:true})};tabs.append(b);
 }
 S.forEach((s,n)=>{
 if(s.level!==level)return;
 let b=document.createElement('button');b.className='pin'+(n===index?' active':'');b.style.left=s.xy[0]+'%';b.style.top=s.xy[1]+'%';
 b.innerHTML=ord(n)+'<span>'+s.name+'</span>';b.setAttribute('aria-label',s.name);b.onclick=()=>choose(n);map.append(b);
 let l=document.createElement('button');l.className='planLabel'+(n===index?' active':'');l.innerHTML='<b>'+ord(n)+'</b>'+s.name;l.onclick=()=>choose(n);$('legend').append(l);
 })
}
$('floor').onclick=()=>mapPanel(S[index<0?requested:index].level);
$('about').onclick=()=>{
 const s=S[index<0?requested:index];
 openPanel(levelNames[s.level]+(s.area?'   /   '+s.area+' m²':''),s.name);
 const photoLabel=s.id==='pool'?'Original side elevation':s.id==='spa'?'Original vanity render':s.ref?'Original design render':'Reconstructed view';
 content.innerHTML=`<div class="details"><div><img class="${s.ref?'':'flat'}" src="${ASSET[s.ref?s.id+'.jpg':'t-'+s.id+'.webp']}" alt="${photoLabel}"><p class="mini">${photoLabel}</p></div>
 <div><div class="over">Design notes</div><p>${s.note}</p>
 <p class="small">This 360° tour is an AI reconstruction based on the supplied design renders, side elevation and furniture plans. Finishes, views and connections between rooms are illustrative. Areas refer to the floor plans.</p>
 <div class="guide">${icon('orbit')}<div><h3>Explore the house</h3><p>Drag to look around. Pinch or scroll to zoom. Tap a white marker or a thumbnail to change rooms. The floor plan shows all four levels.</p><p class="small">Auto tour moves through the remaining spaces. Touch the view to pause. Double-tap to zoom or reset.</p></div></div></div></div>
 <p class="credits">Singapore House &nbsp;·&nbsp; Furniture plans by TRUSH DESIGN, 18 April 2024<br>Meow Renovations &nbsp; / &nbsp; Le Meow</p>`;
};
window.addEventListener('resize',()=>{resize();alignStrip(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTour();else resize()});
window.addEventListener('pageshow',()=>{if(source)resize()});
initGL();resize();
const start=Math.max(0,num(location.hash.slice(1)));stage.style.backgroundImage='url("'+ASSET['t-'+S[start].id+'.webp']+'")';updateLabel(start,true);
go(start,false,false);

