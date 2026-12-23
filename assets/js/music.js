const music = document.querySelector("#backgroundMusic");
const musicButton = document.querySelector("#musicButton");
const musicState = document.querySelector("#musicState");
const musicToast = document.querySelector("#musicToast");
let toastTimer;
function showMusicMessage(message){musicToast.textContent=message;musicToast.classList.add("is-visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>musicToast.classList.remove("is-visible"),2200)}
function updateMusicButton(){const playing=!music.paused;musicButton.classList.toggle("is-playing",playing);musicButton.setAttribute("aria-pressed",String(playing));musicButton.setAttribute("aria-label",playing?"Pausar música":"Reproducir música");musicState.textContent=playing?"Ⅱ":"♫"}
async function toggleMusic(){if(music.paused){try{await music.play();showMusicMessage("La música está sonando ♡")}catch{showMusicMessage("No se pudo iniciar la música. Inténtalo nuevamente.")}}else{music.pause();showMusicMessage("Música en pausa")}}
musicButton.addEventListener("click",toggleMusic);
music.addEventListener("play",updateMusicButton);
music.addEventListener("pause",updateMusicButton);
