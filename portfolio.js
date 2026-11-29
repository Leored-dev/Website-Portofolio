const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-menu ul li');
const liquid = document.querySelector('.liquid');
let isNavigatingByClick = false;

let previousIndex = 0;

function updateActiveMenu(index) {
    if (!navItems[index]) return;

    const distance = Math.abs(index - previousIndex);

    let duration;

    if (distance <= 1) {
        duration = 0.5;
    } else if (distance <= 3) {
        duration = 0.7;
    } else {
        duration = 1;
    }

    liquid.style.transitionDuration = `${duration}s, 0.3s`;

    navItems.forEach(item => item.classList.remove('active'));

    navItems[index].classList.add('active');
    liquid.style.setProperty('--active-index', index);

    previousIndex = index;
}

navItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        const targetLink = item.querySelector('a');
        const targetSection = document.querySelector(targetLink.getAttribute('href'));

        if (targetSection && Math.abs(targetSection.getBoundingClientRect().top) > 5) {
            isNavigatingByClick = true;
        }

        updateActiveMenu(index);
    });
});

window.addEventListener('scroll', () => {
     if (isNavigatingByClick) return;
    let currentSectionId = '';
   

    // Cek setiap section untuk mencari mana yang sedang berada di layar
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        // Angka 250 adalah toleransi jarak agar pindah sebelum judul mentok ke atas
        if (window.scrollY >= sectionTop - 250) {
            currentSectionId = section.getAttribute('id');
        }
    });

    // Cocokkan ID section yang aktif dengan atribut href pada menu navbar
    navItems.forEach((item, index) => {
        const link = item.querySelector('a');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
            updateActiveMenu(index);
        }
    });
});

window.addEventListener('scrollend', () => {
    isNavigatingByClick = false;
});

// 1. Pilih semua elemen yang ingin diberi animasi muncul saat di-scroll
const elementsToReveal = document.querySelectorAll(
    '.about-card, .education-card, .skill-box, .portfolio-card, .contact-card, .google-maps'
);

// 2. Pasang kelas awal '.reveal' ke semua elemen tersebut
elementsToReveal.forEach(el => el.classList.add('reveal'));

// 3. Buat sensor IntersectionObserver
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Jika elemen sudah masuk ke dalam layar (isIntersecting)
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // Hentikan pemantauan agar animasi hanya berjalan 1x (lebih ringan & elegan)
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15 // Animasi mulai jalan saat 15% bagian kartu sudah terlihat di layar
});

// 4. Jalankan sensor untuk setiap elemen
elementsToReveal.forEach(el => observer.observe(el));


// ===== LOGIKA MENU HAMBURGER (MOBILE) =====
const hamburgerBtn = document.getElementById('hamburger-btn');
const navMenu = document.querySelector('.nav-menu');

// Buka / tutup menu saat ikon hamburger diklik
hamburgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');

    // Ganti ikon garis tiga <-> silang (X) lewat class 'active'
    hamburgerBtn.classList.toggle('active', navMenu.classList.contains('open'));
});

// Otomatis tutup menu setelah salah satu link navigasi diklik di HP
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburgerBtn.classList.remove('active');
    });
});

// ===== CANVA AUTO SLIDER =====

const canvaSliders = document.querySelectorAll('.canva-slider');

canvaSliders.forEach(slider => {
    const slides = slider.querySelectorAll('.canva-slide');
    const dots = slider.querySelectorAll('.slider-dots span');
    const parentCard = slider.closest('.portfolio-card'); 
    if (slides.length === 0) return;

    let currentIndex = 0;

    // Posisi awal
    slides.forEach((slide, index) => {
        slide.style.transform = index === 0  ? 'translateX(0)' : 'translateX(100%)';
         slide.classList.toggle('active', index === 0);
         dots[index]?.classList.toggle('active', index === 0);  
           
    });

    setInterval(() => {
        const nextIndex = (currentIndex + 1) % slides.length;

        // Gambar sebelumnya bergerak ke kiri
        slides[currentIndex].style.transform = 'translateX(-100%)';
        slides[currentIndex].classList.remove('active');
        dots[currentIndex]?.classList.remove('active');

        // Gambar berikutnya masuk dari kanan
        slides[nextIndex].style.transform = 'translateX(0)';
        slides[nextIndex].classList.add('active');
        dots[nextIndex]?.classList.add('active');

        // Reset posisi gambar sebelumnya
        const previousIndex = currentIndex;
        currentIndex = nextIndex;

        setTimeout(() => {
            slides[previousIndex].style.transform = 'translateX(100%)';
        }, 700);

    }, 3500);


    let slideInterval = startSlider();
    if (parentCard) {
        parentCard.addEventListener('click', (e) => {
            // Jangan hentikan jika yang diklik adalah tombol "Lihat Poster"
            if (e.target.closest('a')) return;

            if (!isPaused) {
                clearInterval(slideInterval); // Berhentikan pergeseran gambar
                isPaused = true;
            } else {
                slideInterval = startSlider(); // Lanjutkan lagi jika diklik kedua kalinya
                isPaused = false;
            }
        });
    }
});