/**
 * ============================================================================
 * ENTRY POINT APLIKASI LANDING PAGE TOKO BUNGA
 * ============================================================================
 * Menghubungkan konfigurasi bisnis, renderer komponen, filter katalog,
 * menu mobile, dan SEO Schema.
 */
document.addEventListener("DOMContentLoaded", () => {
  const config = window.SITE_CONFIG || {};
  const wa = window.FloristWhatsApp;
  const renderers = window.FloristRenderers;

  // 1. Terapkan konfigurasi bisnis dari config/siteConfig.js ke seluruh DOM
  function applyBusinessConfig() {
    document.querySelectorAll("[data-brand-name]").forEach((el) => {
      el.textContent = config.brandName || "byefloristgroup";
    });
    document.querySelectorAll("[data-brand-tagline]").forEach((el) => {
      el.textContent = config.brandTagline || "Atelier Bunga Papan";
    });
    document.querySelectorAll("[data-brand-description]").forEach((el) => {
      el.textContent = config.brandShortDescription || "";
    });
    document.querySelectorAll("[data-address]").forEach((el) => {
      el.textContent = config.address || "[Alamat Toko]";
    });
    document.querySelectorAll("[data-hours]").forEach((el) => {
      el.textContent = config.operatingHours || "";
    });
    document.querySelectorAll("[data-copyright-year]").forEach((el) => {
      el.textContent = (config.seo && config.seo.copyrightYear) || new Date().getFullYear();
    });

    const defaultWaHref = wa.buildUrl();
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      el.setAttribute("href", defaultWaHref);
    });
    document.querySelectorAll("[data-wa-display]").forEach((el) => {
      el.textContent = config.whatsappDisplay || config.whatsappNumber || "";
    });

    document.querySelectorAll("[data-instagram-link]").forEach((el) => {
      el.setAttribute("href", config.instagramUrl || "#");
      el.textContent = config.instagramHandle || "@byefloristgroup";
    });

    document.querySelectorAll("[data-maps-link]").forEach((el) => {
      el.setAttribute("href", config.googleMapsLink || "#");
    });

    const mapIframe = document.getElementById("google-map-iframe");
    if (mapIframe && config.googleMapsEmbedUrl) {
      mapIframe.setAttribute("src", config.googleMapsEmbedUrl);
    }

    // Sinkronkan title & Schema JSON-LD Florist
    if (config.brandName) {
      document.title =
        (config.seo && config.seo.pageTitle) ||
        `Karangan Bunga & Rangkaian Spesial — ${config.brandName}`;
    }

    const schemaScript = document.getElementById("florist-schema");
    if (schemaScript) {
      const schemaObj = {
        "@context": "https://schema.org",
        "@type": "Florist",
        name: config.brandName || "byefloristgroup",
        description: config.brandShortDescription || "",
        telephone: config.whatsappDisplay || "",
        url: (config.seo && config.seo.siteUrl) || "",
        address: {
          "@type": "PostalAddress",
          streetAddress: config.address || ""
        },
        openingHoursSpecification: config.operatingHours || "",
        priceRange: (config.seo && config.seo.priceRange) || "Rp - Rp",
        sameAs: config.instagramUrl ? [config.instagramUrl] : []
      };
      schemaScript.textContent = JSON.stringify(schemaObj, null, 2);
    }
  }

  // 2. State filter & pencarian katalog produk
  const catalogState = {
    category: "all",
    search: ""
  };

  function refreshCatalog() {
    renderers.renderFilterPills(catalogState.category, (newCategory) => {
      catalogState.category = newCategory;
      refreshCatalog();
    });
    renderers.renderProducts(catalogState.category, catalogState.search, () => {
      catalogState.category = "all";
      catalogState.search = "";
      const searchInput = document.getElementById("product-search");
      if (searchInput) searchInput.value = "";
      refreshCatalog();
    });
  }

  const searchInput = document.getElementById("product-search");
  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      catalogState.search = event.target.value;
      renderers.renderProducts(catalogState.category, catalogState.search, () => {
        catalogState.category = "all";
        catalogState.search = "";
        searchInput.value = "";
        refreshCatalog();
      });
    });
  }

  // 3. Menu mobile (Hamburger)
  function initMobileMenu() {
    const btn = document.getElementById("hamburger-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (!btn || !drawer) return;

    const closeDrawer = () => {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      btn.setAttribute("aria-expanded", "false");
    };

    btn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      drawer.setAttribute("aria-hidden", String(!isOpen));
      btn.setAttribute("aria-expanded", String(isOpen));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        closeDrawer();
      }
    });
  }

  // Jalankan semua inisialisasi
  applyBusinessConfig();
  renderers.renderCategories((selectedCatId) => {
    catalogState.category = selectedCatId;
    refreshCatalog();
  });
  refreshCatalog();
  renderers.renderFaqs();
  initMobileMenu();

  // Jalankan animasi setelah elemen dinamis selesai dirender
  window.FloristAnimations.init();
});
