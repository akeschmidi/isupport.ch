// Screenshot lightbox: gallery links open the full image in a native <dialog>; arrows step through the same gallery.
const galleries = document.querySelectorAll('.gallery');

if (galleries.length) {
    const lightbox = document.createElement('dialog');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('aria-label', 'Screenshot');
    lightbox.innerHTML = `
        <button type="button" class="lightbox-close" aria-label="Schliessen">&times;</button>
        <button type="button" class="lightbox-prev" aria-label="Vorheriges Bild">&lsaquo;</button>
        <figure><img alt=""><figcaption></figcaption></figure>
        <button type="button" class="lightbox-next" aria-label="Nächstes Bild">&rsaquo;</button>
    `;
    document.body.append(lightbox);

    const image = lightbox.querySelector('img');
    const caption = lightbox.querySelector('figcaption');
    let links = [];
    let index = 0;

    const show = (i) => {
        index = (i + links.length) % links.length;
        const thumb = links[index].querySelector('img');
        image.src = links[index].href;
        image.alt = thumb.alt;
        caption.textContent = thumb.alt;
    };

    galleries.forEach((gallery) => {
        gallery.addEventListener('click', (event) => {
            const link = event.target.closest('a');
            if (!link) return;
            event.preventDefault();
            links = [...gallery.querySelectorAll('a')];
            show(links.indexOf(link));
            lightbox.showModal();
        });
    });

    lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(index - 1));
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(index + 1));
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') show(index - 1);
        if (event.key === 'ArrowRight') show(index + 1);
    });
}

// Smooth scroll-reveal animations (progressive enhancement, respects reduced motion).
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('has-reveal');

    const revealGroups = [
        '.hero-apps .app-tile',
        '.facts div',
        '.features .feature',
        '.steps li',
        '.stats div',
        '.contact-card'
    ];

    revealGroups.forEach((selector) => {
        document.querySelectorAll(selector).forEach((el, index) => {
            el.style.setProperty('--reveal-delay', `${(index % 6) * 65}ms`);
        });
    });

    const revealTargets = document.querySelectorAll(
        '.section-head, .hero-apps .app-tile, .showcase, .facts div, .feature, .steps li, .cta, .about, .stats div, .contact-card'
    );

    revealTargets.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
}
