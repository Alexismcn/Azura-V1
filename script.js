// ========== EVENT DATA ==========
const events = [
    {
        id: 0,
        title: "Vendredi Azura Mix",
        date: "22 Mars 2026",
        time: "23h00 - 05h00",
        location: "Club Soho Brussels",
        address: "Rue du Marché au Grains, 1000 Bruxelles",
        description: "Une sélection des meilleures pistes Afro House avec nos DJ residents. Ambiance électrisante garantie avec nos top artists belges et internationaux.",
        djs: ["DJ Marcus", "DJ Sophia"],
        price: "€12 - €15",
        capacity: "500 personnes"
    },
    {
        id: 1,
        title: "Samedi Soul House",
        date: "29 Mars 2026",
        time: "22h00 - 06h00",
        location: "The Loft Brussels",
        address: "4 Rue van Dyck, 1000 Bruxelles",
        description: "Soirée House soul avec guest DJ international spécial. Profitez d'une atmosphère intime et d'une sélection musicale exclusive.",
        djs: ["DJ International Guest", "DJ Amara"],
        price: "€15 - €20",
        capacity: "400 personnes"
    },
    {
        id: 2,
        title: "Jeudi Groove Night",
        date: "27 Mars 2026",
        time: "23h00 - 05h00",
        location: "Versuz Club",
        address: "Quai des Charbonnages, 1080 Bruxelles",
        description: "La meilleure ambiance groove et afrobeat du jeudi à Bruxelles. Danse, rires et connexions inoubliables avec la crew AZURA.",
        djs: ["DJ Groove", "DJ Bella"],
        price: "€10 - €13",
        capacity: "600 personnes"
    },
    {
        id: 3,
        title: "VIP Premium Night",
        date: "5 Avril 2026",
        time: "23h30 - 07h00",
        location: "Gatsby Rooftop",
        address: "Chaussée d'Ixelles, 1050 Bruxelles",
        description: "Expérience VIP avec champagne, service premium et artistes exclusifs. Tables privées, vue sur Bruxelles et sélection musicale haut de gamme.",
        djs: ["Top International DJ", "DJ Elite"],
        price: "€50+ (VIP)",
        capacity: "200 personnes"
    }
];

// ========== Modal Functions ==========
function openEventModal(eventId) {
    const event = events[eventId];
    const modal = document.getElementById('eventModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    modalTitle.textContent = event.title;
    
    modalBody.innerHTML = `
        <div class="event-detail">
            <p><strong>📅 Date:</strong> ${event.date}</p>
            <p><strong>🕐 Heure:</strong> ${event.time}</p>
            <p><strong>📍 Lieu:</strong> ${event.location}</p>
            <p><strong>🏠 Adresse:</strong> ${event.address}</p>
            <p><strong>🎵 DJs:</strong> ${event.djs.join(', ')}</p>
            <p><strong>💰 Tarif:</strong> ${event.price}</p>
            <p><strong>👥 Capacité:</strong> ${event.capacity}</p>
            <hr style="margin: 20px 0; border-color: rgba(212, 165, 116, 0.3);">
            <p><strong>Description:</strong></p>
            <p>${event.description}</p>
            <h3 style="margin-top: 30px; color: #D4A574; margin-bottom: 15px;">Informations Pratiques</h3>
            <ul style="margin-left: 20px; color: #bbb;">
                <li>Accès à partir de 18 ans (pièce d'identité requise)</li>
                <li>Dress code: Élégant et urbain recommandé</li>
                <li>Bar avec large sélection de boissons</li>
                <li>Sound system de qualité professionnelle</li>
            </ul>
        </div>
    `;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeEventModal() {
    const modal = document.getElementById('eventModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function handleBooking() {
    const email = "info@azurabrussels.com";
    const subject = "Demande de Réservation pour Événement AZURA";
    const body = "Je souhaite réserver pour votre prochain événement AZURA.";
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    closeEventModal();
}

// ========== FAQ Functions ==========
function toggleFaq(element) {
    const faqItem = element.closest('.faq-item');
    
    // Close other FAQs
    document.querySelectorAll('.faq-item.active').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
        }
    });
    
    // Toggle current FAQ
    faqItem.classList.toggle('active');
}

// ========== Form Submission ==========
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const form = event.target;
    const name = form.elements[0].value;
    const email = form.elements[1].value;
    const message = form.elements[2].value;

    // Send email via mailto
    const mailtoLink = `mailto:info@azurabrussels.com?subject=Message de ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}\n\nDe: ${email}`;
    window.location.href = mailtoLink;

    // Show success message
    showNotification("Message envoyé ! Nous vous recontacterons bientôt.", "success");
    form.reset();
}

// ========== Notification Function ==========
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 20px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========== Close Modal on Outside Click ==========
window.addEventListener('click', (event) => {
    const modal = document.getElementById('eventModal');
    if (event.target === modal) {
        closeEventModal();
    }
});

// ========== Smooth Scroll for Navigation Links ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ========== Mobile Menu Toggle ==========
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        navLinks.style.position = 'absolute';
        navLinks.style.flexDirection = 'column';
        navLinks.style.top = '60px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = 'rgba(10, 31, 66, 0.98)';
        navLinks.style.padding = '20px';
        navLinks.style.gap = '1rem';
        navLinks.style.borderBottom = '1px solid rgba(212, 165, 116, 0.3)';
    });

    // Close menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.style.display = 'none';
        });
    });
}

// ========== Scroll Animations ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe event cards and other elements
document.querySelectorAll('.event-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.5s ease';
    observer.observe(el);
});

// ========== Form Validation ==========
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add validation to contact form
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    const emailInput = contactForm.elements[1];
    
    emailInput.addEventListener('blur', () => {
        if (emailInput.value && !validateEmail(emailInput.value)) {
            emailInput.style.borderColor = '#ff6b6b';
            emailInput.style.background = 'rgba(255, 107, 107, 0.1)';
        } else {
            emailInput.style.borderColor = '';
            emailInput.style.background = '';
        }
    });
}

// ========== Add Content to Modal on Window Load ==========
window.addEventListener('load', () => {
    // Ensure modals are hidden initially
    document.getElementById('eventModal').classList.remove('show');
});

// ========== Keyboard Navigation ==========
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeEventModal();
    }
});

// ========== Analytics Tracking (Optional) ==========
function trackEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);
    // You can replace this with actual analytics tracking (Google Analytics, Mixpanel, etc.)
}

// Track button clicks
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        trackEvent('button_click', { buttonText: button.textContent });
    });
});

// ========== Service Worker Registration for PWA (Optional) ==========
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment if you add a service worker for offline support
        // navigator.serviceWorker.register('sw.js');
    });
}

console.log('🎵 AZURA Brussels - Website Loaded Successfully!');
