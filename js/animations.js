/**
 * ============================================================================
 * ANIMASI HALUS & INTERAKSI SCROLL
 * ============================================================================
 * Mengatur:
 * - Efek sticky header saat halaman di-scroll
 * - Animasi fade-in dan slide-up elemen saat masuk ke viewport
 * - Penandaan link navigasi yang sedang aktif
 */
window.FloristAnimations = {
  observer: null,

  init() {
    this.initStickyHeader();
    this.observeReveals();
    this.initActiveNavTracking();
  },

  initStickyHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  },

  observeReveals() {
    const elements = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!this.observer) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              this.observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
    }

    elements.forEach((el) => this.observer.observe(el));
  },

  initActiveNavTracking() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");
    if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const href = link.getAttribute("href");
            const isMatch = href === `#${id}` || (id === "kategori" && href === "#katalog");
            link.classList.toggle("active", isMatch);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }
};
