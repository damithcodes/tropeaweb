/**
 * Business details taken from Tropea's public Facebook profile
 * (facebook.com/profile.php?id=100083378926906) on 16 Dec 2026.
 * Prices were from the most recent price post (15 Nov): verify before
 * publishing if they have changed since.
 */
export const site = {
  brand: "Tropea",
  product: "White Coconut Oil",
  size: "750 ml",
  whatsappNumber: "94741193166", // 074 119 3166 (WhatsApp only, per Facebook)
  callNumber: "+94 76 447 9628",
  callHref: "tel:+94764479628",
  whatsappDisplay: "074 119 3166",
  location: "Morawaka, Sri Lanka",
  tagline: "Pure · Natural · Healthy",
  prices: { "750 ml": 1260, "500 ml": 860 } as Record<string, number>,
  facebookUrl: "https://www.facebook.com/profile.php?id=100083378926906",
  creatorName: "NebultaX",
  creatorUrl: "https://nebultax.com",
};

/**
 * Replaceable section images.
 * Swap any path below with a new file in /public/images,
 * or with an https://images.unsplash.com/... URL.
 */
export const images = {
  logo: "/images/tropea-logo.png",
  bottle: "/images/tropea-bottle.png",
  coconut: "/images/detail-coconut.jpg",
  label: "/images/detail-label.jpg",
  splash: "/images/detail-splash.jpg",
  palm: "/images/detail-palm.jpg",
  pieces: "/images/detail-pieces.jpg",
  heroWide: "/images/detail-hero-wide.jpg",
};
