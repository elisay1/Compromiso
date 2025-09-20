/**
 * Romantic Website JavaScript
 * Aplicando principios SOLID y programación orientada a objetos
 * Para Sayda & Eli - Amor Eterno
 */

// Principio Single Responsibility: Cada clase tiene una responsabilidad específica

/**
 * Clase para manejar la configuración de la relación
 */
class RelationshipConfig {
    constructor() {
        // Fecha de inicio de la relación (12 de Marzo, 2021)
        this.startDate = new Date('2021-03-12T00:00:00');
        this.coupleNames = {
            girlfriend: 'Sayda Paz Campos',
            boyfriend: 'Eli Sayes Castañeda Lopez'
        };
        this.profession = 'lady barber';
    }

    getStartDate() {
        return this.startDate;
    }

    getNames() {
        return this.coupleNames;
    }

    getProfession() {
        return this.profession;
    }
}

/**
 * Clase para calcular tiempo transcurrido en tiempo real
 */
class TimeCalculator {
    constructor(startDate) {
        this.startDate = startDate;
        this.currentTime = new Date();
    }

    updateCurrentTime() {
        this.currentTime = new Date();
    }

    getTimeDifference() {
        this.updateCurrentTime();
        const diff = this.currentTime - this.startDate;
        
        const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
        const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24 * 30.44));
        const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30.44)) / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        return { years, months, days, hours, minutes, seconds };
    }

    getTotalDays() {
        this.updateCurrentTime();
        const diff = this.currentTime - this.startDate;
        return Math.floor(diff / (1000 * 60 * 60 * 24));
    }

    getTotalMonths() {
        this.updateCurrentTime();
        const diff = this.currentTime - this.startDate;
        return Math.floor(diff / (1000 * 60 * 60 * 24 * 30.44));
    }
}

/**
 * Clase para manejar fechas especiales y aniversarios
 */
class SpecialDatesManager {
    constructor(startDate) {
        this.startDate = startDate;
        this.currentDate = new Date();
    }

    isAnniversaryMonth() {
        this.currentDate = new Date();
        return this.currentDate.getDate() === this.startDate.getDate() && 
               this.currentDate.getDate() === 12;
    }

    isAnniversaryDay() {
        this.currentDate = new Date();
        return this.currentDate.getDate() === this.startDate.getDate() && 
               this.currentDate.getMonth() !== this.startDate.getMonth();
    }

    isRelationshipAnniversary() {
        this.currentDate = new Date();
        return this.currentDate.getDate() === this.startDate.getDate() && 
               this.currentDate.getMonth() === this.startDate.getMonth();
    }

    isValentinesDay() {
        this.currentDate = new Date();
        return this.currentDate.getMonth() === 1 && this.currentDate.getDate() === 14;
    }

    isChristmas() {
        this.currentDate = new Date();
        return this.currentDate.getMonth() === 11 && this.currentDate.getDate() === 25;
    }

    isNewYear() {
        this.currentDate = new Date();
        return this.currentDate.getMonth() === 0 && this.currentDate.getDate() === 1;
    }

    getSpecialMessage() {
        if (this.isRelationshipAnniversary()) {
            const years = new Date().getFullYear() - this.startDate.getFullYear();
            return `¡Feliz ${years}° aniversario de nuestro amor, mi princesa Sayda! 🎉💕`;
        }
        
        if (this.isAnniversaryMonth()) {
            return `¡Feliz aniversario mensual de amor! Cada mes contigo es un regalo 💝`;
        }
        
        if (this.isValentinesDay()) {
            return `¡Feliz Día de San Valentín! Aunque todos los días son especiales contigo ❤️`;
        }
        
        if (this.isChristmas()) {
            return `¡Feliz Navidad mi amor! El mejor regalo eres tú 🎄💕`;
        }
        
        if (this.isNewYear()) {
            return `¡Feliz Año Nuevo! Empezando un nuevo año lleno de amor juntos 🎊💖`;
        }

        return this.getRandomLoveMessage();
    }

    getRandomLoveMessage() {
        const messages = [
            "Cada día contigo es un día perfecto, mi princesa Sayda 💕",
            "Tu sonrisa ilumina todos mis días como lady barber exitosa ✨",
            "Eres la razón por la que cada amanecer es hermoso 🌅",
            "Mi corazón late más fuerte cada vez que pienso en ti 💓",
            "Contigo he encontrado mi hogar, mi paz, mi todo 🏠💕",
            "Eres mi sueño hecho realidad, mi amor eterno 🌟",
            "Tu amor es el motor que impulsa todos mis días 💖",
            "Sayda, eres la melodía más bella de mi vida 🎵💕"
        ];
        
        return messages[Math.floor(Math.random() * messages.length)];
    }

    shouldShowAnniversaryNotification() {
        return this.isAnniversaryMonth() || this.isRelationshipAnniversary() || 
               this.isValentinesDay() || this.isChristmas() || this.isNewYear();
    }
}

/**
 * Clase para manejar animaciones de corazones
 */
class HeartAnimationManager {
    constructor() {
        this.heartsContainer = null;
        this.heartColors = [
            '#ff6b8b', '#ff8fab', '#ffb6c1', '#ff69b4', '#ff1493',
            '#ff66cc', '#ff99dd', '#ff77aa', '#ff3388', '#ff5599'
        ];
        this.init();
    }

    init() {
        this.createHeartsContainer();
        this.generateFloatingHearts();
    }

    createHeartsContainer() {
        this.heartsContainer = document.getElementById('heartsContainer');
        if (!this.heartsContainer) {
            this.heartsContainer = document.createElement('div');
            this.heartsContainer.id = 'heartsContainer';
            this.heartsContainer.classList.add('hearts-background');
            document.body.appendChild(this.heartsContainer);
        }
    }

    generateFloatingHearts(count = 100) {
        for (let i = 0; i < count; i++) {
            const heart = this.createHeart();
            this.heartsContainer.appendChild(heart);
            
            // Eliminar corazón después de la animación
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 15000);
        }
    }

    createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart-particle');
        heart.innerHTML = '❤';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = Math.random() * 100 + 'vh';
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.opacity = Math.random() * 0.7 + 0.1;
        heart.style.color = this.getRandomHeartColor();
        return heart;
    }

    getRandomHeartColor() {
        return this.heartColors[Math.floor(Math.random() * this.heartColors.length)];
    }

    createHeartsExplosion(container, count = 50) {
        for (let i = 0; i < count; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart-particle');
            heart.innerHTML = '❤';
            heart.style.position = 'absolute';
            heart.style.fontSize = Math.random() * 25 + 15 + 'px';
            heart.style.color = this.getRandomHeartColor();
            heart.style.opacity = '0.9';
            heart.style.zIndex = '1001';
            heart.style.animation = `float 4s linear ${Math.random() * 1}s forwards`;
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            
            container.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 4000);
        }
    }

    // Regenerar corazones continuamente
    startContinuousHearts() {
        setInterval(() => {
            this.generateFloatingHearts(5);
        }, 3000);
    }
}

/**
 * Clase para manejar la UI y las actualizaciones del DOM
 */
class UIManager {
    constructor(timeCalculator, specialDatesManager, heartAnimationManager) {
        this.timeCalculator = timeCalculator;
        this.specialDatesManager = specialDatesManager;
        this.heartAnimationManager = heartAnimationManager;
        this.elements = this.getElements();
        this.init();
    }

    getElements() {
        return {
            years: document.getElementById('years'),
            months: document.getElementById('months'),
            days: document.getElementById('days'),
            hours: document.getElementById('hours'),
            minutes: document.getElementById('minutes'),
            seconds: document.getElementById('seconds'),
            totalDays: document.getElementById('totalDays'),
            monthsTotal: document.getElementById('monthsTotal'),
            messageText: document.getElementById('messageText'),
            anniversaryNotification: document.getElementById('anniversaryNotification'),
            anniversaryTitle: document.getElementById('anniversaryTitle'),
            anniversaryMessage: document.getElementById('anniversaryMessage'),
            closeNotification: document.getElementById('closeNotification'),
            surpriseBtn: document.getElementById('surpriseBtn'),
            revealMessage: document.getElementById('revealMessage'),
            closeBtn: document.getElementById('closeBtn'),
            dailyMessage: document.getElementById('dailyMessage')
        };
    }

    init() {
        this.updateTimeDisplay();
        this.updateSpecialMessage();
        this.checkAnniversaryNotification();
        this.setupEventListeners();
        this.startTimeUpdates();
        this.applySpecialTheme();
    }

    updateTimeDisplay() {
        const timeDiff = this.timeCalculator.getTimeDifference();
        const totalDays = this.timeCalculator.getTotalDays();
        const totalMonths = this.timeCalculator.getTotalMonths();

        // Animar números al cambiar
        this.animateNumberChange(this.elements.years, timeDiff.years);
        this.animateNumberChange(this.elements.months, timeDiff.months);
        this.animateNumberChange(this.elements.days, timeDiff.days);
        this.animateNumberChange(this.elements.hours, timeDiff.hours);
        this.animateNumberChange(this.elements.minutes, timeDiff.minutes);
        this.animateNumberChange(this.elements.seconds, timeDiff.seconds);
        this.animateNumberChange(this.elements.totalDays, totalDays);
        this.animateNumberChange(this.elements.monthsTotal, totalMonths);
    }

    animateNumberChange(element, newValue) {
        if (element && element.textContent != newValue) {
            element.classList.add('count-animation');
            element.textContent = newValue;
            
            setTimeout(() => {
                element.classList.remove('count-animation');
            }, 600);
        }
    }

    updateSpecialMessage() {
        if (this.elements.messageText) {
            const message = this.specialDatesManager.getSpecialMessage();
            this.elements.messageText.textContent = message;
        }
    }

    checkAnniversaryNotification() {
        if (this.specialDatesManager.shouldShowAnniversaryNotification()) {
            this.showAnniversaryNotification();
        }
    }

    showAnniversaryNotification() {
        if (this.elements.anniversaryNotification) {
            let title = "¡Día Especial!";
            let message = this.specialDatesManager.getSpecialMessage();

            if (this.specialDatesManager.isRelationshipAnniversary()) {
                title = "¡Feliz Aniversario!";
            } else if (this.specialDatesManager.isAnniversaryMonth()) {
                title = "¡Aniversario Mensual!";
            } else if (this.specialDatesManager.isValentinesDay()) {
                title = "¡Feliz San Valentín!";
            }

            this.elements.anniversaryTitle.textContent = title;
            this.elements.anniversaryMessage.textContent = message;
            
            setTimeout(() => {
                this.elements.anniversaryNotification.classList.add('show');
            }, 2000);

            // Auto-ocultar después de 10 segundos
            setTimeout(() => {
                this.hideAnniversaryNotification();
            }, 12000);
        }
    }

    hideAnniversaryNotification() {
        if (this.elements.anniversaryNotification) {
            this.elements.anniversaryNotification.classList.remove('show');
        }
    }

    applySpecialTheme() {
        const body = document.body;
        
        if (this.specialDatesManager.isValentinesDay()) {
            body.classList.add('valentine-theme');
        } else if (this.specialDatesManager.isRelationshipAnniversary()) {
            body.classList.add('anniversary-theme');
        }

        // Efecto especial en días importantes
        if (this.specialDatesManager.shouldShowAnniversaryNotification()) {
            const specialElements = document.querySelectorAll('.real-time-counter, .daily-message');
            specialElements.forEach(el => el.classList.add('special-day'));
        }
    }

    setupEventListeners() {
        // Cerrar notificación
        if (this.elements.closeNotification) {
            this.elements.closeNotification.addEventListener('click', () => {
                this.hideAnniversaryNotification();
            });
        }

        // Botón de sorpresa
        if (this.elements.surpriseBtn) {
            this.elements.surpriseBtn.addEventListener('click', () => {
                this.showPromiseModal();
            });
        }

        // Cerrar modal
        if (this.elements.closeBtn) {
            this.elements.closeBtn.addEventListener('click', () => {
                this.hidePromiseModal();
            });
        }

        // Cerrar modal al hacer clic fuera
        if (this.elements.revealMessage) {
            this.elements.revealMessage.addEventListener('click', (e) => {
                if (e.target === this.elements.revealMessage) {
                    this.hidePromiseModal();
                }
            });
        }

        // Tecla Escape para cerrar modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hidePromiseModal();
                this.hideAnniversaryNotification();
            }
        });
    }

    showPromiseModal() {
        if (this.elements.revealMessage) {
            this.elements.revealMessage.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Crear explosión de corazones
            const modalContent = document.querySelector('.reveal-content');
            if (modalContent) {
                this.heartAnimationManager.createHeartsExplosion(modalContent);
            }
        }
    }

    hidePromiseModal() {
        if (this.elements.revealMessage) {
            this.elements.revealMessage.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    startTimeUpdates() {
        // Actualizar cada segundo
        setInterval(() => {
            this.updateTimeDisplay();
        }, 1000);

        // Actualizar mensaje especial cada minuto
        setInterval(() => {
            this.updateSpecialMessage();
        }, 60000);

        // Verificar aniversarios cada hora
        setInterval(() => {
            this.checkAnniversaryNotification();
        }, 3600000);
    }
}

/**
 * Clase principal que orquesta toda la aplicación
 */
class RomanticWebsiteApp {
    constructor() {
        this.config = new RelationshipConfig();
        this.timeCalculator = new TimeCalculator(this.config.getStartDate());
        this.specialDatesManager = new SpecialDatesManager(this.config.getStartDate());
        this.heartAnimationManager = new HeartAnimationManager();
        this.uiManager = null;
    }

    init() {
        // Esperar a que el DOM esté cargado
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.start();
            });
        } else {
            this.start();
        }
    }

    start() {
        try {
            // Inicializar UI Manager
            this.uiManager = new UIManager(
                this.timeCalculator, 
                this.specialDatesManager, 
                this.heartAnimationManager
            );

            // Iniciar animaciones continuas
            this.heartAnimationManager.startContinuousHearts();

            // Aplicar animaciones de entrada
            this.applyEntryAnimations();

            console.log('💕 Romantic Website App inicializada exitosamente');
        } catch (error) {
            console.error('Error al inicializar la aplicación:', error);
        }
    }

    applyEntryAnimations() {
        const animatedElements = document.querySelectorAll('.animate-in');
        animatedElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }
}

// Inicializar la aplicación
const app = new RomanticWebsiteApp();
app.init();

/**
 * Funciones adicionales y utilidades
 */

// Función para detectar si es un dispositivo móvil
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Función para optimizar rendimiento en móviles
function optimizeForMobile() {
    if (isMobileDevice()) {
        // Reducir número de corazones en móviles
        const heartParticles = document.querySelectorAll('.heart-particle');
        heartParticles.forEach((heart, index) => {
            if (index % 3 !== 0) {
                heart.style.display = 'none';
            }
        });
    }
}

// Función para manejar la visibilidad de la página (optimización de rendimiento)
function handleVisibilityChange() {
    if (document.hidden) {
        // Pausar animaciones cuando la página no está visible
        document.body.classList.add('paused');
    } else {
        // Reanudar animaciones
        document.body.classList.remove('paused');
    }
}

// Función para generar mensajes personalizados según la hora del día
function getTimeBasedMessage() {
    const hour = new Date().getHours();
    const messages = {
        morning: [
            "Buenos días mi princesa Sayda, que tengas un día hermoso cortando cabello ✨",
            "Que este nuevo día te traiga muchas sonrisas y clientes satisfechos 🌅",
            "Despierta mi amor, el mundo necesita tu talento como lady barber 💇‍♀️"
        ],
        afternoon: [
            "Espero que tu día como lady barber esté siendo increíble, mi amor 💕",
            "Que tu tarde esté llena de éxitos y satisfacciones profesionales ☀️",
            "Pensando en ti mientras trabajas con tu magia en el salón 💫"
        ],
        evening: [
            "Que tengas una hermosa noche de descanso, mi princesa 🌙",
            "Otro día terminó, pero mi amor por ti es eterno 💖",
            "Buenas noches mi lady barber favorita, sueña conmigo 🌟"
        ],
        night: [
            "Aunque sea tarde, mi amor por ti nunca duerme 💝",
            "Las estrellas no brillan tanto como tú, mi Sayda 🌌",
            "Que tengas dulces sueños, mi amor eterno 😴💕"
        ]
    };

    let timeCategory;
    if (hour >= 6 && hour < 12) timeCategory = 'morning';
    else if (hour >= 12 && hour < 18) timeCategory = 'afternoon';
    else if (hour >= 18 && hour < 22) timeCategory = 'evening';
    else timeCategory = 'night';

    const categoryMessages = messages[timeCategory];
    return categoryMessages[Math.floor(Math.random() * categoryMessages.length)];
}

// Función para crear confeti de corazones en ocasiones especiales
function createHeartConfetti() {
    const colors = ['#ff6b8b', '#ff8fab', '#ffb6c1', '#ff69b4'];
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiContainer.style.width = '100%';
    confettiContainer.style.height = '100%';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '9999';
    document.body.appendChild(confettiContainer);

    for (let i = 0; i < 100; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'absolute';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '-50px';
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        heart.style.animation = `confetti-fall ${Math.random() * 3 + 2}s linear forwards`;
        
        confettiContainer.appendChild(heart);
    }

    // Limpiar después de 5 segundos
    setTimeout(() => {
        document.body.removeChild(confettiContainer);
    }, 5000);
}

// Estilos CSS adicionales para confeti
const confettiStyles = `
@keyframes confetti-fall {
    0% {
        transform: translateY(-50px) rotate(0deg);
        opacity: 1;
    }
    100% {
        transform: translateY(100vh) rotate(360deg);
        opacity: 0;
    }
}

.paused * {
    animation-play-state: paused !important;
}
`;

// Agregar estilos al head
const styleSheet = document.createElement('style');
styleSheet.textContent = confettiStyles;
document.head.appendChild(styleSheet);

// Función para compartir en redes sociales
function shareOnSocialMedia(platform) {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('¡Mira esta hermosa página de amor que Eli creó para Sayda! 💕');
    
    const socialUrls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
        whatsapp: `https://wa.me/?text=${text} ${url}`,
        telegram: `https://t.me/share/url?url=${url}&text=${text}`
    };
    
    if (socialUrls[platform]) {
        window.open(socialUrls[platform], '_blank', 'width=600,height=400');
    }
}

// Función para generar y descargar una imagen de captura
function generateLoveCard() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;
    
    // Fondo degradado
    const gradient = ctx.createLinearGradient(0, 0, 800, 600);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#16213e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);
    
    // Texto principal
    ctx.fillStyle = '#ff6b8b';
    ctx.font = 'bold 48px Dancing Script, cursive';
    ctx.textAlign = 'center';
    ctx.fillText('Sayda & Eli', 400, 150);
    
    // Subtítulo
    ctx.fillStyle = '#ffb6c1';
    ctx.font = '32px Dancing Script, cursive';
    ctx.fillText('Amor Eterno', 400, 200);
    
    // Tiempo juntos
    const timeDiff = app.timeCalculator.getTimeDifference();
    ctx.fillStyle = '#f0e6ef';
    ctx.font = '24px Montserrat, sans-serif';
    ctx.fillText(`${timeDiff.years} años, ${timeDiff.months} meses, ${timeDiff.days} días`, 400, 300);
    
    // Mensaje
    ctx.fillStyle = '#e0d6e8';
    ctx.font = '20px Montserrat, sans-serif';
    ctx.fillText('De Eli para Sayda, con todo mi amor', 400, 450);
    
    // Descargar imagen
    const link = document.createElement('a');
    link.download = 'sayda-eli-love-card.png';
    link.href = canvas.toDataURL();
    link.click();
}

// Función para modo oscuro/claro
function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains('light-theme');
    
    if (isDark) {
        body.classList.remove('light-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
    }
}

// Cargar tema guardado
function loadSavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
    }
}

// Función para notificaciones push (si el navegador lo soporta)
function requestNotificationPermission() {
    if ('Notification' in window && 'serviceWorker' in navigator) {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                scheduleAnniversaryNotifications();
            }
        });
    }
}

// Programar notificaciones de aniversario
function scheduleAnniversaryNotifications() {
    const now = new Date();
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 12);
    const timeUntilNextAnniversary = nextMonth - now;
    
    if (timeUntilNextAnniversary > 0) {
        setTimeout(() => {
            new Notification('💕 Aniversario Mensual', {
                body: '¡Hoy Sayda y Eli celebran otro mes de amor!',
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">💕</text></svg>'
            });
        }, timeUntilNextAnniversary);
    }
}

// Función para agregar efectos de sonido (opcional)
function playLoveSound() {
    // Crear audio context para efectos de sonido
    if ('AudioContext' in window || 'webkitAudioContext' in window) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Generar tono de amor (frecuencias armónicas)
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 1);
    }
}

// Función para detectar y celebrar hitos especiales
function checkSpecialMilestones() {
    const totalDays = app.timeCalculator.getTotalDays();
    const milestones = [1000, 1500, 2000, 2500, 3000, 3650]; // Días especiales
    
    if (milestones.includes(totalDays)) {
        createHeartConfetti();
        
        setTimeout(() => {
            alert(`🎉 ¡Felicidades! Hoy celebramos ${totalDays} días de amor puro entre Sayda y Eli! 💕`);
        }, 1000);
    }
}

// Event Listeners globales
document.addEventListener('DOMContentLoaded', () => {
    loadSavedTheme();
    optimizeForMobile();
    requestNotificationPermission();
});

document.addEventListener('visibilitychange', handleVisibilityChange);

// Verificar hitos cada vez que se actualiza el tiempo
setInterval(checkSpecialMilestones, 60000);

// Easter eggs y funciones especiales
document.addEventListener('keydown', (e) => {
    // Konami Code para efectos especiales
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    
    if (!window.konamiSequence) window.konamiSequence = [];
    
    window.konamiSequence.push(e.code);
    
    if (window.konamiSequence.length > konamiCode.length) {
        window.konamiSequence.shift();
    }
    
    if (window.konamiSequence.join(',') === konamiCode.join(',')) {
        createHeartConfetti();
        playLoveSound();
        alert('💕 ¡Easter Egg activado! Extra amor para Sayda y Eli 💕');
        window.konamiSequence = [];
    }
});

// Función para crear un service worker para notificaciones
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('Service Worker registrado exitosamente');
        }).catch(error => {
            console.log('Error al registrar Service Worker:', error);
        });
    }
}

// Función para hacer la página Progressive Web App
function makePWA() {
    const manifest = {
        name: 'Sayda & Eli - Amor Eterno',
        short_name: 'SaydaEli',
        description: 'Página de amor entre Sayda Paz Campos y Eli Sayes Castañeda Lopez',
        start_url: '/',
        display: 'standalone',
        background_color: '#1a1a2e',
        theme_color: '#ff6b8b',
        icons: [
            {
                src: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">💕</text></svg>',
                sizes: '192x192',
                type: 'image/svg+xml'
            }
        ]
    };
    
    const manifestBlob = new Blob([JSON.stringify(manifest)], {type: 'application/json'});
    const manifestURL = URL.createObjectURL(manifestBlob);
    
    const link = document.createElement('link');
    link.rel = 'manifest';
    link.href = manifestURL;
    document.head.appendChild(link);
}

// Inicializar funciones adicionales
makePWA();
registerServiceWorker();

// Exportar funciones para uso global
window.RomanticWebsite = {
    app,
    shareOnSocialMedia,
    generateLoveCard,
    toggleTheme,
    createHeartConfetti,
    playLoveSound
};

console.log('💕 Sistema romántico completo iniciado para Sayda & Eli 💕');