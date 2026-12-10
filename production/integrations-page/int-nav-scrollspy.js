(function(){
  var items=[];
  [].slice.call(document.querySelectorAll('.int_nav_link')).forEach(function(l){
    var h=l.getAttribute('href')||'',i=h.indexOf('#'),s=i>-1?document.getElementById(h.slice(i+1)):null;
    if(s){l.setAttribute('hreflang','en');items.push({l:l,s:s});}
  });
  if(!items.length)return;
  var cur=null,locked=false,idle,safety,queued=false;
  function setActive(it){
    if(it===cur)return;cur=it;
    items.forEach(function(x){
      var on=x===it;x.l.classList.toggle('w--current',on);
      if(on)x.l.setAttribute('aria-current','location');else x.l.removeAttribute('aria-current');
    });
    var list=it&&it.l.parentNode;
    if(list&&list.scrollWidth>list.clientWidth+1){var a=it.l.getBoundingClientRect(),b=list.getBoundingClientRect();list.scrollTo({left:list.scrollLeft+a.left-b.left-(list.clientWidth-a.width)/2,behavior:'smooth'});}
  }
  function update(){
    queued=false;
    var line=Math.max(window.innerHeight*0.3,140),found=null;
    for(var k=0;k<items.length;k++){var r=items[k].s.getBoundingClientRect();if(r.top<=line&&r.bottom>line){found=items[k];break;}}
    setActive(found);
  }
  function unlock(){locked=false;clearTimeout(idle);clearTimeout(safety);update();}
  window.addEventListener('scroll',function(){
    if(locked){clearTimeout(idle);idle=setTimeout(unlock,200);return;}
    if(!queued){queued=true;requestAnimationFrame(update);}
  },{passive:true});
  window.addEventListener('resize',update);
  items.forEach(function(it){it.l.addEventListener('click',function(){
    setActive(it);locked=true;clearTimeout(safety);safety=setTimeout(unlock,3000);
  });});
  update();
})();
