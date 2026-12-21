function toggleNavDropdown(id, e) {
  e.stopPropagation();
  document.querySelectorAll('.nav-dropdown').forEach(dd => {
    if (dd.id !== id) {
      dd.classList.remove('open');
      const btn = dd.querySelector('.nav-dropdown-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  });
  const target = document.getElementById(id);
  if (target) {
    const isOpen = target.classList.toggle('open');
    const btn = target.querySelector('.nav-dropdown-btn');
    if (btn) btn.setAttribute('aria-expanded', isOpen);
  }
}

function closeAllNavDropdowns() {
  document.querySelectorAll('.nav-dropdown').forEach(dd => {
    dd.classList.remove('open');
    const btn = dd.querySelector('.nav-dropdown-btn');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  });
}

document.addEventListener('click', function (e) {
  if (!e.target.closest('.nav-dropdown')) {
    closeAllNavDropdowns();
  }
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeAllNavDropdowns();
    closeMobileDrawer();
    if (typeof closeLightbox === 'function') closeLightbox();
  }
});

/* MOBILE BURGER MENU & DRAWER */
function toggleMobileDrawer() {
  const drawer = document.getElementById('mobileDrawer');
  const btn = document.getElementById('mobileBurgerBtn');
  if (!drawer || !btn) return;
  const isOpen = drawer.classList.toggle('open');
  btn.classList.toggle('open', isOpen);
  btn.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function closeMobileDrawer() {
  const drawer = document.getElementById('mobileDrawer');
  const btn = document.getElementById('mobileBurgerBtn');
  if (drawer) drawer.classList.remove('open');
  if (btn) {
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', function () {
  const header = document.querySelector('header');
  if (!header) return;
  const navContainer = header.querySelector('.nav-wrap, .nav-bar, .nav-grid');
  if (!navContainer || document.getElementById('mobileBurgerBtn')) return;

  const isIndex = window.location.pathname.endsWith('/') || window.location.pathname.endsWith('index.html') || !window.location.pathname.split('/').pop().includes('.');
  const prefix = isIndex ? '' : 'index.html';

  const burger = document.createElement('button');
  burger.type = 'button';
  burger.id = 'mobileBurgerBtn';
  burger.className = 'mobile-burger-btn';
  burger.setAttribute('aria-label', 'Buka Menu');
  burger.setAttribute('aria-expanded', 'false');
  burger.innerHTML = '<span></span><span></span><span></span>';
  burger.addEventListener('click', toggleMobileDrawer);
  navContainer.appendChild(burger);

  const drawer = document.createElement('div');
  drawer.id = 'mobileDrawer';
  drawer.className = 'mobile-drawer';
  drawer.innerHTML = `
    <div class="mobile-drawer-inner">
      <a class="mobile-nav-link" href="program.html" onclick="closeMobileDrawer()">Program</a>

      <div class="mobile-nav-group">
        <button type="button" class="mobile-group-btn" onclick="this.parentElement.classList.toggle('open')">
          Karya Siswa <span>▼</span>
        </button>
        <div class="mobile-group-items">
          <a href="${prefix}#artwork" onclick="closeMobileDrawer()">Artwork of The Month</a>
          <a href="${prefix}#portfolio" onclick="closeMobileDrawer()">Portfolio Siswa</a>
          <a href="${prefix}#progress" onclick="closeMobileDrawer()">Karya On Progress</a>
          <a href="alumni.html" onclick="closeMobileDrawer()">Alumni &amp; Prestasi</a>
        </div>
      </div>

      <a class="mobile-nav-link" href="events.html" onclick="closeMobileDrawer()">Events</a>

      <div class="mobile-nav-group">
        <button type="button" class="mobile-group-btn" onclick="this.parentElement.classList.toggle('open')">
          Tentang Kami <span>▼</span>
        </button>
        <div class="mobile-group-items">
          <a href="about.html" onclick="closeMobileDrawer()">Profil &amp; Metodologi</a>
          <a href="mentors.html" onclick="closeMobileDrawer()">Profil Pengajar (7 Mentor)</a>
          <a href="contact.html" onclick="closeMobileDrawer()">Kontak &amp; Lokasi</a>
        </div>
      </div>

      <a class="mobile-cta-btn" href="contact.html" onclick="closeMobileDrawer()">Trial Class</a>
    </div>
  `;
  document.body.appendChild(drawer);
  drawer.addEventListener('click', function (e) {
    if (e.target === drawer) closeMobileDrawer();
  });

  initMobileCarousels();
});

/* MOBILE CAROUSEL SLIDER (<= 767px) */
function initMobileCarousels() {
  document.querySelectorAll('.mobile-carousel-controls').forEach(ctrl => {
    const targetId = ctrl.getAttribute('data-target');
    const track = document.getElementById(targetId);
    if (!track) return;

    const prevBtn = ctrl.querySelector('[data-dir="prev"]');
    const nextBtn = ctrl.querySelector('[data-dir="next"]');
    const counter = ctrl.querySelector('.carousel-counter');

    function updateCounter() {
      const total = track.children.length;
      if (!total || !counter) return;
      const slideWidth = track.clientWidth || 1;
      const idx = Math.min(total, Math.max(1, Math.round(track.scrollLeft / slideWidth) + 1));
      counter.textContent = `${idx} / ${total}`;
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -(track.clientWidth + 16), behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: track.clientWidth + 16, behavior: 'smooth' });
      });
    }

    track.addEventListener('scroll', updateCounter, { passive: true });
    track._updateCarousel = function () {
      track.scrollTo({ left: 0, behavior: 'auto' });
      updateCounter();
    };
    updateCounter();
  });
}
