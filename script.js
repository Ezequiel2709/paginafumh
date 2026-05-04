// ESPERAR A QUE EL DOM ESTÉ CARGADO
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 FUMH Buenavista - Inicializando...');

    // ============================================
    // 1. MENÚ HAMBURGUESA (MÓVIL)
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const dropdownMenu = document.getElementById('dropdownMenu');

    if (hamburger && dropdownMenu) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdownMenu.classList.toggle('active');
        });
    }

    // ============================================
    // 2. SUBMENÚ EN MÓVIL (para TODOS los .menu-item)
    // ============================================
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        const enlace = item.querySelector('.menu-enlace');
        const submenu = item.querySelector('.submenu');
        
        if (enlace && submenu) {
            enlace.addEventListener('click', function(e) {
                // Solo en móvil (max-width: 768px)
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // Cerrar otros submenús
                    menuItems.forEach(other => {
                        if (other !== item) {
                            const otherSubmenu = other.querySelector('.submenu');
                            if (otherSubmenu) otherSubmenu.classList.remove('expanded');
                        }
                    });
                    submenu.classList.toggle('expanded');
                }
            });
        }
    });

    // ============================================
    // 3. CERRAR MENÚ AL HACER CLICK EN UN ENLACE NORMAL
    // ============================================
    const normalLinks = document.querySelectorAll('.dropdown-menu a:not(.menu-enlace)');
    normalLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                dropdownMenu.classList.remove('active');
            }
        });
    });

    // ============================================
    // 4. CERRAR MENÚ AL HACER SCROLL
    // ============================================
    window.addEventListener('scroll', function() {
        if (dropdownMenu && dropdownMenu.classList.contains('active')) {
            dropdownMenu.classList.remove('active');
        }
    });

    // ============================================
    // 5. CERRAR MENÚ AL HACER CLIC FUERA
    // ============================================
    document.addEventListener('click', function(event) {
        if (dropdownMenu && dropdownMenu.classList.contains('active')) {
            if (!event.target.closest('nav')) {
                dropdownMenu.classList.remove('active');
            }
        }
    });

    // ============================================
    // 6. CERRAR MENÚ CON TECLA ESC
    // ============================================
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && dropdownMenu && dropdownMenu.classList.contains('active')) {
            dropdownMenu.classList.remove('active');
        }
    });

    // ============================================
    // 7. HEADER OCULTO AL SCROLL
    // ============================================
    const header = document.getElementById('mainHeader');
    if (header) {
        let lastScrollY = window.scrollY;
        let ticking = false;
        
        function handleScroll() {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > lastScrollY && currentScrollY > 80) {
                header.classList.add('hidden');
            } else if (currentScrollY < lastScrollY || currentScrollY <= 10) {
                header.classList.remove('hidden');
            }
            
            lastScrollY = currentScrollY;
            ticking = false;
        }
        
        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(handleScroll);
                ticking = true;
            }
        });
    }

    // ============================================
    // 8. ANIMACIONES AL SCROLL (REVEAL)
    // ============================================
    function initAnimacionesScroll() {
        const elementos = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
        
        function checkScroll() {
            elementos.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 100) {
                    el.classList.add('active');
                }
            });
        }
        
        setTimeout(checkScroll, 100);
        window.addEventListener('scroll', checkScroll);
        window.addEventListener('resize', checkScroll);
    }
    
    setTimeout(initAnimacionesScroll, 500);

    // ============================================
    // 9. BOTONES FLOTANTES
    // ============================================
    const whatsappBtn = document.querySelector('.btn-red-whatsapp');
    if (whatsappBtn) {
        whatsappBtn.href = `https://wa.me/59174667906?text=${encodeURIComponent('Hola, me contacto desde FUMH Buenavista')}`;
    }
    
    document.querySelectorAll('.btn-red-flotante').forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });

    // ============================================
    // 10. SCROLL SUAVE PARA ENLACES INTERNOS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#nosotros') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    console.log('✅ Todo configurado correctamente');
});