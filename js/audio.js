// se guarda en una variable el elemento audio usando su id
const audio = document.getElementById("audioMercado");

// funcion que reproduce el audio cuando se pulsa el boton
function reproducirAudio() {
    audio.play();
}

// funcion que pausa el audio cuando se pulsa el boton
function pausarAudio() {
    audio.pause();
}
