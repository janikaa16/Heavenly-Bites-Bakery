document.addEventListener('DOMContentLoaded', function() {
    // 1. Toggle Menu Navigasi Mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('#header nav');

    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        // Mengganti ikon
        const icon = menuToggle.querySelector('i');
        if (nav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // 2. Animasi Scroll (Animate-Up)
    const productCards = document.querySelectorAll('.animate-up');
    
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.2 // trigger saat 20% item terlihat
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Berhenti mengamati setelah muncul
            }
        });
    }, observerOptions);

    productCards.forEach(card => {
        observer.observe(card);
    });

});

// 3. Fungsi CTA (Call to Action) WhatsApp
function redirectToWhatsapp(productName = "Heavenly Bites Bakery") {
    const phoneNumber = "6283890492680"; // Format internasional (tanpa +)
    let message;
    
    if (productName === "Pemesanan Umum") {
        message = encodeURIComponent("Halo Heavenly Bites Bakery, saya ingin bertanya tentang pemesanan produk Anda.");
    } else {
        message = encodeURIComponent(`Halo, saya tertarik untuk memesan produk *${productName}*. Mohon info lebih lanjut.`);
    }

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, '_blank');
    
    // Mencegah navigasi default tombol
    return false;
}