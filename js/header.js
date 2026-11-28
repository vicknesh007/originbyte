(function(){
var $=function(i){return document.getElementById(i)};
var TOP=['Home','Services','About','Industry','Portfolio','Resources','Careers','Contact'];
var SV=[['Digital Experience',['Website Development','Website Redesign','UI/UX Design','Landing Pages','Graphic Design']],
['Product Engineering',['Custom Software Development','SaaS Development','Mobile App Development','Custom Web Applications','CRM Development']],
['AI & Automation',['AI Chatbot Development','AI Integration','AI Agents','Workflow Automation','Business Process Automation']],
['Growth Marketing',['SEO','Social Media Marketing (SMM)','Performance Marketing','Conversion Rate Optimization (CRO)','Analytics & Reporting']]];
var IN=['Healthcare','Fintech','Education','Manufacturing'];
var sl=function(s){return '#'+s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')};
var esc=function(s){return s.replace(/&/g,'&amp;')};
var chev='<svg class="sh-chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 4l4 4 4-4"/></svg>';
var lis=function(a){return a.map(function(x){return '<li><a href="'+sl(x)+'">'+esc(x)+'</a></li>'}).join('')};
var d='',m='';
TOP.forEach(function(t){
 if(t==='Services'){
  d+='<li class="sh-dd-li"><button class="sh-l" aria-expanded="false">Services'+chev+'</button><div class="sh-panel sh-mega"><div class="sh-grid">'+SV.map(function(c){return '<div><h4>'+esc(c[0])+'</h4><ul>'+lis(c[1])+'</ul></div>'}).join('')+'</div></div></li>';
  m+='<details><summary>Services</summary>'+SV.map(function(c){return '<details><summary>'+esc(c[0])+'</summary>'+c[1].map(function(x){return '<a href="'+sl(x)+'">'+esc(x)+'</a>'}).join('')+'</details>'}).join('')+'</details>';
 }else if(t==='Industry'){
  d+='<li class="sh-dd-li rel"><button class="sh-l" aria-expanded="false">Industry'+chev+'</button><div class="sh-panel sh-ind"><ul>'+lis(IN)+'</ul></div></li>';
  m+='<details><summary>Industry</summary>'+IN.map(function(x){return '<a href="'+sl(x)+'">'+x+'</a>'}).join('')+'</details>';
 }else{
  d+='<li><a href="'+sl(t)+'">'+t+'</a></li>';m+='<a href="'+sl(t)+'">'+t+'</a>';
 }
});
$('shn').innerHTML=d;
$('shmm').innerHTML=m+'<a class="sh-cta" href="#contact">Book a Call →</a>';
var dds=[].slice.call(document.querySelectorAll('.sh-dd-li'));
function setO(l,o){l.classList.toggle('open',o);l.querySelector('button').setAttribute('aria-expanded',o)}
function closeAll(x){dds.forEach(function(l){if(l!==x)setO(l,false)})}
dds.forEach(function(l){
 l.querySelector('button').addEventListener('click',function(){var o=!l.classList.contains('open');closeAll(l);setO(l,o)});
 if(matchMedia('(hover:hover)').matches){l.addEventListener('mouseenter',function(){closeAll(l);setO(l,true)});l.addEventListener('mouseleave',function(){setO(l,false)})}
});
document.addEventListener('click',function(e){if(!e.target.closest('.sh-dd-li'))closeAll()});
var mb=$('shm'),mm=$('shmm');
function menu(o){mm.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':'';mb.innerHTML=o?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><path d="M6 6l12 12M18 6L6 18"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 8h14M5 12h14M5 16h14"/></svg>'}
mb.addEventListener('click',function(){menu(!mm.classList.contains('open'))});
mm.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
addEventListener('resize',function(){if(innerWidth>=1024)menu(false)});
var all=[];TOP.forEach(function(t){if(t!=='Services'&&t!=='Industry')all.push([t,'Page'])});
SV.forEach(function(c){c[1].forEach(function(x){all.push([x,c[0]])})});IN.forEach(function(x){all.push([x,'Industry'])});
var so=$('shss'),si=$('shi'),sr=$('shr');
function render(){var q=si.value.trim().toLowerCase();var r=all.filter(function(x){return !q||x[0].toLowerCase().indexOf(q)>-1||x[1].toLowerCase().indexOf(q)>-1}).slice(0,8);
 sr.innerHTML=r.length?r.map(function(x){return '<li><a href="'+sl(x[0])+'"><span>'+esc(x[0])+'</span><small>'+esc(x[1])+'</small></a></li>'}).join(''):'<p>No results found.</p>'}
function sopen(o){so.classList.toggle('open',o);if(o){menu(false);closeAll();si.value='';render();setTimeout(function(){si.focus()},30)}}
$('shs').addEventListener('click',function(){sopen(true)});
so.addEventListener('click',function(e){if(e.target===so||e.target.closest('a'))sopen(false)});
si.addEventListener('input',render);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){sopen(false);menu(false);closeAll()}});
si.addEventListener('keydown',function(e){if(e.key==='Enter'){var a=sr.querySelector('a');if(a){location.hash=a.getAttribute('href');sopen(false)}}});
})();
