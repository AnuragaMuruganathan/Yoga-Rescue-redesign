const WP = "https://theyogarescue.com";

export const links = {
  schedule: "/schedule-and-pricing",
  events: "/events",
  privateYoga: "/private-yoga",
  ytt: "/ytt",
  retreats: "/retreats",
  about: "/about-us",
  styles: "/styles-of-the-classes",
  blog: "/blog",
  tickets: "/tickets-and-reservations",
  breakfast: "/buddha-breakfast-bar",
  discounts: "/member-discounts",
  location: "/our-location",
  contact: "/contact",
  teachers: "/teacher",
  faqs: "/schedule-and-pricing#faq",
  // No YouTube channel found on the current site; the icon is hidden while this is empty.
  youtube: "",
  // Payments and accounts still live on WordPress.
  account: `${WP}/my-account/orders/`,
  shop: `${WP}/store`,
  terms: "/terms-of-use",
  privacy: "/privacy-policy",
  refund: "/refund-policy",
  maps: "https://www.google.com/maps/place/The+Yoga+Rescue/@-8.804998,115.160033,15z/data=!4m5!3m4!1s0x0:0x89be4c4c48c2b360!8m2!3d-8.8049981!4d115.1600327",
  mapsEmbed: "https://maps.google.com/maps?q=-8.8049981,115.1600327&z=15&output=embed",
  whatsapp: "https://api.whatsapp.com/send?phone=6281237137979",
  instagram: "https://www.instagram.com/theyogarescue",
  facebook: "https://www.facebook.com/TheYogaRescue",
};

// Indonesian labels follow the menu on the studio's WordPress /id/ site
export const nav = [
  { label: { en: "Schedule & Pricing", id: "Jadwal & Harga" }, href: links.schedule },
  { label: { en: "Events", id: "Acara" }, href: links.events },
  { label: { en: "Private Classes", id: "Kelas Privat" }, href: links.privateYoga },
  { label: { en: "Teacher Trainings", id: "Teacher Training" }, href: links.ytt },
  { label: { en: "Retreats", id: "Retret" }, href: links.retreats },
  { label: { en: "About", id: "Tentang Kami" }, href: links.about },
  { label: { en: "Blog", id: "Blog" }, href: links.blog },
];

export const styles = [
  { label: "Hatha", slug: "hatha" },
  { label: "Vinyasa", slug: "vinyasa" },
  { label: "Ashtanga", slug: "ashtanga" },
  { label: "Yin", slug: "yin-yoga" },
  { label: "Aerial Yoga", slug: "aerial-yoga-and-anti-gravity" },
];

export const reviews = [
  {
    name: "Kateřina Mikulová",
    img: "/img/r-katerina.jpg",
    text: "Absolutely fantastic studio in this area! Calm and relaxing environment for yoga and meditation. You don't need to book in advance, just come and do your best.",
  },
  {
    name: "Karina Tanos",
    img: "/img/r-karina.jpg",
    text: "Expert teachers who are caring and in a pretty setting. You can get to know them over a cup of tea after the class. Good for all levels!",
  },
  {
    name: "mandy_jayne315",
    img: "/img/r-mandy.jpg",
    text: "Yoga Rescue has been my best yoga find yet. Each teacher is incredible. I'm in my sixties and they have pushed me, but gently.",
  },
  {
    name: "Ying Ying",
    img: null,
    text: "One of my favorite yoga spots in the Ungasan–Bukit area. A very soothing, magical shala with kayu floor and beautiful energy.",
  },
  {
    name: "Jon Stenson",
    img: "/img/r-jon.jpg",
    text: "The location is ideal and so very tranquil. Classes throughout the day, excellent teachers, and no egos on show here!",
  },
  {
    name: "tropicaljess1",
    img: "/img/r-jess.jpg",
    text: "Beautifully built with lots of greenery and wood. Very clean mats and bolsters, natural bug spray, towels and free lockers.",
  },
  {
    name: "Robert Svensson",
    img: "/img/r-robert.jpg",
    text: "Absolutely fantastic. Wonderful, authentic place and very professional teachers. They really helped me calm down and connect with myself.",
  },
  {
    name: "Musniati Chou",
    img: null,
    text: "The atmosphere is so calm, the quietness so peaceful. All gurus are qualified, kind and welcoming. Will come again and again.",
  },
  {
    name: "Katha Horvath",
    img: "/img/r-katha.jpg",
    text: "Beautiful, kind and fully professional people teaching in this peaceful studio at the heart of Bukit. Classes for all levels.",
  },
  {
    name: "Betty Vianello",
    img: "/img/r-betty.jpg",
    text: "Two Vinyasa classes that I loved. They offer tea, every kind of prop, and a very welcoming atmosphere.",
  },
];
