
const popup=document.getElementById('watchall'),reel=document.getElementById('reel')
function playAll(){
 if(!popup.open)popup.showModal()
 if(!reel.hasAttribute('src'))reel.src=document.getElementById('saveReel').href
 reel.play().catch(()=>{})
}
document.getElementById('allmovies').onclick=e=>{e.preventDefault();playAll()}
document.getElementById('closeFilm').onclick=()=>popup.close()
popup.addEventListener('close',()=>{reel.pause();if(location.hash==='#film')try{history.replaceState(null,'',location.href.split('#')[0])}catch{}})
if(location.hash==='#film')playAll()
