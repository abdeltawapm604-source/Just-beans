document.addEventListener("DOMContentLoaded", function() {

    const header = document.querySelector('header');
    header.style.transition = 'all 0.4s ease';
    header.style.position = 'sticky';
    header.style.top = '0';
    header.style.zIndex = '1000';

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(33, 16, 9, 0.9)'; 
            header.style.backdropFilter = 'blur(10px)'; 
            header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)';
        } else {
            header.style.backgroundColor = 'transparent';
            header.style.backdropFilter = 'none';
            header.style.boxShadow = 'none';
        }
    });

    
    document.querySelector('.hero-text-content')?.classList.add('reveal-left');
    document.querySelector('.hero-image-content')?.classList.add('reveal-right');
    document.querySelector('.about-image')?.classList.add('reveal-left');
    document.querySelector('.about-text')?.classList.add('reveal-right');
    
    document.querySelectorAll('h2').forEach(h2 => h2.classList.add('reveal-bottom'));

    const allCards = document.querySelectorAll('#menu div, #more div, .testi-card, .footer-col');
    allCards.forEach((card, index) => {
        card.classList.add('reveal-bottom');
        card.style.transitionDelay = `${(index % 4) * 0.15}s`; 
    });

    // 3. محرك الأنيميشن (Intersection Observer)
    const observerOptions = {
        threshold: 0.15, 
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-left, .reveal-right, .reveal-bottom').forEach(el => {
        observer.observe(el);
    });

});