(function(){var ss=[].slice.call(document.querySelectorAll('.cst-s')),n=ss.length,cur=0,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,sl=document.querySelector('.cst-sl');
function cnt(el){var t=+el.dataset.c,d=+el.dataset.d,s=el.dataset.s||'',f=function(v){return v.toFixed(d)+s};if(rm){el.textContent=f(t);return}var st=performance.now();(function k(x){var p=Math.min(1,(x-st)/1400),e=1-Math.pow(1-p,3);el.textContent=f(t*e);if(p<1)requestAnimationFrame(k)})(st)}
function go(i){i=(i+n)%n;cur=i;ss.forEach(function(s,k){var on=k===i;s.classList.toggle('on',on);if(on){s.removeAttribute('inert');s.removeAttribute('aria-hidden');s.querySelectorAll('[data-c]').forEach(cnt)}else{s.setAttribute('inert','');s.setAttribute('aria-hidden','true')}
s.querySelectorAll('.cst-pg').forEach(function(b){b.classList.toggle('on',+b.dataset.i===i)})})}
ss.forEach(function(s,k){if(k)s.setAttribute('inert','')});
document.getElementById('cstp').addEventListener('click',function(){go(cur-1)});
document.getElementById('cstn').addEventListener('click',function(){go(cur+1)});
sl.addEventListener('click',function(e){var b=e.target.closest('.cst-pg');if(b)go(+b.dataset.i)});
document.querySelector('.cst').addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight')go(cur+1)});
var x0=null;sl.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
sl.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)go(cur+(dx<0?1:-1));x0=null});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){ss[0].querySelectorAll('[data-c]').forEach(cnt);io.disconnect()}},{threshold:.3});io.observe(sl)}
})();
