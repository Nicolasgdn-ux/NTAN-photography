/* ═══════════════════════════════════════════════════════
   NATHANIEL TAN PHOTOGRAPHY — premium interactions
   ═══════════════════════════════════════════════════════ */

'use strict';

/* ── Loader ─────────────────────────────────────────────── */
(function initLoader() {
    const loader = document.getElementById('loader');
    const bar = document.getElementById('loader-bar');
    if (!loader) return;

    let progress = 0;
    const tick = () => {
        progress += Math.random() * 18;
        if (progress > 100) progress = 100;
        bar.style.width = progress + '%';
        if (progress < 100) {
            setTimeout(tick, 80 + Math.random() * 80);
        } else {
            setTimeout(() => {
                loader.classList.add('loaded');
                document.body.classList.add('page-ready');
                // trigger hero image zoom-out
                const heroImg = document.getElementById('hero-img');
                if (heroImg) heroImg.classList.add('loaded');
                // run initial reveals
                triggerVisibleReveals();
                // start counters
                scheduleCounters();
            }, 350);
        }
    };
    tick();
})();

/* ── Custom Cursor ──────────────────────────────────────── */
(function initCursor() {
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    if (!cursor || !follower) return;
    if (window.matchMedia('(pointer: coarse)').matches) return; // touch device

    let mx = 0, my = 0;
    let fx = 0, fy = 0;
    let raf;

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        cursor.style.left = mx + 'px';
        cursor.style.top = my + 'px';
    });

    const animateFollower = () => {
        fx += (mx - fx) * 0.12;
        fy += (my - fy) * 0.12;
        follower.style.left = fx + 'px';
        follower.style.top = fy + 'px';
        raf = requestAnimationFrame(animateFollower);
    };
    animateFollower();

    // Cursor states
    const interactives = document.querySelectorAll('a, button, .service-card, .gallery-item, .why-card, .pricing-card');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
            follower.style.transform = 'translate(-50%,-50%) scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%,-50%) scale(1)';
            follower.style.transform = 'translate(-50%,-50%) scale(1)';
        });
    });
})();

/* ── Navigation ─────────────────────────────────────────── */
(function initNav() {
    const nav = document.getElementById('nav');
    const burger = document.getElementById('nav-burger');
    const menu = document.getElementById('mobile-menu');
    const close = document.getElementById('mobile-menu-close');
    if (!nav) return;

    // Scroll state
    const onScroll = () => {
        nav.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile menu
    const openMenu = () => { menu.classList.add('open'); document.body.style.overflow = 'hidden'; };
    const closeMenu = () => { menu.classList.remove('open'); document.body.style.overflow = ''; };
    burger?.addEventListener('click', openMenu);
    close?.addEventListener('click', closeMenu);

    // Close on link click
    menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
})();

/* ── Smooth Scroll for anchor links ─────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if (id === '#') { window.scrollTo({ top: 0, behavior: 'smooth' }); e.preventDefault(); return; }
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const navH = document.getElementById('nav')?.offsetHeight || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});

/* ── Scroll-reveal animations ───────────────────────────── */
function triggerVisibleReveals() {
    const all = document.querySelectorAll('.reveal-up, .reveal-img');
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const delay = parseFloat(el.dataset.delay || 0);
            setTimeout(() => el.classList.add('visible'), delay * 1000);
            io.unobserve(el);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    all.forEach(el => io.observe(el));
}

/* ── Animated Counters ──────────────────────────────────── */
function scheduleCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            animateCounter(entry.target);
            io.unobserve(entry.target);
        });
    }, { threshold: 0.5 });
    counters.forEach(el => io.observe(el));
}

function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();

    const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // ease out quart
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString();
    };
    requestAnimationFrame(step);
}

/* ── Parallax hero ──────────────────────────────────────── */
(function initParallax() {
    const heroImg = document.getElementById('hero-img');
    if (!heroImg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onScroll = () => {
        const scrolled = window.scrollY;
        const rate = scrolled * 0.4;
        heroImg.style.transform = `scale(1) translateY(${rate}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ── Testimonials Swiper ────────────────────────────────── */
(function initSwiper() {
    if (typeof Swiper === 'undefined') return;
    new Swiper('.testimonials-swiper', {
        loop: true,
        speed: 700,
        autoplay: { delay: 5000, disableOnInteraction: false },
        grabCursor: true,
        centeredSlides: true,
        pagination: {
            el: '.testimonials-pagination',
            clickable: true,
        },
        effect: 'fade',
        fadeEffect: { crossFade: true },
    });
})();

/* ── Magnetic buttons ────────────────────────────────────── */
(function initMagneticButtons() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.btn-gold, .btn-ghost').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
})();

/* ── Gallery hover tilt ─────────────────────────────────── */
(function initTilt() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.gallery-item').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const xPct = (e.clientX - rect.left) / rect.width - 0.5;
            const yPct = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(800px) rotateY(${xPct * 6}deg) rotateX(${-yPct * 6}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
})();

/* ── Contact form ────────────────────────────────────────── */
(function initForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = form.querySelector('[type="submit"]');
        const span = btn.querySelector('span');
        const icon = btn.querySelector('i');

        btn.disabled = true;
        span.textContent = 'Sending…';
        icon.className = 'fa fa-spinner fa-spin';

        // Simulate send (replace with real form action)
        setTimeout(() => {
            span.textContent = 'Enquiry Sent!';
            icon.className = 'fa fa-check';
            btn.style.background = '#4caf79';
            form.reset();
            setTimeout(() => {
                span.textContent = 'Send Enquiry';
                icon.className = 'fa fa-arrow-right';
                btn.style.background = '';
                btn.disabled = false;
            }, 4000);
        }, 1800);
    });
})();

/* ── Staggered hero text on load ─────────────────────────── */
window.addEventListener('load', () => {
    // Add delay attributes to hero elements if not set
    document.querySelectorAll('.hero [data-delay]').forEach(el => {
        // already handled by CSS transitions; just ensure they become visible
        setTimeout(() => el.classList.add('visible'), parseFloat(el.dataset.delay || 0) * 1000 + 600);
    });
});

/* ── Active nav link highlight on scroll ─────────────────── */
(function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link');
    if (!sections.length || !links.length) return;

    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            links.forEach(l => {
                l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
            });
        });
    }, { threshold: 0.4 });

    sections.forEach(s => io.observe(s));
})();

/* ── About image parallax on scroll ─────────────────────── */
(function initAboutParallax() {
    const img = document.querySelector('.about-img');
    if (!img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onScroll = () => {
        const rect = img.closest('.about-media').getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const offset = (progress - 0.5) * 60;
        img.style.transform = `translateY(${offset}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ── Services cards stagger ──────────────────────────────── */
(function staggerServiceCards() {
    const cards = document.querySelectorAll('.service-card');
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const idx = parseInt(entry.target.dataset.delay * 10 || 0);
            setTimeout(() => entry.target.classList.add('visible'), idx * 100);
            io.unobserve(entry.target);
        });
    }, { threshold: 0.1 });
    cards.forEach(c => io.observe(c));
})();

/* ── Number formatting helpers ───────────────────────────── */
function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }
