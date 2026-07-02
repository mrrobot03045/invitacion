document.addEventListener('DOMContentLoaded', () => {

    // Referencias a elementos del DOM
    const btnOpen = document.getElementById('open-invitation-btn');
    const welcomeScreen = document.getElementById('welcome-screen');
    const body = document.body;
    const bgMusic = document.getElementById('bg-music');

    // Evento de clic en la tarjeta de invitación
    btnOpen.addEventListener('click', () => {

        // 1. Animación de salida de la pantalla inicial
        welcomeScreen.classList.add('fade-out-up');

        // 2. Después de 1 segundo (lo que dura la transición css), ocultamos el div y permitimos scroll
        setTimeout(() => {
            welcomeScreen.style.display = 'none';
            body.classList.remove('overflow-hidden'); // Permite hacer scroll vertical
            body.classList.add('overflow-x-hidden');  // Previene scroll lateral indeseado
        }, 1000);

        // 3. Reproducir música (Volumen al 50% para que sea suave)
        bgMusic.volume = 0.5;
        // El catch maneja posibles bloqueos del navegador
        bgMusic.play().catch(error => {
            console.warn("Autoplay bloqueado. El usuario deberá interactuar con el reproductor más adelante.");
        });

        // 4. Efecto de partículas (Confeti dorado elegante)
        const duration = 2000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 3,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#D4AF37', '#F9E596', '#ffffff'] // Tonos dorados y blanco
            });
            confetti({
                particleCount: 3,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#D4AF37', '#F9E596', '#ffffff']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    });

    // Dentro del evento DOMContentLoaded, debajo de lo que ya teníamos:

    const audio = document.getElementById('bg-music');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const progressBar = document.getElementById('progress-bar');

    // Control de Play/Pause
    playPauseBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        } else {
            audio.pause();
            playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        }
    });

    // Sincronizar barra de progreso
    audio.addEventListener('timeupdate', () => {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressBar.style.width = `${progress}%`;
    });

    // Asegúrate de que esto esté dentro del DOMContentLoaded
    const btnAvanzar = document.getElementById('btn-avanzar');

    // Cuando el usuario haga clic en "Conocer más" o avanzar
    btnAvanzar.addEventListener('click', () => {
        // Activamos el scroll permitido
        document.body.style.overflowY = 'auto';
        // Permitimos que el contenedor haga scroll
        document.getElementById('app-container').style.overflowY = 'scroll';

        const seccion = document.getElementById('historia');
        seccion.scrollIntoView({ behavior: 'smooth' });
    });

    // Función para el contador
function actualizarCuentaRegresiva() {
    const fechaEvento = new Date("August 8, 2026 00:00:00").getTime();
    const ahora = new Date().getTime();
    const diferencia = fechaEvento - ahora;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = dias.toString().padStart(2, '0');
    document.getElementById("hours").innerText = horas.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutos.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = segundos.toString().padStart(2, '0');
}

// Ejecutar cada segundo
setInterval(actualizarCuentaRegresiva, 1000);
actualizarCuentaRegresiva();

// Disparar confeti al llegar a esta sección (usando Intersection Observer)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        }
    });
});
observer.observe(document.getElementById('cuenta-regresiva'));

});

const modal = document.getElementById('modal');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const form = document.getElementById('form-confirmacion');

// Abrir/Cerrar Modal
openModalBtn.addEventListener('click', () => modal.classList.replace('hidden', 'flex'));
closeModalBtn.addEventListener('click', () => modal.classList.replace('flex', 'hidden'));

// Lógica de WhatsApp
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const cantidad = document.getElementById('cantidad').value;
    const mensaje = document.getElementById('mensaje').value;

    const textoWhatsApp = `Hola, confirmo mi asistencia a los 70 años.%0A%0A*Nombre:* ${nombre}%0A*Cantidad:* ${cantidad}%0A*Mensaje:* ${mensaje}`;
    
    // Cambia el número por el tuyo (formato internacional sin el +)
    window.open(`https://wa.me/51923481905?text=${textoWhatsApp}`, '_blank');
});

