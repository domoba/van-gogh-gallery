const art = document.getElementById('art');
if (art) {
  const box = art.parentElement;
  box.addEventListener('mousemove', (e) => {
    const r = box.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    art.style.transformOrigin = x + '% ' + y + '%';
    art.style.transform = 'scale(2)';
  });
  box.addEventListener('mouseleave', () => { art.style.transform = 'scale(1)'; });
}
