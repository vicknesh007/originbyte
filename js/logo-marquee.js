(function(){var g=document.getElementById('tg'),t=document.getElementById('tt');
var n=g.innerHTML;g.innerHTML=n+n;g.querySelectorAll('.lg').forEach(function(e,i,a){if(i>=a.length/2)e.setAttribute('aria-hidden','true')});
var c=g.cloneNode(true);c.removeAttribute('id');c.setAttribute('aria-hidden','true');t.appendChild(c)})();
