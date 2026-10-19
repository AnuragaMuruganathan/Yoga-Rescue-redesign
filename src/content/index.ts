import type { Lang } from "@/lib/i18n";
import raw from "./data.json";
import idTeachersJson from "./id/teachers.json";
import idStylesJson from "./id/styles.json";
import idPostsJson from "./id/posts.json";
import idItemsJson from "./id/items.json";
import idLegalJson from "./id/legal.json";

/* ---------- Types ---------- */
export type Block = { t: "h" | "p" | "li" | "img"; v: string };

export type Teacher = { slug: string; name: string; role: string; img: string | null; bio: string[] };
export type Post = { slug: string; title: string; date: string; img: string | null; excerpt: string; body: Block[] };
export type Style = { slug: string; name: string; img: string | null; desc: string[]; level: string; scheduleMatch: string[] };
export type Day = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
export type ClassSlot = { day: Day; start: string; end: string; name: string; teacher: string; special?: boolean };

export type EventItem = {
  slug: string;
  title: string;
  price: string;
  img: string;
  when: string;
  time: string;
  teacher: string;
  tag: string;
  start?: string; // ISO date, for sorting / hiding past events
  end?: string;
  recurring?: boolean;
  summary?: string; // one line for promos
  note?: string; // extra fact, e.g. teaching language
  poster?: boolean; // img is a flyer: show it whole, never crop
  bookUrl: string;
  body: string[];
};

type LegalKey = "terms-of-use" | "privacy-policy" | "refund-policy";

/* ---------- Pure helpers ---------- */
/** ISO form of a post's display date, for <time dateTime>. */
export const isoDate = (d: string) => {
  const t = Date.parse(d);
  return Number.isNaN(t) ? undefined : new Date(t + 12 * 3600e3).toISOString().slice(0, 10);
};

const isoToday = (now: Date) => now.toISOString().slice(0, 10);

/** True once a dated event has started, so it can no longer be booked. */
export const hasStarted = (e: EventItem, now = new Date()) => !e.recurring && (e.start ?? "") < isoToday(now);

export const days: Day[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const WP = "https://theyogarescue.com";
const shop = (slug: string) => `${WP}/item/${slug}/`;

/* ---------- Indonesian overrides (filled in by translators; English is the fallback) ---------- */
const idTeachers = idTeachersJson as unknown as { slug: string; role?: string; bio?: string[] }[];
const idStyles = idStylesJson as unknown as { slug: string; name?: string; desc?: string[] }[];
const idPosts = idPostsJson as unknown as { slug: string; title?: string; excerpt?: string; body?: Block[] }[];
const idItems = idItemsJson as unknown as { slug: string; title?: string; body?: string[] }[];
const idLegal = idLegalJson as unknown as Partial<Record<LegalKey, Block[]>>;

const bySlug = <T extends { slug: string }>(list: T[], slug: string) =>
  Array.isArray(list) ? list.find((x) => x.slug === slug) : undefined;
/** Non-empty override or fallback. */
const pick = <T>(v: T | undefined, fallback: T): T =>
  v === undefined || v === null || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && !v.length) ? fallback : v;

/* ---------- Static data (language independent) ---------- */
// Names as they appear on the timetable → teacher slug
const teacherAlias: Record<string, string> = {
  "Lisa R": "lisa-r",
  "Rani O": "rani",
  "Emmy H": "emmy-h",
  "Dewi S": "dewi-s",
  Mary: "mary-p",
  Susan: "susan-tedjo-allison",
};

// Weekly schedule (from the live timetable). Class names stay in English in both languages.
const schedule: ClassSlot[] = [
  { day: "Mon", start: "07:30", end: "08:30", name: "Morning Yoga", teacher: "Yanti" },
  { day: "Mon", start: "08:00", end: "09:00", name: "Vinyasa", teacher: "Lisa R" },
  { day: "Mon", start: "09:00", end: "10:15", name: "Hatha Yoga", teacher: "Lisa R" },
  { day: "Mon", start: "16:00", end: "17:30", name: "Ashtanga Mysore", teacher: "Rani O" },
  { day: "Mon", start: "18:00", end: "19:00", name: "Candlelight Yin Yoga", teacher: "Mariani" },
  { day: "Tue", start: "07:30", end: "08:30", name: "Morning Yoga", teacher: "Emmy H" },
  { day: "Tue", start: "08:00", end: "09:00", name: "Power Yoga", teacher: "Rani O" },
  { day: "Tue", start: "09:00", end: "10:15", name: "Hatha Yoga", teacher: "Yanti" },
  { day: "Tue", start: "16:00", end: "17:00", name: "Yang to Yin Yoga", teacher: "Lisa R" },
  { day: "Tue", start: "18:00", end: "19:15", name: "Aerial Yoga", teacher: "Susan" },
  { day: "Wed", start: "07:30", end: "08:30", name: "Morning Yoga", teacher: "Sumiyasa" },
  { day: "Wed", start: "08:00", end: "09:00", name: "Vinyasa", teacher: "Mary" },
  { day: "Wed", start: "09:00", end: "10:15", name: "Hatha Yoga", teacher: "Yanti" },
  { day: "Wed", start: "09:30", end: "10:30", name: "Ashtanga for Beginners", teacher: "Rani O" },
  { day: "Wed", start: "16:00", end: "17:00", name: "Gentle Flow", teacher: "Emmy H" },
  { day: "Wed", start: "18:00", end: "19:00", name: "Yin Yoga", teacher: "Emmy H" },
  { day: "Thu", start: "07:30", end: "08:30", name: "Morning Yoga", teacher: "Emmy H" },
  { day: "Thu", start: "08:00", end: "09:00", name: "Hatha Yoga", teacher: "Mary" },
  { day: "Thu", start: "09:00", end: "10:15", name: "Inside Flow", teacher: "Jane" },
  { day: "Thu", start: "09:30", end: "10:45", name: "Aerial Yoga Fitness", teacher: "Susan" },
  { day: "Thu", start: "17:00", end: "18:00", name: "Slow Flow and Restorative", teacher: "Dewi S" },
  { day: "Thu", start: "18:00", end: "19:30", name: "New Moon Sound Healing", teacher: "Puspa", special: true },
  { day: "Fri", start: "07:30", end: "08:30", name: "Morning Yoga", teacher: "Frida" },
  { day: "Fri", start: "08:45", end: "09:45", name: "Wheel Yoga", teacher: "Yanti" },
  { day: "Fri", start: "10:00", end: "11:15", name: "Vinyasa", teacher: "Brian" },
  { day: "Fri", start: "16:00", end: "17:00", name: "Power Yoga", teacher: "Desak" },
  { day: "Fri", start: "18:00", end: "19:00", name: "Hatha Yoga", teacher: "Desak" },
  { day: "Sat", start: "07:30", end: "08:30", name: "Morning Yoga", teacher: "Kadek" },
  { day: "Sat", start: "08:45", end: "10:15", name: "Ashtanga Primary Series", teacher: "Rani O" },
  { day: "Sat", start: "10:30", end: "11:45", name: "Vinyasa", teacher: "Puspa" },
  { day: "Sat", start: "12:00", end: "12:45", name: "Tarot Reading Session", teacher: "Claudia", special: true },
  { day: "Sun", start: "09:00", end: "10:15", name: "Power Yoga", teacher: "Dewi S" },
];

const postDates: Record<string, string> = {
  "mat-pilates-fusion-bali": "December 5, 2025",
  "aerial-yoga-bali": "November 29, 2025",
  "yin-yoga-bali": "November 22, 2025",
  "how-to-prepare-for-your-first-yoga-class": "November 16, 2025",
};
const postOrder = [
  "zumba-at-the-yoga-rescue-bali",
  "mat-pilates-fusion-bali",
  "aerial-yoga-bali",
  "yin-yoga-bali",
  "how-to-prepare-for-your-first-yoga-class",
  "hatha-yoga-bali",
  "vinyasa-yoga-bali",
  "ashtanga-yoga-bali",
  "sound-healing-bali-the-yoga-rescue",
  "yoga-in-bali",
];

/* ---------- Content per language ---------- */
function build(lang: Lang) {
  const T = (en: string, id: string) => (lang === "id" ? id : en);
  const isId = lang === "id";

  /* ----- Teachers ----- */
  const teachers: Teacher[] = (raw.teachers as Teacher[]).map((t) => {
    const o = isId ? bySlug(idTeachers, t.slug) : undefined;
    return {
      ...t,
      role: pick(o?.role, t.role),
      bio: pick(o?.bio, t.bio),
      // Placeholder silhouettes look broken, so teachers without a real photo get null (shown as initials)
      img: t.img && !/image-pending/.test(t.img) ? t.img : null,
    };
  });

  const teacherBySlug = (slug: string) => teachers.find((t) => t.slug === slug);

  function teacherSlugFor(name: string) {
    if (teacherAlias[name]) return teacherAlias[name];
    return teachers.find((t) => t.name === name)?.slug;
  }

  /* ----- Weekly schedule ----- */
  const dayNames: Record<Day, string> = isId
    ? { Mon: "Senin", Tue: "Selasa", Wed: "Rabu", Thu: "Kamis", Fri: "Jumat", Sat: "Sabtu", Sun: "Minggu" }
    : { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };

  const classesForTeacher = (slug: string) => schedule.filter((c) => teacherSlugFor(c.teacher) === slug);

  /* ----- Class styles ----- */
  const allLevels = T("All levels", "Semua tingkatan");
  const beginner = T("Beginner friendly", "Cocok untuk pemula");
  const styleExtra: Record<string, Partial<Style>> = {
    hatha: {
      desc: [
        T(
          "Hatha yoga is where most modern yoga styles begin. Ha means sun, tha means moon: a practice built on balance between effort and ease, strength and softness.",
          "Hatha yoga adalah akar dari sebagian besar gaya yoga modern. Ha berarti matahari, tha berarti bulan: latihan yang dibangun di atas keseimbangan antara usaha dan kemudahan, kekuatan dan kelembutan."
        ),
      ],
      img: "/img/blog/MEL02864_webb.jpg",
      level: allLevels,
      scheduleMatch: ["Hatha", "Morning Yoga", "Gentle Flow"],
    },
    vinyasa: { img: "/img/blog/Ashtanga-at-The-Yoga-Rescue-3.jpg", level: allLevels, scheduleMatch: ["Vinyasa"] },
    ashtanga: { img: "/img/blog/Ashtanga-at-The-Yoga-Rescue.jpg", level: allLevels, scheduleMatch: ["Ashtanga"] },
    "yin-yoga": { img: "/img/blog/The-Yoga-Rescue-Yin-Yoga-web.jpg", level: beginner, scheduleMatch: ["Yin"] },
    "power-yoga": { level: T("Dynamic", "Dinamis"), scheduleMatch: ["Power Yoga"] },
    "aerial-yoga-and-anti-gravity": { level: allLevels, scheduleMatch: ["Aerial"] },
    "inside-flow": { img: "/img/blog/The-Yoga-Rescue-vinyasa-classes.jpg", level: allLevels, scheduleMatch: ["Inside Flow"] },
    "sound-healing": { level: beginner, scheduleMatch: ["Sound Healing"] },
    "class-style-wheel-yoga": { level: allLevels, scheduleMatch: ["Wheel"] },
    "pilates-mat-2": { name: "Mat Pilates Fusion", level: allLevels, scheduleMatch: ["Pilates"] },
    "prenatal-yoga": { img: "/img/blog/Yin-Yoga-at-The-Yoga-Rescue.jpg", level: T("Private class", "Kelas privat"), scheduleMatch: [] },
    "class-style-qigong": {
      img: "/img/site/header_studio5.jpg",
      desc: [
        T(
          "Qigong, sometimes spelled Chi-Kung, is the study and practice of cultivating vital life-force through breathing techniques, postures, meditations and guided imagery.",
          "Qigong, kadang dieja Chi-Kung, adalah ilmu dan latihan untuk menumbuhkan energi kehidupan melalui teknik pernapasan, postur, meditasi, dan visualisasi terpandu."
        ),
      ],
      level: allLevels,
      scheduleMatch: ["Qi Gong", "Qigong"],
    },
    zumba: {
      name: "Zumba",
      desc: [
        T(
          "The kind of class that pulls you out of your head and into your body. Once the music starts, movement follows naturally. Enjoyment first, fitness is the result.",
          "Kelas yang membawa Anda keluar dari pikiran dan kembali ke tubuh. Begitu musik dimulai, gerakan mengalir dengan sendirinya. Kegembiraan lebih dulu, kebugaran menjadi hasilnya."
        ),
      ],
      level: allLevels,
      scheduleMatch: ["Zumba"],
    },
    "special-classes": { img: "/img/site/DSC08501-360x240-1.jpg", level: allLevels, scheduleMatch: [] },
  };

  const styles: Style[] = (raw.styles as Omit<Style, "level" | "scheduleMatch">[]).map((s) => {
    const extra = styleExtra[s.slug] ?? {};
    const o = isId ? bySlug(idStyles, s.slug) : undefined;
    const base = { ...s, name: pick(o?.name, s.name), desc: pick(o?.desc, s.desc) };
    const desc = (extra.desc ?? base.desc)
      .filter((d) => !/^(For the full schedule|Untuk jadwal lengkap)/i.test(d))
      .map((d) => d.replace(/^typical/, "A typical"));
    return { ...base, ...extra, desc, level: extra.level ?? allLevels, scheduleMatch: extra.scheduleMatch ?? [] } as Style;
  });

  const classesForStyle = (s: Style) =>
    schedule.filter((c) => s.scheduleMatch.some((m) => c.name.toLowerCase().includes(m.toLowerCase())));

  /* ----- Blog ----- */
  const posts: Post[] = postOrder
    .map((slug) => (raw.posts as Post[]).find((p) => p.slug === slug)!)
    .filter(Boolean)
    .map((p) => {
      const o = isId ? bySlug(idPosts, p.slug) : undefined;
      return {
        ...p,
        title: pick(o?.title, p.title),
        excerpt: pick(o?.excerpt, p.excerpt),
        body: pick(o?.body, p.body),
        // English date string is kept in both languages: it drives sorting and isoDate; pages format it
        date: p.date || postDates[p.slug] || "",
      };
    })
    // Newest first; undated posts keep their place at the end
    .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));

  const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

  /* ----- Events ----- */
  const itemBody = (slug: string) => {
    const it = (raw.items as { slug: string; body: string[] }[]).find((i) => i.slug === slug);
    const o = isId ? bySlug(idItems, slug) : undefined;
    return pick(o?.body, it?.body ?? []).filter(
      (l) =>
        !/^(Date|Date and time|TIP|Tanggal|Tanggal dan waktu|Tanggal & waktu|Tips?|TIPS)\b/.test(l) &&
        !/^(Booking required|Wajib reservasi|Wajib pesan tempat|Diperlukan pemesanan)!?$/i.test(l)
    );
  };

  const soundHealing = "Sound Healing";
  const privateSession = T("Private session", "Sesi privat");
  // Tags "Workshop" and "Teacher Training" are identical in both languages (nextWorkshop relies on them)
  const eventsRaw: Omit<EventItem, "body">[] = [
    {
      slug: "cacao-and-sound-healing-ceremony-202610",
      title: T("Cacao and Sound Healing Ceremony", "Upacara Kakao dan Sound Healing"),
      price: "IDR 250.000",
      img: "/img/site/SoundHealing2.jpg",
      when: T("Monday, October 19", "Senin, 19 Oktober"),
      time: "17:30 – 19:00",
      teacher: "Sofia",
      tag: soundHealing,
      start: "2026-10-19",
      bookUrl: shop("cacao-and-sound-healing-ceremony-202610"),
    },
    {
      slug: "float-release-and-heal-202610",
      title: T("Float, Release and Heal", "Float, Release and Heal"),
      price: "IDR 250.000",
      img: "/img/site/anti-gravity-at-the-yoga-rescue.jpg",
      when: T("Friday, October 23", "Jumat, 23 Oktober"),
      time: "16:30 – 18:00",
      teacher: "Susan",
      tag: "Aerial · Sound Bath",
      start: "2026-10-23",
      bookUrl: shop("float-release-and-heal-202610"),
    },
    {
      slug: "full-moon-sound-healing-202610",
      title: T("Full Moon Sound Healing", "Sound Healing Bulan Purnama"),
      price: "IDR 250.000",
      img: "/img/site/yin-yoga-sound-bath-The-Yoga-Rescue.jpg",
      when: T("Thursday, October 29", "Kamis, 29 Oktober"),
      time: "18:00 – 19:30",
      teacher: "Puspa",
      tag: soundHealing,
      start: "2026-10-29",
      bookUrl: shop("full-moon-sound-healing-202610"),
    },
    {
      slug: "ticket-qi-gong-202611",
      // Header strips a leading "Two-day " / "Dua hari " (case-insensitive) for the promo bar
      title: T("Two-day Workshop Qi Gong", "Dua Hari Workshop Qi Gong"),
      price: "IDR 3.000.000",
      img: "/img/qigong.jpg",
      when: T("Sat & Sun, November 21 – 22", "Sab & Min, 21 – 22 November"),
      time: "09:00 – 16:00",
      teacher: "Dr. med. Frans Tshai & Chikung Kylin Bogor",
      tag: "Workshop",
      start: "2026-11-21",
      end: "2026-11-22",
      summary: T(
        "Two days of breath, meditation, movement and energy awareness.",
        "Dua hari pernapasan, meditasi, gerakan, dan kesadaran energi."
      ),
      note: T("Taught in Bahasa Indonesia", "Dibawakan dalam Bahasa Indonesia"),
      poster: true,
      bookUrl: shop("ticket-qi-gong-202611"),
    },
    {
      slug: "access-bars-session",
      title: T("Access Bars Session", "Sesi Access Bars"),
      price: "IDR 600.000",
      img: "/img/site/The_Yoga_Rescue_access_bars_treatment.jpg",
      when: T("Every Saturday", "Setiap Sabtu"),
      time: "12:00",
      teacher: "Mariani",
      tag: privateSession,
      recurring: true,
      bookUrl: shop("access-bars-session"),
    },
    {
      slug: "ticket-tarot-reading",
      title: T("Tarot Reading", "Tarot Reading"),
      price: "IDR 400.000",
      img: "/img/site/cards-picking-up-tarot.jpg",
      when: T("Every Saturday", "Setiap Sabtu"),
      time: "12:00 – 12:45",
      teacher: "Claudia",
      tag: privateSession,
      recurring: true,
      bookUrl: shop("ticket-tarot-reading"),
    },
    {
      slug: "new-moon-sound-healing-202610",
      title: T("New Moon Sound Healing", "Sound Healing Bulan Baru"),
      price: "IDR 250.000",
      img: "/img/site/SoundHealing.jpg",
      when: T("Thursday, October 15", "Kamis, 15 Oktober"),
      time: "18:00 – 19:30",
      teacher: "Puspa",
      tag: soundHealing,
      start: "2026-10-15",
      bookUrl: shop("new-moon-sound-healing-202610"),
    },
    {
      slug: "teacher-training-aerial-yoga-low-hammock-yin-yang-30hr-yacep-202610",
      title: T(
        "Teacher Training: Aerial Yoga Low Hammock, Yin Yang (30hr YACEP)",
        "Teacher Training: Aerial Yoga Low Hammock, Yin Yang (30 jam YACEP)"
      ),
      price: "IDR 4.750.000",
      img: "/img/site/Aerial-Yoga-at-The-Yoga-Rescue.jpg",
      when: T("October 16 – 18, 2026", "16 – 18 Oktober 2026"),
      time: "08:00 – 18:00",
      teacher: "Susan",
      tag: "Teacher Training",
      start: "2026-10-16",
      end: "2026-10-18",
      bookUrl: shop("teacher-training-aerial-yoga-low-hammock-yin-yang-30hr-yacep-202610"),
    },
  ];

  const events: EventItem[] = eventsRaw.map((e) => ({ ...e, body: itemBody(e.slug) }));
  const eventBySlug = (slug: string) => events.find((e) => e.slug === slug);

  /** Bookable events: recurring sessions plus dated events that haven't started yet. */
  function upcomingEvents(now = new Date()) {
    const today = isoToday(now);
    return events
      .filter((e) => e.recurring || (e.start ?? "") >= today)
      .sort((a, b) => (a.recurring ? 1 : 0) - (b.recurring ? 1 : 0) || (a.start ?? "").localeCompare(b.start ?? ""));
  }

  /** The next multi-day workshop or training, used for the site-wide promo. */
  const nextWorkshop = (now = new Date()) =>
    upcomingEvents(now).find((e) => !e.recurring && (e.tag === "Workshop" || e.tag === "Teacher Training"));

  /* ----- Pricing ----- */
  const validTwoMonths = T("Valid for 2 months", "Berlaku 2 bulan");
  const partnerDiscounts = T("Discounts at selected partners", "Diskon di mitra terpilih");
  const buyAnywhere = T("Buy at the studio or online", "Beli di studio atau online");
  const memberCards = [
    {
      name: T("Single class", "Kelas tunggal"),
      price: "Drop in",
      perClass: null,
      points: [
        T("Perfect for joining one class", "Sangat cocok untuk mengikuti satu kelas"),
        T("No obligations", "Tanpa keterikatan"),
        T("Only available at the studio", "Hanya tersedia di studio"),
      ],
      url: null,
      featured: false,
    },
    {
      name: "5 Class Pack",
      price: "IDR 500.000",
      perClass: T("IDR 100.000 per class", "IDR 100.000 per kelas"),
      points: [validTwoMonths, partnerDiscounts, buyAnywhere],
      url: shop("5-class-member-card"),
      featured: false,
    },
    {
      name: "10 Class Pack",
      price: "IDR 900.000",
      perClass: T("IDR 90.000 per class", "IDR 90.000 per kelas"),
      points: [validTwoMonths, partnerDiscounts, buyAnywhere],
      url: shop("10-class-member-card"),
      featured: true,
    },
    {
      name: "1 Month Unlimited",
      price: "IDR 1.800.000",
      perClass: T("Lowest price per class", "Harga terendah per kelas"),
      points: [
        T("Valid for 1 month", "Berlaku 1 bulan"),
        T("Unlimited regular studio classes", "Akses tak terbatas ke kelas studio reguler"),
        partnerDiscounts,
      ],
      url: shop("1-month-unlimited-member-card"),
      featured: false,
    },
  ];

  const cardTerms = isId
    ? [
        "Kartu anggota tidak dapat diperpanjang, tidak dapat dikembalikan, dan tidak dapat dipindahtangankan.",
        "Kartu 5 kelas dan 10 kelas berlaku selama 60 hari sejak tanggal mulai.",
        "Kartu tidak berlaku untuk workshop dan kelas dengan harga tersendiri.",
        "Kartu terdaftar atas nama pembeli kartu.",
        "Pemilik kartu 5 atau 10 kelas dapat membayar untuk tamu yang menyertainya, selama pemilik kartu juga mengikuti kelas.",
      ]
    : [
        "Member cards are non-extendable, non-refundable and non-transferable.",
        "5-class and 10-class cards are valid for 60 days after the starting date.",
        "Cards are not valid for workshops and classes that are priced separately.",
        "Cards are registered in the name of the person purchasing the card.",
        "The owner of a 5 or 10 class card can pay for accompanying guests, as long as the owner attends the class too.",
      ];

  const faqs = isId
    ? [
        {
          q: "Apakah saya perlu memesan tempat terlebih dahulu?",
          a: "Tidak. Langsung saja datang ke kelas harian kami. Hanya kelas bertanda Diperlukan Pemesanan atau Diperlukan Tiket yang perlu dipesan terlebih dahulu.",
        },
        {
          q: "Apakah saya perlu membawa mat sendiri?",
          a: "Tidak. Kami menyediakan mat dan alat bantu. Jika Anda memiliki mat sendiri, tentu Anda dipersilakan untuk menggunakannya.",
        },
        {
          q: "Kelas mana yang paling cocok untuk pemula?",
          a: "Mulailah dengan Morning Yoga, Hatha Yoga, Gentle Yoga, atau Gentle Flow. Yin Yoga dan sesi Sound Healing juga cocok untuk pemula.",
        },
        {
          q: "Apakah kelas cocok untuk semua tingkatan?",
          a: "Sebagian besar kelas terbuka untuk semua tingkatan. Vinyasa dan Power Yoga lebih dinamis dan umumnya lebih menantang bagi pemula.",
        },
        {
          q: "Kapan sebaiknya saya datang?",
          a: "Mohon datang 10–15 menit sebelum kelas dimulai. Agar tidak mengganggu kelas yang sedang berlangsung, peserta yang terlambat mungkin tidak dapat masuk.",
        },
      ]
    : [
        {
          q: "Do I need to book in advance?",
          a: "No. Just drop in for our daily classes. Only classes marked Booking required or Ticket required need to be booked in advance.",
        },
        {
          q: "Do I need to bring my own mat?",
          a: "No. We provide mats and props. If you have your own mat, you are of course welcome to use it.",
        },
        {
          q: "Which classes are best for beginners?",
          a: "Start with Morning Yoga, Hatha Yoga, Gentle Yoga or Gentle Flow. Yin Yoga and the Sound Healing sessions are suitable for beginners too.",
        },
        {
          q: "Are classes suitable for all levels?",
          a: "Most classes are for all levels. Vinyasa and Power Yoga are more dynamic and generally more challenging for beginners.",
        },
        {
          q: "When should I arrive?",
          a: "Please arrive 10–15 minutes before class. To avoid disturbing a class in progress, late arrivals may not be able to enter.",
        },
      ];

  /* ----- Member discount partners ----- */
  const daily = T("Daily", "Setiap hari");
  const partners = [
    {
      slug: "buddha-breakfast-bar",
      name: "Buddha Breakfast Bar",
      discount: "10%",
      what: T(
        "Takeaway breakfast or lunch, right here at the studio. Order before class, pick up after.",
        "Sarapan atau makan siang untuk dibawa pulang, langsung di studio. Pesan sebelum kelas, ambil setelahnya."
      ),
      where: T("At The Yoga Rescue", "Di The Yoga Rescue"),
      hours: T("Mon – Fri, 08:00 – 15:00", "Sen – Jum, 08:00 – 15:00"),
      img: "/img/breakfast.jpg",
      logo: null as string | null,
    },
    {
      slug: "mazo-cafe",
      name: "Mazo Cafe",
      discount: "10%",
      what: T(
        "Traditional Hawaiian poke bowls with fresh tuna and salmon, all-day.",
        "Poke bowl khas Hawaii dengan tuna dan salmon segar, sepanjang hari."
      ),
      where: "Jln. Bali Cliff No. 888, Ungasan",
      hours: `${daily}, 08:00 – 20:00`,
      img: "/img/partners/HawaiiPokeimage-ru6id8cnhy37de3ah39a4vukw9jikhc19awx06161c.jpg",
      // The only logo on file says "Hawaii Poke", which doesn't match the Mazo Cafe name
      logo: null,
    },
    {
      slug: "lucid-cafe-bali",
      name: "Lucid Cafe Bali",
      discount: "10%",
      what: T(
        "A sanctuary for mindful living in Jimbaran, serving wholesome food and coffee.",
        "Tempat tenang untuk hidup dengan penuh kesadaran di Jimbaran, menyajikan makanan sehat dan kopi."
      ),
      where: "Jimbaran",
      hours: null,
      img: "/img/partners/Lucid_Cafe_Bali_productshot.jpg",
      logo: "/img/partners/Lucid_Cafe_Bali_Logo-1.jpg",
    },
    {
      slug: "vespa-cafe",
      name: "Vespa Cafe",
      discount: "10%",
      what: T(
        "All-day breakfast: smoothie bowls, smoothies and smashed avocado on toast.",
        "Sarapan sepanjang hari: smoothie bowl, smoothie, dan roti panggang dengan alpukat tumbuk."
      ),
      where: "Ungasan",
      hours: `${daily}, 07:00 – 17:00`,
      img: "/img/partners/Vespacafeimage-ru6id8cnhy37de3ah39a4vukw9jikhc19awx06161c.jpg",
      logo: "/img/partners/vespa-cafe-logo-ru6id8cnhy37de3ah39a4vukw9jikhc19awx06161c.jpg",
    },
    {
      slug: "warung-house",
      name: "Warung House",
      discount: "10%",
      what: T(
        "Healthy breakfast, lunch and dinner, smoothies and juices. Just around the corner.",
        "Sarapan, makan siang, dan makan malam sehat, smoothie, dan jus. Hanya beberapa langkah dari studio."
      ),
      where: "Jln. Raya Uluwatu No. 3, Ungasan",
      hours: null,
      img: "/img/partners/smoothiebowl.jpg",
      logo: "/img/partners/logo-Warung-House.jpg",
    },
    {
      slug: "laniakea",
      name: "Laniakea Spa",
      discount: "10%",
      what: T(
        "Spa treatments at Immeasurable Heaven in Padang Padang. Mention your card when booking.",
        "Perawatan spa di Immeasurable Heaven, Padang Padang. Sebutkan kartu anggota Anda saat memesan."
      ),
      where: "Jln. Labuan Sait, Padang Padang",
      hours: null,
      img: "/img/partners/Laniakea-spa-bali_300x200-ru6id6gz4a0mq660s2g0zwbnphss534kl1ly1m3yds.jpg",
      logo: "/img/partners/Lanieakea-logo-cutout_300x200-1-ru6id6gz4a0mq660s2g0zwbnphss534kl1ly1m3yds.jpg",
    },
  ];

  /* ----- Buddha Breakfast Bar menu ----- */
  const menu: { cat: string; items: { name: string; price: string; desc: string }[] }[] = [
    {
      cat: "Smoothie Bowls",
      items: [
        {
          name: "Bali Sunrise",
          price: "65k",
          desc: T(
            "Mango, jackfruit, banana, oatmeal, coconut cream and vanilla. Topped with granola, banana and mango.",
            "Mangga, nangka, pisang, oatmeal, krim kelapa, dan vanila. Dengan topping granola, pisang, dan mangga."
          ),
        },
        {
          name: "Blue Ocean",
          price: "68k",
          desc: T(
            "Blue spirulina, banana, pineapple, coconut cream and vanilla. Topped with granola, coconut flakes and blueberries.",
            "Spirulina biru, pisang, nanas, krim kelapa, dan vanila. Dengan topping granola, serpihan kelapa, dan blueberry."
          ),
        },
      ],
    },
    {
      cat: T("Oatmeal Porridge", "Bubur Oatmeal"),
      items: [
        {
          name: "Strawberry Nirvana Oats",
          price: "50k",
          desc: T(
            "Oatmeal, coconut cream, vanilla, cinnamon and raisins. Topped with banana, strawberry and cashew nuts.",
            "Oatmeal, krim kelapa, vanila, kayu manis, dan kismis. Dengan topping pisang, stroberi, dan kacang mete."
          ),
        },
      ],
    },
    {
      cat: T("Indonesian Classics", "Hidangan Khas Indonesia"),
      items: [
        {
          name: "Gado-Gado",
          price: "50k",
          desc: T(
            "Vegetables, potato, tofu, tempeh, boiled egg, rice cake, kerupuk and peanut sauce.",
            "Sayuran, kentang, tahu, tempe, telur rebus, lontong, kerupuk, dan saus kacang."
          ),
        },
        {
          name: T("Tempeh Satay", "Sate Tempe"),
          price: "65k",
          desc: T("Five tempeh skewers with rice and peanut sauce.", "Lima tusuk sate tempe dengan nasi dan saus kacang."),
        },
        {
          name: "Lontong Sayur",
          price: "55k",
          desc: T("Vegetable curry soup with rice cake, tofu and egg.", "Sayur kuah kari dengan lontong, tahu, dan telur."),
        },
        {
          name: "Asinan Betawi",
          price: "40k",
          desc: T(
            "Betawi-style salad of fresh vegetables and tofu with a sweet, tangy, mildly spicy peanut dressing.",
            "Salad khas Betawi berisi sayuran segar dan tahu dengan saus kacang yang manis, asam, dan sedikit pedas."
          ),
        },
      ],
    },
    {
      cat: "Poke Bowl",
      items: [
        {
          name: "Vegetarian Poke Bowl",
          price: "65k",
          desc: T(
            "Teriyaki tofu and tempeh, edamame, red cabbage, carrot, corn, tomato, cucumber, avocado and rice with a mustard-soy sauce.",
            "Tahu dan tempe teriyaki, edamame, kubis merah, wortel, jagung, tomat, mentimun, alpukat, dan nasi dengan saus mustard-kecap asin."
          ),
        },
      ],
    },
    {
      cat: T("Toast", "Roti Panggang"),
      items: [
        {
          name: "Creamy Avocado on Toast",
          price: "50k",
          desc: T(
            "Sourdough with garlic butter, sour cream, avocado and cherry tomatoes. Finished with paprika.",
            "Roti sourdough dengan mentega bawang putih, sour cream, alpukat, dan tomat ceri. Ditaburi paprika."
          ),
        },
      ],
    },
    {
      cat: T("Crêpes", "Crêpe"),
      items: [
        {
          name: "Pistachio Crêpes",
          price: "45k",
          desc: T("2 crêpes, sour cream, pistachio paste.", "2 crêpe, sour cream, pasta pistachio."),
        },
        {
          name: "Strawberry Crêpes",
          price: "40k",
          desc: T("2 crêpes, strawberry and strawberry jam.", "2 crêpe, stroberi, dan selai stroberi."),
        },
      ],
    },
    {
      cat: T("Add-ons", "Tambahan"),
      items: [
        { name: T("Collagen", "Kolagen"), price: "+10k", desc: T("Protein, 5 grams.", "Protein, 5 gram.") },
        {
          name: T("Egg any style", "Telur sesuai selera"),
          price: "+8k",
          desc: T("Sunny side up, fried, scrambled or hard-boiled.", "Mata sapi, goreng, orak-arik, atau rebus matang."),
        },
        {
          name: T("Fruit", "Buah"),
          price: "+10k",
          desc: T("Sliced banana, strawberry or mango.", "Irisan pisang, stroberi, atau mangga."),
        },
      ],
    },
    {
      cat: T("Ready to Go", "Siap Dibawa"),
      items: [
        {
          name: "Chia Mango Pudding",
          price: "35k",
          desc: T(
            "Coconut cream, mango, chia seeds, granola and honey.",
            "Krim kelapa, mangga, biji chia, granola, dan madu."
          ),
        },
        { name: T("Cold-pressed Juice", "Jus Cold-pressed"), price: "45k", desc: T("Zest Glow or Sun Boost.", "Zest Glow atau Sun Boost.") },
        {
          name: "Protein Ball",
          price: "10k",
          desc: T("Choco Banana, Royal Power Collagen or Blue Spirulina.", "Choco Banana, Royal Power Collagen, atau Blue Spirulina."),
        },
        { name: T("Jam", "Selai"), price: "85k", desc: T("Strawberry or Pineapple.", "Stroberi atau Nanas.") },
      ],
    },
  ];

  /* ----- Legal ----- */
  const legalEn = raw.legal as Record<LegalKey, Block[]>;
  const legal: Record<LegalKey, Block[]> = isId
    ? {
        "terms-of-use": pick(idLegal?.["terms-of-use"], legalEn["terms-of-use"]),
        "privacy-policy": pick(idLegal?.["privacy-policy"], legalEn["privacy-policy"]),
        "refund-policy": pick(idLegal?.["refund-policy"], legalEn["refund-policy"]),
      }
    : legalEn;

  return {
    teachers, teacherBySlug, teacherSlugFor, days, dayNames, schedule, classesForTeacher, styles, classesForStyle,
    posts, postBySlug, events, eventBySlug, upcomingEvents, nextWorkshop, memberCards, cardTerms, faqs, partners, menu, legal,
  };
}

const built = { en: build("en"), id: build("id") };
export const getContent = (lang: Lang) => built[lang];
export type Content = ReturnType<typeof build>;
