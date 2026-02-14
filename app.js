// Array de emojis de flores
const flowers = ['🌸', '🌺', '🌷', '🌹', '💐', '🌼', '🌻', '🏵️'];

// Contenedores
const flowersContainer = document.getElementById('flowersContainer');
const sparklesContainer = document.getElementById('sparkles');

// Función para crear una flor
function createFlower() {
    const flower = document.createElement('div');
    flower.className = 'flower cherry';
    flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];

    // Posición aleatoria horizontal
    flower.style.left = Math.random() * 100 + '%';

    // Duración aleatoria de la animación
    const duration = 8 + Math.random() * 4;
    flower.style.animationDuration = duration + 's';

    // Delay aleatorio
    flower.style.animationDelay = Math.random() * 2 + 's';

    flowersContainer.appendChild(flower);

    // Remover la flor después de la animación
    setTimeout(() => {
        flower.remove();
    }, (duration + 2) * 1000);
}

// Función para crear brillos
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';

    // Posición aleatoria
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';

    // Duración aleatoria
    const duration = 1 + Math.random() * 2;
    sparkle.style.animationDuration = duration + 's';

    sparklesContainer.appendChild(sparkle);

    // Remover el brillo después de la animación
    setTimeout(() => {
        sparkle.remove();
    }, duration * 1000);
}

// Generar flores continuamente
setInterval(createFlower, 800);

// Generar brillos continuamente
setInterval(createSparkle, 300);

// Crear algunas flores iniciales
for (let i = 0; i < 10; i++) {
    setTimeout(createFlower, i * 300);
}

// Crear algunos brillos iniciales
for (let i = 0; i < 20; i++) {
    setTimeout(createSparkle, i * 100);
}

// Efecto de partículas al hacer click
document.addEventListener('click', (e) => {
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = e.clientX + (Math.random() - 0.5) * 50 + 'px';
        sparkle.style.top = e.clientY + (Math.random() - 0.5) * 50 + 'px';
        sparkle.style.position = 'fixed';
        sparklesContainer.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 2000);
    }
});