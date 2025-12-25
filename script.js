// script.js - Lógica completa para la página navideña de Nexus Web

// Elementos del DOM
const messageForm = document.getElementById('messageForm');
const nameInput = document.getElementById('nameInput');
const messageInput = document.getElementById('msgInput');
const messagesWall = document.getElementById('messagesGrid');

// Animación de copos de nieve (nevada bonita)
function createSnow() {
    const snow = document.createElement('div');
    snow.className = 'snow';
    snow.style.left = Math.random() * 100 + 'vw';
    snow.style.animationDuration = (Math.random() * 5 + 5) + 's';
    snow.style.opacity = Math.random() * 0.8 + 0.2;
    snow.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 10000);
}

setInterval(createSnow, 200);