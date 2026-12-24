'use strict';

// Giramos la base. La cámara mantiene su orientación y ajusta la distancia.
const maqueta = document.getElementById('maqueta');
const vista3d = maqueta.querySelector('a-scene');
const giro = document.getElementById('giro');
const inclinacion = document.getElementById('inclinacion');
const camara = document.getElementById('camara');
let rumbo = 25;
let elevacion = 37;

function orientar(angulo, altura) {
  rumbo = angulo;
  elevacion = Math.max(19, Math.min(69, altura));
  giro.setAttribute('rotation', '0 0 ' + -rumbo);
  inclinacion.setAttribute('rotation', (elevacion - 90) + ' 0 0');
  // Al mirar desde arriba se ve más terreno. Alejamos un poco la cámara.
  const distancia = 4.5 + Math.max(0, elevacion - 37) * 0.045;
  camara.setAttribute('position', '0 0 ' + distancia);
}

document.getElementById('izquierda').onclick = () => orientar(rumbo - 30, elevacion);
document.getElementById('derecha').onclick = () => orientar(rumbo + 30, elevacion);
document.getElementById('reiniciar').onclick = () => orientar(25, 37);

maqueta.addEventListener('keydown', evento => {
  if (evento.key === 'ArrowLeft') orientar(rumbo - 15, elevacion);
  else if (evento.key === 'ArrowRight') orientar(rumbo + 15, elevacion);
  else if (evento.key === 'Home') orientar(25, 37);
  else return;
  evento.preventDefault();
});

// Un toque selecciona. Un desplazamiento de más de seis píxeles gira la base.
let inicio = null;
let arrastrando = false;
maqueta.addEventListener('pointerdown', evento => {
  if (!evento.isPrimary || evento.button !== 0) return;
  evento.target.setPointerCapture(evento.pointerId);
  inicio = {x: evento.clientX, y: evento.clientY, rumbo, elevacion};
  arrastrando = false;
});
maqueta.addEventListener('pointermove', evento => {
  if (!inicio || !evento.isPrimary) return;
  const dx = evento.clientX - inicio.x;
  const dy = evento.clientY - inicio.y;
  if (Math.abs(dx) > 6 || Math.abs(dy) > 6) arrastrando = true;
  if (arrastrando) {
    const nuevoRumbo = inicio.rumbo - dx * 210 / maqueta.clientWidth;
    const nuevaElevacion = inicio.elevacion + dy * 0.22;
    orientar(nuevoRumbo, nuevaElevacion);
  }
});
maqueta.addEventListener('pointerup', () => { inicio = null; });
maqueta.addEventListener('pointercancel', () => { inicio = null; });

alPulsarPieza(nombre => {
  if (!arrastrando) seleccionar(document.getElementById(nombre));
});

if (!window.AFRAME) document.getElementById('aviso3d').hidden = false;
