(()=>{
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAL=[['#ff6b3d','#3a0d12','#ffd29a'],['#2fd1c5','#0b1f2e','#e7f6f2'],['#ffb547','#1b1a3a','#fff1cf'],['#e5383b','#120c10','#f7d6d0'],['#9b7bff','#140f2b','#e9e2ff'],['#7fd36a','#0f2216','#effbe6'],['#ff8fb1','#2a0f22','#ffe6ef'],['#5ea8ff','#0a1530','#e3efff']];
function art(seed,sq){
  let s=seed*9301+49297;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const [a,b,c]=PAL[seed%PAL.length],W=100,H=sq?100:150,k=seed%6;let g='';
  g+='<rect width="'+W+'" height="'+H+'" fill="'+b+'"/>';
  if(k===0){g+='<circle cx="50" cy="'+H*.42+'" r="30" fill="'+a+'"/>';for(let i=0;i<6;i++)g+='<rect x="0" y="'+(H*.42+4+i*7)+'" width="100" height="'+(2+i*.6)+'" fill="'+b+'"/>';}
  if(k===1){for(let i=6;i>0;i--)g+='<circle cx="'+(30+r()*40)+'" cy="'+H*.4+'" r="'+i*8+'" fill="none" stroke="'+(i%2?a:c)+'" stroke-width="3" opacity="'+(.3+i*.1)+'"/>';}
  if(k===2){for(let i=0;i<7;i++)g+='<rect x="-20" y="'+(i*24-10)+'" width="160" height="10" fill="'+(i%2?a:c)+'" opacity=".85" transform="rotate(-24 50 '+H/2+')"/>';}
  if(k===3){for(let y=0;y<4;y++)for(let x=0;x<4;x++)if(r()>.35)g+='<rect x="'+(10+x*21)+'" y="'+(12+y*21)+'" width="18" height="18" fill="'+(r()>.7?c:a)+'" opacity="'+(.5+r()*.5)+'"/>';}
  if(k===4){g+='<text x="50" y="'+(H*.62)+'" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="'+(sq?70:96)+'" fill="'+a+'">'+(1+seed%9)+'</text>';}
  if(k===5){let d='M0 '+H*.55;for(let x=0;x<=100;x+=10)d+=' Q'+(x+5)+' '+(H*.55-10-r()*14)+' '+(x+10)+' '+H*.55;g+='<path d="'+d+' V'+H+' H0Z" fill="'+a+'"/><circle cx="72" cy="'+H*.25+'" r="9" fill="'+c+'"/>';}
  g+='<rect width="'+W+'" height="'+H+'" fill="url(#vg)"/>';
  return '<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></linearGradient></defs>'+g+'</svg>';
}
const poster=(t,seed,sq)=>'<div class="poster'+(sq?' sq':'')+'">'+art(seed,sq)+'<span class="pt">'+t+'</span></div>';
const DATA={
 movie:[['Salt Static',8.4,'Drama'],['The Ninth Lantern',7.9,'Mystery'],['Paper Harbor',9.1,'Romance'],['Low Tide Hotel',7.2,'Thriller'],['Glass Orchard',8.8,'Sci-fi']],
 series:[['Northbound',8.6,'Crime',4,3],['The Quiet Desk',7.7,'Comedy',3,3],['Ember Street',8.9,'Drama',5,2],['Second Signal',8.1,'Sci-fi',2,1],['Long Winter Club',7.5,'Mystery',3,1]],
 anime:[['Kitebound',9.0,'Adventure',3,3],['Starling Academy',8.2,'School',2,1],['Moonfern',8.7,'Fantasy',1,1],['Iron Lullaby',8.0,'Mecha',4,2],['Ashen Bloom',8.5,'Drama',2,2]],
 music:[['Neon Psalms',9.2,'Velvet Arcade'],['Static Garden',8.3,'Mira Sol'],['Night Bus Hymns',8.8,'The Lowlights'],['Copper Waves',7.9,'Dune Radio'],['Blue Hours',8.6,'Hollow Pines']]
};
const favs=new Set(['Paper Harbor','Kitebound','Neon Psalms','Ember Street']);
const heart='<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3.2 5 6.6 5c2 0 3.4 1.1 4.4 2.6C12 6.1 13.4 5 15.4 5c3.4 0 5.6 3.4 4.2 6.7C19.5 16.4 12 21 12 21z" fill="#fff"/></svg>';
let key='movie';
function shelf(){
  const sq=key==='music';
  $('#shelf').innerHTML=DATA[key].map((d,i)=>{
    const seed=(key.length*7+i*13)%40+i;
    const ss=d[3]?'<div class="seasons" aria-hidden="true">'+Array.from({length:d[3]},(_,j)=>'<i class="'+(j<d[4]?'on':'')+'"></i>').join('')+'</div><div class="seasons-t">'+d[4]+' of '+d[3]+' seasons</div>':'';
    return '<div class="card" style="animation-delay:'+i*.05+'s"><div style="position:relative">'+poster(d[0],seed,sq)+'<button class="heart" type="button" aria-label="Favorite '+d[0]+'" aria-pressed="'+favs.has(d[0])+'">'+heart+'</button></div><div class="meta"><b>'+d[0]+'<small>'+d[2]+'</small></b><span class="rate">★ '+d[1].toFixed(1)+'</span></div>'+ss+'</div>';
  }).join('');
  $('#shelf').querySelectorAll('.heart').forEach(b=>b.addEventListener('click',()=>{const t=b.getAttribute('aria-label').slice(9);favs.has(t)?favs.delete(t):favs.add(t);b.setAttribute('aria-pressed',favs.has(t));renderProfile()}));
}
const tabs=[...document.querySelectorAll('[role=tab]')];
function pick(t){tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});key=t.dataset.k;$('#shelf').setAttribute('aria-labelledby',t.id);shelf()}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(t));t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const n=tabs[(i+d+tabs.length)%tabs.length];pick(n);n.focus()})});
shelf();

/* reel */
const titles=[...DATA.movie,...DATA.series,...DATA.anime].map(d=>d[0]);
const reelHTML=titles.map((t,i)=>poster(t,(i*11)%40+i,false)).join('');
$('#reel').innerHTML=reelHTML+reelHTML;

/* privacy */
const form=$('#pvSet');
const lock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
function renderProfile(){
  const f=new FormData(form),vis=f.get('vis'),as=f.get('as'),hist=f.has('hist'),fav=f.has('fav'),act=f.has('act'),req=f.has('req');
  const add=$('#addBtn');add.hidden=!(as==='stranger'&&req);
  const body=$('#pbody');let h='';
  if(vis==='private')h='<div class="locked">'+lock+'<b>This profile is private.</b><span>Only Layla can see this vault.</span></div>';
  else if(vis==='friends'&&as==='stranger')h='<div class="locked">'+lock+'<b>Friends only.</b><span>'+(req?'Send a friend request to see more.':'Layla is not taking friend requests.')+'</span></div>';
  else{
    const fv=[...favs].slice(0,4);
    h+='<h3>Favorites</h3>'+(fav?'<div class="row">'+fv.map((t,i)=>poster(t,(t.length*5+i)%40,false)).join('')+'</div>':'<p class="hidden-note">Favorites are hidden.</p>');
    h+='<h3>Watch history</h3>'+(hist?'<ul class="hist"><li>Ember Street, season 2<span>2 days ago</span></li><li>Glass Orchard<span>last week</span></li><li>Kitebound, season 3<span>last week</span></li></ul>':'<p class="hidden-note">Watch history is hidden.</p>');
    h+='<h3>Activity</h3>'+(act?'<ul class="hist"><li>Rated Paper Harbor 9.1<span>yesterday</span></li></ul>':'<p class="hidden-note">Activity is hidden.</p>');
  }
  body.innerHTML='<div class="fade-in">'+h+'</div>';
}
form.addEventListener('change',renderProfile);renderProfile();

/* feed */
const PEOPLE=[['Omar','#ffb547'],['Noor','#2fd1c5'],['Sami','#e5383b'],['Rana','#9b7bff'],['Huda','#7fd36a'],['Ali','#ff8fb1']];
const EV=[
 (p)=>['added Moonfern to Anime','added_media'],
 (p)=>['rated Salt Static 8.4','rated'],
 (p)=>['favorited Neon Psalms','favorited'],
 (p)=>['finished season 3 of Northbound','completed_season'],
 (p)=>['joined KINO','joined'],
 (p)=>['is now friends with '+PEOPLE[(PEOPLE.indexOf(p)+2)%6][0],'friended'],
];
const ul=$('#events');let n=0;
function ev(i){const p=PEOPLE[i%6],[t,k]=EV[(i*5)%6](p);return '<li><span class="dot" style="background:'+p[1]+'">'+p[0][0]+'</span><p><b>'+p[0]+'</b> '+t+'<small>'+k+'</small></p></li>'}
ul.innerHTML=Array.from({length:6},(_,i)=>ev(i)).join('');n=6;
if(!reduce){let on=true;new IntersectionObserver(es=>on=es[0].isIntersecting).observe(ul);
 setInterval(()=>{if(!on||document.hidden)return;ul.insertAdjacentHTML('afterbegin',ev(n++));const li=ul.firstElementChild;li.style.opacity=0;li.style.transform='translateY(-20px)';requestAnimationFrame(()=>requestAnimationFrame(()=>{li.style.opacity=1;li.style.transform='none'}));if(ul.children.length>8)ul.lastElementChild.remove()},2600);}
})();
