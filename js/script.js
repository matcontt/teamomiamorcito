// ═══════════════════════════════════════════════════════════════════
// PÁGINA ROMÁNTICA VICTORIANA - MARÍA EMILIA ♥
// JavaScript con Sistema de Fechas Corregido
// ═══════════════════════════════════════════════════════════════════

/* ============================================ */
/* CONFIGURACIÓN DE FECHAS - ZONA HORARIA UTC */
/* ============================================ */

const FECHAS = {
    peticion: new Date(Date.UTC(2026, 1, 12, 0, 0, 0)),      // 12 de febrero 2026
    viernes13: new Date(Date.UTC(2026, 1, 13, 0, 0, 0)),     // 13 de febrero 2026
    sanvalentin: new Date(Date.UTC(2026, 1, 14, 0, 0, 0)),   // 14 de febrero 2026
    aniversario: new Date(Date.UTC(2026, 1, 14, 0, 0, 0))    // 14 de febrero 2026 (mismo día)
};


/* ============================================ */
/* VARIABLES GLOBALES */
/* ============================================ */

let musicaReproduciendo = false;
let seccionActual = null;
let audioViernes13 = null;

/* ============================================ */
/* INICIALIZACIÓN */
/* ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    console.log('🌹 Página cargada - Sistema iniciado');
    console.log('📅 Fechas configuradas:', {
        peticion: FECHAS.peticion.toLocaleDateString('es-ES'),
        viernes13: FECHAS.viernes13.toLocaleDateString('es-ES'),
        sanvalentin: FECHAS.sanvalentin.toLocaleDateString('es-ES'),
        aniversario: FECHAS.aniversario.toLocaleDateString('es-ES')
    });
    
    // Inicializar audio
    audioViernes13 = document.getElementById('backgroundMusicViernes13');
    
    // Verificar sección a mostrar
    verificarFechaYMostrarSeccion();
    
    // Crear efectos visuales
    crearParticulas();
    
    // Inicializar navegación
    inicializarNavegacion();
    
    // Actualizar cada minuto
    setInterval(verificarFechaYMostrarSeccion, 60000);
    
    console.log('✅ Sistema inicializado correctamente');
});

/* ============================================ */
/* VERIFICAR FECHA Y MOSTRAR SECCIÓN */
/* ============================================ */

function verificarFechaYMostrarSeccion() {
    const ahora = new Date();
    
    console.log('⏰ Verificando fecha actual:', ahora.toLocaleString('es-ES'));
    
    // Ocultar todas las secciones primero
    ocultarTodasLasSecciones();
    
    // Detener música
    detenerMusicaFondo();
    
    // Determinar qué mostrar según la fecha
    if (ahora >= FECHAS.sanvalentin) {
        // 14 de febrero o después: mostrar San Valentín por defecto
        console.log('📅 Fecha: 14 Feb o posterior - Todas las secciones disponibles');
        mostrarSeccion('sanvalentin');
        mostrarNavegacion();
    } else if (ahora >= FECHAS.viernes13) {
        // 13 de febrero: mostrar Viernes 13
        console.log('📅 Fecha: 13 Feb - Mostrando Viernes 13');
        mostrarSeccion('viernes13');
        mostrarNavegacion();
        inicializarMusicaViernes13();
    } else if (ahora >= FECHAS.peticion) {
        // 12 de febrero: mostrar Petición
        console.log('📅 Fecha: 12 Feb - Mostrando Petición');
        mostrarSeccion('peticion');
        mostrarNavegacion();
    } else {
        // Antes del 12: mostrar pantalla de espera
        console.log('📅 Fecha: Antes del 12 Feb - Mostrando pantalla de espera');
        mostrarPantallaEspera();
    }
}

/* ============================================ */
/* FUNCIONES DE MOSTRAR/OCULTAR */
/* ============================================ */

function ocultarTodasLasSecciones() {
    const secciones = [
        'seccion-peticion',
        'seccion-viernes13',
        'seccion-sanvalentin',
        'seccion-aniversario',
        'pantalla-espera'
    ];
    
    secciones.forEach(id => {
        const elemento = document.getElementById(id);
        if (elemento) {
            elemento.classList.add('oculta');
        }
    });
}

function mostrarSeccion(nombreSeccion) {
    const id = `seccion-${nombreSeccion}`;
    const elemento = document.getElementById(id);
    
    if (elemento) {
        elemento.classList.remove('oculta');
        seccionActual = nombreSeccion;
        
        console.log(`✨ Mostrando sección: ${nombreSeccion}`);
        
        // Inicializar animaciones específicas según la sección
        setTimeout(() => {
            if (nombreSeccion === 'sanvalentin') {
                crearPetalosCayendo();
            } else if (nombreSeccion === 'aniversario') {
                crearConfeti();
            } else if (nombreSeccion === 'viernes13') {
                inicializarMusicaViernes13();
            }
        }, 500);
    }
}

function mostrarPantallaEspera() {
    const elemento = document.getElementById('pantalla-espera');
    if (elemento) {
        elemento.classList.remove('oculta');
        inicializarContador();
    }
    
    // Ocultar navegación
    const nav = document.getElementById('navegacion');
    if (nav) {
        nav.classList.add('oculta');
    }
    
    console.log('⏳ Mostrando pantalla de espera');
}

function mostrarNavegacion() {
    const nav = document.getElementById('navegacion');
    if (nav) {
        nav.classList.remove('oculta');
    }
}

/* ============================================ */
/* CONTADOR DE TIEMPO */
/* ============================================ */

function inicializarContador() {
    const contadorElement = document.getElementById('contador');
    
    if (!contadorElement) return;
    
    function actualizarContador() {
        const ahora = new Date();
        const diferencia = FECHAS.peticion - ahora;
        
        if (diferencia <= 0) {
            contadorElement.textContent = '¡Es hora! ♥';
            verificarFechaYMostrarSeccion();
            return;
        }
        
        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);
        
        contadorElement.textContent = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
    }
    
    actualizarContador();
    const intervalo = setInterval(actualizarContador, 1000);
    
    // Limpiar intervalo cuando ya no sea necesario
    setTimeout(() => {
        clearInterval(intervalo);
    }, FECHAS.peticion - new Date());
}

/* ============================================ */
/* MÚSICA DE FONDO - SOLO VIERNES 13 */
/* ============================================ */

function inicializarMusicaViernes13() {
    const botonMusica = document.getElementById('musicToggle');
    const iconoMusica = document.getElementById('musicIcon');
    
    if (!audioViernes13 || !botonMusica) {
        console.log('⚠️ Audio o botón no encontrado');
        return;
    }
    
    // Mostrar botón de música
    botonMusica.classList.remove('oculta');
    
    // Configurar evento del botón
    botonMusica.onclick = function() {
        if (musicaReproduciendo) {
            audioViernes13.pause();
            iconoMusica.textContent = '🔇';
            musicaReproduciendo = false;
            console.log('🔇 Música pausada');
        } else {
            audioViernes13.play().then(() => {
                iconoMusica.textContent = '🎵';
                musicaReproduciendo = true;
                console.log('🎵 Música reproduciendo');
            }).catch(e => {
                console.log('⚠️ Error al reproducir música:', e);
            });
        }
    };
    
    // Intentar auto-reproducir (algunos navegadores lo bloquean)
    setTimeout(() => {
        audioViernes13.play().then(() => {
            musicaReproduciendo = true;
            iconoMusica.textContent = '🎵';
            console.log('🎵 Música iniciada automáticamente');
        }).catch(e => {
            console.log('ℹ️ Auto-reproducción bloqueada. Click en el botón para activar música.');
        });
    }, 1000);
}

function detenerMusicaFondo() {
    const botonMusica = document.getElementById('musicToggle');
    const iconoMusica = document.getElementById('musicIcon');
    
    if (audioViernes13) {
        audioViernes13.pause();
        audioViernes13.currentTime = 0;
        musicaReproduciendo = false;
    }
    
    if (botonMusica) {
        botonMusica.classList.add('oculta');
    }
    
    if (iconoMusica) {
        iconoMusica.textContent = '🎵';
    }
}

/* ============================================ */
/* PARTÍCULAS DE FONDO */
/* ============================================ */

function crearParticulas() {
    const contenedor = document.getElementById('particulas');
    if (!contenedor) return;
    
    // Limpiar partículas anteriores
    contenedor.innerHTML = '';
    
    for (let i = 0; i < 40; i++) {
        const particula = document.createElement('div');
        particula.style.position = 'absolute';
        particula.style.width = Math.random() * 4 + 2 + 'px';
        particula.style.height = particula.style.width;
        particula.style.background = 'rgba(212, 175, 55, 0.4)';
        particula.style.borderRadius = '50%';
        particula.style.left = Math.random() * 100 + '%';
        particula.style.top = Math.random() * 100 + '%';
        particula.style.animation = `flotar ${Math.random() * 15 + 10}s infinite ease-in-out`;
        particula.style.animationDelay = Math.random() * 5 + 's';
        particula.style.opacity = Math.random() * 0.6 + 0.2;
        particula.style.boxShadow = '0 0 10px rgba(212, 175, 55, 0.5)';
        
        contenedor.appendChild(particula);
    }
    
    console.log('✨ Partículas de fondo creadas');
}

/* ============================================ */
/* PÉTALOS CAYENDO (SAN VALENTÍN) */
/* ============================================ */

function crearPetalosCayendo() {
    const contenedor = document.getElementById('petalos-container');
    if (!contenedor || contenedor.children.length > 0) return;
    
    for (let i = 0; i < 50; i++) {
        const petalo = document.createElement('div');
        petalo.textContent = '🌸';
        petalo.style.position = 'absolute';
        petalo.style.left = Math.random() * 100 + '%';
        petalo.style.top = -60 + 'px';
        petalo.style.fontSize = Math.random() * 25 + 20 + 'px';
        petalo.style.opacity = Math.random() * 0.8 + 0.2;
        petalo.style.animation = `caerPetalo ${Math.random() * 12 + 10}s infinite linear`;
        petalo.style.animationDelay = Math.random() * 6 + 's';
        petalo.style.filter = 'drop-shadow(0 0 8px rgba(255, 192, 203, 0.6))';
        
        contenedor.appendChild(petalo);
    }
    
    console.log('🌸 Pétalos creados');
}

// Agregar animación CSS dinámicamente
const stylePetalos = document.createElement('style');
stylePetalos.textContent = `
    @keyframes caerPetalo {
        0% {
            top: -60px;
            transform: rotate(0deg);
        }
        100% {
            top: 110%;
            transform: rotate(${Math.random() * 720 - 360}deg) translateX(${Math.random() * 100 - 50}px);
        }
    }
`;
document.head.appendChild(stylePetalos);

/* ============================================ */
/* CONFETI (ANIVERSARIO) */
/* ============================================ */

function crearConfeti() {
    const contenedor = document.getElementById('confeti');
    if (!contenedor || contenedor.children.length > 0) return;
    
    const colores = ['#ff1744', '#ffd700', '#4caf50', '#2196f3', '#9c27b0', '#ff9800'];
    
    for (let i = 0; i < 80; i++) {
        const confeti = document.createElement('div');
        confeti.style.position = 'absolute';
        confeti.style.width = Math.random() * 12 + 6 + 'px';
        confeti.style.height = Math.random() * 12 + 6 + 'px';
        confeti.style.background = colores[Math.floor(Math.random() * colores.length)];
        confeti.style.left = Math.random() * 100 + '%';
        confeti.style.top = -30 + 'px';
        confeti.style.opacity = Math.random() * 0.9 + 0.3;
        confeti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confeti.style.animation = `caerConfeti ${Math.random() * 6 + 6}s infinite linear`;
        confeti.style.animationDelay = Math.random() * 4 + 's';
        confeti.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.3)';
        
        contenedor.appendChild(confeti);
    }
    
    console.log('🎉 Confeti creado');
}

// Agregar animación de confeti
const styleConfeti = document.createElement('style');
styleConfeti.textContent = `
    @keyframes caerConfeti {
        0% {
            top: -30px;
            transform: rotate(0deg);
        }
        100% {
            top: 110%;
            transform: rotate(${Math.random() * 1080 - 540}deg);
        }
    }
`;
document.head.appendChild(styleConfeti);

/* ============================================ */
/* NAVEGACIÓN ENTRE SECCIONES */
/* ============================================ */

function inicializarNavegacion() {
    const botones = document.querySelectorAll('.nav-btn');
    
    botones.forEach(boton => {
        boton.addEventListener('click', function() {
            const seccion = this.getAttribute('data-seccion');
            navegarASeccion(seccion);
        });
    });
    
    console.log('🧭 Navegación inicializada');
}

function navegarASeccion(nombreSeccion) {
    const ahora = new Date();
    
    // Verificar si la sección está disponible
    let disponible = false;
    
    if (nombreSeccion === 'peticion' && ahora >= FECHAS.peticion) {
        disponible = true;
    } else if (nombreSeccion === 'viernes13' && ahora >= FECHAS.viernes13) {
        disponible = true;
    } else if (nombreSeccion === 'sanvalentin' && ahora >= FECHAS.sanvalentin) {
        disponible = true;
    } else if (nombreSeccion === 'aniversario' && ahora >= FECHAS.aniversario) {
        disponible = true;
    }
    
    if (disponible) {
        ocultarTodasLasSecciones();
        detenerMusicaFondo(); // Detener música al cambiar de sección
        mostrarSeccion(nombreSeccion);
        
        // Actualizar botón activo
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('activo');
        });
        const botonActivo = document.querySelector(`[data-seccion="${nombreSeccion}"]`);
        if (botonActivo) {
            botonActivo.classList.add('activo');
        }
        
        // Scroll suave al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        console.log(`🎯 Navegado a: ${nombreSeccion}`);
    } else {
        mostrarAlerta('Esta sección aún no está disponible. ¡Ten paciencia! ♥');
    }
}

/* ============================================ */
/* RESPUESTA A LA PETICIÓN */
/* ============================================ */

function respuestaSi() {
    console.log('💖 ¡Dijo que SÍ!');
    
    // Crear efecto de fuegos artificiales
    crearFuegosArtificiales();
    
    // Reproducir sonido si está disponible
    const audioClick = new Audio('assets/sounds/click.mp3');
    audioClick.play().catch(e => console.log('Sonido no disponible'));
    
    // Mostrar mensaje especial
    const mensajeDiv = document.createElement('div');
    mensajeDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #ff1744, #f50057);
        color: white;
        padding: 60px 80px;
        border-radius: 30px;
        font-size: 2.8rem;
        font-family: 'Cinzel Decorative', serif;
        text-align: center;
        box-shadow: 0 25px 70px rgba(0, 0, 0, 0.6);
        z-index: 10000;
        animation: aparecer 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        border: 5px solid #d4af37;
    `;
    mensajeDiv.innerHTML = `
        <h2 style="margin: 0; font-size: 3.5rem; text-shadow: 3px 3px 6px rgba(0,0,0,0.4);">
            ¡Me haces el hombre más feliz! ♥
        </h2>
        <p style="margin-top: 30px; font-size: 2rem; font-family: 'Playfair Display', serif; font-style: italic;">
            ¡Serás mi Valentín más especial!
        </p>
        <div style="margin-top: 40px; font-size: 5rem; animation: latirCorazon 1s infinite;">
            💕 💖 💗 💕
        </div>
    `;
    
    document.body.appendChild(mensajeDiv);
    
    // Remover mensaje después de 6 segundos
    setTimeout(() => {
        mensajeDiv.style.animation = 'desaparecer 0.6s ease-out forwards';
        setTimeout(() => mensajeDiv.remove(), 600);
    }, 6000);
}

// Agregar animaciones CSS para el mensaje
const styleAparicion = document.createElement('style');
styleAparicion.textContent = `
    @keyframes aparecer {
        from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.3) rotate(-10deg);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
        }
    }
    @keyframes desaparecer {
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.3) rotate(10deg);
        }
    }
`;
document.head.appendChild(styleAparicion);

/* ============================================ */
/* MOVER BOTÓN "NO" */
/* ============================================ */

function moverBotonNo(boton) {
    const maxX = window.innerWidth - boton.offsetWidth - 100;
    const maxY = window.innerHeight - boton.offsetHeight - 100;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    boton.style.position = 'fixed';
    boton.style.left = randomX + 'px';
    boton.style.top = randomY + 'px';
    boton.style.transition = 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    boton.style.zIndex = '9999';
    
    // Cambiar el texto del botón gradualmente
    const textos = [
        'No',
        '¿Segura? 🤔',
        '¿De verdad no?',
        'Piénsalo bien...',
        'Dale que sí ♥',
        '¡Vamos! 💕',
        'Sabes que quieres',
        'Di que síiii',
        'Por favor 🥺',
        'Te amo ♥'
    ];
    
    const indiceAleatorio = Math.floor(Math.random() * textos.length);
    boton.textContent = textos[indiceAleatorio];
    
    // Efecto de escala
    boton.style.transform = 'scale(0.9)';
    setTimeout(() => {
        boton.style.transform = 'scale(1)';
    }, 100);
}

/* ============================================ */
/* FUEGOS ARTIFICIALES */
/* ============================================ */

function crearFuegosArtificiales() {
    const contenedor = document.createElement('div');
    contenedor.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;
    document.body.appendChild(contenedor);
    
    // Crear múltiples explosiones
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            crearExplosion(contenedor);
        }, i * 100);
    }
    
    // Remover contenedor después de las explosiones
    setTimeout(() => contenedor.remove(), 7000);
}

function crearExplosion(contenedor) {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.7);
    
    const colores = ['#ff1744', '#ffd700', '#00e676', '#00b0ff', '#d500f9', '#ff6d00'];
    const color = colores[Math.floor(Math.random() * colores.length)];
    
    // Crear múltiples partículas por explosión
    for (let i = 0; i < 40; i++) {
        const particula = document.createElement('div');
        particula.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 10px;
            height: 10px;
            background: ${color};
            border-radius: 50%;
            box-shadow: 0 0 15px ${color};
        `;
        
        const angle = (Math.PI * 2 * i) / 40;
        const velocity = Math.random() * 200 + 80;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        contenedor.appendChild(particula);
        
        // Animar partícula
        let posX = x;
        let posY = y;
        let frame = 0;
        const gravity = 2;
        
        const animar = () => {
            frame++;
            posX += vx / 30;
            posY += vy / 30 + frame * gravity / 30;
            
            particula.style.left = posX + 'px';
            particula.style.top = posY + 'px';
            particula.style.opacity = 1 - (frame / 80);
            particula.style.transform = `scale(${1 - frame / 80})`;
            
            if (frame < 80 && particula.parentNode) {
                requestAnimationFrame(animar);
            } else {
                particula.remove();
            }
        };
        
        animar();
    }
}

/* ============================================ */
/* ALERTA PERSONALIZADA */
/* ============================================ */

function mostrarAlerta(mensaje) {
    const alertaDiv = document.createElement('div');
    alertaDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #fff8e1, #ffecb3);
        color: #654321;
        padding: 40px 60px;
        border-radius: 20px;
        font-size: 1.8rem;
        font-family: 'Playfair Display', serif;
        text-align: center;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        z-index: 10000;
        border: 4px solid #8b4513;
        animation: aparecer 0.4s ease-out;
    `;
    alertaDiv.innerHTML = `
        <p style="margin: 0; font-style: italic;">${mensaje}</p>
        <button onclick="this.parentElement.remove()" style="
            margin-top: 25px;
            padding: 12px 30px;
            background: linear-gradient(145deg, #8b4513, #654321);
            color: #f5e6d3;
            border: 2px solid #d4af37;
            border-radius: 30px;
            cursor: pointer;
            font-size: 1.2rem;
            font-family: 'Cormorant Garamond', serif;
        ">Entendido</button>
    `;
    
    document.body.appendChild(alertaDiv);
    
    setTimeout(() => {
        alertaDiv.style.animation = 'desaparecer 0.4s ease-out forwards';
        setTimeout(() => alertaDiv.remove(), 400);
    }, 4000);
}

/* ============================================ */
/* FUNCIONES DE UTILIDAD */
/* ============================================ */

// Prevenir clic derecho en las imágenes
document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
        return false;
    }
});

// Log inicial
console.log('═══════════════════════════════════════════════');
console.log('💕 Página Romántica para María Emilia');
console.log('    Creada con amor por Mateo');
console.log('═══════════════════════════════════════════════');
console.log('✅ JavaScript cargado correctamente');

console.log('📅 Fechas configuradas:', FECHAS);

