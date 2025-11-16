// parallaxe.js - Effet parallaxe pour les nuages
console.log('Parallaxe.js chargé');

(function() {
    'use strict';
    
    const init = () => {
        const bigCloud = document.querySelector('.cloud--big');
        const littleCloud = document.querySelector('.cloud--little');
        const placeSection = document.querySelector('#place');
        
        if (!bigCloud || !littleCloud || !placeSection) {
            console.warn('Parallaxe: éléments manquants');
            return;
        }
        
        console.log('Parallaxe: éléments trouvés ✓');
        
        const moveClounds = () => {
            const rect = placeSection.getBoundingClientRect();
            const sectionTop = rect.top;
            const sectionHeight = rect.height;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight && sectionTop > -sectionHeight) {
                // Calcul de progression (0 à 1)
                const progress = Math.max(0, Math.min(1, 
                    (windowHeight - sectionTop) / (windowHeight + sectionHeight)
                ));
                
                // Déplacement de 300px comme demandé dans la maquette
                const movement = progress * 300;
                
                // Les deux nuages bougent vers la gauche
                bigCloud.style.transform = `translateX(-${movement}px)`;
                littleCloud.style.transform = `translateX(-${movement}px)`;
            }
        };
        
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    moveClounds();
                    ticking = false;
                });
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', handleScroll);
        moveClounds();
    };
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();