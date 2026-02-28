document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 2. Simple Scroll Animation Observer (Simulating AOS)
    const fadeElements = document.querySelectorAll('[data-aos]');

    // Set initial classes
    fadeElements.forEach(el => {
        const animationType = el.getAttribute('data-aos');
        el.classList.add(`aos-${animationType}`);

        const delay = el.getAttribute('data-aos-delay');
        if (delay) {
            el.style.transitionDelay = `${delay}ms`;
        }
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                // Optional: Stop observing once animated if we only want it to happen once
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // 3. Counter Animation for Stats
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasCounted) {
            hasCounted = true;

            counters.forEach(counter => {
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;

                    // Specific logic for decimal (Engagement Rate)
                    const isDecimal = target % 1 !== 0;

                    const speed = 40; // lower is slower
                    const inc = target / speed;

                    if (count < target) {
                        if (isDecimal) {
                            counter.innerText = (count + inc).toFixed(1);
                        } else {
                            counter.innerText = Math.ceil(count + inc);
                        }
                        setTimeout(updateCount, 40);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            });
        }
    }, { threshold: 0.5 });

    const statsSection = document.getElementById('stats');
    if (statsSection) {
        counterObserver.observe(statsSection);
    }

    // 4. Video Hover Play Logic for "Brand Wall" and "Gallery"
    const hoverVideos = document.querySelectorAll('.hover-play');

    hoverVideos.forEach(video => {
        video.addEventListener('mouseenter', () => {
            let playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(_error => {
                    // Auto-play was prevented
                });
            }
        });

        video.addEventListener('mouseleave', () => {
            video.pause();
        });
    });
});
