document.addEventListener("DOMContentLoaded", () => {
    // 1. تحديد العناصر
    const header = document.querySelector('header');
    const backToTopBtn = document.getElementById('backToTopBtn');
    const mugContainer = document.querySelector('.hero-image-content');

    // 2. توزيع كلاسات الأنيميشن "الجبارة" أوتوماتيكياً
    const addAnim = (selector, animClass) => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('anim-hidden', animClass);
        });
    };

    // قسم الهيرو (نصوص بتدخل من الشمال والصورة بتعمل زووم)
    addAnim('.hero-subtitle', 'anim-left');
    addAnim('.hero-title', 'anim-left');
    addAnim('.hero-desc', 'anim-left');
    addAnim('.hero-buttons', 'anim-bottom');
    addAnim('.hero-image-content img', 'anim-zoom');

    // قسم من نحن
    addAnim('.about-image img', 'anim-zoom');
    addAnim('.about-text h2, .about-text .underline, .about-text p', 'anim-right');
    
    // أيقونات السوشيال ميديا بتظهر ورا بعض
    document.querySelectorAll('.social-icons a').forEach((icon, idx) => {
        icon.classList.add('anim-hidden', 'anim-bottom');
        icon.style.transitionDelay = `${idx * 0.15}s`;
    });

    // العناوين الرئيسية
    addAnim('h2.section-title, #menu h2, #more h2', 'anim-bottom');

    // كروت المنيو والمزيد (تأثير دخول من تحت مع تأخير زمني)
    document.querySelectorAll('#menu div, #more div').forEach((card, idx) => {
        card.classList.add('anim-hidden', 'anim-bottom');
        card.style.transitionDelay = `${(idx % 4) * 0.15}s`; 
    });

    // كروت آراء العملاء (تأثير 3D جبار)
    document.querySelectorAll('.testi-card').forEach((card, idx) => {
        card.classList.add('anim-hidden', 'anim-flip');
        card.style.transitionDelay = `${(idx % 5) * 0.15}s`;
    });

    // الفوتر
    document.querySelectorAll('.footer-col').forEach((col, idx) => {
        col.classList.add('anim-hidden', 'anim-bottom');
        col.style.transitionDelay = `${idx * 0.2}s`;
    });

    // 3. تشغيل الأنيميشن لما توصلها بالسكرول
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // تأخير بسيط جداً بيدي نعومة للظهور
                setTimeout(() => {
                    entry.target.classList.add('anim-show');
                }, 50);
                obs.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.anim-hidden').forEach(el => observer.observe(el));

    // 4. إعداد الماج لتأثير الـ Parallax
    if (mugContainer) {
        mugContainer.style.position = 'relative';
        mugContainer.style.zIndex = '999';
        mugContainer.style.transition = 'none'; 
    }

    // 5. محرك السكرول (هيدر زجاجي + Parallax + زرار الصعود)
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                let scrollY = window.scrollY;

                // الهيدر
                if (scrollY > 50) {
                    header.style.backgroundColor = 'rgba(33, 16, 9, 0.9)'; 
                    header.style.backdropFilter = 'blur(10px)'; 
                    header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)';
                } else {
                    header.style.backgroundColor = 'transparent';
                    header.style.backdropFilter = 'none';
                    header.style.boxShadow = 'none';
                }

                // زرار الصعود
                if (backToTopBtn) {
                    backToTopBtn.style.display = scrollY > 400 ? 'block' : 'none';
                }

                // الـ Parallax للماج
                if (mugContainer) {
                    let translateY = scrollY * 0.25;
                    let rotate = scrollY * 0.05;
                    let opacity = Math.max(0, 1 - (scrollY / 700)); 
                    let scale = Math.max(0.5, 1 - (scrollY / 1500)); 

                    mugContainer.style.transform = `translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`;
                    mugContainer.style.opacity = opacity;
                }

                ticking = false;
            });
            ticking = true;
        }
    });

    // 6. تشغيل زرار الصعود الناعم
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 7. تمرير ناعم عند الضغط على المنيو
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector('header');
    const mug = document.querySelector('.hero-image-content img');

    // 1. توزيع الأنيميشن المتقدم
    const selectors = [
        '.hero-text-content', '.about-image', '.about-text', 
        '#menu div', '#more div', '.testi-card', '.footer-col', 'h2'
    ];
    
    selectors.forEach(sel => {
        document.querySelectorAll(sel).forEach((el, i) => {
            el.classList.add('reveal-ultimate');
            // تأخير متسلسل ذكي
            el.style.transitionDelay = `${(i % 4) * 0.1}s`;
        });
    });

    // 2. محرك الظهور (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-ultimate').forEach(el => observer.observe(el));

    // 3. تأثير الإمالة الاحترافي (3D Tilt Effect)
    const cards = document.querySelectorAll('#menu div, #more div, .testi-card');
    
    cards.forEach(card => {
        card.classList.add('tilt-card');
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `rotateX(0) rotateY(0) scale(1)`;
        });
    });

    // 4. السكرول السينمائي (Parallax + Header + Mug)
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        // تحريك المج مع تأثير "التصغير والاختفاء" السينمائي
        if (mug) {
            const speed = 0.4;
            const opacity = 1 - (currentScroll / 800);
            const scale = 1 - (currentScroll / 2000);
            mug.style.transform = `translateY(${currentScroll * speed}px) rotate(${currentScroll * 0.1}deg) scale(${scale})`;
            mug.style.opacity = opacity > 0 ? opacity : 0;
        }

        // تأثير الهيدر الزجاجي المتقدم
        if (currentScroll > 100) {
            header.style.background = 'rgba(33, 16, 9, 0.85)';
            header.style.backdropFilter = 'blur(15px)';
            header.style.padding = '10px 0';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'transparent';
            header.style.backdropFilter = 'none';
            header.style.padding = '20px 0';
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

    // 5. Magnetic Buttons (أزرار مغناطيسية)
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0, 0)`;
        });
    });
});