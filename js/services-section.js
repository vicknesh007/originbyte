(function(){var cs=[].slice.call(document.querySelectorAll('.svs-c')),tb=[].slice.call(document.querySelectorAll('.svs-tab')),n=document.getElementById('svn'),cur=-1,tk=false,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function set(i){if(i===cur)return;cur=i;cs.forEach(function(c,k){c.classList.toggle('act',k===i)});tb.forEach(function(t,k){t.classList.toggle('on',k===i);if(k===i)t.setAttribute('aria-current','true');else t.removeAttribute('aria-current')});n.textContent='0'+(i+1)}
function up(){tk=false;var mid=innerHeight*.5+30,b=0,bd=1e9;cs.forEach(function(c,k){var r=c.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-mid);if(d<bd){bd=d;b=k}});
var first=cs[0].getBoundingClientRect(),last=cs[cs.length-1].getBoundingClientRect();if(first.top>mid)b=0;if(last.bottom<mid)b=cs.length-1;set(b)}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(up)}},{passive:true});addEventListener('resize',up);
tb.forEach(function(t){t.addEventListener('click',function(){cs[+t.dataset.i].scrollIntoView({behavior:rm?'auto':'smooth',block:'center'})})});up();})();
