/**
 * NutriVibe Interactive Script
 * Dirancang untuk Presentasi Profesional PJOK
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Animasi Muncul Saat Scroll (Scroll Reveal)
    // Menggunakan Intersection Observer API untuk performa tinggi
    const revealElements = document.querySelectorAll('.detail-card, .img-frame, .member-card, .profile-card');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Hentikan pengamatan jika elemen sudah muncul
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.15 // Elemen akan muncul jika 15% bagian sudah terlihat
    });

    revealElements.forEach(el => {
        // Set state awal melalui JS agar jika JS mati, konten tetap terlihat
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s ease-out";
        revealObserver.observe(el);
    });

    // CSS pendukung untuk animasi di atas (ditambahkan via JS)
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);


    // 2. Smooth Scrolling untuk navigasi internal
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    // 3. Efek Interaktif pada Navbar saat Scroll
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 5%';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.padding = '20px 5%';
            navbar.style.background = '#ffffff';
            navbar.style.backdropFilter = 'none';
        }
    });


    // 4. Logika Presentasi (Opsional)
    // Menampilkan pesan di konsol browser untuk memastikan script jalan
    console.log("%c NutriVibe Web Ready! ", "background: #27ae60; color: white; font-weight: bold; padding: 5px;");
});

/**
 * Tips Presentasi:
 * Tekan tombol F11 di browser untuk tampilan layar penuh.
 * Gunakan tombol scroll mouse perlahan agar animasi muncul dengan cantik.
 */