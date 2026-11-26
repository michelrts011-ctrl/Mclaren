function selecionarCarro(cor, linkVideo) {
    const circulo = document.querySelector(".circulo");
    const iframe = document.getElementById("video-principal");

    circulo.style.background = cor;

    iframe.style.opacity = 0;

    setTimeout(() => {
        iframe.src = linkVideo + "?autoplay=1&mute=1";
        iframe.style.opacity = 1;
    }, 200);
}