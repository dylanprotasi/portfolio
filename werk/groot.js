// video's groot bekijken: knop op elke video, met vorige/volgende binnen hetzelfde onderdeel
(function(){
var films=[].slice.call(document.querySelectorAll('.prt.film'));if(!films.length||!window.HTMLDialogElement)return;
var d=document.createElement('dialog');d.className='groot';d.setAttribute('aria-label','Video groot bekijken');
d.innerHTML='<video controls playsinline></video><p></p><button class="x" aria-label="Sluiten">Sluiten &times;</button><button class="pv" aria-label="Vorige video">&larr;</button><button class="nx" aria-label="Volgende video">&rarr;</button>';
document.body.appendChild(d);var v=d.querySelector('video'),t=d.querySelector('p'),set=[],i=0;
function toon(n,tijd){i=(n+set.length)%set.length;var o=set[i].querySelector('video');v.poster=o.poster;v.src=o.src;v.style.aspectRatio=o.style.aspectRatio||getComputedStyle(set[i]).getPropertyValue('--a');v.style.setProperty('--r',getComputedStyle(set[i]).getPropertyValue('--a'));
 if(tijd)v.addEventListener('loadedmetadata',function(){v.currentTime=tijd},{once:true});t.textContent=set[i].querySelector('figcaption').textContent+(set.length>1?'  '+(i+1)+' / '+set.length:'');var p=v.play();if(p)p.catch(function(){})}
films.forEach(function(f){var b=document.createElement('button');b.className='vergroot';b.type='button';b.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 1h5v5M15 1L9 7M6 15H1v-5M1 15l6-6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>Groter';
 b.setAttribute('aria-label',f.querySelector('figcaption').textContent+' groter bekijken');f.appendChild(b);
 b.onclick=function(){document.querySelectorAll('.prt.film video').forEach(function(o){o.pause()});set=[].slice.call(f.closest('.inh').querySelectorAll('.prt.film'));d.classList.toggle('een',set.length<2);d.showModal();toon(set.indexOf(f),f.querySelector('video').currentTime)}});
d.querySelector('.x').onclick=function(){d.close()};d.querySelector('.pv').onclick=function(){toon(i-1)};d.querySelector('.nx').onclick=function(){toon(i+1)};
d.addEventListener('click',function(e){if(e.target===d)d.close()});
d.addEventListener('keydown',function(e){if(e.target===v)return;if(e.key==='ArrowLeft')toon(i-1);if(e.key==='ArrowRight')toon(i+1)});
d.addEventListener('close',function(){v.pause();v.removeAttribute('src');v.load()});
})();
