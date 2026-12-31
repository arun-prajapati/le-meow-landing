const stops = [
  // key, title, theme, opening angle, pitch, plan position, detail views, notes
  ['foyer','Foyer','Light & oak',11,4,420,1410,
    [['Skylight',0,54],['Shoe storage',22,-22],['Entrance',85,-4]],
    ['A diffused LED panel gives the entrance a skylight effect. Its evening setting gives a softer welcome without cutting the ceiling slab.',
    'A rounded seat and closed shoe cupboards keep the entrance clear. Leave the household shelter door, vents and entrance swing unobstructed.']],
  ['living','Living room','Walnut & limewash',-29,-19,370,1205,
    [['Sofa',-41,-22],['TV storage',35,-12],['Prayer corner',-123,-6],['Dining',117,-12]],
    ['Warm sand limewash continues from the flat ceiling down the living room walls to the skirting. The corners on the furniture are rounded. There is no curved limewash feature wall.',
    'Set the wall switches to Day for clear, bright light or Night for a soft glow behind the TV and along the ceiling. Choose dimmable fittings and flat physical controls that work without a phone.',
    'Use an easy-clean fabric, a low rounded table and closed media storage. Test a compatible protective finish on a limewash sample at the children’s height before coating the whole wall.']],
  ['dining','Dining nook','Walnut & bronze',117,-12,542,1344,
    [['Table',117,-17],['Lit arch',87,-3],['Living room',-28,-11]],
    ['An oval tabletop and a rounded bench leave a clear route between the living area, kitchen and bedroom hall.',
    'Match the timber to the living room. Choose a sealed, wipeable finish and allow space to pull out chairs without blocking the prayer area.']],
  ['altar','Thai prayer altar','Walnut & glass',0,-3,336,1310,
    [['Display',0,8],['Spare shelves',47,7],['Closed base',0,-37]],
    ['The upper cabinet has a glazed front, a raised central display and two side bays left free for future additions. The enclosed base stores prayer supplies away from children and cats.',
    'Confirm orientation, the largest statue’s dimensions and the family’s preferred arrangement before fabrication. Size adjustable shelves for the actual weight of each item.',
    'Specify anchored cabinetry, safety glazing, child-resistant catches and cool LED lighting. Keep flames and burning incense out of the cabinet.']],
  ['kitchen','Kitchen','Ivory & oak',-29,-12,571,1475,
    [['Sink',-72,-14],['Hob',16,-14],['Fridge',94,-8]],
    ['Keep a clear preparation area between sink and hob. Deep drawers, a smooth backsplash and closed upper cabinets reduce clutter and cleaning time.',
    'The proposed floor is a thin adhesive tile overlay. Check the existing layer, drainage, door clearance and level at the living room before ordering material.',
    'Use rounded worktop ends, child latches and a separate bright task light. Keep utensils and cleaning products in separate closed cupboards.']],
  ['yard','Service yard','Utility storage',-12,-9,701,1491,
    [['Laundry',-52,-14],['Window mesh',81,0]],
    ['Leave the floor trap and service connections accessible. Confirm clearances, ventilation and the appliance maker’s stacking kit before ordering cabinets.',
    'Specify a secure fitted window barrier for the cats and a high, latched cupboard for laundry products. Keep the window controls reachable.']],
  ['hall','Bedroom hall','Walnut & soft light',0,3,677,1277,
    [['Lit arch',0,46],['Flush doors',-25,-4],['Wall switch',63,-10]],
    ['A shallow false ceiling with concealed strips lights the route to the bedrooms. A single arch softens the entrance to the hall. Leave all structural beams intact.',
    'Use four flush door faces at the existing openings for the three bedrooms and common bathroom. The bathroom door needs a moisture-resistant finish, ventilation and an emergency release.',
    'Set the hall switch to low light for night trips. Check the finished floor and beam heights before choosing the ceiling depth.']],
  ['study','Bedroom 3 · Study','Ink blue & oak',2,-11,569,1139,
    [['Worktop',2,-12],['Cat perch',105,-20]],
    ['Run a wide desk below closed storage with a concealed cable tray and separate task lighting. Round the desk corners and keep the walking path free.',
    'A resting perch gives the cats a place off the worktop. Confirm the window barrier is secure before putting furniture near the window.']],
  ['bed2','Bedroom 2','Sage & pale ash',10,-14,742,1140,
    [['Storage bed',10,-20],['Window seat',-60,-17],['Wardrobe',65,-4]],
    ['Pale ash cupboards and a soft sage wall make this room lighter than the main suite. A single bed with drawers adds storage without another freestanding cabinet.',
    'Specify rounded ends, soft-close fronts, anchored wardrobes and cordless blinds. Check the drawer pull-out space against the clear route to the door.']],
  ['bath','Common bathroom','Sage stone',-13,-23,726,1372,
    [['Shower',-90,-13],['Wall-hung WC',-20,-36],['Vanity',38,-15]],
    ['Place the shower behind a safety-glass screen. Keep the basin and wall-hung toilet in the dry area and retain the fall to the shower drain.',
    'A shallow service panel conceals the cistern while keeping the flush mechanism accessible. Confirm the frame, existing pipe outlet and waterproofing before committing.',
    'Keep the original wet-area finishes where the new-flat restriction applies. The tile colours show the preferred finish, subject to overlay feasibility.']],
  ['suite','Main bedroom','Modern luxe',39,-13,921,1131,
    [['Upholstered bed',41,-17],['Dressing table',-68,-11],['Glass door',-116,-5]],
    ['A padded taupe headboard, champagne metal accents and walnut cabinets give this room a quieter, more formal character. Use indirect headboard lighting and bedside switches.',
    'Prioritise closed full-height storage and a clear path to the ensuite. Check bed size, door swings and drawer clearance against the measured room.']],
  ['dressing','Walk-in wardrobe','Main bedroom',0,-5,917,1255,
    [['Vanity',2,-10],['Hanging space',-120,-3],['Glass door',-73,0]],
    ['This compact walk-through layout sits inside the main bedroom. A full-height hanging bay, overhead storage and a slim dressing table share one aisle.',
    'Allow room to sit at the mirror and pass through to the bathroom. If the site measurement is tight, use one sliding wardrobe run with a recessed vanity. Keep Bedroom 2 intact.']],
  ['ensuite','Main bathroom','Travertine & bronze',-21,-13,853,1370,
    [['Vanity',-39,-13],['Wall-hung WC',37,-34],['Shower',100,-8],['Glass door',-110,-4]],
    ['A frosted safety-glass entry door provides privacy. A second clear screen separates the shower from the dry basin and WC zone.',
    'Use a rounded vanity, an illuminated mirror and slip-resistant flooring. Keep the existing drainage route and confirm shower-screen and door movements do not clash.',
    'Allow for a serviceable wall-hung WC frame only after a licensed plumber verifies the outlet, support and usable depth.']]
].map(([key,name,theme,yaw,pitch,x,y,focus,notes])=>({key,name,theme,yaw,pitch,x,y,focus,notes,asset:key==='dining'?'living':key}));

let cv=$('view'),gl=null,ctx;
function cpuMode(){
 let replacement=document.createElement('canvas');replacement.id='view';replacement.setAttribute('aria-label',cv.getAttribute('aria-label'));
 for (const k of ['onwheel','onpointerdown','onpointerup','onpointermove','onpointercancel','onlostpointercapture'])replacement[k]=cv[k];
 cv.replaceWith(replacement);cv=replacement;gl=null;ctx=cv.getContext('2d');
}

let U,tex,px,w0,h0;
try{
 gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false});
 if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<2400)throw Error('Use canvas');
 const program=gl.createProgram();
 function add(type,source){let sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));gl.attachShader(program,sh)}
 add(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}');
 add(gl.FRAGMENT_SHADER,'precision highp float;uniform vec4 cam;uniform sampler2D photo;varying vec2 v;void main(){vec2 q=v*cam.xy;float c=cos(cam.w),s=sin(cam.w);float k=0.25*q.x*q.x;float vy=q.y*(1.+0.18*k);float f=1.-k;vec3 d=normalize(vec3(q.x,vy*c+f*s,f*c-vy*s));float a=atan(d.x,d.z)+cam.z;vec2 uv=vec2(fract(.5+a*.15915494309),.5-asin(clamp(d.y,-1.,1.))*.31830988618);gl_FragColor=texture2D(photo,uv);}');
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
 for(let j=0;j<w;j++){let x=(2*(j+.5)/w-1)*sx,k=.25*x*x,z=(1-k)*cs-sn*v*(1+.18*k),y=v*(1+.18*k)*cs+sn*(1-k),ix=Math.floor((.5*w0+K*(Math.atan2(x,z)+yaw)+100*w0)%w0),iy=Math.min(h0-1,Math.max(0,Math.floor(.5*h0-K*Math.atan2(y,Math.sqrt(x*x+z*z)))));out[n++]=px[iy*w0+ix]}}
 ctx.putImageData(frame,0,0)
}

const photos={}; for(const name of ["altar-night.webp","altar.webp","bath-night.webp","bath.webp","bed2-night.webp","bed2.webp","dressing-night.webp","dressing.webp","ensuite-night.webp","ensuite.webp","foyer-night.webp","foyer.webp","hall-night.webp","hall.webp","kitchen-night.webp","kitchen.webp","living-night.webp","living.webp","study-night.webp","study.webp","suite-night.webp","suite.webp","yard-night.webp","yard.webp"]){const value=getComputedStyle(document.documentElement).getPropertyValue('--photo-'+name.slice(0,-5)).trim();photos[name]=value.slice(value.indexOf("data:"),value.lastIndexOf(String.fromCharCode(34)))}
'use strict';
const seek=$('seek'),panel=$('panel'),sheet=$('sheet'),stage=$('stage'),rad=pi/180;
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b)), pad=n=>String(n).padStart(2,'0');
const period=+seek.max,drag=new Map();
let now=1,night=false,serial=0,ready=false,loaded=null,zoom=1,pitch=0,yaw=0,factor=1,raf=0,playing=false,then=0,elapsed=0,run=0,playingOrder=0,ended=false;
const src=(s,dark=night)=>photos[s.asset+(dark?'-night':'')+'.webp'];
const use=i=>'<svg aria-hidden="true"><use href="#i-'+i+'"/></svg>';
function draw(){
 if(!ready)return;
 const W=cv.clientWidth,H=cv.clientHeight;
 if(!W||!H)return;
 const moving=playing||drag.size;
 const dpr=gl?Math.min(devicePixelRatio,2,(moving?1490:2000)/Math.max(W,H)):Math.min(1,(moving?675:1120)/Math.max(W,H));
 const w=Math.round(W*dpr),h=Math.round(H*dpr);
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const ar=W/H,sx=clamp(ar*1.02,.80,1.55)/zoom,sy=Math.min(sx/ar,1.77/zoom);
 if(gl){gl.viewport(0,0,w,h);gl.uniform4f(U,sx,sy,yaw,pitch);gl.drawArrays(gl.TRIANGLES,0,3)}
 else drawCPU(w,h,sx,sy);
}
function imageOn(el,s,scale){
 const a=s.yaw;
 el.style.setProperty('--image','url("'+src(s)+'")');
 el.style.setProperty('--size',scale*100+'%');
 el.style.setProperty('--x',(50+(a/360*100)*scale/(scale-1))+'%');
 el.style.setProperty('--y',(50-s.pitch*.93)+'%');
}
function makeTile(s,i){
 const b=document.createElement('button');
 b.className='tile';b.setAttribute('aria-label','Explore '+s.name);b.dataset.room=i;
 b.innerHTML=use('play')+'<span>'+s.name+'</span>';
 syncTile(b); b.onclick=()=>jump(i);return b;
}
function syncTile(b){
 const s=stops[+b.dataset.room];
 b.setAttribute('aria-current',String(+b.dataset.room===now));
 imageOn(b,s, s.key==='altar'||s.key==='living'?2.26:2.66);
}
stops.forEach((s,i)=>$('film').append(makeTile(s,i)));
function caption(){
 const s=stops[now];
 $('name').textContent=s.name;
 $('theme').textContent=s.theme;
 $('count').textContent=pad(now+1)+' / '+stops.length;
 for(const b of $('film').children)syncTile(b);
 $('day').setAttribute('aria-pressed',String(!night));$('night').setAttribute('aria-pressed',String(night));
 const film=$('film'),tile=film.children[now];
 if(tile.offsetLeft-film.offsetLeft<film.scrollLeft||tile.offsetLeft-film.offsetLeft+tile.offsetWidth>film.scrollLeft+film.clientWidth){
   film.scrollLeft=tile.offsetLeft-film.offsetLeft-(film.clientWidth-tile.clientWidth)*.5;
 }
}
function show(i,keep=false,auto=false){
 const t=++serial,s=stops[i];
 cancelAnimationFrame(raf);ready=false;now=i;drag.clear();playing=auto;
 if(!keep){zoom=1;pitch=s.pitch*rad;yaw=s.yaw*rad;elapsed=0;ended=false}
 caption();progress();controls();
 const poster=$('poster');poster.style.backgroundImage='url("'+src(s)+'")';poster.style.backgroundSize='max(210%, 200vh) auto';
 poster.style.backgroundPosition=(50+s.yaw*.5)+'% '+(50-s.pitch)+'%';
 $('retry').hidden=$('status').hidden=true;
 const timer=setTimeout(()=>{if(t===serial&&!ready){$('status').textContent='Opening '+s.name.toLowerCase()+'…';$('status').hidden=false}},560);
 const im=new Image();
 im.onerror=()=>{
   clearTimeout(timer);if(t!==serial)return;
   $('status').textContent='This view could not load.';$('status').hidden=$('retry').hidden=false;
   pause();
 };
 im.onload=()=>{
  clearTimeout(timer);if(t!==serial)return;
  loaded=im;
  try{projectImage(im)}catch{cpuMode();projectImage(im)}
  ready=true;draw();stage.classList.add('ready');$('status').hidden=true;
  if(playing){then=performance.now();raf=requestAnimationFrame(tick)}
  const pref=new Image();pref.src=src(s,!night);
 };
 im.src=src(s);
}
function jump(i){
 if(sheet.open)sheet.close();
 pause();run=0;show((i+stops.length)%stops.length);
}
function light(v){if(v!==night){night=v;show(now,true,playing)}}
function controls(){
 $('mode').setAttribute('href',playing?'#i-pause':'#i-play');
 $('playword').textContent=playing?'Pause':ended?'Replay tour':run?'Resume':'Play tour';
 document.querySelector('.track').hidden=!run;
}
function progress(){
 seek.value=elapsed;seek.style.setProperty('--pct',elapsed/period*100+'%');
 seek.setAttribute('aria-valuetext',Math.round(100*elapsed/period)+' percent');
}
function pause(manual=false){
 cancelAnimationFrame(raf);playing=false;
 if(manual){run=0;ended=false;elapsed=0}
 controls();draw();
}
function tick(t){
 if(!ready||!playing)return;
 const dt=clamp((t-then)/1000,0,period-elapsed);then=t;elapsed+=dt;
 yaw+=dt*2*pi/period;progress();draw();
 if(elapsed>=period){
   playingOrder++;
   if(playingOrder<stops.length){show((now+1)%stops.length,false,true)}
   else{run=0;ended=true;pause()}
 }else raf=requestAnimationFrame(tick);
}
function toggle(){
 if(playing){pause();return}
 if(!run){playingOrder=0;run=1;elapsed=0;ended=false;
  /* Le Meow: start from the room on screen (was: jump back to the foyer) */
 }
 if(!ready){show(now,false,true);return}
 playing=true;then=performance.now();controls();raf=requestAnimationFrame(tick);
}
function focusOn(a,p){pause(true);sheet.close();yaw=a*rad;pitch=p*rad;zoom=1;draw()}
function magnify(n){pause(true);zoom=clamp(n,.79,2.55);draw()}
function distance(){const [a,b]=[...drag.values()];return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
cv.onpointerdown=e=>{
 if(!ready)return;pause(true);cv.setPointerCapture(e.pointerId);drag.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(drag.size===2)factor=zoom/distance()
};
cv.onpointermove=e=>{
 const p=drag.get(e.pointerId);if(!p)return;
 const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(drag.size===2)magnify(distance()*factor);
 else{const k=1.78/Math.min(cv.clientWidth,cv.clientHeight*1.45)/zoom;
 yaw-=dx*k;pitch=clamp(pitch+dy*k,-1.42,1.42);draw()}
};
cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{drag.delete(e.pointerId);draw()};
cv.onwheel=e=>{e.preventDefault();magnify(zoom*Math.exp(-e.deltaY*.00125))};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cpuMode();if(loaded){projectImage(loaded);draw()}});
$('in').onclick=()=>magnify(zoom*1.2);$('out').onclick=()=>magnify(zoom/1.2);
$('reset').onclick=()=>focusOn(stops[now].yaw,stops[now].pitch);
$('toggle').onclick=toggle;$('day').onclick=()=>light(false);$('night').onclick=()=>light(true);
$('next').onclick=()=>jump(now+1);$('prev').onclick=()=>jump(now-1);$('retry').onclick=()=>show(now);
$('clear').onclick=()=>{
 const state=stage.classList.toggle('clean'),b=$('clear');
 b.setAttribute('aria-label',b.title=state?'Show controls':'Hide controls');
 b.innerHTML=use(state?'close':'more');
};
seek.oninput=()=>{const n=Number(seek.value);yaw+=(n-elapsed)*2*pi/period;elapsed=n;progress();draw()};
function modal(title,body){
 pause();$('heading').textContent=title;panel.innerHTML=body;
 if(!sheet.open)sheet.showModal();panel.scrollTop=0;
}
$('close').onclick=()=>sheet.close();
sheet.onclick=e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()}};
$('details').onclick=()=>{
 const s=stops[now];
 modal(s.name,'<div class="photo"></div><div class="focus"></div><h3>'+s.theme+'</h3>'+s.notes.map(n=>'<p>'+n+'</p>').join('')+'<button class="dark" id="nextDetail">Next · '+stops[(now+1)%stops.length].name+'</button>');
 imageOn(panel.querySelector('.photo'),s,2.25);
 s.focus.forEach(([title,a,p])=>{const b=document.createElement('button');b.className='pill';b.innerHTML=use('360')+title;b.onclick=()=>focusOn(a,p);panel.querySelector('.focus').append(b)});
 $('nextDetail').onclick=()=>jump(now+1)
};
$('gallery').onclick=()=>{
 modal('All 13 views','<div class="cards"></div><button id="start" class="dark">Play from the foyer</button>');
 stops.forEach((s,i)=>panel.querySelector('.cards').append(makeTile(s,i)));
 $('start').onclick=()=>{sheet.close();run=1;playingOrder=0;show(0,false,true)};
};
$('brief').onclick=()=>{modal('Design concept',$('project').innerHTML)};
$('map').onclick=()=>{
 modal('Floor plan','<p>Choose a stop in the 86 m² flat. The markers show approximate viewpoints.</p><div class="floor"><svg viewBox="235 1014 795 584" aria-label="Block 74A four-room Type 2(H) schematic floor plan" role="img">'+
 '<path fill="#fffdf8" stroke="#49392b" stroke-width="8" d="M256 1132H479V1044H1000V1320H935V1424H730V1567H486V1498H256Z"/>'+
 '<path fill="#ebded0" stroke="none" d="M671 1315H931V1421H671ZM487 1410H729V1560H487Z"/>'+
 '<path fill="#cfc7bd" stroke="#514334" stroke-width="9" d="M256 1356H363V1498H256Z"/>'+
 '<path stroke="#514334" stroke-width="5" d="M478 1132V1244H590M646 1244H669M656 1045V1244M720 1244H821V1045M821 1244V1252M662 1315H710M765 1315H812M868 1315H935M785 1315V1424M662 1315V1424H930M642 1424V1455M642 1510V1567M486 1410V1567"/>'+
 '<path stroke="#b29e84" stroke-width="4" stroke-dasharray="8 6" d="M486 1410H642M363 1498H485M590 1244h56M669 1244h51M821 1252v63M710 1315h55M812 1315h56M642 1455v55"/>'+
 '<path fill="#433c35" stroke="none" d="M250 1130h28v123h-28zM459 1043h37v103h-37zM603 1034h115v27H603zM986 1045h28v124h-28zM922 1313h26v113h-26zM640 1312h31v114h-31z"/>'+
 '<path stroke="#709394" stroke-width="7" d="M296 1132H441M512 1044H587M735 1044H809M849 1044H967M730 1435v74"/>'+
 '<g font-size="17" text-anchor="middle" fill="#5b5249" stroke="none"><text x="310" y="1435">Shelter</text><text x="420" y="1542">Entry</text></g></svg></div>'+
 '<div class="legend"></div>');
 stops.forEach((s,i)=>{
  const pin=document.createElement('button'),b=document.createElement('button');
  pin.className='pin';pin.style.left=(s.x-235)/7.95+'%';pin.style.top=(s.y-1014)/5.84+'%';pin.textContent=i+1;pin.title=s.name;pin.setAttribute('aria-label','Go to '+s.name);
  b.innerHTML='<span>'+pad(i+1)+'</span>'+s.name;
  for(const btn of [pin,b]){btn.onclick=()=>jump(i);btn.setAttribute('aria-current',String(i===now))}
  panel.querySelector('.floor').append(pin);panel.querySelector('.legend').append(b)
 })
};
$('film').onwheel=e=>{if(!e.deltaX&&e.deltaY){e.preventDefault();$('film').scrollLeft+=e.deltaY}};
window.addEventListener('resize',draw);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
document.addEventListener('keydown',e=>{
 if(sheet.open||e.target===seek||!ready)return;
 if(e.key.startsWith('Arrow')){e.preventDefault();pause(true);
  if(e.key==='ArrowRight')yaw+=.15;if(e.key==='ArrowLeft')yaw-=.15;
  if(e.key==='ArrowUp')pitch+=.1;if(e.key==='ArrowDown')pitch-=.1;
  pitch=clamp(pitch,-1.44,1.44);draw()
 }else if(e.key==='PageDown')jump(now+1);else if(e.key==='PageUp')jump(now-1);
 else if(e.key==='Escape'&&stage.classList.contains('clean'))$('clear').click()
});
show(now);
