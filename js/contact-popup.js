(function(){var cm=document.getElementById('cm'),dlg=cm.querySelector('.cm-d'),f=document.getElementById('cmf'),ok=document.getElementById('cmok'),btn=document.getElementById('cmb'),last=null,ENDPOINT='';
var KEY='ob_contact_seen';
function seen(){try{return sessionStorage.getItem(KEY)==='1'}catch(e){return false}}
function mark(){try{sessionStorage.setItem(KEY,'1')}catch(e){}}
var foc='button:not([disabled]),input:not([tabindex="-1"]),select,textarea,a[href]';
function open(){if(cm.classList.contains('open'))return;last=document.activeElement;cm.classList.add('open');cm.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(function(){dlg.focus()},60)}
function close(){cm.classList.remove('open');cm.setAttribute('aria-hidden','true');document.body.style.overflow='';mark();if(last&&last.focus)try{last.focus()}catch(e){}}
document.getElementById('cmx').addEventListener('click',close);
document.getElementById('cmc').addEventListener('click',close);
cm.addEventListener('mousedown',function(e){if(e.target===cm)close()});
document.addEventListener('keydown',function(e){if(!cm.classList.contains('open'))return;if(e.key==='Escape'){e.stopPropagation();close();return}
if(e.key==='Tab'){var el=[].filter.call(dlg.querySelectorAll(foc),function(x){return x.offsetParent!==null});if(!el.length)return;var a=el[0],b=el[el.length-1];if(e.shiftKey&&(document.activeElement===a||document.activeElement===dlg)){e.preventDefault();b.focus()}else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}}},true);
document.addEventListener('click',function(e){var a=e.target.closest('a[href="#contact"],a[href="#book"]');if(a){e.preventDefault();open()}});
function err(id,eid,msg){var i=document.getElementById(id),m=document.getElementById(eid);m.textContent=msg||'';if(msg)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid');return !msg}
f.addEventListener('submit',function(e){e.preventDefault();
 var n=f.name.value.trim(),em=f.email.value.trim(),s=f.service.value;
 var v1=err('cmn','cmne',n.length<2?'Please enter your name.':''),v2=err('cme','cmee',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)?'':'Please enter a valid email address.'),v3=err('cms','cmse',s?'':'Please choose a service.');
 if(!(v1&&v2&&v3)){var bad=f.querySelector('[aria-invalid="true"]');if(bad)bad.focus();return}
 if(f.website.value)return;
 btn.disabled=true;btn.querySelector('span').textContent='Sending…';
 var data={name:n,email:em,phone:f.phone.value.trim(),service:s,message:f.message.value.trim()};
 var send=ENDPOINT?fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(function(r){if(!r.ok)throw 0}):new Promise(function(r){setTimeout(r,900)});
 send.then(function(){mark();f.hidden=true;document.getElementById('cmt').textContent='Thank you, '+n.split(' ')[0]+'!';ok.hidden=false;dlg.scrollTop=0;f.reset()}).catch(function(){btn.disabled=false;btn.querySelector('span').textContent='Send message';err('cme','cmee','Something went wrong. Please try again.')});
});
['cmn','cme','cms'].forEach(function(id){var el=document.getElementById(id);el.addEventListener('input',function(){if(el.getAttribute('aria-invalid'))err(id,id+'e'.replace('cms'+'e','cmse'),'')});el.addEventListener('change',function(){if(el.getAttribute('aria-invalid'))err(id,id==='cms'?'cmse':id+'e','')})});
setTimeout(function(){if(seen())return;var busy=document.getElementById('shss').classList.contains('open')||document.getElementById('shmm').classList.contains('open');if(busy){setTimeout(function(){if(!seen()&&!document.getElementById('shss').classList.contains('open'))open()},5000)}else open()},5000);
})();
