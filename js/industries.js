(function(){var cs=[].slice.call(document.querySelectorAll('.ind-c'));function on(i){cs.forEach(function(c,k){c.classList.toggle('on',k===i)})}
cs.forEach(function(c,i){c.addEventListener('mouseenter',function(){if(matchMedia('(min-width:901px)').matches)on(i)});c.addEventListener('focus',function(){on(i)});c.addEventListener('click',function(){on(i)})})})();
