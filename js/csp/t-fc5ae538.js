
'use strict';
const $=id=>document.getElementById(id), C=$('pano'), pi=Math.PI,rad=pi/180,cap=(a,x,b)=>Math.max(a,Math.min(x,b));
const paths={video:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3Z" fill="currentColor"/>',map:'<path d="M3 5.5 9 3l6 2.5L21 3v15.5L15 21l-6-2.5L3 21Zm6-2.5v15.5m6-13V21"/>',close:'<path d="m6 6 12 12m0-12L6 18"/>',expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',shrink:'<path d="M9 4v5H4m11-5v5h5M4 15h5v5m6 0v-5h5"/>',left:'<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',right:'<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',play:'<path d="M6 4v16l14-8Z" fill="currentColor"/>',pause:'<path stroke-width="4" d="M7.5 5v14m9 0V5"/>',drag:'<path d="M5 6c2-3 12-4 15 0M3 9l2-3-3-1m16 0 2 2 2-3M10 15V8.7a1.35 1.35 0 0 1 2.7 0V13m0-1a1.4 1.4 0 0 1 2.7 0v1m0-.6a1.36 1.36 0 0 1 2.7.3v1m0 0a1.3 1.3 0 0 1 2.5.1V17q0 2-2.3 4.3h-7l-5.2-5.5C4.9 14.5 6.5 13 8 14l2 1" stroke-width="1.2"/>'};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+paths[k]+'</svg>';
document.querySelectorAll('[data-ico]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.ico)));
const views=[
['entry','Glass entrance',-3,-4,-52,166,[[1,-22,-12,1]]],
['lobby','Welcome lounge',-55,-8,124,195,[[2,-34,-35,1,'Display'],[4,2,-13,1,'Corridor'],[0,-151,-17,1,'Entrance'],[3,101,-5,0,'Room 1']]],
['display','Product display',-44,-5,282,166,[[4,14,-21,1,'Corridor'],[1,163,-29,1,'Lounge'],[3,145,0,0,'Room 1']]],
['one','Standard room 1',47,-20,111,457,[[1,-53,-9,0,'Lounge']]],
['hall','Arched corridor',11,-3,414,260,[[8,2,-25,1,'Inner corridor'],[5,113,-6,0,'Room 2'],[6,-18,-3,0,'VIP room'],[7,35,-2,0,'Room 3'],[2,-148,-19,1,'Display'],[1,177,-15,1,'Lounge']]],
['two','Standard room 2',129,-20,347,456,[[4,-77,-7,0,'Corridor']]],
['vip','VIP room',-89,-12,543,147,[[4,40,-7,0,'Corridor']]],
['three','Standard room 3',45,-20,573,456,[[8,-114,-6,0,'Inner corridor']]],
['end','Inner corridor',6,-5,664,260,[[7,160,-1,0,'Room 3'],[9,26,-3,0,'Medical room'],[6,-134,-3,0,'VIP room'],[4,182,-24,1,'Corridor'],[5,168,9,0,'Room 2']]],
['med','Medical room',58,-21,833,447,[[8,-53,-8,0,'Inner corridor']]]
];
const imageFiles=['entry.jpg','lobby.jpg','display.jpg','one.jpg','hall.jpg','two.jpg','vip.jpg','three.jpg','end.jpg','med.jpg'];
const imgCache=new Map(),nodes=[],minMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
let yaw=0,pitch=0,zoom=1,tx=1,ty=1,scene=-1,requested=1,serial=0,travel=false,elapsed=0,transition=false,drawQueued=false,initial=true,pinData=[],picture;
let gl=C.getContext('webgl',{antialias:false,depth:false,alpha:false,preserveDrawingBuffer:true});
let upload,paint,tw=1,th=1;
function setup(){
 if(gl){
 const shader=(type,src)=>{let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));return sh};
 const program=gl.createProgram();
 gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec2 p; varying vec2 v; void main(){v=p; gl_Position=vec4(p,0.,1.);}'));
 gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`precision highp float; varying vec2 v; uniform vec4 lens;uniform sampler2D tex;uniform float edge;
 void main(){vec2 p=v*lens.xy;float sn=sin(lens.w),cs=cos(lens.w);float a=atan(p.x,cs-p.y*sn)+lens.z;
 float t=atan(sn+p.y*cs,length(vec2(p.x,cs-p.y*sn)));vec2 uv=vec2(fract(.5+a/6.28318530718),.5-t/3.14159265359);
 vec4 col=texture2D(tex,uv);float d=min(uv.x,1.-uv.x);
 if(d<edge){vec4 side=texture2D(tex,vec2(1.-uv.x,uv.y));col=mix(col,side,.5*(1.-d/edge));}
 gl_FragColor=col;}`));
 gl.linkProgram(program);gl.useProgram(program);
 const index=gl.getAttribLocation(program,'p'),buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(index);gl.vertexAttribPointer(index,2,gl.FLOAT,false,0,0);
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE);
 for(const param of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,param,gl.LINEAR);
 const lens=gl.getUniformLocation(program,'lens'),edge=gl.getUniformLocation(program,'edge');
 upload=im=>{let src=im,limit=gl.getParameter(gl.MAX_TEXTURE_SIZE);if(im.width>limit){src=document.createElement('canvas');src.width=limit;src.height=limit/2;src.getContext('2d').drawImage(im,0,0,limit,limit/2)}
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);gl.uniform1f(edge,.5/src.width)};
 paint=()=>{gl.viewport(0,0,C.width,C.height);gl.uniform4f(lens,tx,ty,yaw,pitch);gl.drawArrays(gl.TRIANGLES,0,3)};
 }else{
 const ctx=C.getContext('2d',{alpha:false});let px,src=document.createElement('canvas'),tmp=src.getContext('2d',{willReadFrequently:true});
 upload=im=>{tw=src.width=im.width;th=src.height=im.height;tmp.drawImage(im,0,0);px=new Uint32Array(tmp.getImageData(0,0,tw,th).data.buffer)};
 paint=()=>{let W=C.width,H=C.height,im=ctx.createImageData(W,H),out=new Uint32Array(im.data.buffer),c=Math.cos(pitch),s=Math.sin(pitch);
 for(let j=0,k=0;j<H;j++){let y=ty*(1-(j+.5)*2/H),h=c-y*s,t=s+y*c;
 for(let i=0;i<W;i++){let x=tx*((i+.5)*2/W-1),u=Math.floor((.5+(yaw+Math.atan2(x,h))/(pi*2))*tw),v=Math.floor((.5-Math.atan2(t,Math.sqrt(x*x+h*h))/pi)*th);out[k++]=px[cap(0,v,th-1)*tw+((u%tw)+tw)%tw]}}
 ctx.putImageData(im,0,0)};
 }
}
setup();
C.addEventListener('webglcontextlost',e=>{e.preventDefault();stop();$('swap').classList.add('busy')});
C.addEventListener('webglcontextrestored',()=>{setup();if(picture)upload(picture);refresh();$('swap').classList.remove('busy')});
function startYaw(i){
 let portrait=C.clientWidth/C.clientHeight<.74;
 const mobile={1:-65,2:-34,3:30,5:148,7:31};return (portrait&&mobile[i]!==undefined?mobile[i]:views[i][2])*rad
}
function scale(){
 let W=C.clientWidth,H=C.clientHeight,aspect=W/H;let d=gl?Math.min(window.devicePixelRatio||1,2,2350/Math.max(W,H)):Math.min(window.devicePixelRatio||1,(touches.size||travel?1024:1664)/Math.max(W,H));
 let w=Math.round(W*d),h=Math.round(H*d);if(C.width!==w||C.height!==h){C.width=w;C.height=h}
 const base=aspect<.85?cap(.61,.96*Math.sqrt(aspect),.9):cap(.90, .965*Math.sqrt(aspect),1.5);
 tx=base/zoom;ty=tx/aspect;
}
function refresh(){if(drawQueued)return;drawQueued=true;requestAnimationFrame(render)}
function render(){
 drawQueued=false;if(!picture)return;
 scale();paint();
 const W=C.clientWidth,H=C.clientHeight,sp=Math.sin(pitch),cp=Math.cos(pitch),taken=[];
 for(let pin of pinData){
 const [target,az,alt,floor]=pin.spec;let firstStop=scene===1&&target===2;
 let a=(firstStop&&W/H<.74?-42:firstStop?-23:az)*rad-yaw,t=(firstStop&&W>=H?-26:alt)*rad,ld=Math.cos(t)*Math.cos(a),v=Math.sin(t),depth=ld*cp+v*sp;
 let x=(1+Math.cos(t)*Math.sin(a)/(depth*tx))*W/2,y=(1-(v*cp-ld*sp)/(depth*ty))*H/2;
 let short=H<540,mobile=W<=680&&H>W;
 let hide=(x>W-105&&Math.abs(H*.5-y)<90&&W>800)||depth<.01||x<27||x>W-27||y<(short?89:128)||y>H-(mobile?176:short?76:119)||taken.some(p=>Math.abs(p.x-x)<50&&Math.abs(p.y-y)<50);
 let el=pin.el;el.hidden=hide;if(hide)continue;
 el.style.left=x+'px';el.style.top=y+'px';let shift=cap(pin.hw+9-x,0,W-pin.hw-9-x);
 let tag=el.firstChild;tag.style.transform='translateX('+shift+'px)';
 let crowded=taken.some(p=>(Math.abs(p.x-x-shift)<pin.hw+p.hw+11&&Math.abs(p.y-y)<40)||(Math.abs(p.x-x-shift)<pin.hw+27&&Math.abs(p.y-y+44)<39));
 tag.hidden=crowded||travel; taken.push({x:x+shift,y,hw:pin.hw});
 }
}
function makePins(){
 $('pins').replaceChildren();pinData=views[scene][6].map(spec=>{
 let b=document.createElement('button');b.className='hotspot'+(spec[3]?' floor':'');b.innerHTML='<b>'+(spec[4]||views[spec[0]][1])+'</b><span class="round"></span>';
 b.setAttribute('aria-label','Go to '+views[spec[0]][1]);b.onclick=()=>go(spec[0]);$('pins').appendChild(b);return {spec,el:b,hw:b.firstChild.offsetWidth/2}
 })
}
function dismissHint(){$('hint').classList.remove('show')}
function resource(i){
 if(!imgCache.has(i))imgCache.set(i,new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=imageFiles[i]}));return imgCache.get(i)
}
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function go(i,auto=false){
 if(!auto){stop();paused=false}dismissHint();
 let task=++serial;requested=(i+views.length)%views.length;let idx=requested;
 transition=true;$('err').hidden=true;$('swap').classList.add('busy');$('pins').style.opacity=0;
 try{
 const [im]=await Promise.all([resource(idx),pause(minMotion||initial?0:210)]);
 if(task!==serial)return;
 scene=idx;picture=im;upload(im);const view=views[scene];yaw=startYaw(idx);pitch=view[3]*rad;zoom=1;
 $('name').textContent=view[1];$('source').innerHTML='360° <span>·</span> '+([3,5,6,7,9].includes(scene)?'Room concept':'Reconstruction');
 $('step').innerHTML=String(scene+1).padStart(2,'0')+'<i></i><span>10</span>';
 nodes.forEach((group,j)=>group.forEach(el=>el.setAttribute('aria-current',j===idx?'true':'false')));
 makePins();render();elapsed=0;transition=false;
 $('swap').classList.remove('busy');$('pins').style.opacity=travel?0:1;
 if(initial){initial=false;$('hint').classList.add('show');setTimeout(dismissHint,4900)}
 let ahead=(scene+1)%views.length,prev=(scene+views.length-1)%views.length;
 for(let j of imgCache.keys())if(![scene,ahead,prev].includes(j))imgCache.delete(j);
 resource(ahead).catch(()=>imgCache.delete(ahead));
 }catch(e){if(task===serial){transition=false;stop();imgCache.delete(idx);$('err').hidden=false;$('swap').classList.remove('busy');console.warn(e)}}
}
$('retry').onclick=()=>go(requested);
for(let [j,v] of views.entries()){
 let g=document.createElement('button'),d=document.createElement('button');
 d.className='point';d.textContent=j+1;d.style.left=(v[4]+113)/1110*100+'%';d.style.top=(v[5]+13)/656*100+'%';
 d.setAttribute('aria-label',v[1]);g.innerHTML='<span>'+(j+1)+'</span>'+v[1];
 d.onclick=g.onclick=()=>{$('plan').close();go(j)};$('map').append(d);$('grid').append(g);nodes.push([g,d]);
}

let last=0,paused=false,raf;
function stop(){
 if(!travel)return;
 $('pins').inert=false;travel=false;paused=true;cancelAnimationFrame(raf);$('rail').hidden=true;
 $('guide').classList.remove('on');$('guide').innerHTML=icon('play')+'Guided tour';
 $('pins').style.opacity=1;refresh()
}
function guideTick(now){
 if(!travel)return;
 let dt=Math.min(80,now-last);last=now;
 if(!document.hidden&&!transition&&scene>=0){
 elapsed+=dt;let f=Math.min(1,elapsed/7600);
 if(!minMotion){let sweep=[51,49,55,59,62,53,47,50,62,53][scene];yaw=rad*(views[scene][2]-sweep*.43+sweep*(.5-.5*Math.cos(f*pi)));refresh()}
 $('elapsed').style.width=(100*(scene+f)/views.length)+'%';
 if(f>=1){if(scene===views.length-1){stop();paused=false;return}go(scene+1,true)}
 }
 raf=requestAnimationFrame(guideTick);
}
$('guide').onclick=()=>{
 if(travel){stop();return}
 travel=true;$('pins').inert=true;dismissHint();$('guide').classList.add('on');$('guide').innerHTML=icon('pause')+'Pause tour';$('rail').hidden=false;
 if(!paused||elapsed>=7600)go(0,true);
 else{$('pins').style.opacity=0;zoom=1;pitch=views[scene][3]*rad}
 last=performance.now();raf=requestAnimationFrame(guideTick)
};
function interact(){dismissHint();stop();paused=false}
$('back').onclick=()=>{interact();go(requested-1)};
$('next').onclick=()=>{interact();go(requested+1)};
function magnify(r){interact();zoom=cap(.80,zoom*r,2.18);refresh()}
$('in').onclick=()=>magnify(1.19);$('out').onclick=()=>magnify(1/1.19);
C.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(cap(-.3,-e.deltaY*.0018,.3)))},{passive:false});
const touches=new Map();let prevDist=0;
function separation(){let [a,b]=Array.from(touches.values());return Math.hypot(a.x-b.x,a.y-b.y)}
C.onpointerdown=e=>{
 if(transition||e.button>0)return;C.setPointerCapture(e.pointerId);interact();
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY});if(touches.size===2)prevDist=separation()
};
C.onpointermove=e=>{
 if(!touches.has(e.pointerId))return;let prev=touches.get(e.pointerId);touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(touches.size===2){
 let d=separation();if(prevDist>0&&d>0)magnify(d/prevDist);prevDist=d
 }else if(touches.size===1){
 yaw-=(e.clientX-prev.x)*2*Math.atan(tx)/C.clientWidth;
 pitch=cap(-1.53,pitch+(e.clientY-prev.y)*2*Math.atan(ty)/C.clientHeight,1.53);refresh()
 }
};
C.onpointerup=C.onpointercancel=C.onlostpointercapture=e=>{touches.delete(e.pointerId);if(!gl)refresh()};
C.ondblclick=()=>{interact();zoom=1;pitch=views[scene][3]*rad;yaw=startYaw(scene);refresh()};
$('floor').onclick=()=>{stop();dismissHint();$('plan').showModal();$('plan').scrollTop=0};
$('film').onclick=()=>{stop();dismissHint();$('movie').showModal();$('walk').play().catch(()=>{})};
$('movie').onclose=()=>$('walk').pause();
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();d.addEventListener('click',e=>{
 let r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
 })
});
if(document.fullscreenEnabled&&$('tour').requestFullscreen){
 $('full').hidden=false;
 $('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else $('tour').requestFullscreen().catch(()=>{})};
 document.addEventListener('fullscreenchange',()=>{let active=!!document.fullscreenElement;$('full').innerHTML=icon(active?'shrink':'expand');$('full').setAttribute('aria-label',active?'Exit fullscreen':'Fullscreen');refresh()})
}
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey)return;
 let k=e.key;if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','+','=','-','PageUp','PageDown','Home','Escape'].includes(k))return;e.preventDefault();interact();
 if(k==='ArrowRight')yaw+=.10/zoom;if(k==='ArrowLeft')yaw-=.10/zoom;if(k==='ArrowUp')pitch=Math.min(1.53,pitch+.09/zoom);if(k==='ArrowDown')pitch=Math.max(-1.53,pitch-.09/zoom);if(k==='+'||k==='=')magnify(1.1);if(k==='-')magnify(1/1.1);if(k==='Home')go(1);if(k==='PageUp')go(requested-1);if(k==='PageDown')go(requested+1);refresh()
});
window.addEventListener('resize',refresh);document.fonts.ready.then(()=>{if(scene>=0){makePins();refresh()}});
go(1);
