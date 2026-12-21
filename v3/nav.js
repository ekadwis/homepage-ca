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
    if (typeof closeLightbox === 'function') closeLightbox();
  }
});
