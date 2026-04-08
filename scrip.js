const marquee = document.getElementById("marquee");

const pauseBtn = document.getElementById("pauseBtn");

const playBtn = document.getElementById("playBtn");
 
let animacionActiva = false;
 
/* Iniciar animación */

function iniciarAnimacion() {

    marquee.style.animation = "scroll 12s linear infinite";

    animacionActiva = true;

}
 
/* Pausar */

pauseBtn.addEventListener("click", () => {

    marquee.style.animationPlayState = "paused";

});
 
/* Reproducir */

playBtn.addEventListener("click", () => {

    marquee.style.animationPlayState = "running";

});
 
/* Iniciar automáticamente */

iniciarAnimacion();
 