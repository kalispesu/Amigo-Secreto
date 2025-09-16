// Array para almacenar los nombres (máximo 100)
let amigos = [];
const MAXIMO_AMIGOS = 100;

// Actualizar el contador de amigos
function actualizarContador() {
    const contador = document.getElementById('contador');
    contador.textContent = `${amigos.length}/${MAXIMO_AMIGOS} amigos agregados`;
    
    // Cambiar color si se acerca al límite
    if (amigos.length >= MAXIMO_AMIGOS * 0.8) {
        contador.style.color = '#ff6b6b';
    } else {
        contador.style.color = '#4e54c8';
    }
}

function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    
    if (nombre === '') {
        alert('Por favor, escribe un nombre');
        return;
    }
    
    if (amigos.includes(nombre)) {
        alert('Este nombre ya ha sido agregado');
        return;
    }
    
    if (amigos.length >= MAXIMO_AMIGOS) {
        alert(`No se pueden agregar más de ${MAXIMO_AMIGOS} amigos`);
        return;
    }
    
    amigos.push(nombre);
    input.value = '';
    actualizarListaAmigos();
    actualizarContador();
}

function actualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    
    if (amigos.length === 0) {
        lista.innerHTML = '<li class="empty-message">No hay amigos agregados todavía</li>';
        return;
    }
    
    lista.innerHTML = '';
    amigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.textContent = amigo;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = '&times;';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.setAttribute('aria-label', `Eliminar a ${amigo}`);
        deleteBtn.onclick = () => eliminarAmigo(index);
        
        li.appendChild(deleteBtn);
        lista.appendChild(li);
    });
}

function eliminarAmigo(index) {
    amigos.splice(index, 1);
    actualizarListaAmigos();
    actualizarContador();
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Necesitas agregar al menos 2 amigos para realizar el sorteo');
        return;
    }
    
    // Algoritmo de Fisher-Yates para mezclar el array
    const mezclados = [...amigos];
    for (let i = mezclados.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mezclados[i], mezclados[j]] = [mezclados[j], mezclados[i]];
    }
    
    // Asegurar que nadie se sortee a sí mismo
    for (let i = 0; i < amigos.length; i++) {
        if (mezclados[i] === amigos[i]) {
            // Intercambiar con el siguiente (o con el primero si es el último)
            const nextIndex = (i + 1) % mezclados.length;
            [mezclados[i], mezclados[nextIndex]] = [mezclados[nextIndex], mezclados[i]];
        }
    }
    
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
    
    // Crear efecto de confeti
    crearConfeti();
    
    // Mostrar resultados con un pequeño retraso para mejor experiencia
    setTimeout(() => {
        for (let i = 0; i < amigos.length; i++) {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${amigos[i]}</strong> le regala a <strong>${mezclados[i]}</strong>`;
            li.style.animationDelay = `${i * 0.2}s`;
            resultado.appendChild(li);
        }
    }, 500);
}

function crearConfeti() {
    const confettiCount = 100;
    const colors = ['#4e54c8', '#8f94fb', '#ff6b6b', '#28a745', '#ffc107'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = (5 + Math.random() * 10) + 'px';
        confetti.style.height = (5 + Math.random() * 10) + 'px';
        confetti.style.animationDuration = (2 + Math.random() * 3) + 's';
        confetti.style.animationDelay = (Math.random() * 2) + 's';
        
        document.body.appendChild(confetti);
        
        // Eliminar el confeti después de la animación
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Permitir agregar amigos con la tecla Enter
document.getElementById('amigo').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        agregarAmigo();
    }
});

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    actualizarListaAmigos();
    actualizarContador();
});