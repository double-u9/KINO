(function(){
  // Duplicate the film frames so the strip loops without a gap.
  var film=document.getElementById('film');
  film.innerHTML+=film.innerHTML;
  [].forEach.call(film.querySelectorAll('.frame'),function(f,i){if(i>=4)f.setAttribute('aria-hidden','true')});

  // Replays the visibility check in artifacts/api-server/src/modules/profile/profile.service.ts
  var vis='public',who='stranger';
  var screen=document.getElementById('screen'),msg=document.getElementById('noMsg');
  function check(){
    var denied=false,text='';
    if(who!=='self'&&vis==='private'){denied=true;text='This profile is private.'}
    else if(who!=='self'&&vis==='friends'&&who!=='friend'){denied=true;text='This profile is friends-only.'}
    if(denied)msg.textContent=text;
    screen.classList.toggle('denied',denied);
  }
  function wire(attr,set){
    var btns=document.querySelectorAll('[data-'+attr+']');
    [].forEach.call(btns,function(b){
      b.addEventListener('click',function(){
        [].forEach.call(btns,function(x){x.setAttribute('aria-checked',x===b?'true':'false')});
        set(b.getAttribute('data-'+attr));check();
      });
    });
  }
  wire('vis',function(v){vis=v});wire('who',function(v){who=v});check();

  // Feed items arrive one after another when the section scrolls into view.
  var items=document.querySelectorAll('#ticker li');
  function show(){[].forEach.call(items,function(li,i){setTimeout(function(){li.classList.add('in')},i*260)})}
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){show();io.disconnect()}},{threshold:.2});
    io.observe(document.getElementById('ticker'));
  }else show();
})();
