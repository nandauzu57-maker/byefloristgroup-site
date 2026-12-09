/**
 * ============================================================================
 * RENDERER KOMPONEN DINAMIS
 * ============================================================================
 * Merender Kategori, Filter & Katalog Produk, dan FAQ.
 */
window.FloristRenderers = {
  escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },

  renderCategoryMedia(category) {
    const images =
      Array.isArray(category.images) && category.images.length
        ? category.images
        : [{ image: category.image, alt: category.alt }];

    return `
      <div class="category-media${images.length > 1 ? " category-media-gallery" : ""}">
        ${
          images.length > 1
            ? `<div class="category-image-grid">${images
                .map(
                  (image) => `
                    <img
                      src="${this.escapeHtml(image.image)}"
                      alt="${this.escapeHtml(image.alt || category.name)}"
                      width="800"
                      height="600"
                      loading="lazy"
                      decoding="async"
                    >
                  `
                )
                .join("")}</div>`
            : `<img
                src="${this.escapeHtml(images[0].image)}"
                alt="${this.escapeHtml(images[0].alt || category.name)}"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              >`
        }
      </div>
    `;
  },

  /**
   * Render Section Kategori Produk + event tombol "Lihat Produk".
   */
  renderCategories(onSelectCategory) {
    const container = document.getElementById("category-grid");
    const categories = window.FLORIST_CATEGORIES || [];
    if (!container) return;

    container.innerHTML = categories
      .map(
        (cat, idx) => `
      <article class="category-card reveal reveal-delay-${idx % 3}">
        ${this.renderCategoryMedia(cat)}
        <div class="category-body">
          <h3>${this.escapeHtml(cat.name)}</h3>
          <p>${this.escapeHtml(cat.description)}</p>
          <button
            type="button"
            class="btn btn-outline btn-sm category-btn"
            data-category-jump="${this.escapeHtml(cat.id)}"
          >
            <span>Lihat Produk</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    `
      )
      .join("");

    container.querySelectorAll("[data-category-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const catId = btn.getAttribute("data-category-jump");
        if (typeof onSelectCategory === "function") {
          onSelectCategory(catId);
        }
        const catalogEl = document.getElementById("katalog");
        if (catalogEl) {
          catalogEl.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  },

  /**
   * Render Tombol Filter Kategori Katalog.
   */
  renderFilterPills(activeCategory, onFilterChange) {
    const container = document.getElementById("category-filters");
    const categories = window.FLORIST_CATEGORIES || [];
    if (!container) return;

    const allTabs = [{ id: "all", shortLabel: "Semua Kategori" }, ...categories];

    container.innerHTML = allTabs
      .map(
        (tab) => `
      <button
        type="button"
        role="tab"
        aria-selected="${activeCategory === tab.id ? "true" : "false"}"
        class="filter-pill ${activeCategory === tab.id ? "active" : ""}"
        data-filter-id="${this.escapeHtml(tab.id)}"
      >
        ${this.escapeHtml(tab.shortLabel || tab.name)}
      </button>
    `
      )
      .join("");

    container.querySelectorAll("[data-filter-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        onFilterChange(btn.getAttribute("data-filter-id"));
      });
    });
  },

  /**
   * Render Grid Katalog Produk sesuai filter kategori & kata kunci pencarian.
   */
  renderProducts(activeCategory, searchQuery, onResetFilters) {
    const container = document.getElementById("product-grid");
    const products = window.FLORIST_PRODUCTS || [];
    if (!container) return;

    const normalizedQuery = (searchQuery || "").trim().toLowerCase();
    const filtered = products.filter((item) => {
      const matchesCat = activeCategory === "all" || item.categoryId === activeCategory;
      const matchesSearch =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.categoryName.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery);
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>Tidak ada produk yang cocok dengan pencarian Anda. Coba kata kunci lain atau tampilkan semua kategori.</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-catalog-btn">Tampilkan Semua Produk</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-catalog-btn");
      if (resetBtn && typeof onResetFilters === "function") {
        resetBtn.addEventListener("click", onResetFilters);
      }
      return;
    }

    container.innerHTML = filtered
      .map(
        (product) => `
        <article class="product-card">
          <div class="product-media">
            ${product.badge ? `<span class="product-badge">${this.escapeHtml(product.badge)}</span>` : ""}
            <img
              src="${this.escapeHtml(product.image)}"
              alt="${this.escapeHtml(product.alt || product.name)}"
              width="800"
              height="600"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="product-body">
            <span class="product-cat">${this.escapeHtml(product.categoryName)}</span>
            <h3>${this.escapeHtml(product.name)}</h3>
            <p class="product-size">${this.escapeHtml(product.size)}</p>
            <p class="product-desc">${this.escapeHtml(product.description)}</p>
          </div>
        </article>
      `
      )
      .join("");
  },

  /**
   * Render Accordion FAQ interaktif.
   */
  renderFaqs() {
    const container = document.getElementById("faq-list");
    const faqs = window.FLORIST_FAQS || [];
    if (!container) return;

    container.innerHTML = faqs
      .map(
        (faq, index) => `
      <div class="faq-item ${index === 0 ? "open" : ""}">
        <button
          type="button"
          class="faq-question"
          aria-expanded="${index === 0 ? "true" : "false"}"
          aria-controls="faq-panel-${this.escapeHtml(faq.id)}"
        >
          <span>${this.escapeHtml(faq.question)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer" id="faq-panel-${this.escapeHtml(faq.id)}">
          <div class="faq-answer-inner">
            <p>${this.escapeHtml(faq.answer)}</p>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    container.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("open");

        container.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("open");
          const otherBtn = other.querySelector(".faq-question");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }
};
