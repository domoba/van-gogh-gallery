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
document.querySelectorAll('.timeline li').forEach(li => {
  li.addEventListener('click', () => li.classList.toggle('open'));
});

const quizBox = document.getElementById('quiz');
if (quizBox) {
  const questions = [
    { q: 'In which country was Vincent van Gogh born?', a: ['France', 'The Netherlands', 'Belgium'], c: 1 },
    { q: 'In which year did he paint The Starry Night?', a: ['1889', '1853', '1901'], c: 0 },
    { q: 'Which brother wrote many letters with him?', a: ['Theo', 'Paul', 'Jan'], c: 0 }
  ];
  let i = 0, score = 0;
  function show() {
    if (i >= questions.length) {
      quizBox.innerHTML = '<h3>Your score: ' + score + ' / ' + questions.length + '</h3><button onclick="location.reload()">Try again</button>';
      return;
    }
    const item = questions[i];
    quizBox.innerHTML = '<h3>' + item.q + '</h3>';
    item.a.forEach((text, idx) => {
      const b = document.createElement('button');
      b.textContent = text;
      b.onclick = () => { if (idx === item.c) score++; i++; show(); };
      quizBox.appendChild(b);
    });
  }
  show();
}
