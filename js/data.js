/* ============================================================
   Bloom & Co. — site data
   Edit this file to change products, photos, service areas,
   contact details and business hours. No other file needed.
   ============================================================ */

window.BLOOM = window.BLOOM || {};

/* ============================================================
   ▶ CUSTOMER DETAILS — EDIT THESE BEFORE LAUNCH
   Everything below flows site-wide (footer, contact page, call
   buttons, photos). Change the values here and the whole site
   updates — no other file needs touching.
   ============================================================ */

BLOOM.config = {
  shopName: "Bloom & Co. Floral Studio",
  phone: "(503) 555-0142",
  phoneHref: "tel:+15035550142",
  email: "hello@bloomandco.example",
  instagram: "@bloomandco.studio",
  instagramUrl: "https://www.instagram.com/",
  address: "2144 SE Hawthorne Blvd, Portland, OR 97214",
  addressMapUrl: "https://maps.google.com/?q=Portland+OR",
  hours: [
    { d: "Monday", h: "Closed" },
    { d: "Tuesday – Friday", h: "9:00am – 6:00pm" },
    { d: "Saturday", h: "9:00am – 6:00pm" },
    { d: "Sunday", h: "10:00am – 4:00pm" }
  ],
  // Same-day delivery cutoff (local time, 24h)
  sameDayCutoffHour: 14,
  deliveryFee: 12,
  freeDeliveryOver: 100,
  // Fallback image used if a photo fails to load
  fallbackImg: "assets/images/fallback.svg"
};

/* Photo URLs — swap each of these for your own photography.
   Drop your photos into /assets/images/ (e.g. hero.jpg) and set the
   values to "assets/images/hero.jpg" — relative paths work on any
   host. Unsplash CDN URLs are placeholders until you do. */
BLOOM.images = {
  hero:    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1800&auto=format&fit=crop",
  heroAlt: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=1800&auto=format&fit=crop",
  story:   "https://images.unsplash.com/photo-1457089328109-e5d9bd499191?q=80&w=1200&auto=format&fit=crop",
  about:   "https://images.unsplash.com/photo-1468327768560-75b778cbb551?q=80&w=1600&auto=format&fit=crop",
  gen1:    "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=900&auto=format&fit=crop",
  gen2:    "https://images.unsplash.com/photo-1487530811176-3780de880c2d?q=80&w=900&auto=format&fit=crop",
  gen3:    "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?q=80&w=900&auto=format&fit=crop",
  shop:    "https://images.unsplash.com/photo-1467158246819-4d31d4ce32de?q=80&w=900&auto=format&fit=crop",
  wedding: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200&auto=format&fit=crop"
};

/* Product catalog. occasion ∈ weddings | sympathy | birthdays | just-because */
BLOOM.products = [
  {
    id: "grand-aisle", name: "The Grand Aisle",
    occasion: "weddings", price: 185, featured: true,
    desc: "Cascading white roses, gardenias and trailing ivy — the showstopper for your walk down the aisle.",
    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=900&auto=format&fit=crop"
  },
  {
    id: "bridal-blush", name: "Bridal Blush",
    occasion: "weddings", price: 145, featured: true,
    desc: "Peonies and ranunculus in soft blush, wrapped in silk ribbon. Romantic and timeless.",
    img: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=900&auto=format&fit=crop"
  },
  {
    id: "wildflower-vow", name: "Wildflower Vow",
    occasion: "weddings", price: 120, featured: false,
    desc: "A garden-style mix of seasonal blooms with eucalyptus — effortless, meadow-fresh and full of movement.",
    img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=900&auto=format&fit=crop"
  },
  {
    id: "gentle-farewell", name: "Gentle Farewell",
    occasion: "sympathy", price: 95, featured: false,
    desc: "White lilies and roses in quiet tones, arranged with grace for saying goodbye.",
    img: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?q=80&w=900&auto=format&fit=crop"
  },
  {
    id: "soft-comfort", name: "Soft Comfort",
    occasion: "sympathy", price: 110, featured: false,
    desc: "A gentle sympathy spray of pastel blooms — a soft embrace in flower form.",
    img: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?q=80&w=900&auto=format&fit=crop"
  },
  {
    id: "remembrance", name: "Remembrance",
    occasion: "sympathy", price: 130, featured: false,
    desc: "White hydrangea and roses in a classic arrangement, dignified and serene.",
    img: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=900&auto=format&fit=crop"
  },
  {
    id: "happy-bloom-day", name: "Happy Bloom Day",
    occasion: "birthdays", price: 65, featured: false,
    desc: "A bright, cheerful mix of the season's happiest blooms. Party in a vase.",
    img: "https://images.unsplash.com/photo-1496062031456-07b8f162a322?q=80&w=900&auto=format&fit=crop"
  },
  {
    id: "sunshine-peonies", name: "Sunshine & Peonies",
    occasion: "birthdays", price: 75, featured: true,
    desc: "Peonies and sunny accent blooms that say 'today is all about you.'",
    img: "https://images.unsplash.com/photo-1467158246819-4d31d4ce32de?q=80&w=900&auto=format&fit=crop"
  },
  {
    id: "pink-party", name: "Pink Party",
    occasion: "birthdays", price: 70, featured: false,
    desc: "Layered pink roses and stock — playful, pretty, and made for celebrating.",
    img: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=900&auto=format&fit=crop"
  },
  {
    id: "just-because", name: "Just Because",
    occasion: "just-because", price: 55, featured: true,
    desc: "Our signature market bouquet. Fresh, seasonal and always a good idea.",
    img: "https://images.unsplash.com/photo-1457089328109-e5d9bd499191?q=80&w=900&auto=format&fit=crop"
  },
  {
    id: "everyday-garden", name: "The Everyday Garden",
    occasion: "just-because", price: 45, featured: false,
    desc: "A generous bunch straight from the cooler — bright, simple, everyday joy.",
    img: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=900&auto=format&fit=crop"
  },
  {
    id: "blush-morning", name: "Blush Morning",
    occasion: "just-because", price: 60, featured: false,
    desc: "Roses, spray roses and eucalyptus in the softest blush — a slow-morning kind of bouquet.",
    img: "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?q=80&w=900&auto=format&fit=crop"
  }
];

BLOOM.occasionLabels = {
  "weddings": "Weddings",
  "sympathy": "Sympathy",
  "birthdays": "Birthdays",
  "just-because": "Just Because"
};

/* Zip codes we deliver to (Greater Portland, OR area).
   Add or remove zip codes here to expand or narrow delivery. */
BLOOM.serviceZips = [
  "97030", "97034", "97035", "97062", "97068", "97070", "97078",
  "97080", "97086", "97124", "97201", "97202", "97203", "97204",
  "97205", "97206", "97209", "97210", "97211", "97212", "97213",
  "97214", "97215", "97216", "97217", "97218", "97219", "97220",
  "97221", "97222", "97223", "97224", "97225", "97227", "97229",
  "97230", "97231", "97232", "97233", "97236", "97239", "97266",
  "97267"
];

BLOOM.instagram = [
  "https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494972308805-463bc619d34e?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1457089328109-e5d9bd499191?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1467158246819-4d31d4ce32de?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1487530811176-3780de880c2d?q=80&w=600&auto=format&fit=crop"
];

/* Instagram "post" captions used for the decorative feed grid */
BLOOM.instagramCaptions = [
  "Saturday mornings at the shop 🌿",
  "Fresh peonies just arrived!",
  "Sympathy arrangements done with love",
  "Roses for the everyday romantics",
  "Our signature Just Because bouquet",
  "Eucalyptus season is here",
  "Sunshine in a vase ☀️",
  "White-on-white elegance"
];

/* ---------- helpers ---------- */
BLOOM.byId = function (id) {
  return BLOOM.products.find(function (p) { return p.id === id; });
};
BLOOM.money = function (n) {
  return "$" + n.toFixed(2);
};
BLOOM.occasionLabel = function (key) {
  return BLOOM.occasionLabels[key] || key;
};
