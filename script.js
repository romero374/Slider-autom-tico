const slides = document.querySelector('.slides');
const imgs = document.querySelectorAll('.slides img');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
let idx = 0, total = imgs.length;
let intervalo = setInterval(avanzar, 3000);

function avanzar(){ idx = (idx+1)%total; actualizar(); }
function retroceder(){ idx = (idx-1+total)%total; actualizar(); }
function actualizar(){ slides.style.transform = `translateX(-${idx*600}px)`; }

next.addEventListener('click', ()=>{ clearInterval(intervalo); avanzar(); intervalo = setInterval(avanzar,3000); });
prev.addEventListener('click', ()=>{ clearInterval(intervalo); retroceder(); intervalo = setInterval(avanzar,3000); });
window.addEventListener('resize', actualizar);
