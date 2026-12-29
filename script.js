(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;

  /* ------------------------------------------------------------------------
     01. ARCHIVE FRAMES (15 Authentic Photographs of Jaya Tare)
     ------------------------------------------------------------------------ */
  const ARCHIVE_FRAMES = [
    {
      src: 'assets/hero-portrait.png',
      title: 'Ambassadors & Flight Line',
      where: 'Indian Ambassador · Mission ShakthiSAT',
      note: 'Wing Commander Jaya Tare (Retd.) in flight jumpsuit wearing the Mission ShakthiSAT Ambassador and Indian Air Force insignia.'
    },
    {
      src: 'assets/iaf-avro.png',
      title: 'Avro Transport Command',
      where: 'Indian Air Force · 3,500+ Flying Hours',
      note: 'Fifteen years of transport aviation across HPT-32, Kiran, Dornier, and Avro aircraft spanning the Himalayas, North-East, Andaman, and Lakshadweep.'
    },
    {
      src: 'assets/analog-helmet-visor.jpg',
      title: 'PSA HAB-01 Visor Reflection',
      where: 'Rann of Kutch · Analog Habitat Mission (2025)',
      note: 'Close-up during simulated planetary EVA operations as Primary Analog Astronaut and Experiments Lead at the World’s Biggest Analog mission.'
    },
    {
      src: 'assets/analog-rover-sunset.jpg',
      title: 'Surface Rover Traverse',
      where: 'Rann of Kutch · PSA HAB-01 (2025)',
      note: 'Dusk terrain mobility trial across the Rann of Kutch salt desert testing human-factors protocols for simulated lunar and Martian habitats.'
    },
    {
      src: 'assets/analog-rover-ridge.jpg',
      title: 'Desert Ridge Reconnaissance',
      where: 'Rann of Kutch · Analog Field Operations',
      note: 'Executing analog field traverse procedures in full EVA helmet and flight gear.'
    },
    {
      src: 'assets/newrizon-iaf-presentation.png',
      title: 'Newrizon Space Briefing',
      where: 'Indian Air Force Headquarters · 2026',
      note: 'Presenting the Newrizon Space capability dossier alongside senior Indian Air Force leadership.'
    },
    {
      src: 'assets/isro-space-tutor.jpg',
      title: 'ISRO Registered Space Tutor',
      where: 'India · Space Outreach & Capability',
      note: 'Mentoring students and educators into aerospace and space-science pathways across India.'
    },
    {
      src: 'assets/skytech-2026-summit.jpg',
      title: 'SkyTech India 2026 Summit',
      where: 'Ahmedabad, Gujarat · August 2026',
      note: 'Esteemed Guest at the Space Economy & Drone Innovation Summit alongside the Gujarat SpaceTech Policy 2025–30.'
    },
    {
      src: 'assets/skytech-2026-panel.jpg',
      title: 'Space Economy Panel',
      where: 'i-Hub Gujarat · SkyTech India 2026',
      note: 'Addressing industry founders, policy leaders, and ecosystem stakeholders on aerospace and space-sector commercialisation.'
    },
    {
      src: 'assets/tedx-stage.jpg',
      title: 'TEDx MountAbuSchool 5.0',
      where: 'Beyond Borders · Keynote Speaker',
      note: 'Receiving the TEDx MountAbuSchool speaker honour after sharing perspectives on aviation, space exploration, and leadership.'
    },
    {
      src: 'assets/tedx-speakers-group.jpg',
      title: 'TEDx Speakers Lineup',
      where: 'Mount Abu Public School · Beyond Borders',
      note: 'Alongside fellow thought leaders and speakers at TEDx MountAbuSchool 5.0.'
    },
    {
      src: 'assets/suryakiran-tedx-memento.jpg',
      title: 'Suryakiran & TEDx Heritage',
      where: 'Indian Air Force · 52 Squadron Sharks',
      note: 'Signed Suryakiran Aerobatic Team framed memento displayed with the TEDx MountAbuSchool 5.0 speaker crest.'
    },
    {
      src: 'assets/sheinspire-2026.png',
      title: 'Top 50 Visionary Women Leaders',
      where: 'SheInspire Magazine · 2026',
      note: 'Featured profile titled "Wg Cdr Jaya Tare (Retd): From Cockpits to Cosmos."'
    },
    {
      src: 'assets/global-space-awards-2025.png',
      title: 'Global Space Awards — Judge',
      where: '5 December 2025 · International Jury',
      note: 'Serving on the Global Space Awards judging panel evaluating benchmark achievements across the space industry.'
    },
    {
      src: 'assets/tinkerfest-keynote.jpg',
      title: 'Tinkerfest Tech Keynote',
      where: 'Inter-School Tech Competition · 2026',
      note: 'Engaging young innovators and builders on space technology, engineering curiosity, and future careers.'
    }
  ];

  /* ------------------------------------------------------------------------
     02. SPLASH PRELOADER (Smooth dissolve, never stalls)
     ------------------------------------------------------------------------ */
  const splash = document.getElementById('splash');
  const splashFill = document.getElementById('splash-fill');
  let splashClosed = false;

  function dismissSplash() {
    if (splashClosed) return;
    splashClosed = true;
    if (splashFill) splashFill.style.transform = 'scaleX(1)';
    body.classList.remove('is-splashing');
    if (splash) {
      splash.classList.add('out');
      window.setTimeout(() => splash.remove(), 600);
    }
    runHeroEntrance();
  }

  if (prefersReducedMotion) {
    dismissSplash();
  } else {
    window.setTimeout(() => {
      if (splashFill) splashFill.style.transform = 'scaleX(0.65)';
    }, 80);
    window.addEventListener('load', () => {
      window.setTimeout(dismissSplash, 520);
    }, { once: true });
    window.setTimeout(dismissSplash, 1750);
  }

  /* ------------------------------------------------------------------------
     03. MAGNETIC CUSTOM CURSOR
     ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursor-dot');
  if (cursorDot && !prefersReducedMotion && !window.matchMedia('(pointer: coarse)').matches) {
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;

    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const hot = e.target.closest('a, button, .sphere-card, .archive-grid-item, .photo-zoomable, .pillar-card, .milestone-card');
      cursorDot.classList.toggle('wide', Boolean(hot));
    }, { passive: true });

    (function cursorLoop() {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursorDot.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      window.requestAnimationFrame(cursorLoop);
    })();
  }

  /* ------------------------------------------------------------------------
     04. NAVIGATION, SLIDING PILL & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const segNav = document.getElementById('segmented-nav');
  const slidingPill = document.getElementById('nav-sliding-pill');
  const segLinks = segNav ? Array.from(segNav.querySelectorAll('.seg-link')) : [];
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function updateHeaderHairline() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 30);
  }

  function positionSlidingPill(targetLink) {
    if (!segNav || !slidingPill || !targetLink) return;
    const navRect = segNav.getBoundingClientRect();
    const linkRect = targetLink.getBoundingClientRect();
    if (navRect.width === 0) return;

    slidingPill.style.width = `${linkRect.width}px`;
    slidingPill.style.transform = `translate3d(${linkRect.left - navRect.left}px, 0, 0)`;

    segLinks.forEach((link) => {
      link.classList.toggle('is-pill-hovered', link === targetLink);
    });
  }

  function snapPillToActive() {
    const activeLink = segLinks.find((link) => link.classList.contains('is-active')) || segLinks[0];
    positionSlidingPill(activeLink);
  }

  if (segNav && segLinks.length) {
    segLinks.forEach((link) => {
      link.addEventListener('mouseenter', () => positionSlidingPill(link));
      link.addEventListener('focus', () => positionSlidingPill(link));
      link.addEventListener('click', () => {
        segLinks.forEach((item) => item.classList.remove('is-active'));
        link.classList.add('is-active');
        positionSlidingPill(link);
      });
    });

    segNav.addEventListener('mouseleave', snapPillToActive);
    window.addEventListener('resize', snapPillToActive, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(snapPillToActive);
    } else {
      snapPillToActive();
    }
  }

  function closeMobileDrawer() {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.hidden = true;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });

    mobileDrawer.querySelectorAll('a').forEach((el) => {
      el.addEventListener('click', closeMobileDrawer);
    });
  }

  /* ------------------------------------------------------------------------
     05. HERO ENTRANCE & 3D PORTRAIT TILT
     ------------------------------------------------------------------------ */
  function runHeroEntrance() {
    if (prefersReducedMotion) return;
    const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
    document.querySelectorAll('.title-line').forEach((line, idx) => {
      line.animate(
        [{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }],
        { duration: 850, delay: idx * 95, easing: ease, fill: 'both' }
      );
    });
    document.querySelectorAll('.hero-stagger').forEach((item, idx) => {
      item.animate(
        [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 680, delay: 140 + idx * 60, easing: ease, fill: 'both' }
      );
    });
  }

  const portraitStage = document.getElementById('portrait-tilt-stage');
  if (portraitStage && !prefersReducedMotion && !window.matchMedia('(pointer: coarse)').matches) {
    portraitStage.addEventListener('pointermove', (e) => {
      const rect = portraitStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      portraitStage.style.transform = `perspective(900px) rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg)`;
    });
    portraitStage.addEventListener('pointerleave', () => {
      portraitStage.style.transform = '';
    });
  }

  /* ------------------------------------------------------------------------
     06. MANIFESTO WORD FILL & HERO PARALLAX
     ------------------------------------------------------------------------ */
  const manifestoEl = document.getElementById('manifesto-statement');
  const manifestoWords = [];

  if (manifestoEl) {
    const tokens = manifestoEl.textContent.trim().replace(/\s+/g, ' ').split(' ');
    manifestoEl.textContent = '';

    tokens.forEach((word, index) => {
      const span = document.createElement('span');
      span.className = 'manifesto-word';
      span.textContent = word;
      if (prefersReducedMotion) span.style.color = '#111318';
      manifestoEl.appendChild(span);
      if (index < tokens.length - 1) manifestoEl.appendChild(document.createTextNode(' '));
      manifestoWords.push(span);
    });
  }

  function updateManifestoFill() {
    if (prefersReducedMotion || !manifestoEl || manifestoWords.length === 0) return;
    const rect = manifestoEl.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const startY = vh * 0.88;
    const endY = vh * 0.25 - rect.height * 0.35;
    const progress = Math.max(0, Math.min(1, (startY - rect.top) / (startY - endY)));

    const total = manifestoWords.length;
    const softEdge = 3;
    const cursor = progress * (total + softEdge);

    for (let i = 0; i < total; i += 1) {
      const t = Math.max(0, Math.min(1, (cursor - i) / softEdge));
      const r = Math.round(155 + (17 - 155) * t);
      const g = Math.round(161 + (19 - 161) * t);
      const b = Math.round(173 + (24 - 173) * t);
      manifestoWords[i].style.color = `rgb(${r}, ${g}, ${b})`;
    }
  }

  const heroOrbitalBg = document.getElementById('hero-orbital-bg');
  const heroSection = document.getElementById('hero');

  function updateHeroParallax() {
    if (prefersReducedMotion || !heroOrbitalBg || !heroSection) return;
    const scrollY = window.scrollY;
    if (scrollY <= heroSection.offsetHeight + 140) {
      heroOrbitalBg.style.transform = `translate3d(0, ${(scrollY * 0.12).toFixed(2)}px, 0)`;
    }
  }

  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        updateHeaderHairline();
        updateHeroParallax();
        updateManifestoFill();
        scrollTicking = false;
      });
    },
    { passive: true }
  );

  window.addEventListener('resize', updateManifestoFill, { passive: true });
  updateHeaderHairline();
  updateHeroParallax();
  updateManifestoFill();

  /* ------------------------------------------------------------------------
     07. INTERACTIVE 3D FIBONACCI PHOTO SPHERE + GRID TOGGLE
     ------------------------------------------------------------------------ */
  const sphereViewport = document.getElementById('sphere-viewport');
  const sphereWorld = document.getElementById('sphere-world');
  const sphereOrb = document.getElementById('sphere-orb');
  const sphereCenterTitle = document.getElementById('sphere-center-title');
  const archiveGridWrap = document.getElementById('archive-grid-wrap');
  const archiveGrid = document.getElementById('archive-grid');
  const btnSphereView = document.getElementById('btn-sphere-view');
  const btnGridView = document.getElementById('btn-grid-view');
  const archiveHint = document.getElementById('archive-hint');

  const sphereCards = [];
  let sphereRadius = 280;
  let spherePersp = 1120;
  let spinY = 0;
  let tiltX = -6;
  let dragX = 0;
  let dragY = 0;
  let velX = 0;
  let velY = 0;
  let isDragging = false;
  let archiveActive = true;
  let focusedArchiveIdx = -1;

  function computeSphereMetrics() {
    if (!sphereViewport) return;
    const vw = sphereViewport.clientWidth || window.innerWidth;
    const vh = sphereViewport.clientHeight || 560;
    sphereRadius = Math.max(135, Math.min(340, vh * 0.44, vw * 0.42));
    spherePersp = vw <= 640 ? 740 : vw <= 900 ? 920 : 1120;
    const cw = Math.round(Math.max(84, sphereRadius * 0.56));
    document.documentElement.style.setProperty('--persp', `${spherePersp}px`);
    document.documentElement.style.setProperty('--cw', `${cw}px`);

    sphereCards.forEach((card) => {
      const u = card._u;
      card.style.transform = `translate3d(${(u.x * sphereRadius).toFixed(2)}px, ${(-u.y * sphereRadius).toFixed(2)}px, ${(u.z * sphereRadius).toFixed(2)}px)${card._rot}`;
    });
  }

  if (sphereOrb && archiveGrid) {
    const N = ARCHIVE_FRAMES.length;
    const GA = Math.PI * (3 - Math.sqrt(5));
    const frag = document.createDocumentFragment();

    ARCHIVE_FRAMES.forEach((item, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const th = i * GA;
      const x = Math.cos(th) * rad;
      const z = Math.sin(th) * rad;
      const lat = (Math.asin(y) * 180) / Math.PI;
      const lon = (Math.atan2(x, z) * 180) / Math.PI;

      const card = document.createElement('div');
      card.className = 'sphere-card';
      card.dataset.archiveIdx = String(i);
      card.innerHTML = `<figure><img src="${item.src}" alt="${item.title}" loading="lazy"></figure>`;
      card._u = { x, y, z };
      card._rot = ` rotateY(${lon.toFixed(3)}deg) rotateX(${lat.toFixed(3)}deg)`;
      card._d = '0';
      card._f = '1';
      frag.appendChild(card);
      sphereCards.push(card);

      const gridFig = document.createElement('figure');
      gridFig.className = 'archive-grid-item';
      gridFig.dataset.archiveIdx = String(i);
      gridFig.innerHTML = `<img src="${item.src}" alt="${item.title}" loading="lazy"><figcaption>${item.title}</figcaption>`;
      archiveGrid.appendChild(gridFig);
    });

    sphereOrb.appendChild(frag);
    computeSphereMetrics();
    window.addEventListener('resize', computeSphereMetrics, { passive: true });
  }

  // Drag & inertia controls on the 3D sphere
  if (sphereViewport) {
    let lastX = 0;
    let lastY = 0;
    let movedDist = 0;
    let totX = 0;
    let totY = 0;
    let touching = false;
    let spin3d = false;
    let pressedCard = null;

    sphereViewport.addEventListener('pointerdown', (e) => {
      if (focusedArchiveIdx >= 0) return;
      isDragging = true;
      velX = 0;
      velY = 0;
      movedDist = 0;
      totX = 0;
      totY = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      pressedCard = e.target.closest ? e.target.closest('.sphere-card') : null;
      touching = e.pointerType === 'touch';
      spin3d = !touching;
      if (!touching && sphereViewport.setPointerCapture) {
        sphereViewport.setPointerCapture(e.pointerId);
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      totX += Math.abs(dx);
      totY += Math.abs(dy);
      movedDist += Math.abs(dx) + Math.abs(dy);

      if (!spin3d && touching && totX + totY > 10) {
        if (totY > totX * 1.15) {
          isDragging = false;
          pressedCard = null;
          return;
        }
        spin3d = true;
        if (sphereViewport.setPointerCapture) sphereViewport.setPointerCapture(e.pointerId);
      }

      if (spin3d) {
        const hx = dx * 0.16;
        const hy = dy * 0.16;
        dragX += hx;
        dragY -= hy;
        dragY = Math.max(-28, Math.min(28, dragY));
        velX = hx;
        velY = -hy;
      }

      lastX = e.clientX;
      lastY = e.clientY;
    });

    function releaseDrag() {
      isDragging = false;
      spin3d = false;
    }
    window.addEventListener('pointerup', releaseDrag);
    window.addEventListener('pointercancel', releaseDrag);

    sphereViewport.addEventListener('click', (e) => {
      const clickSlop = window.matchMedia('(pointer: coarse)').matches ? 14 : 6;
      if (movedDist > clickSlop) {
        movedDist = 0;
        pressedCard = null;
        return;
      }
      const card = (e.target.closest && e.target.closest('.sphere-card')) || pressedCard;
      pressedCard = null;
      if (card) {
        openLightboxFromArchive(Number(card.dataset.archiveIdx), card);
      }
    });
  }

  // Sphere render loop
  const RAD = Math.PI / 180;
  function sphereFrame() {
    if (archiveActive && sphereWorld && sphereCards.length) {
      if (!isDragging && focusedArchiveIdx < 0) {
        if (Math.abs(velX) > 0.002 || Math.abs(velY) > 0.002) {
          dragX += velX;
          dragY = Math.max(-28, Math.min(28, dragY + velY));
          velX *= 0.94;
          velY *= 0.94;
        } else if (!prefersReducedMotion) {
          // Gentle autonomous orbital drift when idle
          spinY += 0.085;
        }
      }

      const sy = spinY + dragX;
      const sx = tiltX + dragY;
      sphereWorld.style.transform = `rotateY(${sy.toFixed(3)}deg) rotateX(${sx.toFixed(3)}deg)`;

      if (sphereCenterTitle) {
        sphereCenterTitle.style.transform = `rotateX(${(-sx).toFixed(3)}deg) rotateY(${(-sy).toFixed(3)}deg) translateZ(${(sphereRadius * 0.56).toFixed(1)}px)`;
      }

      const ca = Math.cos(sy * RAD);
      const sa = Math.sin(sy * RAD);
      const cb = Math.cos(sx * RAD);
      const sb = Math.sin(sx * RAD);

      for (let i = 0; i < sphereCards.length; i += 1) {
        const c = sphereCards[i];
        const u = c._u;
        const py = -u.y;
        const rz = py * sb + u.z * cb;
        const zf = -sa * u.x + ca * rz;
        const base = 0.18 + 0.82 * Math.pow((zf + 1) / 2, 0.85);
        let dimN = 1 - base;
        let fadeN = 1;

        if (focusedArchiveIdx >= 0) {
          dimN = Math.min(1, dimN + 0.72);
          if (i === focusedArchiveIdx) fadeN = 0;
        }

        const dim = dimN.toFixed(2);
        const fade = fadeN.toFixed(2);
        if (dim !== c._d) {
          c.style.setProperty('--d', dim);
          c._d = dim;
        }
        if (fade !== c._f) {
          c.style.opacity = fade;
          c._f = fade;
        }
      }
    }
    window.requestAnimationFrame(sphereFrame);
  }
  window.requestAnimationFrame(sphereFrame);

  // View Switcher (3D Orbit <-> Flat Grid)
  if (btnSphereView && btnGridView && sphereViewport && archiveGridWrap) {
    btnSphereView.addEventListener('click', () => {
      archiveActive = true;
      sphereViewport.hidden = false;
      archiveGridWrap.hidden = true;
      btnSphereView.classList.add('is-active');
      btnGridView.classList.remove('is-active');
      btnSphereView.setAttribute('aria-pressed', 'true');
      btnGridView.setAttribute('aria-pressed', 'false');
      if (archiveHint) archiveHint.textContent = 'Drag sphere to rotate · Click any frame to inspect';
      computeSphereMetrics();
    });

    btnGridView.addEventListener('click', () => {
      archiveActive = false;
      sphereViewport.hidden = true;
      archiveGridWrap.hidden = false;
      btnGridView.classList.add('is-active');
      btnSphereView.classList.remove('is-active');
      btnGridView.setAttribute('aria-pressed', 'true');
      btnSphereView.setAttribute('aria-pressed', 'false');
      if (archiveHint) archiveHint.textContent = 'Click any frame to open high-resolution inspection';
    });
  }

  if (archiveGrid) {
    archiveGrid.addEventListener('click', (e) => {
      const fig = e.target.closest('.archive-grid-item');
      if (fig) openLightboxFromArchive(Number(fig.dataset.archiveIdx), fig);
    });
  }

  /* ------------------------------------------------------------------------
     08. FLIP EDITORIAL LIGHTBOX (Archive + All Page Photos)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const litPlate = document.getElementById('lit-plate');
  const litShot = document.getElementById('lit-shot');
  const litImg = document.getElementById('lit-img');
  const litTitle = document.getElementById('lit-title');
  const litWhere = document.getElementById('lit-where');
  const litNote = document.getElementById('lit-note');
  const litPrev = document.getElementById('lit-prev');
  const litNext = document.getElementById('lit-next');
  let litLastTrigger = null;

  function computeFlipTransform(fromRect) {
    if (!fromRect || !litShot) return '';
    const toRect = litShot.getBoundingClientRect();
    if (!toRect.width) return '';
    const dx = fromRect.left + fromRect.width / 2 - (toRect.left + toRect.width / 2);
    const dy = fromRect.top + fromRect.height / 2 - (toRect.top + toRect.height / 2);
    const sc = Math.max(0.08, fromRect.width / toRect.width);
    return `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${sc.toFixed(4)})`;
  }

  function showLightboxData(data, triggerEl, archiveIndex = -1) {
    if (!lightbox || !litPlate || !litImg) return;
    focusedArchiveIdx = archiveIndex;
    litLastTrigger = triggerEl || null;

    litImg.src = data.src;
    litImg.alt = data.title;
    if (litTitle) litTitle.textContent = data.title;
    if (litWhere) litWhere.textContent = data.where;
    if (litNote) litNote.textContent = data.note;

    const showCycle = archiveIndex >= 0;
    if (litPrev) litPrev.hidden = !showCycle;
    if (litNext) litNext.hidden = !showCycle;

    lightbox.hidden = false;
    body.classList.add('is-lightbox-open');

    if (!prefersReducedMotion && triggerEl) {
      litPlate.style.transition = 'none';
      litPlate.style.transform = '';
      litPlate.style.opacity = '';
      void litPlate.offsetHeight;

      const startTransform = computeFlipTransform(triggerEl.getBoundingClientRect());
      if (startTransform) {
        litPlate.style.transform = startTransform;
        litPlate.style.opacity = '0';
        void litPlate.offsetHeight;
      }
      litPlate.style.transition = '';
      litPlate.style.transform = '';
      litPlate.style.opacity = '';
    }
  }

  function openLightboxFromArchive(index, triggerEl) {
    const item = ARCHIVE_FRAMES[index];
    if (!item) return;
    showLightboxData(item, triggerEl, index);
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    const targetEl = litLastTrigger;
    focusedArchiveIdx = -1;

    if (!prefersReducedMotion && targetEl && litPlate) {
      const back = computeFlipTransform(targetEl.getBoundingClientRect());
      body.classList.remove('is-lightbox-open');
      if (back) {
        litPlate.style.transform = back;
        litPlate.style.opacity = '0';
      }
      window.setTimeout(() => {
        lightbox.hidden = true;
        litPlate.style.transition = 'none';
        litPlate.style.transform = '';
        litPlate.style.opacity = '';
        void litPlate.offsetHeight;
        litPlate.style.transition = '';
      }, 380);
    } else {
      body.classList.remove('is-lightbox-open');
      lightbox.hidden = true;
    }
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target.closest('[data-lit-close]')) closeLightbox();
    });
  }

  if (litPrev) {
    litPrev.addEventListener('click', () => {
      if (focusedArchiveIdx < 0) return;
      const nextIdx = (focusedArchiveIdx - 1 + ARCHIVE_FRAMES.length) % ARCHIVE_FRAMES.length;
      openLightboxFromArchive(nextIdx, archiveActive ? sphereCards[nextIdx] : archiveGrid.children[nextIdx]);
    });
  }

  if (litNext) {
    litNext.addEventListener('click', () => {
      if (focusedArchiveIdx < 0) return;
      const nextIdx = (focusedArchiveIdx + 1) % ARCHIVE_FRAMES.length;
      openLightboxFromArchive(nextIdx, archiveActive ? sphereCards[nextIdx] : archiveGrid.children[nextIdx]);
    });
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', () => {
      showLightboxData(
        {
          src: el.getAttribute('data-lightbox-src'),
          title: el.getAttribute('data-lightbox-title') || '',
          where: el.getAttribute('data-lightbox-where') || '',
          note: el.getAttribute('data-lightbox-note') || ''
        },
        el,
        -1
      );
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (body.classList.contains('is-lightbox-open')) closeLightbox();
      else if (mobileDrawer && !mobileDrawer.hidden) closeMobileDrawer();
    } else if (body.classList.contains('is-lightbox-open') && focusedArchiveIdx >= 0) {
      if (e.key === 'ArrowRight' && litNext) litNext.click();
      if (e.key === 'ArrowLeft' && litPrev) litPrev.click();
    }
  });

  /* ------------------------------------------------------------------------
     09. REVEAL ON SCROLL, STICKY RAIL & METRIC COUNT-UPS
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if (prefersReducedMotion) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -32px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  const phaseSections = document.querySelectorAll('[data-phase-section]');
  const railLinks = document.querySelectorAll('.rail-item');
  if ('IntersectionObserver' in window && phaseSections.length && railLinks.length) {
    const phaseObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('data-phase-section');
            railLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('data-phase') === activeId);
            });
          }
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
    );
    phaseSections.forEach((sec) => phaseObserver.observe(sec));
  }

  const navTargets = ['hero', 'journey', 'archive', 'impact', 'initiatives', 'advisory'];
  if ('IntersectionObserver' in window && segLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            segLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
            });
            snapPillToActive();
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    navTargets.forEach((id) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
  }

  const metricsGrid = document.getElementById('metrics-grid');
  const metricValues = Array.from(document.querySelectorAll('.metric-value[data-target]'));
  let metricsAnimated = false;

  function animateMetrics() {
    if (metricsAnimated || prefersReducedMotion) return;
    metricsAnimated = true;
    const duration = 1400;
    const startTime = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      metricValues.forEach((el) => {
        const target = Number(el.dataset.target) || 0;
        const suffix = el.dataset.suffix || '';
        el.textContent = `${Math.round(target * eased).toLocaleString('en-US')}${suffix}`;
      });
      if (progress < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  if (metricsGrid && metricValues.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const metricsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateMetrics();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    metricsObserver.observe(metricsGrid);
  }

  /* ------------------------------------------------------------------------
     10. INTERACTIVE INQUIRY FORM
     ------------------------------------------------------------------------ */
  const inquiryForm = document.getElementById('inquiry-form');
  const confirmationBox = document.getElementById('inquiry-confirmation');
  const confirmSummary = document.getElementById('confirm-summary');
  const formError = document.getElementById('form-error');
  const mailtoFallback = document.getElementById('mailto-fallback');
  const resetFormBtn = document.getElementById('reset-form-btn');

  if (inquiryForm && confirmationBox && confirmSummary) {
    inquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const fullName = inquiryForm.fullName.value.trim();
      const organisation = inquiryForm.organisation.value.trim();
      const area = inquiryForm.engagementArea.value.trim();
      const message = inquiryForm.message.value.trim();

      if (!fullName || !organisation || !area || !message) {
        if (formError) {
          formError.textContent = 'Please complete all fields before submitting your inquiry.';
          formError.hidden = false;
        }
        return;
      }

      if (formError) {
        formError.textContent = '';
        formError.hidden = true;
      }

      confirmSummary.textContent = `Your ${area} inquiry on behalf of ${organisation} (${fullName}) has been prepared. You may transmit this message directly via your email client or reach empoweredbyjaya@gmail.com.`;

      if (mailtoFallback) {
        const subject = encodeURIComponent(`[${area}] Strategic Inquiry — ${organisation}`);
        const body = encodeURIComponent(
          `Name: ${fullName}\nOrganisation: ${organisation}\nArea of Engagement: ${area}\n\n${message}`
        );
        mailtoFallback.href = `mailto:empoweredbyjaya@gmail.com?subject=${subject}&body=${body}`;
      }

      inquiryForm.hidden = true;
      confirmationBox.hidden = false;
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        inquiryForm.reset();
        confirmationBox.hidden = true;
        inquiryForm.hidden = false;
      });
    }
  }
})();
