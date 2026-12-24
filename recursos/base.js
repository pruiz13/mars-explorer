'use strict';

// Las dos escenas comparten esta maqueta. X e Y recorren la foto y Z sale del papel.
// La escala de #base convierte 1000 unidades en el ancho de la fotografía.
const base = document.getElementById('base');
const marfil = '#f2e7d2', metal = '#82909a', oscuro = '#28333f', negro = '#19212c';
const naranja = '#ed6130', cristal = '#3a8399', oro = '#e2a543';

// Las piezas fijas se describen con las mismas etiquetas que en la PEC1.
base.innerHTML = `
  <a-entity id="terreno">
    <a-box position="0 0 -23" width="930" height="532" depth="22" color="#843b2d"></a-box>
    <a-box position="0 0 -7" width="934" height="536" depth="14" color="#cc704a"></a-box>
    <a-box position="-214 60 1" width="306" height="178" depth="2" color="#9b4b35"></a-box>
    <a-box position="213 148 1" width="298" height="111" depth="2" color="#9b4b35"></a-box>
    <a-box position="150 -132 1" width="213" height="122" depth="2" color="#98462f"></a-box>
  </a-entity>

  <a-entity data-ficha="habitat">
    <!-- Cuerpo, esclusa y puerta -->
    <a-cylinder position="-215 60 101" rotation="0 0 90" radius="84" height="252" segments-radial="20" color="${marfil}"></a-cylinder>
    <a-cylinder position="-82 60 101" rotation="0 0 90" radius="64" height="18" segments-radial="20" color="${oscuro}"></a-cylinder>
    <a-cylinder position="-69 60 101" rotation="0 0 90" radius="53" height="12" segments-radial="20" color="${marfil}"></a-cylinder>
    <a-box position="-60 60 86" width="9" height="58" depth="79" color="${naranja}"></a-box>
    <a-box position="-54 60 88" width="5" height="45" depth="68" color="${oscuro}"></a-box>
    <a-cylinder position="-49 60 102" rotation="0 0 90" radius="14" height="5" segments-radial="12" color="${cristal}"></a-cylinder>
    <!-- Techo y antena -->
    <a-box position="-216 60 186" width="106" height="38" depth="9" color="${metal}"></a-box>
    <a-box position="-216 60 192" width="87" height="27" depth="4" color="${marfil}"></a-box>
    <a-cylinder position="-309 60 213" rotation="90 0 0" radius="4" height="64" segments-radial="12" color="${oscuro}"></a-cylinder>
    <a-cylinder position="-309 60 245" rotation="90 0 0" radius="8" height="10" segments-radial="12" color="${naranja}"></a-cylinder>
    <a-box position="-122 60 187" width="19" height="32" depth="12" color="${naranja}"></a-box>
  </a-entity>

  <a-entity data-ficha="rover">
    <!-- Chasis, instrumentos, mástil y cámaras -->
    <a-box position="150 -132 73" width="202" height="99" depth="38" color="${oro}"></a-box>
    <a-box position="150 -132 94" width="213" height="110" depth="10" color="${marfil}"></a-box>
    <a-box position="115 -132 104" width="72" height="76" depth="11" color="${metal}"></a-box>
    <a-box position="115 -132 112" width="65" height="58" depth="7" color="${oscuro}"></a-box>
    <a-box position="232 -132 108" width="32" height="86" depth="18" color="${naranja}"></a-box>
    <a-cylinder position="178 -132 146" rotation="90 0 0" radius="9" height="98" segments-radial="12" color="${marfil}"></a-cylinder>
    <a-box position="179 -132 193" width="63" height="29" depth="30" color="${marfil}"></a-box>
    <a-box position="179 -149 193" width="57" height="9" depth="24" color="${oscuro}"></a-box>
    <a-cylinder position="67 -132 129" rotation="90 0 0" radius="4" height="64" segments-radial="12" color="${oscuro}"></a-cylinder>
    <a-cylinder position="67 -132 162" rotation="90 0 0" radius="20" height="6" segments-radial="12" color="${marfil}"></a-cylinder>
    <a-box position="268 -132 71" width="38" height="17" depth="14" color="${metal}"></a-box>
    <a-cylinder position="289 -132 54" rotation="90 0 0" radius="10" height="45" segments-radial="12" color="${oscuro}"></a-cylinder>
  </a-entity>
  <a-entity data-ficha="energia"></a-entity>
`;

// Dos ayudas para repetir primitivas dentro de su grupo.
function caja(grupo, x, y, z, ancho, fondo, alto, color) {
  grupo.insertAdjacentHTML('beforeend', `<a-box position="${x} ${y} ${z}"
    width="${ancho}" height="${fondo}" depth="${alto}" color="${color}"></a-box>`);
}

function cilindro(grupo, x, y, z, radio, largo, rotacion, color, lados = 12) {
  grupo.insertAdjacentHTML('beforeend', `<a-cylinder position="${x} ${y} ${z}"
    radius="${radio}" height="${largo}" rotation="${rotacion}"
    segments-radial="${lados}" color="${color}"></a-cylinder>`);
}

const terreno = base.querySelector('#terreno');
const modulo = base.querySelector('[data-ficha="habitat"]');
const rover = base.querySelector('[data-ficha="rover"]');
const energia = base.querySelector('[data-ficha="energia"]');

// Cada roca tiene una base y una parte superior más clara.
const rocas = [[-395,198,28],[-357,204,13],[-412,-84,14],[-375,-195,24],
  [-325,-213,10],[-71,190,20],[-42,205,11],[22,-24,14],[391,8,19],[410,-17,9],
  [351,-206,29],[388,-217,14],[34,172,8],[-172,-138,15],[-204,-155,7]];
for (const [x, y, radio] of rocas) {
  cilindro(terreno, x, y, 0, radio, radio*1.1, '90 0 0', '#a45139', 6);
  cilindro(terreno, x-2, y, radio*.58, radio*.66, radio*.34, '90 0 0', '#c16744', 6);
}
for (let i = 0; i < 8; i++) {
  for (const y of [-198, -66]) caja(terreno, -120+i*19, y, 0, 9, 23, 2, '#ac593a');
}

// Apoyos, anillos, escalones y ventanillas del hábitat.
for (const x of [-316, -114]) {
  caja(modulo, x, 60, 25, 24, 124, 50, oscuro);
  caja(modulo, x, 60, 7, 44, 154, 10, metal);
}
for (const x of [-337, -93]) {
  cilindro(modulo, x, 60, 101, 87, 16, '0 0 90', metal, 20);
  cilindro(modulo, x, 60, 101, 88, 7, '0 0 90', naranja, 20);
}
for (let i = 0; i < 4; i++) caja(modulo, -45+i*16, 60, 23-i*6, 16, 68, 46-i*12, metal);
for (const x of [-280, -215, -150]) {
  caja(modulo, x, -21, 112, 47, 10, 38, oscuro);
  caja(modulo, x, -27, 112, 37, 4, 27, cristal);
  caja(modulo, x, -30, 120, 31, 2, 3, '#9be5ed');
}

// Tres ejes con una rueda a cada lado.
for (const x of [70, 150, 230]) {
  cilindro(rover, x, -132, 32, 8, 140, '0 0 0', metal);
  for (const lado of [-1, 1]) {
    const y = -132 + lado*68;
    cilindro(rover, x, y, 32, 32, 27, '0 0 0', negro, 16);
    cilindro(rover, x, y+lado*14, 32, 21, 4, '0 0 0', metal);
    cilindro(rover, x, y+lado*18, 32, 11, 5, '0 0 0', oro);
  }
  caja(rover, x, -132, 48, 13, 22, 32, oscuro);
}
for (const x of [163, 194]) cilindro(rover, x, -156, 193, 9, 8, '0 0 0', cristal);

// Las nueve células heredan la inclinación de su panel.
for (const x of [133, 293]) {
  caja(energia, x, 149, 7, 81, 66, 12, oscuro);
  cilindro(energia, x, 149, 53, 10, 90, '90 0 0', metal);
  const panel = document.createElement('a-entity');
  panel.setAttribute('position', x + ' 149 102');
  panel.setAttribute('rotation', '23 0 0');
  energia.appendChild(panel);
  caja(panel, 0, 0, 0, 154, 158, 10, marfil);
  for (let fila = -1; fila <= 1; fila++) {
    for (let columna = -1; columna <= 1; columna++) {
      const color = (fila + columna) % 2 === 0 ? '#25518a' : '#32649c';
      caja(panel, 48*columna, 49*fila, 6, 45, 46, 3, color);
    }
  }
  caja(panel, 0, 0, 8, 143, 3, 2, '#78bbd1');
}

// El raycaster solo tiene en cuenta las piezas de los tres grupos informativos.
const grupos = base.querySelectorAll('[data-ficha]');
function alPulsarPieza(accion) {
  grupos.forEach(grupo => {
    grupo.querySelectorAll('a-box, a-cylinder').forEach(pieza => pieza.classList.add('interactivo'));
    grupo.addEventListener('click', () => accion(grupo.dataset.ficha));
  });
}

function resaltar(nombre) {
  grupos.forEach(grupo => {
    const brillo = grupo.dataset.ficha === nombre ? '#642c0d' : '#000000';
    grupo.querySelectorAll('.interactivo').forEach(pieza => {
      pieza.setAttribute('material', 'emissive', brillo);
    });
  });
}
