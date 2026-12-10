/* =========================================================
   AMANDA LIU — PORTFOLIO
   Vanilla JS: nav toggle, scroll reveal, hand-drawn thread
   lines drawn on scroll, pointer tilt on collage frames and
   hero letter tiles, and a lightweight lightbox for gallery
   images.
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.add('js-enabled');

  /* ---------- NAV TOGGLE ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navMenu = document.getElementById('nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var open = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    Array.prototype.forEach.call(navMenu.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () {
        navMenu.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- SCROLL REVEAL ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(revealEls, function (el) {
        el.classList.add('revealed');
      });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
      Array.prototype.forEach.call(revealEls, function (el) { io.observe(el); });
    }
  }

  /* ---------- HAND-DRAWN THREAD LINES, DRAWN ON SCROLL ---------- */
  var threadPaths = document.querySelectorAll('.thread-line path');
  if (threadPaths.length && !reduceMotion && 'IntersectionObserver' in window) {
    Array.prototype.forEach.call(threadPaths, function (path) {
      if (!path.getTotalLength) { return; }
      var len = path.getTotalLength();
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      path.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(.3,.8,.3,1)';
      var tio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.strokeDashoffset = '0';
            tio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      tio.observe(path);
    });
  }

  /* ---------- POINTER TILT (collage frames, gallery images, hero tiles) ---------- */
  if (!reduceMotion && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    var tiltEls = document.querySelectorAll('[data-tilt]');
    Array.prototype.forEach.call(tiltEls, function (el) {
      var frame = null;
      el.addEventListener('pointermove', function (e) {
        var rect = el.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        var rotateX = (y * -6).toFixed(2);
        var rotateY = (x * 8).toFixed(2);
        if (frame) { cancelAnimationFrame(frame); }
        frame = requestAnimationFrame(function () {
          el.style.transform =
            'rotate(' + (x * 2).toFixed(2) + 'deg) ' +
            'perspective(700px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale(1.02)';
        });
      });
      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ---------- LIGHTBOX ---------- */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    var lightboxImg = document.getElementById('lightbox-img');
    var lightboxCaption = document.getElementById('lightbox-caption');
    var closeBtn = lightbox.querySelector('.lightbox-close');
    var openers = document.querySelectorAll('.gallery-img');

    function openLightbox(src, alt, caption) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || '';
      lightboxCaption.textContent = caption || '';
      lightbox.hidden = false;
      requestAnimationFrame(function () { lightbox.classList.add('open'); });
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(function () {
        lightbox.hidden = true;
        lightboxImg.src = '';
      }, 250);
    }

    Array.prototype.forEach.call(openers, function (img) {
      img.addEventListener('click', function () {
        var figure = img.closest('figure');
        var cap = figure ? figure.querySelector('figcaption') : null;
        openLightbox(img.currentSrc || img.src, img.alt, cap ? cap.textContent : '');
      });
    });
    if (closeBtn) { closeBtn.addEventListener('click', closeLightbox); }
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) { closeLightbox(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) { closeLightbox(); }
    });
  }
})();