'use strict';

// Cada ficha conserva su contenido aunque no se cargue el visor 3D.
const puestos = document.querySelector('.puestos');
const fichas = puestos.querySelectorAll('article');
const opciones = document.querySelectorAll('[data-ver]');
const reto = document.getElementById('reto');
const nombrePieza = document.getElementById('nombrePieza');
const funcionPieza = document.getElementById('funcionPieza');
const vistaEstrecha = window.matchMedia('(max-width: 850px)');

const situaciones = {
  habitat: 'Vuelve el rover con una muestra cubierta de polvo. ¿Dónde la dejarías antes de entrar? La esclusa permite aislarla del espacio donde vive la tripulación.',
  rover: 'Una roca bloquea la ruta a Santa Cruz. Puedes enviar el rover a fotografiar un desvío y comprobar su pendiente.',
  energia: 'Una tormenta reduce la producción de los paneles. Una opción sería aplazar la recarga del rover para mantener el aire y la temperatura del hábitat.'
};

const explicacion = {
  habitat: 'Fíjate en la puerta circular. La esclusa aísla la entrada para que la tripulación pueda salir sin perder el aire del módulo.',
  rover: 'Las cámaras elevadas ayudan a elegir la ruta entre las rocas. Las seis ruedas reparten el peso del vehículo sobre el terreno.',
  energia: 'Las dos placas inclinadas alimentan la base durante el día. Parte de la electricidad se almacena para cuando se pone el Sol.'
};

function seleccionar(ficha) {
  fichas.forEach(articulo => {
    const seleccionada = articulo === ficha;
    articulo.classList.toggle('activo', seleccionada);
    articulo.querySelector('button').setAttribute('aria-pressed', seleccionada);
  });

  // En móvil, el reto se lee dentro de la ficha seleccionada.
  reto.textContent = situaciones[ficha.id];
  if (vistaEstrecha.matches) {
    ficha.append(reto);
  } else {
    puestos.after(reto);
  }

  opciones.forEach(boton => {
    boton.setAttribute('aria-pressed', boton.dataset.ver === ficha.id);
  });

  nombrePieza.textContent = ficha.querySelector('h3').textContent;
  funcionPieza.textContent = explicacion[ficha.id];
  resaltar(ficha.id);
}

opciones.forEach(boton => {
  boton.addEventListener('click', () => {
    const ficha = document.getElementById(boton.dataset.ver);
    seleccionar(ficha);
  });
});

vistaEstrecha.addEventListener('change', () => {
  seleccionar(puestos.querySelector('article.activo'));
});

fichas.forEach(ficha => {
  ficha.querySelector('button').addEventListener('click', () => {
    seleccionar(ficha);
    if (vistaEstrecha.matches) ficha.scrollIntoView({block: 'nearest'});
  });
});

seleccionar(fichas[0]);

// La escena se carga únicamente tras una acción explícita.
const visor = document.getElementById('visor');
const activar = document.getElementById('activar');
const estado = document.getElementById('estado');

const mensajes = {
  lista: 'Enfoca la fotografía completa de Santa Cruz.',
  encontrado: 'Marcador detectado. Toca una pieza de la base.',
  error: 'No se pudo iniciar la escena. Revisa la conexión y la cámara, cierra la experiencia y vuelve a intentarlo.'
};

function cerrar() {
  visor.removeAttribute('src');
  visor.hidden = true;
  if (vista3d.hasLoaded) vista3d.play();
  activar.setAttribute('aria-expanded', 'false');
  activar.textContent = 'Iniciar realidad aumentada';
  estado.textContent = 'Experiencia cerrada.';
}

activar.addEventListener('click', () => {
  if (!visor.hidden) return cerrar();

  if (location.protocol === 'file:' || !window.isSecureContext) {
    estado.textContent = 'Para usar la cámara, abre la web desde localhost o mediante HTTPS. La maqueta de La expedición funciona sin cámara.';
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    estado.textContent = 'Este navegador no ofrece acceso a una cámara. Prueba en otro dispositivo.';
    return;
  }

  estado.textContent = 'Preparando la escena… Si no se abre, comprueba la conexión y los permisos de cámara.';
  if (vista3d.hasLoaded) vista3d.pause();
  visor.hidden = false;
  activar.setAttribute('aria-expanded', 'true');
  activar.textContent = 'Cerrar experiencia';
  visor.src = visor.dataset.src;
  activar.scrollIntoView({block: 'start'});
});

// Solo aceptamos avisos de nuestro visor mientras está abierto.
window.addEventListener('message', evento => {
  if (visor.hidden || evento.source !== visor.contentWindow || evento.origin !== location.origin) {
    return;
  }

  if (Object.hasOwn(mensajes, evento.data)) {
    estado.textContent = mensajes[evento.data];
  }
});

window.addEventListener('pagehide', () => {
  if (!visor.hidden) cerrar();
});
