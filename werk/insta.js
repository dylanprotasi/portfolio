(function(){var r=document.querySelector('.ig-rij');if(!r)return;var q=function(s){return r.querySelector(s)},cr=q('.ig-cr'),n=cr.children.length,dots=q('.ig-dots').children,th=q('.ig-th').children,hart=q('.ig-hart'),pop=q('.ig-pop'),nu=-1,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function stand(){var i=Math.round(cr.scrollLeft/cr.clientWidth);if(i===nu)return;nu=i;q('.ig-nr').textContent=(i+1)+'/'+n;for(var k=0;k<n;k++){dots[k].classList.toggle('aan',k===i);th[k].classList.toggle('aan',k===i)}q('.ig-l').hidden=i===0;q('.ig-r').hidden=i===n-1}
function ga(i){cr.scrollTo({left:Math.max(0,Math.min(n-1,i))*cr.clientWidth,behavior:rm?'auto':'smooth'})}
cr.addEventListener('scroll',stand,{passive:true});q('.ig-l').onclick=function(){ga(nu-1)};q('.ig-r').onclick=function(){ga(nu+1)};
[].forEach.call(th,function(b,i){b.onclick=function(){ga(i)}});
cr.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();ga(nu+1)}if(e.key==='ArrowLeft'){e.preventDefault();ga(nu-1)}});
function like(a){hart.classList.toggle('aan',a);hart.setAttribute('aria-pressed',a)}
hart.onclick=function(){like(!hart.classList.contains('aan'))};
cr.addEventListener('dblclick',function(){like(true);pop.classList.remove('aan');void pop.offsetWidth;pop.classList.add('aan')});
// met de muis slepen, zoals swipen
var x0=null;cr.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')x0=e.clientX});addEventListener('pointerup',function(e){if(x0===null)return;var d=e.clientX-x0;x0=null;if(Math.abs(d)>40)ga(nu+(d<0?1:-1))});
stand()})();
