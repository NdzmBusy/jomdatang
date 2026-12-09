/* Jom Datang: skrip laman utama.
   Menu mudah alih, soalan lazim (FAQ), dialog contoh kad dan video autoplay. */
(() => {
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- Menu mudah alih ---------- */
  const burger = document.querySelector('.burger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (burger && mobileMenu) {
    const setMenu = (open) => {
      mobileMenu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
    // Tutup menu bila pautan dalam menu ditekan (semua pautan ialah anchor dalam halaman).
    $$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && mobileMenu.classList.contains('open')) {
        setMenu(false);
        burger.focus();
      }
    });
  }

  /* ---------- Soalan lazim: satu jawapan terbuka pada satu masa ---------- */
  $$('.g2-faq').forEach((faq) => {
    $$('.g2-fq > button', faq).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const willOpen = !item.classList.contains('open');
        $$('.g2-fq', faq).forEach((other) => {
          other.classList.remove('open');
          other.firstElementChild.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });

  /* ---------- Dialog contoh kad ---------- */
  const dlg = document.getElementById('contoh-kad');
  if (dlg) {
    const openDialog = () => {
      if (dlg.open) return;
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    };
    const closeDialog = () => {
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    };
    $$('a[href="#contoh-kad"]').forEach((a) =>
      a.addEventListener('click', (ev) => {
        ev.preventDefault();
        openDialog();
      })
    );
    // Klik pada latar gelap (di luar kandungan) menutup dialog.
    dlg.addEventListener('click', (ev) => {
      if (ev.target === dlg) closeDialog();
    });
    // Butang dalam dialog yang menuju ke bahagian lain halaman.
    $$('[data-close]', dlg).forEach((el) => el.addEventListener('click', closeDialog));
    if (location.hash === '#contoh-kad') openDialog();
  }

  /* ---------- Video: main bila kelihatan, jeda bila keluar skrin ---------- */
  const videos = $$('video[data-autoplay]');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (videos.length && !reduceMotion) {
    const visible = new Set();
    const play = (v) => {
      if (v.paused) v.play().catch(() => {});
    };
    let started = false;
    // Video hanya dimuatkan selepas halaman siap atau selepas interaksi pertama,
    // supaya muatan awal halaman kekal ringan.
    const start = () => {
      if (started) return;
      started = true;
      if (!('IntersectionObserver' in window)) {
        videos.forEach(play);
        return;
      }
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
              visible.add(target);
              play(target);
            } else {
              visible.delete(target);
              if (!target.paused) target.pause();
            }
          }),
        { rootMargin: '200px' }
      );
      videos.forEach((v) => io.observe(v));
    };
    const later = () => setTimeout(start, 8000);
    if (document.readyState === 'complete') later();
    else addEventListener('load', later, { once: true });
    addEventListener('scroll', start, { once: true, passive: true });
    addEventListener('keydown', start, { once: true });
    addEventListener('mousemove', start, { once: true, passive: true });
    // Sesetengah pelayar mudah alih hanya benarkan play() selepas sentuhan pertama.
    const onTouch = () => {
      start();
      visible.forEach(play);
    };
    addEventListener('touchstart', onTouch, { once: true, passive: true });
    addEventListener('pointerdown', onTouch, { once: true });
  }

  /* ---------- Poster video dimuatkan bila hampir kelihatan ---------- */
  const lazyPosters = $$('video[data-poster]');
  const setPoster = (v) => {
    v.poster = v.dataset.poster || '';
    v.removeAttribute('data-poster');
  };
  if (!('IntersectionObserver' in window)) lazyPosters.forEach(setPoster);
  else {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            setPoster(target);
            io.unobserve(target);
          }
        }),
      { rootMargin: '800px' }
    );
    lazyPosters.forEach((v) => io.observe(v));
  }
})();
