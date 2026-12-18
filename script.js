
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

// Música
musicBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        musicBtn.textContent = "♫ Pausar nuestra canción";
    } else {
        music.pause();
        musicBtn.textContent = "♫ Reproducir nuestra canción";
    }
});

// Contador desde el inicio de la relación
const startDate = new Date(2026, 1, 17, 0, 0, 0);

function updateCounter() {
    const now = new Date();
    let difference = Math.max(0, now - startDate);

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor(difference / 3600000) % 24;
    const minutes = Math.floor(difference / 60000) % 60;
    const seconds = Math.floor(difference / 1000) % 60;

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCounter();
setInterval(updateCounter, 1000);

// Abrir carta
const envelope = document.getElementById("envelope");



// Abrir caja de regalo
const giftBox = document.getElementById("giftBox");
const letterSection = document.getElementById("letterSection");
const giftReveal = document.getElementById("giftReveal");

giftBox.addEventListener("click", () => {

    // Abrir la tapa
    letterSection.classList.add("opened");

    // Desplazar la vista hacia el regalo revelado
    setTimeout(() => {
        giftReveal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 650);

});


// Galería ampliable
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

document.querySelectorAll(".photo img").forEach(img => {
    img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightbox.classList.add("active");
    });
});

document.getElementById("closeLightbox").addEventListener("click", () => {
    lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.classList.remove("active");
    }
});

// Corazones flotantes
const hearts = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent = "♥";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 18) + "px";
    heart.style.animationDuration = (6 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => heart.remove(), 11000);
}

setInterval(createHeart, 900);
