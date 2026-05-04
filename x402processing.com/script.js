const steps=[...document.querySelectorAll('.step')], title=document.querySelector('#stage-title'), txt=document.querySelector('#stage-text'), img=document.querySelector('#stage-img'), bar=document.querySelector('#bar');
const palettes=['stage-request','stage-quote','stage-proof','stage-settlement'];
function activate(s){
  const idx=Number(s.dataset.i||0);
  steps.forEach(x=>x.classList.toggle('active',x===s));
  if(title) title.textContent=s.dataset.title||'';
  if(txt) txt.textContent=s.dataset.text||'';
  if(img) img.src=s.dataset.img||img.src;
  if(bar) bar.style.width=((idx+1)*25)+'%';
  document.body.classList.remove(...palettes);
  document.body.classList.add(palettes[idx]||palettes[0]);
}
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting) activate(e.target);}),{rootMargin:'-45% 0px -45% 0px',threshold:0.01});
steps.forEach(s=>obs.observe(s));
if(steps[0]) activate(steps[0]);
