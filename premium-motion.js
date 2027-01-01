/* Premium page transitions and lightweight app boot animation. No trading logic touched. */
(function(){
  var loader=document.createElement('div');loader.id='vx-loader';loader.innerHTML='<div class="vx-load-inner"><div class="vx-mark">V</div><div class="vx-load-line"></div></div>';document.body.appendChild(loader);
  function finish(){setTimeout(function(){loader.classList.add('done');setTimeout(function(){loader.remove()},520)},420)}
  if(document.readyState==='complete')finish();else window.addEventListener('load',finish,{once:true});
  var sections=[].slice.call(document.querySelectorAll('main section'));
  function animate(el){if(!el||el.hidden)return;el.classList.remove('vx-enter');void el.offsetWidth;el.classList.add('vx-enter');
    var children=el.querySelectorAll('.hero,.goal,.panel,.dtr,.st');children.forEach(function(node,i){node.style.setProperty('--vx-i',Math.min(i,8));});
  }
  sections.forEach(function(s){if(!s.hidden)animate(s)});
  var observer=new MutationObserver(function(records){records.forEach(function(rec){if(rec.type==='attributes'&&rec.attributeName==='hidden'&&!rec.target.hidden)animate(rec.target)});});
  sections.forEach(function(s){observer.observe(s,{attributes:true,attributeFilter:['hidden']})});
  document.addEventListener('click',function(e){var tab=e.target.closest('nav button,.dtabs button');if(!tab)return;setTimeout(function(){var visible=sections.find(function(s){return !s.hidden});if(visible)animate(visible)},30)},true);
})();
