(function(){var cards=document.querySelectorAll('.bc'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function count(el){var t=+el.dataset.c,s=el.dataset.s||'';if(rm){el.textContent=t+s;return}var st=performance.now();(function f(n){var p=Math.min(1,(n-st)/1600),e=1-Math.pow(1-p,3);el.textContent=Math.round(t*e)+s;if(p<1)requestAnimationFrame(f)})(st)}
function show(c){c.classList.add('in');c.querySelectorAll('[data-c]').forEach(count)}
if(!('IntersectionObserver' in window)){cards.forEach(show);return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var d=[].indexOf.call(cards,e.target)%3*120;setTimeout(function(){show(e.target)},d);io.unobserve(e.target)}})},{threshold:.18});
cards.forEach(function(c){io.observe(c)});})();
