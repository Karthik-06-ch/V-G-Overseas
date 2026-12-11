(function () {
  "use strict";

  const content = window.SITE_CONTENT;

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && typeof text === "string") {
      el.textContent = text;
    }
  }

  function setHref(id, href) {
    const el = document.getElementById(id);
    if (el && typeof href === "string") {
      el.setAttribute("href", href);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hydrateFromContent() {
    if (!content) return;

    setText("preview-banner-text", content.previewBanner);

    // Wordmark from single config field
    if (content.brand && content.brand.wordmark) {
      setText("wordmark-title", content.brand.wordmark.title);
      setText("wordmark-subtitle", content.brand.wordmark.subtitle);
    }
    setText("footer-big-text", content.brand.footerBigText);
    setText("footer-tagline", content.brand.tagline);
    setText("footer-location-short", content.brand.cityLabel);
    setText("footer-copyright", `© 2026 ${content.brand.fullName}`);

    // Nav links & CTAs
    const navList = document.getElementById("desktop-nav-list");
    const mobileNavList = document.getElementById("mobile-nav-list");
    if (content.nav && Array.isArray(content.nav.links)) {
      const linksHtml = content.nav.links
        .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`)
        .join("");
      if (navList) navList.innerHTML = linksHtml;
      if (mobileNavList) mobileNavList.innerHTML = linksHtml;
      setText("header-cta-label", content.nav.ctaLabel);
    }

    // Contact links
    if (content.contact) {
      setHref("header-cta-link", content.contact.whatsappHref);
      setHref("mobile-drawer-wa", content.contact.whatsappHref);
      setHref("mobile-drawer-call", content.contact.phoneHref);
      setText("mobile-drawer-call", `Call ${content.contact.phoneDisplay}`);

      setHref("hero-primary-cta", content.contact.whatsappHref);
      setHref("hero-secondary-cta", content.contact.phoneHref);
      setHref("hero-card-link", content.contact.directionsHref);

      setText("contact-address", content.contact.address);
      setText("contact-phone-link", content.contact.phoneDisplay);
      setHref("contact-phone-link", content.contact.phoneHref);
      setText("contact-hours", content.contact.hours);
      setHref("contact-wa-btn", content.contact.whatsappHref);
      setHref("contact-directions-btn", content.contact.directionsHref);

      setHref("google-reviews-cta", content.contact.googleReviewsHref);
      setHref("justdial-cta", content.contact.justdialHref);
      setHref("facebook-cta", content.contact.facebookHref);

      setHref("cta-banner-wa", content.contact.whatsappHref);
      setHref("cta-banner-directions", content.contact.directionsHref);

      setText("footer-address", content.contact.address);
      setText("footer-hours", content.contact.hours);
      setHref("footer-wa-link", content.contact.whatsappHref);
      setHref("footer-call-link", content.contact.phoneHref);
      setText("footer-call-link", `Call ${content.contact.phoneDisplay}`);
      setHref("footer-dir-link", content.contact.directionsHref);
      setHref("footer-fb-link", content.contact.facebookHref);
      setHref("footer-jd-link", content.contact.justdialHref);

      setHref("sticky-call-btn", content.contact.phoneHref);
      setHref("sticky-wa-btn", content.contact.whatsappHref);
      setHref("sticky-dir-btn", content.contact.directionsHref);
    }

    // Hero copy
    if (content.hero) {
      setText("hero-badge", content.hero.badge);
      const heroTitle = document.getElementById("hero-title");
      if (heroTitle) {
        heroTitle.innerHTML = `${escapeHtml(content.hero.headlineStart)} <em class="serif-accent">${escapeHtml(content.hero.headlineItalic)}</em> ${escapeHtml(content.hero.headlineEnd)}`;
      }
      setText("hero-subtitle", content.hero.subtitle);
      setText("hero-primary-cta-label", content.hero.primaryCta);
      setText("hero-secondary-cta-label", content.hero.secondaryCta);
      if (content.hero.image) {
        const heroImg = document.getElementById("hero-bg-img");
        if (heroImg) {
          heroImg.src = content.hero.image.src;
          heroImg.width = content.hero.image.width;
          heroImg.height = content.hero.image.height;
          heroImg.alt = content.hero.image.alt;
        }
      }
      if (content.hero.sideCard) {
        setText("hero-card-status", content.hero.sideCard.status);
        setText("hero-card-title", content.hero.sideCard.title);
        setText("hero-card-desc", content.hero.sideCard.description);
        setText("hero-card-action-label", content.hero.sideCard.actionLabel);
      }
    }

    // Ratings strip & cards
    setText("ratings-strip-label", content.ratingsStripLabel);
    const stripEl = document.getElementById("ratings-strip-items");
    const cardsEl = document.getElementById("ratings-cards-grid");
    if (Array.isArray(content.ratings)) {
      if (stripEl) {
        stripEl.innerHTML = content.ratings
          .map(
            (r) =>
              `<div class="strip-rating-item"><strong>${escapeHtml(r.source)}</strong> <span>${escapeHtml(r.score)} (${escapeHtml(r.count)})</span></div>`
          )
          .join("");
      }
      if (cardsEl) {
        cardsEl.innerHTML = content.ratings
          .map(
            (r) => `
            <div class="rating-white-card">
              <div class="rating-score">${escapeHtml(r.score)}</div>
              <div class="rating-meta">
                <div class="rating-source">${escapeHtml(r.source)}</div>
                <div class="rating-count">${escapeHtml(r.count)}</div>
              </div>
            </div>`
          )
          .join("");
      }
    }

    // About section
    if (content.about) {
      setText("about-eyebrow", content.about.eyebrow);
      setText("about-statement-lead", content.about.statementLead);
      setText("about-statement-muted", content.about.statementMuted);
      const highlightsEl = document.getElementById("about-highlights");
      if (highlightsEl && Array.isArray(content.about.highlights)) {
        highlightsEl.innerHTML = content.about.highlights
          .map(
            (h) => `
            <div class="pillar-item">
              <h3 class="pillar-title">${escapeHtml(h.title)}</h3>
              <p class="pillar-text">${escapeHtml(h.text)}</p>
            </div>`
          )
          .join("");
      }
    }

    // Services section
    if (content.servicesSection) {
      setText("services-eyebrow", content.servicesSection.eyebrow);
      const sHeading = document.getElementById("services-heading");
      if (sHeading) {
        sHeading.innerHTML = `${escapeHtml(content.servicesSection.headingStart)} <em class="serif-accent">${escapeHtml(content.servicesSection.headingItalic)}</em> ${escapeHtml(content.servicesSection.headingEnd)}`;
      }
      setText("services-intro", content.servicesSection.intro);

      const servicesGrid = document.getElementById("services-grid");
      if (servicesGrid && Array.isArray(content.servicesSection.items)) {
        const icons = [
          `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
          `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h4M7 12h10M7 16h6"/></svg>`
        ];
        servicesGrid.innerHTML = content.servicesSection.items
          .map((item, idx) => {
            const variantClass = item.variant === "forest" ? "service-card--forest" : "service-card--sage";
            const tagsHtml = (item.tags || [])
              .map((tag) => `<span class="service-tag">${escapeHtml(tag)}</span>`)
              .join("");
            const imgHtml = item.image
              ? `<img src="${escapeHtml(item.image.src)}" width="${Number(item.image.width)}" height="${Number(item.image.height)}" alt="${escapeHtml(item.image.alt)}" loading="lazy" decoding="async">`
              : "";
            return `
            <article class="service-card ${variantClass}">
              <div class="service-media">
                ${imgHtml}
                <div class="service-card-top">
                  <span class="service-icon-circle" aria-hidden="true">${icons[idx % icons.length]}</span>
                  <span class="service-num">${escapeHtml(item.number)}</span>
                </div>
              </div>
              <div class="service-card-body">
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.description)}</p>
                <div class="service-tags">${tagsHtml}</div>
              </div>
            </article>`;
          })
          .join("");
      }
    }

    // Countries section
    if (content.countriesSection) {
      setText("countries-eyebrow", content.countriesSection.eyebrow);
      setText("countries-heading-start", content.countriesSection.headingStart);
      setText("countries-heading-muted", content.countriesSection.headingMuted);
      setText("countries-footnote", content.countriesSection.footnote);
      const countriesGrid = document.getElementById("countries-grid");
      if (countriesGrid && Array.isArray(content.countriesSection.items)) {
        countriesGrid.innerHTML = content.countriesSection.items
          .map((c) => {
            const imgHtml = c.image
              ? `<img src="${escapeHtml(c.image.src)}" width="${Number(c.image.width)}" height="${Number(c.image.height)}" alt="${escapeHtml(c.image.alt)}" loading="lazy" decoding="async">`
              : "";
            return `
            <article class="country-col ${c.featured ? "country-col--featured" : ""}">
              <div class="country-media">
                ${imgHtml}
                <div class="country-media-overlay" aria-hidden="true"></div>
                <span class="country-badge">${escapeHtml(c.badge)}</span>
              </div>
              <h3 class="country-name">${escapeHtml(c.name)}</h3>
              <p class="country-line">${escapeHtml(c.line)}</p>
              <a href="#contact" class="country-arrow-btn ${c.featured ? "country-arrow-btn--lime" : ""}" data-select-country="${escapeHtml(c.name)}" aria-label="Enquire about ${escapeHtml(c.name)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6"/>
                </svg>
              </a>
            </article>`;
          })
          .join("");
      }
    }

    // How it works section
    if (content.howItWorks) {
      setText("how-eyebrow", content.howItWorks.eyebrow);
      const hHeading = document.getElementById("how-heading");
      if (hHeading) {
        hHeading.innerHTML = `${escapeHtml(content.howItWorks.headingStart)} <em class="serif-accent">${escapeHtml(content.howItWorks.headingItalic)}</em> ${escapeHtml(content.howItWorks.headingEnd)}`;
      }
      setText("how-intro", content.howItWorks.intro);
      const stepsGrid = document.getElementById("how-steps-grid");
      if (stepsGrid && Array.isArray(content.howItWorks.steps)) {
        stepsGrid.innerHTML = content.howItWorks.steps
          .map(
            (s, idx) => `
            <div class="stair-step stair-step--${idx + 1}">
              <span class="stair-label"><span class="lime-dot" aria-hidden="true"></span> ${escapeHtml(s.label)}</span>
              <h3>${escapeHtml(s.title)}</h3>
              <p>${escapeHtml(s.description)}</p>
            </div>`
          )
          .join("");
      }
    }

    // Trust section
    if (content.trustSection) {
      setText("trust-eyebrow", content.trustSection.eyebrow);
      setText("trust-heading", content.trustSection.heading);
      setText("trust-statement-lead", content.trustSection.statementLead);
      setText("trust-statement-muted", content.trustSection.statementMuted);
      setText("google-reviews-cta-label", content.trustSection.googleCta);
      setText("justdial-cta", content.trustSection.justdialCta);
      setText("facebook-cta", content.trustSection.facebookCta);
    }

    // Contact section
    if (content.contactSection) {
      setText("contact-eyebrow", content.contactSection.eyebrow);
      const cHeading = document.getElementById("contact-heading");
      if (cHeading) {
        cHeading.innerHTML = `${escapeHtml(content.contactSection.headingStart)} <em class="serif-accent">${escapeHtml(content.contactSection.headingItalic)}</em>`;
      }
      setText("contact-intro", content.contactSection.intro);
      setText("form-card-title", content.contactSection.formTitle);
      setText("form-card-subtitle", content.contactSection.formSubtitle);
      setText("form-privacy-note", content.contactSection.formPrivacyNote);
      setText("form-submit-label", content.contactSection.formSubmitLabel);

      const selectEl = document.getElementById("enquiry-country");
      if (selectEl && Array.isArray(content.contactSection.countryOptions)) {
        selectEl.innerHTML = content.contactSection.countryOptions
          .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
          .join("");
      }
    }

    // CTA banner
    if (content.ctaBanner) {
      setText("cta-banner-badge", content.ctaBanner.badge);
      const bTitle = document.getElementById("cta-banner-title");
      if (bTitle) {
        bTitle.innerHTML = `${escapeHtml(content.ctaBanner.headingStart)} <em class="serif-accent">${escapeHtml(content.ctaBanner.headingItalic)}</em> ${escapeHtml(content.ctaBanner.headingEnd)}`;
      }
      setText("cta-banner-subtitle", content.ctaBanner.subtitle);
      setText("cta-banner-primary-label", content.ctaBanner.primaryCta);
      setText("cta-banner-secondary-label", content.ctaBanner.secondaryCta);
    }
  }

  function setupThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const saved = localStorage.getItem("vg_theme");
    if (saved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      btn.setAttribute("aria-pressed", "true");
    }
    btn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("vg_theme", "light");
        btn.setAttribute("aria-pressed", "false");
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("vg_theme", "dark");
        btn.setAttribute("aria-pressed", "true");
      }
    });
  }

  function setupMobileMenu() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-nav-drawer");
    if (!toggleBtn || !drawer) return;

    function closeDrawer() {
      drawer.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Open navigation menu");
    }

    toggleBtn.addEventListener("click", () => {
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      toggleBtn.setAttribute("aria-expanded", opening ? "true" : "false");
      toggleBtn.setAttribute("aria-label", opening ? "Close navigation menu" : "Open navigation menu");
    });

    drawer.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        closeDrawer();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) {
        closeDrawer();
        toggleBtn.focus();
      }
    });
  }

  function setupCountrySelection() {
    const selectEl = document.getElementById("enquiry-country");
    if (!selectEl) return;
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-select-country]");
      if (!trigger) return;
      const countryName = trigger.getAttribute("data-select-country");
      const options = Array.from(selectEl.options);
      const match = options.find((opt) =>
        opt.value.toLowerCase().startsWith(countryName.toLowerCase())
      );
      if (match) {
        selectEl.value = match.value;
      }
    });
  }

  function setupWhatsAppForm() {
    const form = document.getElementById("whatsapp-enquiry-form");
    const errorEl = document.getElementById("form-error");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("enquiry-name").value.trim();
      const phone = document.getElementById("enquiry-phone").value.trim();
      const country = document.getElementById("enquiry-country").value.trim();
      const purpose = document.getElementById("enquiry-purpose").value.trim();
      const message = document.getElementById("enquiry-message").value.trim();

      if (!name || !phone) {
        if (errorEl) {
          errorEl.textContent = "Please enter both your name and phone number before continuing to WhatsApp.";
          errorEl.hidden = false;
        }
        if (!name) {
          document.getElementById("enquiry-name").focus();
        } else {
          document.getElementById("enquiry-phone").focus();
        }
        return;
      }

      if (errorEl) {
        errorEl.hidden = true;
        errorEl.textContent = "";
      }

      const lines = [
        `Hello V&G Overseas Education, I would like to enquire:`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Country of interest: ${country}`
      ];
      if (purpose) lines.push(`Course / purpose: ${purpose}`);
      if (message) lines.push(`Message: ${message}`);

      const waNumber = (content && content.contact && content.contact.whatsappNumber) || "919997059007";
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  function setupScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || revealEls.length === 0) return;

    document.documentElement.classList.add("js-anim");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  function setupImageFallbacks() {
    document.addEventListener(
      "error",
      (event) => {
        const target = event.target;
        if (target && target.tagName === "IMG") {
          target.classList.add("is-img-fallback");
        }
      },
      true
    );
  }

  setupImageFallbacks();
  hydrateFromContent();
  setupThemeToggle();
  setupMobileMenu();
  setupCountrySelection();
  setupWhatsAppForm();
  setupScrollReveal();
})();
