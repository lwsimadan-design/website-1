document.addEventListener('DOMContentLoaded', function() {
    if (typeof lucide !== 'undefined') { lucide.createIcons(); }

    // Mobile Menu
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                if (!isActive) item.classList.add('active');
            });
        }
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const header = document.querySelector('.header');
                    const offset = header ? header.offsetHeight + 20 : 20;
                    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
                }
            }
        });
    });

    // Back to Top
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('visible', window.pageYOffset > 500);
        });
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Contact Form with mailto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const formMessage = this.querySelector('.form-message');
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            const name = (formData.get('name') || '') + ' ' + (formData.get('firstname') || '');
            const email = formData.get('email') || '';
            const phone = formData.get('phone') || '';
            const service = formData.get('service') || '';
            const message = formData.get('message') || '';

            const subject = encodeURIComponent('Solicitare website - ' + service);
            const body = encodeURIComponent(
                'Nume: ' + name.trim() + '\n' +
                'Email: ' + email + '\n' +
                'Telefon: ' + phone + '\n' +
                'Serviciu solicitat: ' + service + '\n\n' +
                'Mesaj:\n' + message
            );

            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Se procesează...';

            window.location.href = 'mailto:office@sima-balazs.legal?subject=' + subject + '&body=' + body;

            setTimeout(() => {
                if (formMessage) {
                    formMessage.className = 'form-message success show';
                    formMessage.innerHTML = '<strong>Mulțumim!</strong> S-a deschis aplicația de email. Trimiteți mesajul pentru a ne contacta sau sunați la <a href="tel:+40771019010">0771 019 010</a>.';
                }
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                this.reset();
            }, 500);
        });
    }

    // Active nav link
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-main a, .sidebar-nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
            const dropdown = link.closest('.nav-dropdown');
            if (dropdown) {
                dropdown.querySelector('.nav-dropdown-toggle')?.classList.add('active');
            }
        }
    });
});
