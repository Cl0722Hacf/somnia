/* ============================================
   COLCHONES CÁLIDOS - JAVASCRIPT
   Animaciones e Interactividad
   ============================================ */

// MENÚ MÓVIL
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuToggle.textContent = mobileMenu.classList.contains('active') ? '✕' : '☰';
    });

    // Cerrar menú al hacer clic en un enlace
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuToggle.textContent = '☰';
        });
    });
}

// ANIMACIONES AL SCROLL
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos con animación
document.querySelectorAll('.benefit-card, .product-card, .testimonial-card, .info-card').forEach(el => {
    observer.observe(el);
});

// FILTROS DE PRODUCTOS
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Actualizar botón activo
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            // Filtrar productos
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.classList.add('animate-scaleIn');
                    }, 10);
                } else {
                    card.style.display = 'none';
                    card.classList.remove('animate-scaleIn');
                }
            });
        });
    });
}

// PREGUNTAS FRECUENTES
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;

        // Cerrar otros items
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
            }
        });

        // Toggle del item actual
        faqItem.classList.toggle('active');
    });
});

// FORMULARIO DE CONTACTO
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validar formulario
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
        const privacidad = document.getElementById('privacidad').checked;

        if (!nombre || !email || !mensaje || !privacidad) {
            showFormMessage('Por favor completa todos los campos requeridos', 'error');
            return;
        }

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormMessage('Por favor ingresa un email válido', 'error');
            return;
        }

        // Simular envío (en producción, enviar a servidor)
        console.log('Formulario enviado:', {
            nombre,
            email,
            telefono: document.getElementById('telefono').value,
            asunto: document.getElementById('asunto').value,
            mensaje
        });

        showFormMessage('¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.', 'success');
        contactForm.reset();

        // Limpiar mensaje después de 5 segundos
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });
}

function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// BOTONES "AGREGAR" DE PRODUCTOS
const addButtons = document.querySelectorAll('.btn-small');

addButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();

        // Cambiar texto del botón
        const originalText = button.textContent;
        button.textContent = '✓ Agregado';
        button.style.backgroundColor = '#10B981';

        // Restaurar después de 2 segundos
        setTimeout(() => {
            button.textContent = originalText;
            button.style.backgroundColor = '';
        }, 2000);

        // Simular agregar al carrito
        console.log('Producto agregado al carrito');
    });
});

// EFECTO DE HOVER EN TARJETAS
const cards = document.querySelectorAll('.card-premium, .product-card, .benefit-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-4px)';
        card.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    });
});

// EFECTO DE SCROLL SUAVE EN NAVEGACIÓN
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ANIMACIÓN DE NÚMEROS (CONTADORES)
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// EFECTO DE CARGA PROGRESIVA
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// INDICADOR DE SCROLL
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// EFECTO PARALLAX SUAVE
const parallaxElements = document.querySelectorAll('.hero-background');

window.addEventListener('scroll', () => {
    parallaxElements.forEach(element => {
        const scrollPosition = window.pageYOffset;
        element.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    });
});

// ANIMACIÓN DE ENTRADA PARA ELEMENTOS VISIBLES
const animateOnScroll = () => {
    const elements = document.querySelectorAll('[data-animate]');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;

        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.classList.add('animate-fadeInUp');
        }
    });
};

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// VALIDACIÓN DE FORMULARIO EN TIEMPO REAL
const inputs = document.querySelectorAll('input, textarea, select');

inputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            input.style.borderColor = '#DC2626';
        } else if (input.type === 'email' && input.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.style.borderColor = '#DC2626';
            } else {
                input.style.borderColor = '#10B981';
            }
        } else {
            input.style.borderColor = '#E8DDD0';
        }
    });

    input.addEventListener('focus', () => {
        input.style.borderColor = '#C85A3A';
    });
});

// EFECTO DE RIPPLE EN BOTONES
const buttons = document.querySelectorAll('button, .btn-primary, .btn-secondary, .btn-outline');

buttons.forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ESTILOS PARA EFECTO RIPPLE
const style = document.createElement('style');
style.textContent = `
    button, .btn-primary, .btn-secondary, .btn-outline {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// NOTIFICACIÓN DE COOKIES (Opcional)
function showCookieNotice() {
    const notice = document.createElement('div');
    notice.innerHTML = `
        <div style="position: fixed; bottom: 20px; right: 20px; background: #C85A3A; color: white; padding: 1rem 1.5rem; border-radius: 8px; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2); z-index: 1000; max-width: 300px;">
            <p style="margin: 0 0 1rem 0; font-size: 0.9rem;">Utilizamos cookies para mejorar tu experiencia.</p>
            <button onclick="this.parentElement.parentElement.remove()" style="background: white; color: #C85A3A; border: none; padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer; font-weight: 600;">Aceptar</button>
        </div>
    `;
    document.body.appendChild(notice);
}

// Mostrar notificación de cookies si no ha sido aceptada
if (!localStorage.getItem('cookiesAccepted')) {
    // Descomentar para activar
    // showCookieNotice();
}

// FUNCIÓN PARA ACEPTAR COOKIES
function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
}

// INICIALIZACIÓN
console.log('✨ Colchones Cálidos - Sitio web cargado exitosamente');
console.log('Versión: 1.0.0');
console.log('Paleta: Terracota (#C85A3A), Dorado (#D4A574), Crema (#F5EFE7)');

// Agregar clase de carga al body
document.body.classList.add('loaded');
