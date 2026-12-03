const linesScript = document.getElementById('vanta-lines-script');
linesScript.addEventListener('load', () => {
  if (!window.THREE || !window.VANTA?.GLOBE || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const background = document.getElementById('lines-background');
  try {
    const effect = window.VANTA.GLOBE({
      el: background,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      color: 0x829fd9,
      backgroundColor: 0xffffff,
      backgroundAlpha: 0,
    });
    // Vanta 0.5.24 puts the sphere and its accents in a separate group.
    if (effect?.cont2) effect.cont2.visible = false;
  } catch {
    background.replaceChildren();
  }
}, { once: true });

const slides = document.querySelectorAll('.slides img');
const showcase = document.querySelector('.showcase');
let index = 0;
let timer;

function showSlide(position) {
  index = position % slides.length;
  slides.forEach((slide, slideIndex) => {
    const active = slideIndex === index;
    slide.classList.toggle('active', active);
    slide.setAttribute('aria-hidden', String(!active));
  });
}

function scheduleSlides() {
  clearInterval(timer);
  if (document.hidden || showcase.matches(':hover')) return;
  timer = setInterval(() => showSlide(index + 1), 2000);
}

showcase.addEventListener('mouseenter', scheduleSlides);
showcase.addEventListener('mouseleave', scheduleSlides);
document.addEventListener('visibilitychange', scheduleSlides);
showSlide(0);
scheduleSlides();

const password=document.querySelector('#password'),toggle=document.querySelector('#toggle');toggle.addEventListener('click',()=>{const visible=password.type==='password';password.type=visible?'text':'password';toggle.setAttribute('aria-label',visible?'Hide password':'Show password');toggle.setAttribute('aria-pressed',String(visible));});
const status=document.querySelector('#status');document.querySelector('#login-form').addEventListener('submit',e=>{e.preventDefault();status.textContent='Authentication is not connected yet.'});document.querySelector('#forgot').addEventListener('click',e=>{e.preventDefault();status.textContent='Password recovery requires a backend connection.'});
