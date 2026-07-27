/* ── Zima Arena — base JS ── */
(function () {
  'use strict';

  // ── Cart drawer ──────────────────────────────────────
  const drawer   = document.getElementById('z-cart-drawer');
  const overlay  = document.getElementById('z-cart-overlay');
  const openBtns = document.querySelectorAll('[data-cart-open]');
  const closeBtns= document.querySelectorAll('[data-cart-close]');

  function openCart()  {
    if (!drawer) return;
    drawer.classList.add('is-open');
    overlay.classList.add('is-visible');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-visible');
    document.body.style.overflow = '';
  }

  openBtns.forEach(b => b.addEventListener('click', openCart));
  closeBtns.forEach(b => b.addEventListener('click', closeCart));
  if (overlay) overlay.addEventListener('click', closeCart);

  // ── Mobile nav toggle ────────────────────────────────
  const navToggle = document.getElementById('z-nav-toggle');
  const mobileNav = document.getElementById('z-mobile-nav');
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open);
    });
  }

  // ── Filter tabs ──────────────────────────────────────
  document.querySelectorAll('.z-tabs').forEach(group => {
    group.querySelectorAll('.z-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        group.querySelectorAll('.z-tab').forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');

        const target = tab.dataset.filter;
        if (!target) return;
        document.querySelectorAll('[data-filter-item]').forEach(item => {
          const match = target === 'all' || item.dataset.filterItem === target;
          item.style.display = match ? '' : 'none';
        });
      });
    });
  });

  // ── Steppers (qty / guests) ──────────────────────────
  document.querySelectorAll('.z-stepper').forEach(st => {
    const val = st.querySelector('.z-stepper-val');
    const min = parseInt(st.dataset.min ?? 1);
    const max = parseInt(st.dataset.max ?? 99);
    st.querySelector('[data-dec]')?.addEventListener('click', () => {
      const v = parseInt(val.textContent);
      if (v > min) val.textContent = v - 1;
    });
    st.querySelector('[data-inc]')?.addEventListener('click', () => {
      const v = parseInt(val.textContent);
      if (v < max) val.textContent = v + 1;
    });
  });
})();
