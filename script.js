/* =========================
   NAVEGACIÓN ENTRE SECCIONES
========================= */
function goToSection(id) {
    document.querySelectorAll('.section').forEach(sec => {
        sec.classList.remove('active');
    });
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
}

/* =========================
   CONTADOR SAN VALENTÍN
========================= */
function updateCountdown(elementId) {
    const now = new Date();
    let target = new Date(now.getFullYear(), 1, 14); // 14 Febrero

    // Si ya pasó San Valentín, usar el del año siguiente
    if (now > target) {
        target = new Date(now.getFullYear() + 1, 1, 14);
    }

    const diff = target - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    const el = document.getElementById(elementId);
    if (el) {
        el.innerHTML = `${days} días ${hours} hs ${minutes} min`;
    }
}

setInterval(() => {
    updateCountdown("countdown");
    updateCountdown("countdownFinal");
}, 1000);

/* =========================
   BOTÓN "NO" ESCAPISTA 😏
========================= */
function moverNo() {
    const btn = document.querySelector('.no');
    if (!btn) return;

    btn.style.left = Math.random() * 220 + "px";
    btn.style.top = Math.random() * 90 + "px";
}

/* =========================
   BOTÓN "SÍ" 💖
========================= */
function aceptar() {
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.bottom = '0px';
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 2000);
    }

    setTimeout(() => {
        goToSection('restaurante');
    }, 1200);
}

/* =========================
   CORAZONES FLOTANDO
========================= */
setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'heart-float';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}, 500);
// Cerditos solo en el final "ella elige"
function lanzarCerditos() {
    for (let i = 0; i < 20; i++) {
        const cerdito = document.createElement('div');
        cerdito.className = 'cerdito';
        cerdito.innerHTML = '🐷';
        cerdito.style.left = Math.random() * window.innerWidth + 'px';
        document.body.appendChild(cerdito);

        setTimeout(() => cerdito.remove(), 9000);
    }
}
function meEncanta() {
    window.open(
        "https://wa.me/5493487638384?text=Me%20encantó%20el%20lugar%20😍💖",
        "_blank"
    );

    // después de unos segundos, sigue la historia
    setTimeout(() => {
        goToSection('final');
    }, 2500);
}

function elegimosJuntos() {
    window.open(
        "https://wa.me/5493487638384?text=Lo%20elegimos%20juntos%20💕",
        "_blank"
    );

    setTimeout(() => {
        goToSection('final-eleccion');
        lanzarCerditos();
    }, 2500);
}

