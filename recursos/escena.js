'use strict';
const escena = document.querySelector('a-scene');
const marcador = document.querySelector('[mindar-image-target]');
const etiqueta = document.querySelector('#etiqueta');
const datos = {
  habitat: 'Módulo habitable · La esclusa conserva la presión mientras la tripulación entra y sale.',
  rover: 'Rover · Las cámaras del mástil ayudan a elegir una ruta entre las rocas.',
  energia: 'Paneles solares · Las células convierten la luz en electricidad para la base.'
};
function avisar(estado) {
  if (window.parent !== window && location.origin !== 'null') window.parent.postMessage(estado, location.origin);
}
function mostrar(texto) {
  etiqueta.textContent = texto;
  etiqueta.hidden = false;
}
let detectado=false;
// MindAR gestiona la cámara y el anclaje. Aquí solo cambia la información.
escena.addEventListener('arReady', () => avisar('lista'));
escena.addEventListener('arError', () => avisar('error'));
marcador.addEventListener('targetFound', () => {
  detectado=true;
  avisar('encontrado');
  mostrar('Toca el módulo, el rover o los paneles.');
});
marcador.addEventListener('targetLost', () => {
  detectado=false;
  etiqueta.hidden=true;
  resaltar(null);
  avisar('lista');
});

alPulsarPieza(nombre => {
  if (!detectado) return;
  mostrar(datos[nombre]);
  resaltar(nombre);
});

if (!window.AFRAME || !AFRAME.components['mindar-image']) {
  mostrar('No se han cargado las bibliotecas 3D. Comprueba tu conexión.');
  avisar('error');
}
