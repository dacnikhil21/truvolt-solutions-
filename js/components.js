// js/components.js

// Shared Data
const companyInfo = {
    name: "TruVolt Solutions",
    whatsappLink: "https://wa.me/917995996070?text=Hello%20TruVolt%20Solutions,%20I%20need%20electrical%20service",
    phone: "+91 79959 96070",
    email: "Truvoltsolutions01@gmail.com",
    address: "Plot No. 79, Urmila Nagar, Hasthinapuram South, Hasthinapuram, Hyderabad – 500079",
};

// Setup Head logic moved directly to HTML files to prevent Flash of Unstyled Content (FOUC)

// Render Navbar
function renderNavbar() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    const navLinks = [
        { name: 'Home', url: 'index.html' },
        { name: 'About', url: 'about.html' },
        { name: 'Services', url: 'services.html' },
        { name: 'Contact', url: 'contact.html' }
    ];

    const navHTML = `
        <nav id="navbar" class="fixed w-full z-50 transition-all duration-300 bg-black/60 backdrop-blur-md text-white shadow-sm border-b border-white/10">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-20">
                    <div class="flex-shrink-0 flex items-center">
                        <a href="index.html" class="flex items-center m-0 p-0 group">
                            <!-- Image Logo -->
                            <img src="images/logo.jpg" alt="TruVolt" class="h-14 w-auto object-contain bg-white rounded-lg p-1 shadow-sm" style="height: 56px; width: auto; max-width: 100%;" onerror="this.style.display='none'">
                            <!-- Text Logo -->
                            <span class="text-2xl font-bold flex items-center gap-1 tracking-tight leading-none ml-3">
                                <span class="text-white">TruVolt</span>&nbsp;<span class="text-yellow-400 font-light">Solutions</span>
                            </span>
                        </a>
                    </div>
                    
                    <!-- Desktop Menu -->
                    <div class="hidden md:flex space-x-12 items-center">
                        ${navLinks.map(link => `
                            <a href="${link.url}" class="text-white hover:text-yellow-400 transition-colors font-semibold text-base py-2 ${currentPage === link.url ? 'text-yellow-400 border-b-2 border-yellow-400' : ''}">
                                ${link.name}
                            </a>
                        `).join('')}
                        <a href="${companyInfo.whatsappLink}" target="_blank" class="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2.5 rounded-full font-semibold shadow-md hover:shadow-lg hover:scale-105 transform transition-all flex items-center gap-2">
                            <i class="fa-brands fa-whatsapp text-lg"></i> WhatsApp Us
                        </a>
                    </div>

                    <!-- Mobile menu button -->
                    <div class="md:hidden flex items-center">
                        <button id="mobile-menu-btn" class="text-gray-200 hover:text-white focus:outline-none">
                            <i class="fa-solid fa-bars text-2xl"></i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden md:hidden bg-primary shadow-xl border-t border-gray-700">
                <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    ${navLinks.map(link => `
                        <a href="${link.url}" class="block px-3 py-2 rounded-md text-base font-medium text-gray-200 hover:text-white hover:bg-gray-800 ${currentPage === link.url ? 'bg-gray-800 text-accent' : ''}">
                            ${link.name}
                        </a>
                    `).join('')}
                    <a href="${companyInfo.whatsappLink}" target="_blank" class="block px-3 py-2 mt-4 text-center rounded-md text-base font-medium bg-accent text-primary">
                        <i class="fa-brands fa-whatsapp"></i> WhatsApp Us
                    </a>
                </div>
            </div>
        </nav>
    `;

    document.getElementById('navbar-container').innerHTML = navHTML;

    // Mobile menu toggle logic
    setTimeout(() => {
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        if(btn && menu) {
            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
            });
        }
    }, 100);
}

// Render Footer
function renderFooter() {
    const footerHTML = `
        <footer style="background:#111827; border-top:3px solid #FFD54F;" class="text-white pt-14 pb-8">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">

                    <!-- Col 1: Brand -->
                    <div>
                        <a href="index.html" class="inline-flex items-center gap-2 mb-4">
                            <img src="images/logo.jpg" alt="TruVolt" class="h-12 w-auto object-contain bg-white rounded-lg p-1" style="height: 48px; width: auto; max-width: 100%;" onerror="this.style.display='none'">
                            <span style="font-size:1.4rem; font-weight:800; letter-spacing:-0.02em;">
                                <span style="color:#FFFFFF;">TruVolt</span>&nbsp;<span style="color:#FFD54F; font-weight:400;">Solutions</span>
                            </span>
                        </a>
                        <p style="color:#FFFFFF; font-size:0.875rem; line-height:1.7; margin-top:0.75rem; margin-bottom:1.5rem;">
                            Professional installation, maintenance, and troubleshooting for residential and commercial electrical needs.
                        </p>
                        <!-- Social Icons -->
                        <div style="display:flex; gap:0.75rem;">
                            <a href="#" style="width:36px;height:36px;border:1px solid #374151;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#9CA3AF;text-decoration:none;transition:all 0.2s;" onmouseover="this.style.borderColor='#FFD54F';this.style.color='#FFD54F';" onmouseout="this.style.borderColor='#374151';this.style.color='#9CA3AF';">
                                <i class="fa-brands fa-facebook-f" style="font-size:0.8rem;"></i>
                            </a>
                            <a href="https://www.instagram.com/truvolt_solutions?igsh=MTJkd25qNDhpamZxYg==" target="_blank" style="width:36px;height:36px;border:1px solid #374151;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#9CA3AF;text-decoration:none;transition:all 0.2s;" onmouseover="this.style.borderColor='#FFD54F';this.style.color='#FFD54F';" onmouseout="this.style.borderColor='#374151';this.style.color='#9CA3AF';">
                                <i class="fa-brands fa-instagram" style="font-size:0.8rem;"></i>
                            </a>
                            <a href="${companyInfo.whatsappLink}" target="_blank" style="width:36px;height:36px;border:1px solid #374151;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#9CA3AF;text-decoration:none;transition:all 0.2s;" onmouseover="this.style.borderColor='#FFD54F';this.style.color='#FFD54F';" onmouseout="this.style.borderColor='#374151';this.style.color='#9CA3AF';">
                                <i class="fa-brands fa-whatsapp" style="font-size:0.85rem;"></i>
                            </a>
                        </div>
                    </div>

                    <!-- Col 2: Quick Links -->
                    <div>
                        <h3 style="color:#FFFFFF;font-size:1rem;font-weight:700;margin-bottom:1.25rem;letter-spacing:0.01em;">Quick Links</h3>
                        <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.75rem;">
                            <li><a href="index.html" style="color:#9CA3AF;text-decoration:none;font-size:0.9rem;transition:color 0.2s;" onmouseover="this.style.color='#FFD54F';" onmouseout="this.style.color='#9CA3AF';">Home</a></li>
                            <li><a href="about.html" style="color:#9CA3AF;text-decoration:none;font-size:0.9rem;transition:color 0.2s;" onmouseover="this.style.color='#FFD54F';" onmouseout="this.style.color='#9CA3AF';">About Us</a></li>
                            <li><a href="services.html" style="color:#9CA3AF;text-decoration:none;font-size:0.9rem;transition:color 0.2s;" onmouseover="this.style.color='#FFD54F';" onmouseout="this.style.color='#9CA3AF';">Our Services</a></li>
                            <li><a href="contact.html" style="color:#9CA3AF;text-decoration:none;font-size:0.9rem;transition:color 0.2s;" onmouseover="this.style.color='#FFD54F';" onmouseout="this.style.color='#9CA3AF';">Contact Us</a></li>
                        </ul>
                    </div>

                    <!-- Col 3: Services -->
                    <div>
                        <h3 style="color:#FFFFFF;font-size:1rem;font-weight:700;margin-bottom:1.25rem;letter-spacing:0.01em;">Our Services</h3>
                        <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.75rem;">
                            <li><a href="services.html" style="color:#9CA3AF;text-decoration:none;font-size:0.9rem;transition:color 0.2s;" onmouseover="this.style.color='#FFD54F';" onmouseout="this.style.color='#9CA3AF';">Electrical Installation</a></li>
                            <li><a href="services.html" style="color:#9CA3AF;text-decoration:none;font-size:0.9rem;transition:color 0.2s;" onmouseover="this.style.color='#FFD54F';" onmouseout="this.style.color='#9CA3AF';">Lighting Solutions</a></li>
                            <li><a href="services.html" style="color:#9CA3AF;text-decoration:none;font-size:0.9rem;transition:color 0.2s;" onmouseover="this.style.color='#FFD54F';" onmouseout="this.style.color='#9CA3AF';">Maintenance &amp; Repair</a></li>
                            <li><a href="services.html" style="color:#9CA3AF;text-decoration:none;font-size:0.9rem;transition:color 0.2s;" onmouseover="this.style.color='#FFD54F';" onmouseout="this.style.color='#9CA3AF';">Troubleshooting</a></li>
                            <li><a href="services.html" style="color:#9CA3AF;text-decoration:none;font-size:0.9rem;transition:color 0.2s;" onmouseover="this.style.color='#FFD54F';" onmouseout="this.style.color='#9CA3AF';">LT &amp; HT Works</a></li>
                        </ul>
                    </div>

                    <!-- Col 4: Get In Touch -->
                    <div>
                        <h3 style="color:#FFFFFF;font-size:1rem;font-weight:700;margin-bottom:1.25rem;letter-spacing:0.01em;">Get In Touch</h3>
                        <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:1rem;">
                            <li style="display:flex;align-items:flex-start;gap:0.75rem;">
                                <i class="fa-solid fa-location-dot" style="color:#FFD54F;margin-top:3px;flex-shrink:0;"></i>
                                <span style="color:#9CA3AF;font-size:0.875rem;line-height:1.6;">${companyInfo.address}</span>
                            </li>
                            <li style="display:flex;align-items:center;gap:0.75rem;">
                                <i class="fa-solid fa-phone" style="color:#FFD54F;flex-shrink:0;"></i>
                                <a href="tel:+917995996070" style="color:#9CA3AF;text-decoration:none;font-size:0.875rem;transition:color 0.2s;" onmouseover="this.style.color='#FFD54F';" onmouseout="this.style.color='#9CA3AF';">${companyInfo.phone}</a>
                            </li>
                            <li style="display:flex;align-items:center;gap:0.75rem;">
                                <i class="fa-solid fa-envelope" style="color:#FFD54F;flex-shrink:0;"></i>
                                <a href="mailto:${companyInfo.email}" style="color:#9CA3AF;text-decoration:none;font-size:0.875rem;word-break:break-all;transition:color 0.2s;" onmouseover="this.style.color='#FFD54F';" onmouseout="this.style.color='#9CA3AF';">${companyInfo.email}</a>
                            </li>
                        </ul>
                    </div>

                </div>

                <!-- Bottom Bar -->
                <div style="border-top:1px solid #1F2937;padding-top:1.5rem;text-align:center;">
                    <p style="color:#6B7280;font-size:0.8rem;">&copy; ${new Date().getFullYear()} TruVolt Solutions. All rights reserved.</p>
                </div>
            </div>
        </footer>
    `;

    document.getElementById('footer-container').innerHTML = footerHTML;
}

// Render WhatsApp Button
function renderWhatsAppButton() {
    const waHTML = `
        <a href="${companyInfo.whatsappLink}" target="_blank" class="whatsapp-float" aria-label="Chat on WhatsApp">
            <i class="fa-brands fa-whatsapp"></i>
        </a>
    `;
    document.body.insertAdjacentHTML('beforeend', waHTML);
}

// Initialize all components
document.addEventListener('DOMContentLoaded', () => {
    // Render components immediately since styles are now in the HTML head
    if(document.getElementById('navbar-container')) renderNavbar();
    if(document.getElementById('footer-container')) renderFooter();
    renderWhatsAppButton();
});
