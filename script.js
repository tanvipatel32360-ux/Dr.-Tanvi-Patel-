const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
// Loading screen
addEventListener('load',()=>$('#loader').classList.add('done'));
setTimeout(()=>$('#loader').classList.add('done'),2500);
// Theme toggle (remembers choice)
const setTheme=t=>{document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
let saved;try{saved=localStorage.getItem('theme')}catch(e){}
setTheme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('#theme').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
// Mobile menu
$('#burger').onclick=()=>$('#burger').setAttribute('aria-expanded',$('#menu').classList.toggle('open'));
$('#menu').onclick=()=>$('#menu').classList.remove('open');
// Typing animation: edit the phrases here
const words=['Physiotherapist','Assistant Professor','Preventive and community health','Research guide'];
let w=0,c=0,d=1;
(function type(){c+=d;$('#typed').textContent=words[w].slice(0,c);let t=d>0?80:35;
if(c===words[w].length){d=-1;t=1500}else if(c===0){d=1;w=(w+1)%words.length}setTimeout(type,t)})();
// Scroll progress and active menu link
function onScroll(){const h=document.documentElement;$('#progress').style.width=h.scrollTop/(h.scrollHeight-innerHeight)*100+'%';
let cur='home';$$('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<150)cur=s.id});
$$('#menu a').forEach(a=>a.classList.toggle('active',a.hash==='#'+cur))}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// Reveal sections, fill bars, run counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('seen');io.unobserve(e.target);
e.target.querySelectorAll('[data-count]').forEach(n=>{const end=+n.dataset.count;let i=0;const step=()=>{n.textContent=Math.min(++i,end);if(i<end)setTimeout(step,120)};step()})}),{threshold:.05});
$$('section').forEach(s=>io.observe(s));
// Ripple
$$('.btn').forEach(b=>b.addEventListener('click',e=>{const r=document.createElement('span'),x=b.getBoundingClientRect();r.className='ripple';r.style.left=e.clientX-x.left+'px';r.style.top=e.clientY-x.top+'px';b.append(r);setTimeout(()=>r.remove(),600)}));
// Lightbox
$$('.gallery img').forEach(i=>i.onclick=()=>{$('dialog img').src=i.src;$('dialog img').alt=i.alt;$('dialog').showModal()});
$('dialog').onclick=()=>$('dialog').close();
// Contact form opens the visitor's email app (GitHub Pages has no server)
$('#form').onsubmit=e=>{e.preventDefault();const f=e.target;location.href='mailto:drtanvipatel269@gmail.com?subject='+encodeURIComponent('Website enquiry from '+f.name.value)+'&body='+encodeURIComponent(f.message.value+'\n\nReply to: '+f.email.value)};
