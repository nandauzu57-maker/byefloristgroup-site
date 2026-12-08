/**
 * ============================================================================
 * HELPER INTEGRASI WHATSAPP
 * ============================================================================
 * Menyusun URL WhatsApp resmi (https://wa.me/...) beserta pesan otomatis
 * untuk konsultasi dan pemesanan via WhatsApp.
 */
window.FloristWhatsApp = {
  /**
   * Membuat URL WhatsApp dengan pesan yang sudah di-encode.
   * @param {string} customMessage
   * @returns {string}
   */
  buildUrl(customMessage) {
    const config = window.SITE_CONFIG || {};
    const phone = String(config.whatsappNumber || "6281927230301").replace(/\D/g, "");
    const message = customMessage || config.defaultWhatsappMessage || "Halo, saya ingin memesan karangan bunga papan.";
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }
};
