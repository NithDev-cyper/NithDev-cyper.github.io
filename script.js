(function(){
  var bars=document.querySelectorAll('.bar i');
  requestAnimationFrame(function(){setTimeout(function(){bars.forEach(function(b){b.style.width=b.dataset.w+'%'})},150)});
  var btns=document.querySelectorAll('.tabs button'),cards=document.querySelectorAll('.card');
  btns.forEach(function(b){b.addEventListener('click',function(){
    btns.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    cards.forEach(function(c){c.hidden=!(b.dataset.f==='all'||c.dataset.c===b.dataset.f)});
  })});
})();
