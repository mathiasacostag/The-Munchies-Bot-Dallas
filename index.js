/* =========================================================
   THE MUNCHIES BOT — index.js
   Todo el código va envuelto en DOMContentLoaded para
   garantizar que el DOM ya existe cuando se ejecuta.
   ========================================================= */

console.log('THE MUNCHIES BOT: index.js cargado correctamente.');

document.addEventListener('DOMContentLoaded', function () {

  console.log('THE MUNCHIES BOT: DOM listo, iniciando SPA...');

  /* ---------------------------------------------------------
     1) MANEJO DE VISTAS (SPA)
     Escucha clicks en .nav-link y .nav-trigger, lee data-target
     y alterna la clase .active en las secciones .view
  --------------------------------------------------------- */

  const views = document.querySelectorAll('.view');
  const navTargets = document.querySelectorAll('.nav-link, .nav-trigger');

  console.log('Vistas encontradas:', views.length, '| Elementos de navegación encontrados:', navTargets.length);

  if (views.length === 0 || navTargets.length === 0) {
    console.error('THE MUNCHIES BOT: no se encontraron .view o .nav-link/.nav-trigger. Revisa que index.html tenga esas clases.');
  }

  function showView(targetId) {
    if (!targetId) return;

    const targetView = document.getElementById(targetId);
    if (!targetView) {
      console.warn('THE MUNCHIES BOT: no existe la vista "' + targetId + '"');
      return;
    }

    views.forEach(function (view) {
      view.classList.remove('active');
    });
    targetView.classList.add('active');

    // Sincroniza el estado visual del menú (solo los .nav-link)
    document.querySelectorAll('.nav-link').forEach(function (link) {
      const isActive = link.dataset.target === targetId;
      link.classList.toggle('active', isActive);
    });

    // Cierra el menú móvil si estaba abierto
    const navList = document.getElementById('navList');
    const navToggle = document.getElementById('navToggle');
    if (navList && navList.classList.contains('open')) {
      navList.classList.remove('open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navTargets.forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      console.log('Clic detectado, data-target =', this.dataset.target);
      showView(this.dataset.target);
    });
  });

  /* Menú hamburguesa (móvil) */
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');

  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      const isOpen = navList.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* ---------------------------------------------------------
     2) SLIDER DE FOTOS
     Calcula transform: translateX() sobre #sliderTrack según
     el índice activo. Cada .slide ocupa 100% del ancho visible.
  --------------------------------------------------------- */

  const sliderTrack = document.getElementById('sliderTrack');

  if (sliderTrack) {
    const slides = sliderTrack.querySelectorAll('.slide');
    const totalSlides = slides.length;
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dotsContainer = document.getElementById('sliderDots');

    let currentIndex = 0;
    let autoplayTimer = null;

    function updateSlider() {
      const offsetPercent = currentIndex * -100;
      sliderTrack.style.transform = 'translateX(' + offsetPercent + '%)';

      if (dotsContainer) {
        dotsContainer.querySelectorAll('.slider-dot').forEach(function (dot, i) {
          dot.classList.toggle('active', i === currentIndex);
        });
      }
    }

    function goToSlide(index) {
      // Ciclo infinito: si se pasa del final vuelve al inicio y viceversa
      currentIndex = (index + totalSlides) % totalSlides;
      updateSlider();
    }

    function startAutoplay() {
      stopAutoplay();
      autoplayTimer = setInterval(function () {
        goToSlide(currentIndex + 1);
      }, 6000);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    // Construye los indicadores (dots) dinámicamente
    if (dotsContainer && totalSlides > 0) {
      slides.forEach(function (_, i) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Ir a la imagen ' + (i + 1));
        dot.addEventListener('click', function () {
          goToSlide(i);
        });
        dotsContainer.appendChild(dot);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(currentIndex + 1);
      });
    }

    const sliderEl = document.getElementById('slider');
    if (sliderEl) {
      sliderEl.addEventListener('mouseenter', stopAutoplay);
      sliderEl.addEventListener('mouseleave', startAutoplay);
    }

    updateSlider();
    if (totalSlides > 1) startAutoplay();
  }

  /* ---------------------------------------------------------
     3) FORMULARIO DE CONTACTO (envío simulado en front-end)
  --------------------------------------------------------- */

  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const status = document.getElementById('formStatus');
      if (status) {
        status.textContent = 'Mensaje enviado. Te contactaremos pronto.';
      }
      contactForm.reset();
    });
  }

});
