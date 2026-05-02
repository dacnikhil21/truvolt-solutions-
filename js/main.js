// ── WhatsApp Form Redirect ──────────────────────────────────────────
function submitFormToWhatsApp(nameId, phoneId, serviceId, msgId) {
    var name    = (document.getElementById(nameId)    || {}).value || '';
    var phone   = (document.getElementById(phoneId)   || {}).value || '';
    var service = (document.getElementById(serviceId) || {}).value || '';
    var msg     = (document.getElementById(msgId)     || {}).value || '';

    if (!name.trim() || !phone.trim()) {
        alert('Please fill in your name and phone number.');
        return;
    }

    var text = 'Hello TruVolt Solutions! 👋\n\n'
             + '📋 *New Enquiry:*\n'
             + '👤 Name: ' + name + '\n'
             + '📞 Phone: ' + phone + '\n';
    if (service) text += '⚡ Service: ' + service + '\n';
    if (msg.trim()) text += '💬 Message: ' + msg + '\n';
    text += '\nPlease contact me at your earliest convenience. Thank you!';

    window.open('https://wa.me/917995996070?text=' + encodeURIComponent(text), '_blank');
}

// ── Preloader Logic ─────────────────────────────────────────────────
const preloader = document.getElementById('preloader_container');
if (preloader) {
    if (sessionStorage.getItem('preloaderShown')) {
        const content = document.getElementById('electrical_loader_content');
        if (content) content.style.display = 'none';
        window.addEventListener('load', () => {
            preloader.style.transition = 'opacity 0.3s ease';
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 300);
        });
    } else {
        setTimeout(() => {
            preloader.style.display = 'none';
            sessionStorage.setItem('preloaderShown', 'true');
        }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (typeof AOS !== 'undefined') {
            const isMobile = window.innerWidth < 768;

            if (isMobile) {
                document.querySelectorAll('[data-aos="fade-left"], [data-aos="fade-right"]').forEach(el => {
                    el.setAttribute('data-aos', 'fade-up');
                });
                document.querySelectorAll('[data-aos="zoom-in"]').forEach(el => {
                    el.setAttribute('data-aos', 'fade-up');
                });
            }

            AOS.init({
                duration: isMobile ? 500 : 800,
                easing: 'ease-in-out',
                once: true,
                mirror: false,
                offset: isMobile ? 20 : 50,
                disable: false,
            });
        }
    }, 500);

    // Sticky Navbar shadow effect on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 10) {
                navbar.classList.add('shadow-md');
                navbar.classList.replace('bg-black/60', 'bg-black/90');
            } else {
                navbar.classList.remove('shadow-md');
                navbar.classList.replace('bg-black/90', 'bg-black/60');
            }
        }
    });
});
