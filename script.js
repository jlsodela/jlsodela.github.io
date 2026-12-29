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
