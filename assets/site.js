/* ============================================================
   SaveALife Mission Hospital — shared header, footer & reviews
   Injected into every page so it stays identical to the main site.
   ============================================================ */
(function () {
  var WA = "https://wa.me/2347044000138";
  var APPT = "https://savealifehospital.com/Appt";
  var LOGIN = "https://savealifehospital.com/login"; /* dev: wire to real login/portal */
  var SITE = "https://savealifehospital.com";
  var WA_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.14-.18.19-.3.29-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.12-.27-.2-.57-.35z"/><path d="M12 2a10 10 0 0 0-8.6 15.06L2 22l5.05-1.32A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3 .78.8-2.92-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>';

  /* ---------- HEADER (faithful to live navbar) ---------- */
  var header =
  '<header class="navbar"><div class="container navbar__inner">' +
    '<a class="navbar__logo" href="' + SITE + '/"><img class="navbar__logo-img" src="../assets/logo2.png" alt="SaveALife Mission Hospital"></a>' +
    '<button class="navtoggle" aria-label="Menu" aria-expanded="false"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>' +
    '<nav class="navbar__nav"><ul class="navbar__links">' +
      '<li><a href="' + SITE + '/">Home</a></li>' +
      '<li><a href="' + APPT + '">Book Appointment</a></li>' +
      '<li><a href="' + SITE + '/about">About</a></li>' +
      '<li class="navbar__drop"><a href="../services/index.html">Services <svg class="navbar__caret" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg></a>' +
        '<div class="navbar__dropmenu">' +
          '<a href="../services/interventional-cardiology.html">Interventional Cardiology</a>' +
          '<a href="../services/kidney-transplant.html">Kidney Transplant</a>' +
          '<a href="../services/robotic-knee-replacement.html">Robotic Knee Replacement</a>' +
          '<a href="../services/spine-surgery.html">Spine Surgery</a>' +
          '<a href="../services/ivf-fertility.html">IVF &amp; Fertility</a>' +
          '<a href="../services/emergency-trauma.html">Emergency &amp; Trauma</a>' +
          '<a class="viewall" href="../services/index.html">View all services →</a>' +
        '</div></li>' +
      '<li><a href="' + SITE + '/gallery">Gallery</a></li>' +
      '<li><a href="' + SITE + '/tour">Take a Tour</a></li>' +
      '<li><a href="' + SITE + '/store">Our Store</a></li>' +
      '<li><a href="' + SITE + '/contact">Contact Us</a></li>' +
    '</ul></nav>' +
    '<div class="navbar__actions">' +
      '<a class="navbar__btn" href="' + WA + '" target="_blank" rel="noopener">' + WA_ICON + '<span>Talk to a Doctor</span></a>' +
      '<a class="navbar__btn navbar__btn--login" href="' + LOGIN + '"><span>Login/Sign Up</span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>' +
    '</div>' +
  '</div></header>';

  /* ---------- FOOTER (matches live site exactly) ---------- */
  function svc(href, label){ return '<li><a href="../services/' + href + '">' + label + '</a></li>'; }
  function loc(href, name, addr){ return '<div><a href="../locations/' + href + '"><b>' + name + '</b></a><span>' + addr + '</span></div>'; }

  var footer =
  '<footer class="footer">' +
    '<div class="footer__top"><div class="container footer__top-inner">' +
      '<div class="footer__cta-text"><h3>Ready to experience world-class healthcare?</h3><p>Book your appointment today — no need to travel abroad.</p></div>' +
      '<a class="btn-primary" href="' + APPT + '" style="background:#fff;color:#075d96;">Book Appointment →</a>' +
    '</div></div>' +
    '<div class="footer__main"><div class="container footer__grid">' +
      '<div class="footer__brand">' +
        '<div class="footer__logo"><img src="../assets/logo2.png" alt="SaveALife Mission Hospital"></div>' +
        '<p class="footer__brand-desc">Africa’s first fully digitalized hospital. Reversing medical tourism towards Africa through unparalleled world-class healthcare services.</p>' +
        '<div class="footer__contact-info">' +
          '<a href="tel:+2348100000651">+234 810 000 0651</a>' +
          '<a href="tel:+2348100000851">+234 810 000 0851</a>' +
          '<a href="mailto:info@savealifehospital.com">info@savealifehospital.com</a>' +
          '<a href="' + SITE + '" target="_blank" rel="noopener">www.savealifehospital.com</a>' +
        '</div>' +
      '</div>' +
      '<div class="footer__col"><h4>Quick Links</h4><ul>' +
        '<li><a href="' + SITE + '/">Home</a></li>' +
        '<li><a href="' + SITE + '/about">About Us</a></li>' +
        '<li><a href="' + SITE + '/gallery">Gallery</a></li>' +
        '<li><a href="' + SITE + '/tour">Take a Tour</a></li>' +
        '<li><a href="' + APPT + '">Book Appointment</a></li>' +
        '<li><a href="' + SITE + '/contact">Contact Us</a></li>' +
      '</ul></div>' +
      '<div class="footer__col"><h4>Our Services</h4><ul>' +
        svc('interventional-cardiology.html','Interventional Cardiology') +
        svc('kidney-transplant.html','Kidney Transplant') +
        svc('robotic-knee-replacement.html','Robotic Knee Surgery') +
        svc('ivf-fertility.html','IVF & Fertility') +
        svc('laser-surgery.html','Laser Surgeries') +
        svc('obstetrics-gynaecology.html','Obstetrics & Gynaecology') +
        svc('emergency-trauma.html','Emergency & Trauma') +
        svc('spine-surgery.html','Orthopaedics') +
      '</ul></div>' +
      '<div class="footer__col footer__col--locations"><h4>Our Locations</h4><div class="footer__loc">' +
        loc('port-harcourt.html','Port Harcourt','#38-44 Uyo Street, Off Stadium Road, Rumuomasi, Rivers State') +
        loc('owerri.html','Owerri','Ellen Johnson Sirleaf Road, Amakohia Owerri') +
        loc('aba.html','Aba','#43 Azikiwe Road by St. Joseph Catholic Church, Aba') +
        loc('onitsha.html','Onitsha','#1 Otigba Crescent, off Niger Drive, Onitsha') +
      '</div></div>' +
    '</div></div>' +
    '<div class="footer__bottom"><div class="container footer__bottom-inner">' +
      '<p>© 2026 SaveALife Mission Hospital. All rights reserved.</p>' +
      '<div class="footer__badges"><span class="footer__badge">ISO 9001 Certified</span><span class="footer__badge">Fully Digitalized</span><span class="footer__badge">Reversing Medical Tourism</span></div>' +
    '</div></div>' +
  '</footer>';

  /* ---------- REVIEWS (real Google reviews) ---------- */
  var REVIEWS = window.SAL_REVIEWS || [];
  function initials(n){ return (n||'').split(' ').map(function(w){return w[0];}).join('').slice(0,2).toUpperCase(); }
  function reviewsHTML(){
    if(!REVIEWS.length) return '';
    var cards = REVIEWS.slice(0,6).map(function(r){
      return '<div class="review"><div class="review__stars">★★★★★</div>' +
        '<p class="review__text">“' + r.text + '”</p>' +
        '<div class="review__foot"><div class="review__avatar">' + initials(r.name) + '</div>' +
        '<div class="review__who"><b>' + r.name + '</b><span>' + (r.meta||'Verified patient') + '</span></div>' +
        '<span class="review__src">' + (r.src||'Google') + '</span></div></div>';
    }).join('');
    return '<div class="container"><div class="section__head"><span class="eyebrow">Patient reviews</span>' +
      '<h2>What our patients say</h2><p class="prose">Real reviews from patients treated at SaveALife Mission Hospital.</p></div>' +
      '<div class="reviews__grid">' + cards + '</div>' +
      '<div class="reviews__foot"><a href="' + SITE + '" target="_blank" rel="noopener">Read more reviews →</a></div></div>';
  }

  /* ---------- Inject + behaviours ---------- */
  function inject(){
    var h = document.querySelector('[data-site-header]'); if(h) h.innerHTML = header;
    var f = document.querySelector('[data-site-footer]'); if(f) f.innerHTML = footer;
    var rv = document.querySelector('[data-site-reviews]');
    if(rv){ var html = reviewsHTML(); if(html){ rv.className = 'section section--tint'; rv.innerHTML = html; } else { rv.style.display='none'; } }
    // mobile menu toggle
    var t = document.querySelector('.navtoggle'), nav = document.querySelector('.navbar__nav');
    if(t && nav){ t.addEventListener('click', function(){ var o = nav.classList.toggle('open'); t.setAttribute('aria-expanded', o); }); }
    // shrink navbar/logo on scroll
    var navbar = document.querySelector('.navbar');
    if(navbar){
      var onScroll = function(){ navbar.classList.toggle('scrolled', window.scrollY > 24); };
      window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
    }
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject); else inject();
})();
