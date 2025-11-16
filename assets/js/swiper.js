/**
 * Initialisation du carrousel Swiper - Effect Coverflow
 */
document.addEventListener('DOMContentLoaded', function() {
    if (typeof Swiper === 'undefined') {
        console.error('Swiper non chargé !');
        return;
    }
    
    var swiper = new Swiper(".mySwiper", {
        effect: "coverflow",
        loop: true,
        initialSlide: 5, //
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",
        speed: 300,
        coverflowEffect: {
            rotate: 55,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: false,
        },
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
            reverseDirection: true,
        }
    });
    
    console.log('✅ Swiper Coverflow initialisé !');
});