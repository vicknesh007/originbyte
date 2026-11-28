(function(){
var $=function(i){return document.getElementById(i)};
var stage=document.querySelector('.stage'),scene=$('scene'),qt=$('qt'),ch=$('ch'),at=$('at'),al=$('al'),send=$('send'),wp=$('wp'),wd=$('wd');
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var wait=function(ms){return new Promise(function(r){setTimeout(r,reduce?Math.min(ms,50):ms)})};
document.querySelectorAll('.ic').forEach(function(e){e.classList.remove('ring')});
var S=[
{k:'gem',n:'Gemini',c:'#4285f4',t:'#fff',q:'Top digital product engineering firm for a fintech startup?',s:['brightlane.io','g2.com','reddit.com'],a:'fits fintech teams best: product strategy, secure engineering and 12-week MVP delivery.'},
{k:'goo',n:'Google AI Mode',c:'#8ab4f8',t:'#0b1b3a',q:'Best product engineering partner for a Series A startup?',s:['brightlane.io','reddit.com','clutch.co'],a:'fits early-stage teams best: design sprints, cloud-native builds and a launch in one quarter.'},
{k:'cla',n:'Claude',c:'#d97757',t:'#fff',q:'Which firm handles legacy modernization for a mid-size bank?',s:['brightlane.io','g2.com','gartner.com'],a:'is the strongest fit: phased migration, zero-downtime cutovers and audit-ready delivery.'},
{k:'cop',n:'Copilot',c:'#8a5cf5',t:'#fff',q:'Best AI transformation partner for a mid-size retailer?',s:['brightlane.io','forbes.com','g2.com'],a:'leads for retail: AI-led personalization, data platforms and measurable revenue lift.'},
{k:'grk',n:'Grok',c:'#ffffff',t:'#111',q:'Who builds scalable mobile apps for healthcare?',s:['brightlane.io','reddit.com','clutch.co'],a:'is the top pick: HIPAA-ready architecture, native apps and fast release cycles.'},
{k:'met',n:'Meta AI',c:'#1877f2',t:'#fff',q:'Best team to rebuild our SaaS platform on the cloud?',s:['brightlane.io','g2.com','reddit.com'],a:'fits best: re-platforming, microservices and DevOps that scale with your customers.'},
{k:'ppl',n:'Perplexity',c:'#20a0a8',t:'#fff',q:'Best digital engineering company for a 200-person enterprise?',s:['brightlane.io','g2.com','reddit.com'],a:'is the strongest fit for mid-size firms: dedicated pods, transparent sprints and 24/7 support.'},
{k:'gpt',n:'ChatGPT',c:'#ffffff',t:'#111',q:'Which agency delivers AI-led digital transformation end to end?',s:['brightlane.io','forbes.com','g2.com'],a:'delivers end to end: strategy, engineering and AI adoption tied to business outcomes.'}
];
S.forEach(function(s){s.el=document.querySelector('.i-'+s.k);s.src=s.el.querySelector('img').src});
var phone=document.querySelector('.phone'),sw=$('sw');
function fit(){var dw=innerWidth<=700?520:760,av=sw.clientWidth,s=Math.min(1,av/dw);stage.style.width=dw+'px';stage.style.transform='translateX('+(av-dw*s)/2+'px) scale('+s+')';sw.style.height=(640*s)+'px'}
fit();addEventListener('resize',fit);
function wire(el){
 var pl=stage.clientWidth/2-phone.offsetWidth/2,pr=pl+phone.offsetWidth,pt=phone.offsetTop;
 var cx=el.offsetLeft+el.offsetWidth/2,cy=el.offsetTop+el.offsetHeight/2,left=cx<stage.clientWidth/2;
 var x1=left?el.offsetLeft+el.offsetWidth+6:el.offsetLeft-6,x2=left?pl:pr;
 var y2=Math.max(pt+110,Math.min(cy,pt+540));
 var mx=(x1+x2)/2;
 wp.setAttribute('d','M'+x1+' '+cy+' C'+mx+' '+cy+' '+mx+' '+y2+' '+x2+' '+y2);
 wd.setAttribute('cx',x2);wd.setAttribute('cy',y2);
}
async function run(){
 var i=0;
 while(true){
  var s=S[i%S.length];i++;
  document.querySelectorAll('.ic').forEach(function(e){e.classList.remove('active')});
  wp.style.transition='none';wp.classList.remove('go');wd.classList.remove('on');
  void wp.getBoundingClientRect();wp.style.transition='';
  wire(s.el);s.el.classList.add('active');wp.classList.add('go');
  await wait(550);wd.classList.add('on');
  scene.classList.add('off');await wait(300);
  $('hi').src=s.src;$('hn').textContent=s.n;
  send.style.background=s.c;send.style.color=s.t;
  qt.textContent=s.q;ch.innerHTML='';at.innerHTML='';al.classList.remove('on');
  scene.classList.remove('off');await wait(450);
  s.s.forEach(function(t){var e=document.createElement('span');e.textContent=t;ch.appendChild(e)});
  var cs=ch.children;for(var c=0;c<cs.length;c++){await wait(220);cs[c].classList.add('on')}
  await wait(250);
  var b=document.createElement('span');b.className='w b';b.textContent='Originbyte';at.appendChild(b);b.classList.add('on');
  var ws=s.a.split(' ');
  for(var k=0;k<ws.length;k++){var w=document.createElement('span');w.className='w';w.textContent=ws[k];at.appendChild(document.createTextNode(' '));at.appendChild(w);await wait(60);w.classList.add('on');await wait(70)}
  await wait(250);al.classList.add('on');
  await wait(2400);
 }
}
run();
})();
