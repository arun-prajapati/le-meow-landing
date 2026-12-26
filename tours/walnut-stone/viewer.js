
const data={"foyer": "foyer.jpg", "living": "living.jpg", "table": "table.jpg", "galley": "galley.jpg", "yard": "yard.jpg", "passage": "passage.jpg", "guest": "guest.jpg", "room": "room.jpg", "common": "common.jpg", "suite": "suite.jpg", "ensuite": "ensuite.jpg", "photolounge": "photolounge.jpg", "photodining": "photodining.jpg", "photokitchen": "photokitchen.jpg", "photobonsai": "photobonsai.jpg", "photostudy": "photostudy.jpg", "photosingle": "photosingle.jpg", "photomain": "photomain.jpg", "photobath": "photobath.jpg", "plan": "plan.jpg", "cut": "cut.jpg"};
const $=id=>document.getElementById(id),pi=Math.PI,rad=pi/180,fmt=i=>String(i+1).padStart(2,'0');
const paths={left:'M20 12H4m7-7-7 7 7 7',right:'M4 12h16m-7-7 7 7-7 7',plus:'M5 12h14M12 5v14',minus:'M5 12h14',reset:'M4 11a8 8 0 1 1 2 7M4 4v7h7',photo:'M3 4h18v16H3z M3 15l5-5 8 10 M13 16l4-4 4 4 M15 8h.1',plan:'M3 3h18v18H3z M3 13h5m4 0h3V3m0 10h6 M9 21v-4',close:'M5 5l14 14M19 5 5 19',play:'M7 4v16l13-8z',pause:'M8 5v14m8-14v14',look:'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z',pin:'M5 15l7-7 7 7'};
function ico(n){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',ico(el.dataset.icon)));
const R=[
// id, label, heading, pitch, map x, map y, detail, photo, connected stop & bearings
['foyer','Entrance',8,-7,2.55,6.86,'The household shelter stays on the left. Look ahead to the living room.',1,[[1,-8,-14],[2,30,-10]]],
['living','Living room',-10,-9,2.32,4.398,'Turn left for the bonsai niche, or right towards the dining table.',0,[[0,170,-15],[2,101,-16],[5,79,-6]]],
['table','Dining nook',-120,-11,5.67,4.77,'A bench and two chairs sit under a pair of woven pendants.',1,[[1,-81,-8],[3,-160,-11],[5,36,-12],[0,-122,-6]]],
['galley','Kitchen',-171,-11,5.4,6.73,'Follow the L-shaped worktop from the inset sink to the hob and fridge.',2,[[2,-18,-9],[4,129,-11]]],
['yard','Service yard',-42,-23,7.10,7.39,'Stacked laundry appliances face a separate washing counter.',2,[[3,-89,-16]]],
['passage','Bedroom hall',81,-5,6.22,4.01,'Two bedrooms open on the left. The main bedroom is straight ahead.',1,[[2,-144,-13],[6,-23,-9],[7,59,-13],[8,113,-13],[9,89,-5],[1,-85,-8]]],
['guest','Bedroom 3',-2,-10,5.16,2.61,'This study has a window desk and a daybed for overnight guests.',4,[[5,134,-12]]],
['room','Bedroom 2',134,-21,7.75,2.04,'A storage bed faces the window. Turn towards the desk and wardrobe.',5,[[5,-162,-13]]],
['common','Common bathroom',174,-20,7.56,5.00,'A floating vanity keeps the floor visible beside the shower.',7,[[5,7,-11]]],
['suite','Main bedroom',19,-12,10.67,3.08,'The queen bed faces shallow panelling. Turn around to see the full-depth wardrobe.',6,[[5,-112,-8],[10,-150,-14]]],
['ensuite','Ensuite',-104,-21,9.96,5.13,'A stone basin sits on a walnut vanity opposite the screened shower.',7,[[9,-13,-14]]]];
const G=[['lounge','Living room','Walnut slats behind the screen and illuminated stone behind the sofa.',1],['dining','Dining nook','Woven pendants and an arched reeded-glass kitchen screen.',2],['kitchen','Kitchen','A stone splashback and concealed lighting along the preparation area.',3],['bonsai','Bonsai niche','A shallow landscape in a curved cabinet beside the living room window.',1],['study','Bedroom 3','An upholstered daybed, shelves and a desk in the window recess.',6],['single','Bedroom 2','A single bed with drawers and a pendant over a small bedside table.',7],['main','Main bedroom','Quilted linen, a padded headboard and dark timber blinds.',9],['bath','Ensuite','A textured stone bowl and low lighting under the mirror.',10]];
let cv=$('view'),gl=null,ctx;
function cpuMode(){
 let replacement=document.createElement('canvas');replacement.id='view';replacement.setAttribute('aria-label',cv.getAttribute('aria-label'));
 for (const k of ['onwheel','onpointerdown','onpointerup','onpointermove','onpointercancel','onlostpointercapture'])replacement[k]=cv[k];
 cv.replaceWith(replacement);cv=replacement;gl=null;ctx=cv.getContext('2d');
}

let U,tex,px,w0,h0;
try{
 gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});
 if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<2400)throw Error('Use canvas');
 const program=gl.createProgram();
 function add(type,source){let sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));gl.attachShader(program,sh)}
 add(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}');
 add(gl.FRAGMENT_SHADER,'precision highp float;uniform vec4 cam;uniform sampler2D photo;varying vec2 v;void main(){vec2 q=v*cam.xy;float c=cos(cam.w),s=sin(cam.w);vec3 d=normalize(vec3(q.x,q.y*c+s,c-q.y*s));float a=atan(d.x,d.z)+cam.z;vec2 uv=vec2(fract(.5+a*.15915494309),.5-asin(clamp(d.y,-1.,1.))*.31830988618);gl_FragColor=texture2D(photo,uv);}');
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error("Use canvas");gl.useProgram(program);U=gl.getUniformLocation(program,'cam');let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 for(const op of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,op,gl.CLAMP_TO_EDGE);
 for(const op of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,op,gl.LINEAR)
}catch(e){cpuMode()}
function projectImage(im){
 if(gl)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
 else{let src=document.createElement('canvas');w0=src.width=im.naturalWidth;h0=src.height=im.naturalHeight;let sc=src.getContext('2d');sc.drawImage(im,0,0);px=new Uint32Array(sc.getImageData(0,0,w0,h0).data.buffer)}
}
function drawCPU(w,h,sx,sy){
 const frame=ctx.createImageData(w,h),out=new Uint32Array(frame.data.buffer),cs=Math.cos(pitch),sn=Math.sin(pitch),K=w0/(2*pi);
 for(let i=0,n=0;i<h;i++){let v=(1-2*(i+.5)/h)*sy,z=cs-sn*v,y=v*cs+sn;
 for(let j=0;j<w;j++){let x=(2*(j+.5)/w-1)*sx,ix=Math.floor((.5*w0+K*(Math.atan2(x,z)+yaw)+100*w0)%w0),iy=Math.min(h0-1,Math.max(0,Math.floor(.5*h0-K*Math.atan2(y,Math.sqrt(x*x+z*z)))));out[n++]=px[iy*w0+ix]}}
 ctx.putImageData(frame,0,0)
}
let currentImage,loopId=0,lastStep=0,paused=false,firstTour=true;let now=-1,yaw=0,pitch=0,zoom=1,ready=false,serial=0,marks=[],auto=false,started=0,queued=0,slide=0,tab='plan',drag={},mult=1,elapsed=0;
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x));
function scale(){let ar=innerWidth/innerHeight,tx=clamp(.7*ar,.63,1.39)/zoom;return[tx,tx/ar]}
function draw(){
 queued=0;if(!ready)return;
 const W=innerWidth,H=innerHeight,dpr=gl?Math.min(devicePixelRatio,2,2080/Math.max(W,H)):Math.min(1,(auto||Object.keys(drag).length?640:1060)/Math.max(W,H)),w=Math.round(W*dpr),h=Math.round(H*dpr);
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const [sx,sy]=scale();
 if(gl){gl.viewport(0,0,w,h);gl.uniform4f(U,sx,sy,yaw,pitch);gl.drawArrays(gl.TRIANGLES,0,3)}else drawCPU(w,h,sx,sy);
 let used=[];
 for(let [el,a,e] of marks){
 const t=a*rad-yaw,r=e*rad,b=Math.cos(t)*Math.cos(r),c=Math.sin(r),z=b*Math.cos(pitch)+c*Math.sin(pitch),x=.5*W*(1+Math.sin(t)*Math.cos(r)/(z*sx)),y=.5*H*(1-(c*Math.cos(pitch)-b*Math.sin(pitch))/(z*sy));
 let show=!auto&&z>0&&x>55&&x<W-68&&y>91&&y<$('info').getBoundingClientRect().top-50&&!used.some(([x1,y1])=>Math.abs(x-x1)<104&&Math.abs(y-y1)<65);
 el.style.display=show?'flex':'none';if(show){el.style.left=x+'px';el.style.top=y+'px';used.push([x,y])}
 }
}
function fallback(){
  if (gl && currentImage) {try{cpuMode();projectImage(currentImage);draw();return}catch(_){}}
  document.body.classList.remove('live');document.querySelectorAll('dialog[open]').forEach(x=>x.close());auto=false;
}
function redraw(){if(!queued)queued=requestAnimationFrame(()=>{try{draw()}catch(e){fallback()}})}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()})

function update(){
 let r=R[now];$('heading').textContent=r[1];$('note').textContent=r[6];$('eyebrow').textContent='Concept  ·  360°  /  '+fmt(now)+' of '+R.length;
 $('pins').replaceChildren();marks=r[8].map(([idx,a,e])=>{let b=document.createElement('button');b.className='pin';b.innerHTML='<b>+</b><span>'+R[idx][1]+'</span>';b.onclick=()=>go(idx);$('pins').append(b);return[b,a,e]});
 [...$('steps').children].forEach((el,i)=>el.className=now===i?'selected':'');
 $('prev').title=R[(now+R.length-1)%R.length][1];$('next').title=R[(now+1)%R.length][1];
}
function home(){if(now<0)return;yaw=R[now][2]*rad;pitch=R[now][3]*rad;zoom=([3,4,5,7,8,10].includes(now) ? .85 : .95);redraw()}
function hideHint(){$('hint').style.opacity=0}
function stop(){
 cancelAnimationFrame(loopId);auto=false;paused=false;$('guide').innerHTML=ico('play')+'Play tour';$('time').style.width=0;redraw()
}
function runLoop(){cancelAnimationFrame(loopId);loopId=requestAnimationFrame(play)}
function setAuto(){auto=true;paused=false;$('guide').innerHTML=ico('pause')+'Pause tour'}

function go(i,keep=false){
 if(!keep)stop();let tok=++serial;i=(i+R.length)%R.length;
 let im=new Image(),first=now<0;cancelAnimationFrame(loopId);
 if(!first){hideHint();$('veil').className='on'}
 im.onerror=()=>{if(tok!==serial)return;auto=false;$('veil').className='';document.body.classList.remove('live')};
 im.onload=()=>setTimeout(()=>{
  if(tok!==serial)return;
  try{
   currentImage=im;
   try{projectImage(im)}catch(err){cpuMode();projectImage(im)}
   now=i;ready=true;update();home();
   started=performance.now();elapsed=0;
   if(auto){yaw-=.41;runLoop()}
   draw();document.body.classList.add('live');$('veil').className='';
   if(first){setTimeout(hideHint,3900)}
   let ahead=new Image();ahead.src=data[R[(i+1)%R.length][0]];
  }catch(e){fallback()}
 },first?0:145);
 im.src=data[R[i][0]];
}
function play(t){
 if(!auto)return;
 elapsed=clamp(t-started,0,6900);const f=elapsed/6900;
 yaw=R[now][2]*rad-.41*Math.cos(pi*f);
 redraw();$('time').style.width=f*100+'%';
 if(f<1)runLoop();else if(now<R.length-1)go(now+1,true);else {stop();$('guide').innerHTML=ico('play')+'Replay tour'}
}
$('guide').onclick=()=>{
 hideHint();
 if(auto){cancelAnimationFrame(loopId);auto=false;paused=true;$('guide').innerHTML=ico('play')+'Resume';redraw();return}
 if(paused){started=performance.now()-elapsed;setAuto();runLoop();return}
 setAuto();go(0,true)
};
$('prev').onclick=()=>go(now-1);$('next').onclick=()=>go(now+1);
$('reset').onclick=()=>{stop();home()};function mag(x){hideHint();stop();zoom=clamp(x,.78,2.4);redraw()}
$('zin').onclick=()=>mag(zoom*1.18);$('zout').onclick=()=>mag(zoom/1.18);
cv.onwheel=e=>{e.preventDefault();mag(zoom*Math.exp(-e.deltaY*.0014))};
function dist(){let p=Object.values(drag);return p.length<2?1:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}
cv.onpointerdown=e=>{stop();hideHint();cv.setPointerCapture(e.pointerId);drag[e.pointerId]={x:e.clientX,y:e.clientY};mult=zoom/dist()};
cv.onpointermove=e=>{let p=drag[e.pointerId];if(!p)return;let dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(Object.keys(drag).length===2)mag(dist()*mult);else{let k=scale()[0]*1.52/innerWidth;yaw-=dx*k;pitch=clamp(pitch+dy*k,-1.36,1.36);redraw()}};
cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{delete drag[e.pointerId];redraw()};
window.onresize=redraw;
function openPanel(id){stop();hideHint();$(id).showModal()}
function enter(i){document.querySelector('dialog[open]')?.close();go(i)}
function mapView(mode){
 tab=mode;$('sheet').className=mode;$('planpic').src=data[mode];$('planpic').alt=({plan:'Furnished plan',cut:'3D cutaway'})[mode];
 document.querySelectorAll('.tabs button').forEach(el=>el.classList.toggle('active',el.dataset.tab===mode));
 $('markers').replaceChildren();$('list').replaceChildren();
 R.forEach((r,i)=>{
 let b=document.createElement('button');b.innerHTML='<span>'+fmt(i)+'</span>'+r[1];b.onclick=()=>enter(i);if(i===now)b.className='active';$('list').append(b);
 if(mode==='cut')return;
 let m=document.createElement('button'),x=r[4],y=r[5];
 m.textContent=i+1;m.className='mdot'+(i===now?' active':'');m.title=r[1];m.setAttribute('aria-label',r[1]);m.onclick=()=>enter(i);
 m.style.left=100*(.5+(x-6.22)/14.85)+'%';
 m.style.top=100*(.5+(y-4.46)/(14.85*.744))+'%';$('markers').append(m)
 })
}
$('map').onclick=()=>{mapView('plan');openPanel('mapPanel')};
document.querySelectorAll('[data-tab]').forEach(el=>el.onclick=()=>mapView(el.dataset.tab));
document.querySelectorAll('[data-close]').forEach(el=>el.onclick=()=>el.closest('dialog').close());
function show(i){slide=(i+G.length)%G.length;let g=G[slide];$('shot').src=data['photo'+g[0]];$('shot').alt=g[1];$('photoNum').textContent='Concept  /  '+fmt(slide)+' of '+G.length;$('photoName').textContent=g[1];$('caption').textContent=g[2];$('jump').onclick=()=>enter(g[3])}
$('photos').onclick=()=>{show(R[Math.max(now,0)][7]);openPanel('gallery')};
$('gnext').onclick=()=>show(slide+1);$('gprev').onclick=()=>show(slide-1);
let xStart;$('shot').ontouchstart=e=>xStart=e.touches[0].clientX;$('shot').ontouchend=e=>{let df=e.changedTouches[0].clientX-xStart;if(Math.abs(df)>50)show(slide-Math.sign(df))};
document.onkeydown=e=>{if($('gallery').open){if(e.key==='ArrowRight')show(slide+1);if(e.key==='ArrowLeft')show(slide-1);return}
 if($('mapPanel').open||!ready)return;
 if(e.key.startsWith('Arrow')){e.preventDefault();stop();hideHint();if(e.key==='ArrowRight')yaw+=.13;if(e.key==='ArrowLeft')yaw-=.13;if(e.key==='ArrowUp')pitch+=.09;if(e.key==='ArrowDown')pitch-=.09;pitch=clamp(pitch,-1.36,1.36);redraw()}
 if(e.key==='PageDown')go(now+1);if(e.key==='PageUp')go(now-1);if(e.key.toLowerCase()==='m')$('map').click();if(e.key==='Escape')stop()
};
R.forEach((r,i)=>{let el=document.createElement('button');el.setAttribute('aria-label',r[1]);el.title=r[1];el.onclick=()=>go(i);$('steps').append(el)});
if(location.hash==='#photos'){go(1);show(0);openPanel('gallery')}
else if(location.hash!=='#stills'){
 if(location.hash==='#explore'||matchMedia('(prefers-reduced-motion: reduce)').matches){$('hint').textContent='Drag to explore or tap Play tour';go(1)}
 else{setAuto();go(0,true)}
}
