// Datos principales de contacto. Editar acá si cambia el número o el perfil.
const CONTACT_CONFIG = {
  trainerName: "Rodrigo Kalina",
  whatsappDisplay: "099 999 999",
  whatsappNumber: "59899999999", // wa.me usa código de país y solo números. 099 999 999 en Uruguay => 59899999999.
  instagramLabel: "Rodrigo Kalina",
  instagramUrl: "https://www.instagram.com/rodrigokalina/", // Reemplazar si el usuario real es distinto.
  defaultMessage:
    "Hola Rodrigo, quiero consultar por tus servicios de entrenamiento personalizado.",
};

const whatsappLinks = document.querySelectorAll("[data-whatsapp-link]");
const instagramLinks = document.querySelectorAll("[data-instagram-link]");

const encodedMessage = encodeURIComponent(CONTACT_CONFIG.defaultMessage);
const whatsappUrl = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodedMessage}`;

whatsappLinks.forEach((link) => {
  link.setAttribute("href", whatsappUrl);
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener noreferrer");
});

instagramLinks.forEach((link) => {
  link.setAttribute("href", CONTACT_CONFIG.instagramUrl);
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener noreferrer");
  link.setAttribute("aria-label", `Ver Instagram de ${CONTACT_CONFIG.instagramLabel}`);
});

document.querySelectorAll(".faq-list details").forEach((detail) => {
  detail.addEventListener("toggle", () => {
    if (!detail.open) return;

    document.querySelectorAll(".faq-list details").forEach((otherDetail) => {
      if (otherDetail !== detail) {
        otherDetail.open = false;
      }
    });
  });
});
