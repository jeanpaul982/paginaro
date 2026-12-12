(() => {
  const INITIAL_PRODUCTS_COUNT = 4;
  const INITIAL_TALKS_COUNT = 3;

  const state = {
    productFilter: "Todos",
    productsExpanded: false,
    talkFilter: "Todas",
    talksExpanded: false,
    selection: new Map(), // key -> { type, title, detail }
    activeModalProduct: null,
    lastModalTrigger: null
  };

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toastNotice");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  function buildWhatsAppUrl(customMessage) {
    const cleanPhone = String(SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
    const message = customMessage || SITE_CONFIG.whatsappDefaultMessage;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text ?? "");
    return div.innerHTML;
  }

  function hydrateBrandAndLinks() {
    document.querySelectorAll("[data-brand-name]").forEach((el) => {
      el.textContent = SITE_CONFIG.brandName;
    });
    document.querySelectorAll("[data-brand-highlight]").forEach((el) => {
      el.textContent = SITE_CONFIG.brandHighlight;
    });
    document.querySelectorAll("[data-role-label]").forEach((el) => {
      el.textContent = SITE_CONFIG.roleLabel;
    });
    document.querySelectorAll("[data-location]").forEach((el) => {
      el.textContent = SITE_CONFIG.location;
    });
    document.querySelectorAll("[data-email-link]").forEach((el) => {
      el.textContent = SITE_CONFIG.email;
      el.href = `mailto:${SITE_CONFIG.email}`;
    });
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      const msg = el.getAttribute("data-wa-msg") || SITE_CONFIG.whatsappDefaultMessage;
      el.href = buildWhatsAppUrl(msg);
    });

    const statsContainer = document.getElementById("heroStats");
    if (statsContainer && Array.isArray(SITE_CONFIG.stats)) {
      statsContainer.innerHTML = SITE_CONFIG.stats
        .map(
          (stat) => `
          <div>
            <span class="stat-value">${escapeHtml(stat.value)}</span>
            <span class="stat-label">${escapeHtml(stat.label)}</span>
          </div>`
        )
        .join("");
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function updateSelectionDock() {
    const dock = document.getElementById("selectionDock");
    const countEl = document.getElementById("selectionCount");
    const sendBtn = document.getElementById("selectionSendBtn");
    if (!dock || !countEl || !sendBtn) return;

    const count = state.selection.size;
    if (count === 0) {
      dock.hidden = true;
      return;
    }

    dock.hidden = false;
    countEl.textContent = String(count);
    const lines = Array.from(state.selection.values()).map(
      (item, i) => `${i + 1}. [${item.type}] ${item.title} (${item.detail})`
    );
    const message = `Hola, armé esta lista desde tu web y quisiera más información:\n${lines.join("\n")}`;
    sendBtn.href = buildWhatsAppUrl(message);
  }

  function toggleSelectionItem(key, item) {
    let added = false;
    if (state.selection.has(key)) {
      state.selection.delete(key);
    } else {
      state.selection.set(key, item);
      added = true;
    }
    updateSelectionDock();
    renderProducts();
    renderTalks();
    syncModalSelectButton();
    showToast(added ? `"${item.title}" añadido a tu consulta` : `"${item.title}" quitado de tu consulta`);
  }

  function getBentoClasses(index, total) {
    if (total === 1) return "is-bento-wide";
    // Si el total es impar (3, 5, 7...), los últimos 3 ítems llenan 1 fila de 3 columnas normales
    if (total % 2 === 1 && index >= total - 3) {
      return "";
    }
    const row = Math.floor(index / 2);
    const pos = index % 2;
    if (row % 2 === 0 && pos === 0) return "is-bento-wide";
    if (row % 2 === 1 && pos === 1) return "is-bento-wide is-bento-reverse";
    return "";
  }

  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    const footer = document.getElementById("productsFooter");
    const toggleBtn = document.getElementById("toggleProductsBtn");
    const toggleText = document.getElementById("toggleProductsText");
    if (!grid) return;

    const filtered =
      state.productFilter === "Todos"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === state.productFilter);

    const visibleItems = state.productsExpanded
      ? filtered
      : filtered.slice(0, INITIAL_PRODUCTS_COUNT);

    grid.innerHTML = visibleItems
      .map((product, index) => {
        const waMsg = `Hola, me interesa el producto "${product.title}" (${product.price}). ¿Podrías darme más información?`;
        const selKey = `product:${product.id}`;
        const isSelected = state.selection.has(selKey);
        const bentoClass = getBentoClasses(index, visibleItems.length);

        return `
        <article class="product-card ${bentoClass}">
          <div class="product-media">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}" loading="lazy" />
            ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
            <button type="button" class="product-select-btn ${isSelected ? "is-selected" : ""}" data-select-product="${escapeHtml(product.id)}" aria-pressed="${isSelected}">
              ${isSelected ? "✓ En consulta" : "+ Mi consulta"}
            </button>
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span class="product-category">${escapeHtml(product.category)}</span>
              <span class="product-price">${escapeHtml(product.price)}</span>
            </div>
            <h3 class="product-title">${escapeHtml(product.title)}</h3>
            <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
            <div class="product-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-open-product="${escapeHtml(product.id)}">
                Ver más
              </button>
              <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
                <span>Pedir por WhatsApp</span>
              </a>
            </div>
          </div>
        </article>`;
      })
      .join("");

    if (footer && toggleBtn && toggleText) {
      if (filtered.length <= INITIAL_PRODUCTS_COUNT) {
        footer.hidden = true;
      } else {
        footer.hidden = false;
        const remaining = filtered.length - INITIAL_PRODUCTS_COUNT;
        toggleBtn.setAttribute("aria-expanded", String(state.productsExpanded));
        toggleBtn.classList.toggle("is-expanded", state.productsExpanded);
        toggleText.textContent = state.productsExpanded
          ? "Mostrar menos productos"
          : `Mostrar más productos (+${remaining})`;
      }
    }
  }

  function renderTalks() {
    const grid = document.getElementById("talksGrid");
    const footer = document.getElementById("talksFooter");
    const toggleBtn = document.getElementById("toggleTalksBtn");
    const toggleText = document.getElementById("toggleTalksText");
    if (!grid) return;

    const filtered =
      state.talkFilter === "Todas"
        ? TALKS
        : TALKS.filter((t) => t.format === state.talkFilter);

    const visibleItems = state.talksExpanded
      ? filtered
      : filtered.slice(0, INITIAL_TALKS_COUNT);

    grid.innerHTML = visibleItems
      .map((talk, idx) => {
        const waMsg = `Hola, quiero consultar disponibilidad y detalles para la charla "${talk.title}" (${talk.format}).`;
        const topicsHtml = (talk.topics || [])
          .map((topic) => `<li>${escapeHtml(topic)}</li>`)
          .join("");
        const selKey = `talk:${talk.id}`;
        const isSelected = state.selection.has(selKey);
        const num = String(idx + 1).padStart(2, "0");

        return `
        <article class="talk-row">
          <div class="talk-row-header">
            <div class="talk-row-left">
              <span class="talk-num">${num}</span>
              <span class="talk-format">${escapeHtml(talk.format)}</span>
              <span class="talk-duration">${escapeHtml(talk.duration)}</span>
            </div>
            <button type="button" class="talk-select-btn ${isSelected ? "is-selected" : ""}" data-select-talk="${escapeHtml(talk.id)}" aria-pressed="${isSelected}">
              ${isSelected ? "✓ En consulta" : "+ Mi consulta"}
            </button>
          </div>

          <h3 class="talk-title">${escapeHtml(talk.title)}</h3>
          <p class="talk-summary">${escapeHtml(talk.summary)}</p>
          <p class="talk-meta-line"><strong>Ideal para:</strong> ${escapeHtml(talk.audience)}</p>

          <ul class="talk-topics" id="topics-${escapeHtml(talk.id)}" hidden>
            ${topicsHtml}
          </ul>

          <div class="talk-row-actions">
            <button type="button" class="talk-toggle-topics" data-toggle-topics="${escapeHtml(talk.id)}" aria-expanded="false" aria-controls="topics-${escapeHtml(talk.id)}">
              <span>Ver temario (Mostrar más)</span>
              <svg class="icon chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
              Solicitar esta charla por WhatsApp
            </a>
          </div>
        </article>`;
      })
      .join("");

    if (footer && toggleBtn && toggleText) {
      if (filtered.length <= INITIAL_TALKS_COUNT) {
        footer.hidden = true;
      } else {
        footer.hidden = false;
        const remaining = filtered.length - INITIAL_TALKS_COUNT;
        toggleBtn.setAttribute("aria-expanded", String(state.talksExpanded));
        toggleBtn.classList.toggle("is-expanded", state.talksExpanded);
        toggleText.textContent = state.talksExpanded
          ? "Mostrar menos charlas"
          : `Mostrar más charlas (+${remaining})`;
      }
    }
  }

  function setupHeroVideoAndSpotlight() {
    const video = document.getElementById("heroVideo");
    const toggleBtn = document.getElementById("videoToggleBtn");
    const pauseIcon = document.getElementById("videoPauseIcon");
    const playIcon = document.getElementById("videoPlayIcon");
    const hudLabel = document.getElementById("hudLabel");
    const hudDot = document.getElementById("hudStatusDot");
    const hudProgress = document.getElementById("hudProgress");
    const hero = document.getElementById("inicio");
    const spotlight = document.getElementById("heroSpotlight");

    if (video && toggleBtn) {
      video.addEventListener("timeupdate", () => {
        if (video.duration && hudProgress) {
          hudProgress.style.width = `${(video.currentTime / video.duration) * 100}%`;
        }
      });

      toggleBtn.addEventListener("click", () => {
        if (video.paused) {
          video.play().catch(() => {});
          if (pauseIcon) pauseIcon.hidden = false;
          if (playIcon) playIcon.hidden = true;
          if (hudLabel) hudLabel.textContent = "REEL EN VIVO · STUDIO";
          if (hudDot) hudDot.classList.remove("is-paused");
          toggleBtn.setAttribute("aria-label", "Pausar video de portada");
        } else {
          video.pause();
          if (pauseIcon) pauseIcon.hidden = true;
          if (playIcon) playIcon.hidden = false;
          if (hudLabel) hudLabel.textContent = "REEL PAUSADO";
          if (hudDot) hudDot.classList.add("is-paused");
          toggleBtn.setAttribute("aria-label", "Reproducir video de portada");
        }
      });
    }

    if (hero && spotlight) {
      hero.addEventListener("pointermove", (e) => {
        const rect = hero.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        spotlight.style.setProperty("--mx", `${x}%`);
        spotlight.style.setProperty("--my", `${y}%`);
      });
    }
  }

  function setupHeroShowMore() {
    const btn = document.getElementById("heroShowMoreBtn");
    const btnText = document.getElementById("heroShowMoreText");
    const panel = document.getElementById("heroMorePanel");
    if (!btn || !panel || !btnText) return;

    btn.addEventListener("click", () => {
      const willOpen = panel.hidden;
      panel.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
      btnText.textContent = willOpen ? "Mostrar menos" : "Mostrar más";
    });
  }

  function setupTalkConfigurator() {
    const formatSel = document.getElementById("cfgFormat");
    const audienceSel = document.getElementById("cfgAudience");
    const waBtn = document.getElementById("cfgWaBtn");
    if (!formatSel || !audienceSel || !waBtn) return;

    function syncUrl() {
      const msg = `Hola, me interesa cotizar una charla con estas características: Formato "${formatSel.value}" para "${audienceSel.value}". ¿Me cuentas disponibilidad?`;
      waBtn.href = buildWhatsAppUrl(msg);
    }

    formatSel.addEventListener("change", syncUrl);
    audienceSel.addEventListener("change", syncUrl);
    syncUrl();
  }

  function setupFiltersAndInteractions() {
    const productFilterTabs = document.getElementById("productFilters");
    if (productFilterTabs) {
      productFilterTabs.addEventListener("click", (e) => {
        const tab = e.target.closest("[data-filter]");
        if (!tab) return;
        state.productFilter = tab.getAttribute("data-filter") || "Todos";
        state.productsExpanded = false;
        productFilterTabs.querySelectorAll(".filter-tab").forEach((btn) => {
          const isActive = btn === tab;
          btn.classList.toggle("active", isActive);
          btn.setAttribute("aria-selected", String(isActive));
        });
        renderProducts();
      });
    }

    const productsGrid = document.getElementById("productsGrid");
    if (productsGrid) {
      productsGrid.addEventListener("click", (e) => {
        const selBtn = e.target.closest("[data-select-product]");
        if (!selBtn) return;
        const id = selBtn.getAttribute("data-select-product");
        const prod = PRODUCTS.find((p) => p.id === id);
        if (prod) {
          toggleSelectionItem(`product:${prod.id}`, {
            type: "Producto",
            title: prod.title,
            detail: prod.price
          });
        }
      });
    }

    const toggleProductsBtn = document.getElementById("toggleProductsBtn");
    if (toggleProductsBtn) {
      toggleProductsBtn.addEventListener("click", () => {
        state.productsExpanded = !state.productsExpanded;
        renderProducts();
      });
    }

    const talkFilterTabs = document.getElementById("talkFilters");
    if (talkFilterTabs) {
      talkFilterTabs.addEventListener("click", (e) => {
        const tab = e.target.closest("[data-filter]");
        if (!tab) return;
        state.talkFilter = tab.getAttribute("data-filter") || "Todas";
        state.talksExpanded = false;
        talkFilterTabs.querySelectorAll(".filter-tab").forEach((btn) => {
          const isActive = btn === tab;
          btn.classList.toggle("active", isActive);
          btn.setAttribute("aria-selected", String(isActive));
        });
        renderTalks();
      });
    }

    const toggleTalksBtn = document.getElementById("toggleTalksBtn");
    if (toggleTalksBtn) {
      toggleTalksBtn.addEventListener("click", () => {
        state.talksExpanded = !state.talksExpanded;
        renderTalks();
      });
    }

    const talksGrid = document.getElementById("talksGrid");
    if (talksGrid) {
      talksGrid.addEventListener("click", (e) => {
        const selBtn = e.target.closest("[data-select-talk]");
        if (selBtn) {
          const id = selBtn.getAttribute("data-select-talk");
          const talk = TALKS.find((t) => t.id === id);
          if (talk) {
            toggleSelectionItem(`talk:${talk.id}`, {
              type: "Charla",
              title: talk.title,
              detail: talk.format
            });
          }
          return;
        }

        const toggleBtn = e.target.closest("[data-toggle-topics]");
        if (!toggleBtn) return;
        const talkId = toggleBtn.getAttribute("data-toggle-topics");
        const list = document.getElementById(`topics-${talkId}`);
        if (!list) return;
        const willOpen = list.hidden;
        list.hidden = !willOpen;
        toggleBtn.setAttribute("aria-expanded", String(willOpen));
        const labelSpan = toggleBtn.querySelector("span");
        if (labelSpan) {
          labelSpan.textContent = willOpen ? "Ocultar temario" : "Ver temario (Mostrar más)";
        }
      });
    }

    const clearSelectionBtn = document.getElementById("selectionClearBtn");
    if (clearSelectionBtn) {
      clearSelectionBtn.addEventListener("click", () => {
        state.selection.clear();
        updateSelectionDock();
        renderProducts();
        renderTalks();
      });
    }
  }

  function syncModalSelectButton() {
    const btn = document.getElementById("modalSelectBtn");
    const product = state.activeModalProduct;
    if (!btn || !product) return;
    const isSelected = state.selection.has(`product:${product.id}`);
    btn.textContent = isSelected ? "✓ En tu consulta (quitar)" : "+ Añadir a mi consulta";
    btn.setAttribute("aria-pressed", String(isSelected));
  }

  function renderTalkMoments() {
    const grid = document.getElementById("talkMomentsGrid");
    if (!grid || typeof TALK_MOMENTS === "undefined") return;
    // La primera foto se destaca en la columna lateral (.stage-photo-card) para no repetirla aquí.
    const galleryMoments = TALK_MOMENTS.length > 1 ? TALK_MOMENTS.slice(1) : TALK_MOMENTS;
    grid.innerHTML = galleryMoments
      .map(
        (moment) => `
      <article class="moment-card">
        <button type="button" class="moment-media-btn" data-open-moment="${escapeHtml(moment.id)}" aria-label="Ampliar foto: ${escapeHtml(moment.title)}">
          <img src="${escapeHtml(moment.image)}" alt="${escapeHtml(moment.alt)}" loading="lazy" />
          <span class="moment-tag">${escapeHtml(moment.tag)}</span>
          <span class="moment-zoom-hint" aria-hidden="true">Ampliar</span>
        </button>
        <div class="moment-body">
          <h4 class="moment-title">${escapeHtml(moment.title)}</h4>
          <p class="moment-desc">${escapeHtml(moment.description)}</p>
        </div>
      </article>`
      )
      .join("");
  }

  function setupMomentLightbox() {
    const lightbox = document.getElementById("momentLightbox");
    const closeBtn = document.getElementById("lightboxCloseBtn");
    const prevBtn = document.getElementById("lightboxPrevBtn");
    const nextBtn = document.getElementById("lightboxNextBtn");
    const imgEl = document.getElementById("lightboxImg");
    const tagEl = document.getElementById("lightboxTag");
    const counterEl = document.getElementById("lightboxCounter");
    const titleEl = document.getElementById("lightboxTitle");
    const descEl = document.getElementById("lightboxDesc");
    const waBtn = document.getElementById("lightboxWaBtn");
    const charlasSection = document.getElementById("charlas");

    if (!lightbox || !charlasSection || typeof TALK_MOMENTS === "undefined" || TALK_MOMENTS.length === 0) return;

    let activeIndex = 0;
    let lastTrigger = null;

    function syncSlide(index) {
      const total = TALK_MOMENTS.length;
      activeIndex = ((index % total) + total) % total;
      const moment = TALK_MOMENTS[activeIndex];
      imgEl.src = moment.image;
      imgEl.alt = moment.alt;
      tagEl.textContent = moment.tag;
      if (counterEl) counterEl.textContent = `${activeIndex + 1} / ${total}`;
      titleEl.textContent = moment.title;
      descEl.textContent = moment.description;
      if (waBtn) {
        const msg = `Hola, vi tu galería de "${moment.title}" en la sección de charlas y quisiera más información.`;
        waBtn.href = buildWhatsAppUrl(msg);
      }
    }

    function openLightbox(index, triggerEl) {
      lastTrigger = triggerEl || null;
      syncSlide(index);
      lightbox.hidden = false;
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    charlasSection.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-moment]");
      if (!btn) return;
      const id = btn.getAttribute("data-open-moment");
      const foundIndex = TALK_MOMENTS.findIndex((m) => m.id === id);
      if (foundIndex >= 0) openLightbox(foundIndex, btn);
    });

    if (prevBtn) prevBtn.addEventListener("click", () => syncSlide(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => syncSlide(activeIndex + 1));
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") syncSlide(activeIndex - 1);
      if (e.key === "ArrowRight") syncSlide(activeIndex + 1);
    });
  }

  function getInitials(name) {
    return String(name || "")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("");
  }

  function renderTestimonials() {
    const grid = document.getElementById("testimonialsGrid");
    if (!grid || typeof TESTIMONIALS === "undefined") return;
    grid.innerHTML = TESTIMONIALS.map(
      (item) => `
      <blockquote class="proof-card">
        <div class="proof-stars" aria-label="Valoración 5 de 5">★★★★★</div>
        <p class="proof-quote">${escapeHtml(item.quote)}</p>
        <footer class="proof-footer">
          <span class="proof-avatar" aria-hidden="true">${escapeHtml(getInitials(item.author))}</span>
          <div>
            <span class="proof-author">${escapeHtml(item.author)}</span>
            <span class="proof-role">${escapeHtml(item.role)}</span>
          </div>
        </footer>
      </blockquote>`
    ).join("");
  }

  function setupProductModal() {
    const modal = document.getElementById("productModal");
    const closeBtn = document.getElementById("modalCloseBtn");
    const modalImg = document.getElementById("modalImg");
    const modalBadge = document.getElementById("modalBadge");
    const modalTitle = document.getElementById("modalTitle");
    const modalPrice = document.getElementById("modalPrice");
    const modalDesc = document.getElementById("modalDesc");
    const modalFeatures = document.getElementById("modalFeatures");
    const modalWaBtn = document.getElementById("modalWaBtn");
    const modalSelectBtn = document.getElementById("modalSelectBtn");
    const productsGrid = document.getElementById("productsGrid");

    if (!modal || !productsGrid) return;

    function openModal(product, triggerEl) {
      state.activeModalProduct = product;
      state.lastModalTrigger = triggerEl || null;
      modalImg.src = product.image;
      modalImg.alt = product.title;
      modalBadge.textContent = `${product.category}${product.badge ? " · " + product.badge : ""}`;
      modalTitle.textContent = product.title;
      modalPrice.textContent = product.price;
      modalDesc.textContent = product.fullDesc || product.shortDesc;
      modalFeatures.innerHTML = (product.features || [])
        .map((feat) => `<li>${escapeHtml(feat)}</li>`)
        .join("");

      const waMsg = `Hola, quiero comprar o consultar por el producto "${product.title}" (${product.price}).`;
      modalWaBtn.href = buildWhatsAppUrl(waMsg);
      syncModalSelectButton();

      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      state.activeModalProduct = null;
      if (state.lastModalTrigger && typeof state.lastModalTrigger.focus === "function") {
        state.lastModalTrigger.focus();
      }
      state.lastModalTrigger = null;
    }

    productsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-product]");
      if (!btn) return;
      const productId = btn.getAttribute("data-open-product");
      const found = PRODUCTS.find((p) => p.id === productId);
      if (found) openModal(found, btn);
    });

    if (modalSelectBtn) {
      modalSelectBtn.addEventListener("click", () => {
        const prod = state.activeModalProduct;
        if (!prod) return;
        toggleSelectionItem(`product:${prod.id}`, {
          type: "Producto",
          title: prod.title,
          detail: prod.price
        });
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  function setupMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (!toggle || !navLinks) return;

    toggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupWhatsAppForm() {
    const form = document.getElementById("waForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("waName")?.value.trim() || "";
      const topic = document.getElementById("waTopic")?.value.trim() || "";
      const notes = document.getElementById("waNotes")?.value.trim() || "";

      let composed = `Hola, soy ${name}. Me gustaría consultar sobre: ${topic}.`;
      if (notes) {
        composed += ` Detalle: ${notes}`;
      }

      window.open(buildWhatsAppUrl(composed), "_blank", "noopener,noreferrer");
    });
  }

  function setupScrollEffects() {
    const progress = document.getElementById("scrollProgress");
    const navLinks = Array.from(document.querySelectorAll(".nav-links .nav-link"));
    const sectionIds = ["inicio", "productos", "charlas", "contacto"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function onScroll() {
      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      }

      if (sections.length > 0 && navLinks.length > 0) {
        const offset = window.scrollY + 180;
        let currentId = sectionIds[0];
        sections.forEach((sec) => {
          if (sec.offsetTop <= offset) {
            currentId = sec.id;
          }
        });
        navLinks.forEach((link) => {
          const href = link.getAttribute("href");
          link.classList.toggle("is-active", href === `#${currentId}`);
        });
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const revealEls = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window && revealEls.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateBrandAndLinks();
    renderProducts();
    renderTalks();
    renderTalkMoments();
    renderTestimonials();
    setupHeroVideoAndSpotlight();
    setupHeroShowMore();
    setupTalkConfigurator();
    setupFiltersAndInteractions();
    setupProductModal();
    setupMomentLightbox();
    setupMobileMenu();
    setupWhatsAppForm();
    setupScrollEffects();
  });
})();
