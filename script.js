const $ = s => document.querySelector(s);
const box = $('#player'), stage = $('#stage');

document.querySelectorAll('[data-image]').forEach(b => b.addEventListener('click', () => {
  const i = new Image();
  i.src = `assets/img/${b.dataset.image}-large.webp`;
  i.alt = b.querySelector('img').alt;
  i.classList.toggle('tall', 'tall' in b.dataset);
  $('#playerTitle').textContent = b.dataset.title;
  stage.replaceChildren(i);
  box.showModal();
  box.scrollTop = 0;
}));
document.querySelectorAll('[data-video]').forEach(b => b.addEventListener('click', () => {
  const v = document.createElement('video');
  Object.assign(v, { src: `assets/video/${b.dataset.video}.mp4`, controls: true, playsInline: true, poster: b.querySelector('img').src });
  $('#playerTitle').textContent = b.dataset.title;
  stage.replaceChildren(v);
  box.showModal();
  v.play().catch(() => {});
}));
$('#close').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target === box) box.close(); });
box.addEventListener('close', () => { stage.querySelector('video')?.pause(); stage.replaceChildren(); });
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('jlsodela@gmail.com'); $('#copied').textContent = 'Email address copied.'; }
  catch { $('#copied').textContent = 'Copy did not work. The address is jlsodela@gmail.com'; }
});

// Career map: four paths drawn into the current roles.
const map=document.querySelector('.map'),svg=map.querySelector('svg'),lanes=[...map.querySelectorAll('.lane')],now=map.querySelector('.now');
function draw(){const s=svg.getBoundingClientRect(),n=now.getBoundingClientRect(),v=innerWidth<=900;svg.setAttribute('viewBox',`0 0 ${s.width} ${s.height}`);
svg.innerHTML=lanes.map((l,i)=>{const r=l.getBoundingClientRect();if(v){const x=s.width*(i+.5)/4,c=s.width/2;return `<path pathLength="1" d="M${x} 4C${x} ${s.height*.6} ${c} ${s.height*.4} ${c} ${s.height}"/>`}
const y=r.top+r.height/2-s.top,e=n.top+n.height/2-s.top+(i-1.5)*14;return `<path pathLength="1" d="M4 ${y}C${s.width*.55} ${y} ${s.width*.45} ${e} ${s.width} ${e}"/>`}).join('')}
draw();document.fonts.ready.then(draw);addEventListener('resize',draw);
lanes.forEach((l,i)=>{const on=()=>{svg.classList.add('pick');svg.children[i].classList.add('on')},off=()=>{svg.classList.remove('pick');[...svg.children].forEach(p=>p.classList.remove('on'))};l.addEventListener('mouseenter',on);l.addEventListener('mouseleave',off)});
new IntersectionObserver(([e])=>e.isIntersecting&&map.classList.add('seen'),{threshold:.3}).observe(now);
