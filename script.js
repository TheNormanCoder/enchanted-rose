const sparkles = document.getElementById('sparkles');
const petals = document.getElementById('petals');
for (let i = 0; i < 45; i++) {
  const star = document.createElement('span');
  star.className = 'sparkle';
  star.style.left = `${35 + Math.random() * 30}%`;
  star.style.top = `${18 + Math.random() * 62}%`;
  star.style.setProperty('--size', `${1 + Math.random() * 2.5}px`);
  star.style.setProperty('--duration', `${3 + Math.random() * 6}s`);
  star.style.setProperty('--delay', `${-Math.random() * 8}s`);
  sparkles.appendChild(star);
}
function createPetal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const petal = document.createElement('span');
  petal.className = 'petal';
  petals.appendChild(petal);
  petal.addEventListener('animationend', () => petal.remove(), { once: true });
  setTimeout(() => petal.remove(), 13000);
}
setTimeout(createPetal, 4000);
setInterval(createPetal, 14000);
