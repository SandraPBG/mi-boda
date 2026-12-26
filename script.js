/* CUENTA REGRESIVA */

const fechaObjetivo = new Date("April 24, 2027 17:00:00").getTime();

const intervalo = setInterval(function () {

    const ahora = new Date().getTime();
    const distancia = fechaObjetivo - ahora;

    const dias = Math.floor(
        distancia / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (distancia % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        (distancia % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const segundos = Math.floor(
        (distancia % (1000 * 60)) /
        1000
    );

    const stringDias = String(dias).padStart(3, "0");
    const stringHoras = String(horas).padStart(2, "0");
    const stringMinutos = String(minutos).padStart(2, "0");
    const stringSegundos = String(segundos).padStart(2, "0");

    const contador = document.getElementById("cuenta-regresiva");

    if (contador) {
       
        contador.innerHTML =
            `<span>${stringDias}</span><div class="puntos">:</div>` +
            `<span>${stringHoras}</span><div class="puntos">:</div>` +
            `<span>${stringMinutos}</span><div class="puntos">:</div>` +
            `<span>${stringSegundos}</span>`;
    }

    if (distancia < 0) {
        clearInterval(intervalo);

        if (contador) {
            contador.innerHTML = 
                `<span>000</span><div class="puntos">:</div>` +
                `<span>00</span><div class="puntos">:</div>` +
                `<span>00</span><div class="puntos">:</div>` +
                `<span>00</span>`;
        }
    }

}, 1000);



/* LIGHTBOX - CÓDIGO DE VESTIMENTA */

const fotosVestimenta = [

  "img/ellas.jpg",
  "img/ellos.jpg",
];

let fotoActual = 0;

const abrirVestimenta =
  document.getElementById("abrirVestimenta");

const cerrarVestimenta =
  document.getElementById("cerrarVestimenta");

const lightboxVestimenta =
  document.getElementById("lightboxVestimenta");

const fotoVestimenta =
  document.getElementById("fotoVestimenta");

const fotoAnterior =
  document.getElementById("fotoAnterior");

const fotoSiguiente =
  document.getElementById("fotoSiguiente");

const indicadoresVestimenta =
  document.getElementById("indicadoresVestimenta");

fotosVestimenta.forEach((foto, indice) => {

  const punto =
    document.createElement("div");

  punto.classList.add(
    "lightbox-punto"
  );

  punto.addEventListener("click", () => {
    mostrarFoto(indice);
  });

  indicadoresVestimenta.appendChild(
    punto
  );
});

function mostrarFoto(
  indice,
  direccion = "derecha"
) {

  fotoActual = indice;

  fotoVestimenta.classList.remove(
    "foto-entrada-derecha",
    "foto-entrada-izquierda"
  );

  void fotoVestimenta.offsetWidth;

  fotoVestimenta.src =
    fotosVestimenta[fotoActual];


  if (direccion === "izquierda") {

    fotoVestimenta.classList.add(
      "foto-entrada-derecha"
    );

  } else {

    fotoVestimenta.classList.add(
      "foto-entrada-izquierda"
    );

  }

  const puntos =
    document.querySelectorAll(
      ".lightbox-punto"
    );

  puntos.forEach((punto, i) => {

    punto.classList.toggle(
      "activo",
      i === fotoActual
    );

  });
}

abrirVestimenta.addEventListener(
  "click",
  () => {

    lightboxVestimenta.classList.add(
      "activo"
    );

    mostrarFoto(
      0,
      "derecha"
    );

    document.body.style.overflow =
      "hidden";
  }
);

function cerrarLightbox() {

  lightboxVestimenta.classList.remove(
    "activo"
  );

  document.body.style.overflow =
    "";
}

cerrarVestimenta.addEventListener(
  "click",
  cerrarLightbox
);

fotoAnterior.addEventListener(
  "click",
  () => {

    fotoActual--;

    if (fotoActual < 0) {
      fotoActual =
        fotosVestimenta.length - 1;
    }

    mostrarFoto(
      fotoActual,
      "derecha"
    );
  }
);


fotoSiguiente.addEventListener(
  "click",
  () => {
    fotoActual++;
    if (
      fotoActual >=
      fotosVestimenta.length
    ) {
      fotoActual = 0;
    }
    mostrarFoto(
      fotoActual,
      "izquierda"
    );

  }
);

lightboxVestimenta.addEventListener(
  "click",
  (evento) => {

    if (
      evento.target ===
      lightboxVestimenta
    ) {
      cerrarLightbox();
    }
  }
);

document.addEventListener(
  "keydown",
  (evento) => {

    if (
      !lightboxVestimenta.classList.contains(
        "activo"
      )
    ) {
      return;
    }

    if (
      evento.key === "Escape"
    ) {

      cerrarLightbox();
    }

    if (
      evento.key === "ArrowLeft"
    ) {

      fotoAnterior.click();
    }

    if (
      evento.key === "ArrowRight"
    ) {
      fotoSiguiente.click();
    }
  }
);

let toqueInicialX = 0;

let toqueFinalX = 0;

lightboxVestimenta.addEventListener(
  "touchstart",
  (evento) => {

    toqueInicialX =
      evento.touches[0].clientX;

  },
  {
    passive: true
  }
);

lightboxVestimenta.addEventListener(
  "touchend",
  (evento) => {

    toqueFinalX =
      evento.changedTouches[0].clientX;

    const diferencia =
      toqueInicialX -
      toqueFinalX;

    if (diferencia > 50) {

      fotoSiguiente.click();
    }

    if (diferencia < -50) {

      fotoAnterior.click();
    }
  },
  {
    passive: true
  }
);


/* ABRIR SOBRE Y REPRODUCIR MÚSICA */

const sello = document.getElementById("selloBoton");
const sobre = document.getElementById("sobreContenedor");
const logo = document.querySelector(".logo-seccion");

const musica = document.getElementById("musicaBoda");
const botonMusica = document.getElementById("botonMusica");

let abriendo = false;

// Abrir el sobre y comenzar la música
sello.addEventListener("click", () => {
    if (abriendo) return;
    abriendo = true;

    // Intentar reproducir la canción al tocar el sello
    if (musica) {
        musica.play().catch(error => {
            console.warn("No se pudo iniciar la música automáticamente.", error);
        });
    }

    // Mantener la animación original del sobre
    sobre.classList.add("abrir-solapa");

    setTimeout(() => {
        sobre.classList.add("difuminar");
    }, 3000);

    setTimeout(() => {
        sobre.style.display = "none";

        if (logo) {
            logo.classList.add("animar-logo");
        }
    }, 4000);
});

let posicionScroll = 0;

  function abrirInstrucciones() {
    posicionScroll = window.scrollY;
    const modal = document.getElementById('cajaInstrucciones');
    
    // Saca el modal de cualquier contenedor con animaciones o transformaciones
    // para que se fije exactamente en el centro de la pantalla donde estás mirando
    document.body.appendChild(modal);
    
    modal.showModal();
    window.scrollTo(0, posicionScroll);
  }

  function cerrarInstrucciones() {
    const modal = document.getElementById('cajaInstrucciones');
    modal.close();
    window.scrollTo(0, posicionScroll);
  }


