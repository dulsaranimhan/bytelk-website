// Contact details. Replace the placeholders before going live.
export const site = {
  name: "ByteLK",
  // WhatsApp number in international format without "+" or spaces, e.g. 94771234567
  whatsapp: "94700000000",
  email: "hello@bytelk.com",
  facebook: "https://facebook.com/",
  location: "Sri Lanka",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
