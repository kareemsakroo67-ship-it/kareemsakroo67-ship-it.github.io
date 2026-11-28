(function(){var d=document.documentElement,it=document.getElementById("intro");if(!it||!d.classList.contains("intro"))return;var done=false;function end(){if(done)return;done=true;it.classList.add("out");setTimeout(function(){d.classList.remove("intro");it.style.display="none"},550)}it.addEventListener("click",end);document.addEventListener("keydown",function(e){if(e.key==="Escape"||e.key==="Enter"||e.key===" ")end()});setTimeout(end,3000)})();
(function(){"use strict";
var d=document.documentElement,$=function(s){return document.querySelector(s)};
function setLang(l){d.lang=l;d.dir=l==="ar"?"rtl":"ltr";}
var l=/^\/ar(\/|$)/.test(location.pathname)?"ar":"en";setLang(l);
$("#lb").addEventListener("click",function(){location.href=(d.lang==="ar"?"/":"/ar/")+location.search+location.hash});
$("#bg").addEventListener("click",function(e){var o=$("#lk").classList.toggle("on");e.currentTarget.setAttribute("aria-expanded",o)});
$("#lk").addEventListener("click",function(e){if(e.target.tagName==="A"){$("#lk").classList.remove("on");$("#bg").setAttribute("aria-expanded","false")}});

var fm=$("#fm");if(fm){fm.addEventListener("submit",function(e){e.preventDefault();var ar=d.lang==="ar",res=$("#res"),sb=$("#sb");
var f={nm:$("#nm"),em:$("#em"),ms:$("#ms")},ok=true,first=null;
function chk(el,eid,good,m){var bad=!good;el.setAttribute("aria-invalid",bad);$(eid).textContent=bad?m:"";if(bad){ok=false;if(!first)first=el}}
chk(f.nm,"#e1",f.nm.value.trim().length>=2,ar?"اكتب اسمك":"Please enter your name");
chk(f.em,"#e2",/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.em.value.trim()),ar?"اكتب بريد إلكتروني صحيح":"Please enter a valid email");
chk(f.ms,"#e3",f.ms.value.trim().length>=10,ar?"الرسالة قصيرة (10 حروف على الأقل)":"Message is too short (10+ characters)");
res.className="res";res.textContent="";if(!ok){first.focus();return}
sb.disabled=true;res.textContent=ar?"جاري الإرسال...":"Sending...";
fetch(fm.action,{method:"POST",headers:{"Accept":"application/json"},body:new FormData(fm)}).then(function(r){return r.json()}).then(function(j){
 if(j&&j.success){res.className="res ok";res.textContent=ar?"وصلتني رسالتك. هرد عليك قريب.":"Message sent. I will get back to you soon.";fm.reset()}
 else throw new Error("x")}).catch(function(){res.className="res bad";res.textContent=ar?"حصلت مشكلة. جرّب واتساب أو الإيميل اللي فوق.":"Something went wrong. Please use WhatsApp or the email above."}).then(function(){sb.disabled=false})})}
var nav=$("#top"),pg=$("#pg i"),tk=false;
function onS(){var y=scrollY,h=d.scrollHeight-innerHeight;nav.classList.toggle("sc",y>30);pg.style.width=(h>0?y/h*100:0)+"%";tk=false}
addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});onS();
var rs=[].slice.call(document.querySelectorAll(".rv"));
if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches||/static/.test(location.search)){rs.forEach(function(r){r.classList.add("on")})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("on");io.unobserve(en.target)}})},{threshold:.1});rs.forEach(function(r){io.observe(r)})}
})();
