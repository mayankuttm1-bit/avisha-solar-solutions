/**
 * AVISHA SOLAR SOLUTIONS — GHAZIABAD SOLAR EPC
 * Interactive Solar Calculator, Scroll Animations, Filters, FAQ & Lead Capture
 * Phone / WhatsApp: +91 85100 22228
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileDrawer();
  initSmoothScroll();
  initRevealAnimations();
  initCounters();
  initSolarCalculator();
  initProjectFilters();
  initLightbox();
  initFaqAccordion();
  initQuoteForm();
});

const BUSINESS_PHONE = '+918510022228';
const WHATSAPP_NUMBER = '918510022228';

function initStickyHeader() {
  const header = document.getElementById('main-header');
  if (!header) return;
  const onScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileDrawer() {
  const openBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-overlay');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!openBtn || !drawer || !overlay) return;

  const open = () => {
    drawer.classList.remove('translate-x-full');
    drawer.classList.add('translate-x-0');
    overlay.classList.remove('opacity-0', 'pointer-events-none');
    overlay.classList.add('opacity-100', 'pointer-events-auto');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    drawer.classList.remove('translate-x-0');
    drawer.classList.add('translate-x-full');
    overlay.classList.remove('opacity-100', 'pointer-events-auto');
    overlay.classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
  };

  openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', close);
  links.forEach((l) => l.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
}

function initRevealAnimations() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!els.length) return;

  const revealEl = (el) => el.classList.add('is-visible');

  if (!('IntersectionObserver' in window)) {
    els.forEach(revealEl);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealEl(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 20) {
      revealEl(el);
    } else {
      observer.observe(el);
    }
  });

  // Fallback check on scroll for fast scrolling
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        els.forEach((el) => {
          if (!el.classList.contains('is-visible')) {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 20) {
              revealEl(el);
              observer.unobserve(el);
            }
          }
        });
        ticking = false;
      });
    },
    { passive: true }
  );
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  if (!counters.length) return;

  const animateCounter = (el) => {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = parseFloat(el.dataset.target || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      const formatted =
        decimals > 0
          ? val.toFixed(decimals)
          : Math.round(val).toLocaleString('en-IN');
      el.textContent = `${prefix}${formatted}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  counters.forEach((c) => obs.observe(c));
}

function initSolarCalculator() {
  const billSlider = document.getElementById('calc-bill-slider');
  const billDisplay = document.getElementById('calc-bill-display');
  const typeBtns = document.querySelectorAll('.calc-type-btn');
  const presetBtns = document.querySelectorAll('.calc-preset-btn');

  const outKw = document.getElementById('calc-kw');
  const outArea = document.getElementById('calc-area');
  const outGross = document.getElementById('calc-gross');
  const outSubsidy = document.getElementById('calc-subsidy');
  const outSubsidyNote = document.getElementById('calc-subsidy-note');
  const outNet = document.getElementById('calc-net');
  const outMonthlySave = document.getElementById('calc-monthly-save');
  const outLifetimeSave = document.getElementById('calc-lifetime-save');
  const outPayback = document.getElementById('calc-payback');
  const whatsappBtn = document.getElementById('calc-whatsapp-btn');

  if (!billSlider) return;

  let propertyType = 'residential';

  const formatINR = (num) => '₹' + Math.round(num).toLocaleString('en-IN');

  const syncPresetHighlight = (val) => {
    presetBtns.forEach((btn) => {
      if (parseInt(btn.dataset.bill, 10) === val) {
        btn.classList.remove('bg-slate-100', 'text-slate-700');
        btn.classList.add('bg-amber-100', 'text-amber-800');
      } else {
        btn.classList.remove('bg-amber-100', 'text-amber-800');
        btn.classList.add('bg-slate-100', 'text-slate-700');
      }
    });
  };

  const calculate = () => {
    const monthlyBill = parseInt(billSlider.value, 10);
    billDisplay.textContent = formatINR(monthlyBill);
    syncPresetHighlight(monthlyBill);

    // Ghaziabad tariff ~ Rs 7.5/unit; 1 kW generates ~120 units/month => ~Rs 900/month savings per kW
    let recommendedKw = Math.max(1, Math.round(monthlyBill / 900));
    if (propertyType === 'residential') {
      recommendedKw = Math.min(15, Math.max(2, recommendedKw));
    } else {
      recommendedKw = Math.min(100, Math.max(5, Math.round(monthlyBill / 950)));
    }

    // Cost benchmark per kW (Tier-1 Mono-PERC / TOPCon turnkey EPC)
    const costPerKw =
      recommendedKw <= 2
        ? 62000
        : recommendedKw <= 5
        ? 56000
        : recommendedKw <= 15
        ? 52000
        : 48000;

    const grossCost = recommendedKw * costPerKw;

    // PM Surya Ghar Central + UPNEDA State Subsidy (Residential Only)
    let subsidy = 0;
    let subsidyNote = '(40% Tax Depreciation)';
    if (propertyType === 'residential') {
      if (recommendedKw === 1) subsidy = 30000 + 15000;
      else if (recommendedKw === 2) subsidy = 60000 + 30000;
      else subsidy = 78000 + 30000; // Rs 78,000 Central + up to Rs 30,000 UP State (UPNEDA)
      subsidyNote = '(PM Surya Ghar + UP)';
    }

    const netCost = Math.max(0, grossCost - subsidy);
    const monthlySavings = Math.round(recommendedKw * 920);
    const annualSavings = monthlySavings * 12;
    const lifetimeSavings = annualSavings * 25;
    const paybackYears = (netCost / annualSavings).toFixed(1);
    const roofArea = recommendedKw * 85;

    outKw.textContent = `${recommendedKw} kW`;
    outArea.textContent = `${roofArea.toLocaleString('en-IN')} sq.ft.`;
    outGross.textContent = formatINR(grossCost);
    outSubsidy.textContent = propertyType === 'residential' ? `- ${formatINR(subsidy)}` : '₹0';
    if (outSubsidyNote) outSubsidyNote.textContent = subsidyNote;
    outNet.textContent = formatINR(netCost);
    outMonthlySave.textContent = `${formatINR(monthlySavings)}/mo`;
    outLifetimeSave.textContent = formatINR(lifetimeSavings);
    outPayback.textContent = `~${paybackYears} Yrs`;

    if (whatsappBtn) {
      const msg = `Hello Avisha Solar Solutions! I used your Ghaziabad Solar Calculator:%0A• Property: ${propertyType === 'residential' ? 'Residential Home' : 'Commercial / Industrial'}%0A• Monthly Bill: ${formatINR(monthlyBill)}%0A• Recommended System: ${recommendedKw} kW%0A• Est. Net Investment: ${formatINR(netCost)}%0APlease share a detailed site survey & quote.`;
      whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    }
  };

  billSlider.addEventListener('input', calculate);

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      billSlider.value = btn.dataset.bill;
      calculate();
    });
  });

  typeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      typeBtns.forEach((b) => {
        b.classList.remove('bg-slate-900', 'text-white', 'border-slate-900');
        b.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
      });
      btn.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
      btn.classList.add('bg-slate-900', 'text-white', 'border-slate-900');
      propertyType = btn.dataset.type || 'residential';
      if (propertyType === 'commercial' && parseInt(billSlider.value, 10) < 6000) {
        billSlider.value = '12000';
      }
      calculate();
    });
  });

  calculate();
}

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('bg-slate-900', 'text-white', 'border-slate-900');
        b.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
      });
      btn.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
      btn.classList.add('bg-slate-900', 'text-white', 'border-slate-900');

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const cat = card.dataset.category;
        if (filter === 'all' || cat === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

function initLightbox() {
  const modal = document.getElementById('project-lightbox');
  const img = document.getElementById('lightbox-img');
  const title = document.getElementById('lightbox-title');
  const meta = document.getElementById('lightbox-meta');
  const closeBtn = document.getElementById('lightbox-close');
  const triggers = document.querySelectorAll('.project-zoom-trigger');

  if (!modal || !img || !triggers.length) return;

  const openModal = (src, t, m) => {
    img.src = src;
    if (title) title.textContent = t;
    if (meta) meta.textContent = m;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  };

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      openModal(el.dataset.src, el.dataset.title || '', el.dataset.meta || '');
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });
}

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const btn = item.querySelector('.faq-trigger');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

function initQuoteForm() {
  const form = document.getElementById('quote-form');
  const successBox = document.getElementById('quote-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('q-name')?.value || '').trim();
    const phone = (document.getElementById('q-phone')?.value || '').trim();
    const locality = (document.getElementById('q-locality')?.value || '').trim();
    const system = (document.getElementById('q-system')?.value || '').trim();
    const bill = (document.getElementById('q-bill')?.value || '').trim();

    if (!name || !phone) return;

    if (successBox) {
      successBox.classList.remove('hidden');
    }

    const msg = `Hello Avisha Solar Solutions!%0AFree Solar Site Survey Request:%0A• Name: ${encodeURIComponent(name)}%0A• Phone: ${encodeURIComponent(phone)}%0A• Locality: ${encodeURIComponent(locality || 'Ghaziabad')}%0A• Requirement: ${encodeURIComponent(system || 'Rooftop Solar')}%0A• Monthly Bill: ${encodeURIComponent(bill || 'Not specified')}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
    form.reset();
  });
}
