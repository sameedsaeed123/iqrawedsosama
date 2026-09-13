(() => {
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* ------------------------------------------------------------------
     Background music + intro reveal
     The track is a single looping <audio> element. play() is called
     synchronously inside the guest's first tap, which is what browsers
     require before they allow audio with sound.
     ------------------------------------------------------------------ */
  const intro = document.getElementById('intro');
  const bgm = document.getElementById('bgm');
  const TARGET_VOLUME = 0.75;

  function rampVolume() {
    const start = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - start) / 2000);
      bgm.volume = TARGET_VOLUME * k;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function startMusic() {
    if (!bgm) return;
    bgm.loop = true;
    bgm.volume = 0;
    const attempt = bgm.play();
    if (!attempt) return;
    attempt.then(rampVolume).catch(() => {
      // Still refused (rare) — try again on the guest's next touch.
      window.addEventListener('pointerdown', () => {
        bgm.play().then(rampVolume).catch(() => {});
      }, { once: true });
    });
  }

  function openInvite(event) {
    if (!intro || intro.classList.contains('is-leaving')) return;
    startMusic();

    const rect = intro.getBoundingClientRect();
    const x = event && event.clientX ? event.clientX : rect.width / 2;
    const y = event && event.clientY ? event.clientY : rect.height / 2;
    intro.style.setProperty('--tap-x', `${x}px`);
    intro.style.setProperty('--tap-y', `${y}px`);

    intro.classList.add('is-leaving');
    body.classList.add('is-open');
    body.classList.remove('is-locked');

    const duration = reduceMotion ? 0 : Number(intro.dataset.duration || 1600);
    setTimeout(() => {
      intro.classList.add('is-gone');
      intro.setAttribute('aria-hidden', 'true');
      const heading = document.getElementById('hero-title');
      if (heading) heading.focus({ preventScroll: true });
    }, duration);
  }

  if (intro) {
    intro.addEventListener('click', openInvite);
    intro.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openInvite();
      }
    });
    intro.focus({ preventScroll: true });
  } else {
    body.classList.add('is-open');
    body.classList.remove('is-locked');
  }

  /* ---------- Drifting particles: on the card, and around it on wide screens ---------- */
  const populateParticles = (particles) => {
    if (particles.dataset.ready || getComputedStyle(particles).display === 'none') return;
    particles.dataset.ready = 'true';
    const count = Number(particles.dataset.count || 14);
    const [minSize, maxSize] = (particles.dataset.size || '6,14').split(',').map(Number);
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      const size = minSize + Math.random() * (maxSize - minSize);
      const duration = 10 + Math.random() * 10;
      p.style.cssText = [
        `left:${Math.random() * 100}%`,
        `--s:${size.toFixed(1)}px`,
        `--d:${duration.toFixed(1)}s`,
        `--delay:${(-Math.random() * duration).toFixed(1)}s`,
        `--x:${((Math.random() - 0.5) * 140).toFixed(0)}px`,
        `--o:${(0.35 + Math.random() * 0.5).toFixed(2)}`,
        `--rot:${(Math.random() * 540).toFixed(0)}deg`,
      ].join(';');
      frag.appendChild(p);
    }
    particles.appendChild(frag);
  };
  if (!reduceMotion) {
    const particleLayers = document.querySelectorAll('.particles');
    particleLayers.forEach(populateParticles);
    const wide = window.matchMedia('(min-width: 1024px)');
    if (wide.addEventListener) wide.addEventListener('change', () => particleLayers.forEach(populateParticles));
  }

  /* ---------- Scroll reveals ---------- */
  const revealTargets = document.querySelectorAll('[data-reveal], .venue');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Timeline line draws as you scroll ---------- */
  const timeline = document.querySelector('.timeline');
  if (timeline) {
    let ticking = false;
    const update = () => {
      const r = timeline.getBoundingClientRect();
      const progress = (window.innerHeight * 0.75 - r.top) / r.height;
      timeline.style.setProperty('--progress', Math.min(1, Math.max(0, progress)).toFixed(3));
      ticking = false;
    };
    if (reduceMotion) {
      timeline.style.setProperty('--progress', '1');
    } else {
      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      }, { passive: true });
      update();
    }
  }

  /* ---------- Envelope: tap the seal to open ---------- */
  document.querySelectorAll('[data-envelope]').forEach((envelope) => {
    const seal = envelope.querySelector('.seal');
    const letter = envelope.querySelector('.envelope__letter');
    const hint = envelope.parentElement.querySelector('.envelope-hint');
    seal.addEventListener('click', () => {
      envelope.classList.add('is-open');
      seal.setAttribute('aria-expanded', 'true');
      letter.removeAttribute('aria-hidden');
      if (hint) hint.textContent = hint.dataset.openText || 'With all our love';
    });
  });

  /* ---------- Venue QR code ---------- */
  const qrHolder = document.querySelector('[data-qr]');
  if (qrHolder && typeof window.qrcode === 'function') {
    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(qrHolder.dataset.qr);
      qr.make();
      qrHolder.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    } catch (err) {
      qrHolder.innerHTML = '';
    }
  }

  /* ---------- Countdown ---------- */
  const countdown = document.querySelector('[data-countdown]');
  if (countdown) {
    const target = new Date(countdown.dataset.countdown).getTime();
    const slots = {
      days: countdown.querySelector('[data-unit="days"]'),
      hours: countdown.querySelector('[data-unit="hours"]'),
      minutes: countdown.querySelector('[data-unit="minutes"]'),
      seconds: countdown.querySelector('[data-unit="seconds"]'),
    };
    const pad = (n) => String(n).padStart(2, '0');
    const set = (el, value) => {
      if (!el || el.textContent === value) return;
      el.textContent = value;
      if (!reduceMotion) {
        el.classList.remove('tick');
        void el.offsetWidth;
        el.classList.add('tick');
      }
    };
    let timer;
    const tick = () => {
      let diff = target - Date.now();
      if (diff <= 0) {
        countdown.classList.add('is-done');
        clearInterval(timer);
        return;
      }
      const days = Math.floor(diff / 86400000); diff %= 86400000;
      const hours = Math.floor(diff / 3600000); diff %= 3600000;
      const minutes = Math.floor(diff / 60000); diff %= 60000;
      const seconds = Math.floor(diff / 1000);
      set(slots.days, String(days));
      set(slots.hours, pad(hours));
      set(slots.minutes, pad(minutes));
      set(slots.seconds, pad(seconds));
    };
    tick();
    timer = setInterval(tick, 1000);
  }

  /* ---------- RSVP ---------- */
  const form = document.querySelector('.rsvp-form');
  if (form) {
    const thanks = document.querySelector('.rsvp-thanks');
    const guestsField = form.querySelector('[data-guests]');
    const submit = form.querySelector('[type="submit"]');

    const setError = (name, message) => {
      const error = form.querySelector(`[data-error-for="${name}"]`);
      const inputs = form.querySelectorAll(`[name="${name}"]`);
      if (error) error.textContent = message || '';
      inputs.forEach((input) => {
        if (message) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
      });
    };

    form.addEventListener('change', (e) => {
      if (e.target.name === 'attending') {
        setError('attending');
        if (guestsField) guestsField.hidden = e.target.value !== 'yes';
      }
    });
    form.addEventListener('input', (e) => {
      if (e.target.name === 'name' || e.target.name === 'phone') setError(e.target.name);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const attending = data.get('attending');
      let firstInvalid = null;

      if (!name) {
        setError('name', 'Please tell us your name.');
        firstInvalid = firstInvalid || form.elements.name;
      }
      if (phone.replace(/\D/g, '').length < 7) {
        setError('phone', 'Please enter a valid mobile number.');
        firstInvalid = firstInvalid || form.elements.phone;
      }
      if (!attending) {
        setError('attending', 'Please let us know if you can make it.');
        firstInvalid = firstInvalid || form.querySelector('[name="attending"]');
      }
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const guests = attending === 'yes' ? data.get('guests') : '0';
      const message = String(data.get('message') || '').trim();
      const text = [
        `RSVP — ${document.title}`,
        `Name: ${name}`,
        `Mobile: ${phone}`,
        `Attending: ${attending === 'yes' ? 'Joyfully accepts' : 'Regretfully declines'}`,
        attending === 'yes' ? `Guests: ${guests}` : '',
        message ? `Message: ${message}` : '',
      ].filter(Boolean).join('\n');

      submit.disabled = true;
      submit.textContent = 'Sending…';

      const whatsapp = (form.dataset.whatsapp || '').replace(/\D/g, '');
      if (whatsapp) {
        window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      }

      setTimeout(() => {
        form.hidden = true;
        if (thanks) {
          thanks.querySelector('[data-thanks-text]').textContent = attending === 'yes'
            ? `We can't wait to celebrate with you, ${name.split(' ')[0]}!`
            : `You'll be missed, ${name.split(' ')[0]}. Thank you for letting us know.`;
          thanks.hidden = false;
          thanks.focus();
        }
      }, 700);
    });
  }
})();
