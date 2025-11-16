// main.js (child theme)
console.log('JS child connecté');

/* ------------------------------------------------------------------ */
/* 1) no-js -> js + fade-in global                                    */
/* ------------------------------------------------------------------ */
(function () {
  const root = document.documentElement;              // <html>

  // Bascule les classes pour activer les styles "avec JS"
  root.classList.remove('no-js');
  root.classList.add('js');

  // Quand on est prêt, on ajoute .is-loaded pour déclencher le fade-in CSS
  const reveal = () => root.classList.add('is-loaded');

  // Respecte l’accessibilité : pas d’animation si l’utilisateur réduit les motions
  const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Double rAF = on attend 1 frame de peinture avant d’ajouter .is-loaded
  const startReveal = () => {
    if (prefersReduce) { reveal(); return; }
    requestAnimationFrame(() => requestAnimationFrame(reveal));
  };

  // Lance une seule fois quand le DOM est prêt
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startReveal, { once: true });
  } else {
    startReveal();
  }
})();

/* ------------------------------------------------------------------ */
/* 2) Titres au scroll (split en mots + IntersectionObserver)          */
/* ------------------------------------------------------------------ */
(function () {
  // Transforme "Mon Titre Ici" -> <span class="word">Mon</span> <span class="word">Titre</span> ...
  const splitWords = (el) => {
    if (el.dataset.split === '1') return; // garde-fou (ne pas doubler)
    const txt = (el.textContent || '').trim().replace(/\s+/g, ' ');
    el.textContent = '';
    if (!txt) { el.dataset.split = '1'; return; }

    const parts = txt.split(' ');
    parts.forEach((w, i) => {
      const span = document.createElement('span');
      span.className = 'word';
      span.textContent = w;
      el.appendChild(span);
      // espace réel ENTRE les spans (sinon l'espace est "mangé" par inline-block)
      if (i < parts.length - 1) el.appendChild(document.createTextNode(' '));
    });
    el.dataset.split = '1';
  };

  const initIO = () => {
    const titles = document.querySelectorAll(
      '#story h2, #characters h3, #place h3, #studio h2'
    );
    if (!titles.length) return;

    titles.forEach(splitWords);

    const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Sans IO ou si reduce-motion : on rend tout visible immédiatement
    if (prefersReduce || !('IntersectionObserver' in window)) {
      titles.forEach(t => t.classList.add('in'));
      return;
    }

    // IO = ajoute .in quand le titre entre dans le viewport (déclenche les transitions CSS)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, {
      threshold: 0,
      rootMargin: '0px 0px -20% 0px' // on déclenche un peu avant le bas du viewport
    });

    titles.forEach(t => io.observe(t));
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIO, { once: true });
  } else {
    initIO();
  }
})();
/* ------------------------------------------------------------------ */
/* 3) HERO : vidéo statique (autoplay), logo 100% sticky en CSS        */
/* ------------------------------------------------------------------ */
(function () {
  const video = document.getElementById('background-video');
  if (!video) return;

  // Autoplay silencieux (muted + playsinline => compatible mobile/desktop)
  const tryPlay = () => video.play().catch(() => {}); // silencieux si bloqué par le navigateur
  (video.readyState >= 2)
    ? tryPlay()
    : video.addEventListener('canplay', tryPlay, { once: true });

  // Sécurité : aucune transformation appliquée par JS → la vidéo reste fixe
  video.style.transform = '';

  // Important : on NE TOUCHE PAS au logo ici (sticky géré uniquement par le CSS)
})();
