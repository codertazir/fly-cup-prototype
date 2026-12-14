import signatureCup from "@/assets/fly-cup-signature-cup.asset.json";
import imgBerryCheesecake from "@/assets/menu/berry-cheesecake.jpg.asset.json";
import imgChocolateCookies from "@/assets/menu/chocolate-cookies.jpg.asset.json";
import imgChocolateDoughnut from "@/assets/menu/chocolate-doughnut.jpg.asset.json";
import imgColdColombianV60 from "@/assets/menu/cold-colombian-v60.jpg.asset.json";
import imgColdEthiopianV60 from "@/assets/menu/cold-ethiopian-v60.jpg.asset.json";
import imgColdHibiscus from "@/assets/menu/cold-hibiscus.jpg.asset.json";
import imgCrunchyCaramel from "@/assets/menu/crunchy-caramel.jpg.asset.json";
import imgHotColombianV60 from "@/assets/menu/hot-colombian-v60.jpg.asset.json";
import imgHotEthiopianV60 from "@/assets/menu/hot-ethiopian-v60.jpg.asset.json";
import imgIcedCoffeeDay from "@/assets/menu/iced-coffee-day.jpg.asset.json";
import imgKinderCake from "@/assets/menu/kinder-cake.jpg.asset.json";
import imgLondonMatildaCaramelCake from "@/assets/menu/london-matilda-caramel-cake.jpg.asset.json";
import imgMagicPecan from "@/assets/menu/magic-pecan.jpg.asset.json";
import imgMangoTrifle from "@/assets/menu/mango-trifle.jpg.asset.json";
import imgNewYorkCookies from "@/assets/menu/new-york-cookies.jpg.asset.json";
import imgPecanCake from "@/assets/menu/pecan-cake.jpg.asset.json";
import imgScoopCookies from "@/assets/menu/scoop-cookies.jpg.asset.json";
import imgTodaysCoffee from "@/assets/menu/todays-coffee.jpg.asset.json";
import type { Lang, Localized, PageKey } from "./i18n";

export const INSTAGRAM_URL = "https://www.instagram.com/fly_cup7/";
export const INSTAGRAM_HANDLE = "@fly_cup7";
export const DELIVERY_URL =
  "https://hungerstation.com/sa-en/restaurants/regions/al-jubail/jubail-city-center/fly-cup-197967";
/** Saudi riyal sign (U+20C1); the "Saudi Riyal" web font in styles.css draws it. */
export const CURRENCY_SIGN = "\u20C1";

/** Sections of the home page, in page order; the header and footer link to them. */
export const homeSections = [
  { id: "spotlight", label: { en: "Spotlight", ar: "الأبرز" } },
  { id: "menu", label: { en: "Menu", ar: "المنيو" } },
  { id: "instagram", label: { en: "Instagram", ar: "إنستقرام" } },
  { id: "order", label: { en: "Order", ar: "اطلب" } },
  { id: "branches", label: { en: "Branches", ar: "الفروع" } },
] as const;

export const ui = {
  brand: { en: "Fly Cup", ar: "فلاي كب" },
  home: { en: "Home", ar: "الرئيسية" },
  openNav: { en: "Open navigation", ar: "افتح القائمة" },
  scroll: { en: "Scroll", ar: "مرّر للأسفل" },
  spotlightEyebrow: { en: "In the spotlight", ar: "تحت الأضواء" },
  spotlightBadge: { en: "The trend", ar: "الترند" },
  spotlightCta: { en: "See it on the menu", ar: "شوفه في المنيو" },
  viewFullMenu: { en: "View full menu", ar: "تصفّح المنيو كاملاً" },
  calories: { en: "Calories", ar: "سعرة حرارية" },
  menuCategories: { en: "Menu categories", ar: "أقسام المنيو" },
  logoAlt: { en: "Fly Cup logo", ar: "شعار فلاي كب" },
  heroImageAlt: { en: "A Fly Cup cup being topped with cream", ar: "كوب فلاي كب يُملأ بالكريمة" },
  signAlt: { en: "Fly Cup sign reading Take it on the fly", ar: "لوحة فلاي كب" },
  galleryAlt: {
    grinder: { en: "Barista grinding coffee beans at Fly Cup", ar: "باريستا يطحن البن في فلاي كب" },
    chocolate: { en: "Melted chocolate for Fly Cup desserts", ar: "شوكولاتة ذائبة لحلى فلاي كب" },
    storefront: { en: "Fly Cup storefront", ar: "واجهة فلاي كب" },
  },
  footerOrder: { en: "Order", ar: "اطلب" },
  footerExplore: { en: "Explore", ar: "تصفّح" },
  footerRights: { en: "© Fly Cup. All rights reserved.", ar: "© فلاي كب. جميع الحقوق محفوظة." },
  switchLabel: { en: "العربية", ar: "English" },
  heroEyebrow: { en: "Specialty coffee · Jubail", ar: "قهوة مختصة · الجبيل" },
  heroTitle: { en: "Take it on the fly.", ar: "قهوتك على الطاير." },
  heroText: {
    en: "Hand-brewed V60, coffee of the day and desserts made to travel. Two branches in Jubail, open from early morning until late at night.",
    ar: "V60 محضّرة بعناية، قهوة اليوم، وحلى يرافقك في مشوارك. فرعان في الجبيل من الصباح الباكر حتى آخر الليل.",
  },
  ctaBranches: { en: "Find a branch", ar: "أقرب فرع لك" },
  ctaMenu: { en: "See the menu", ar: "تصفّح المنيو" },
  facts: [
    { value: { en: "5 AM", ar: "5 ص" }, label: { en: "Doors open on weekdays", ar: "نفتح أبوابنا أيام الأسبوع" } },
    { value: { en: "2", ar: "2" }, label: { en: "Branches in Jubail", ar: "فرعان في الجبيل" } },
    { value: { en: "4.7+", ar: "+4.7" }, label: { en: "Rating on Google", ar: "تقييمنا في قوقل" } },
    { value: { en: "To your car", ar: "لسيارتك" }, label: { en: "Order ahead, we bring it out", ar: "اطلب مسبقاً ونوصّله لك" } },
  ],
  favouritesTitle: { en: "A taste of the menu", ar: "لمحة من المنيو" },
  favouritesText: {
    en: "A few of our drinks and desserts. The full menu has the rest.",
    ar: "بعض مشروباتنا وحلانا، والباقي في المنيو الكامل.",
  },
  carTitle: { en: "Order on your way. We hand it over at your car.", ar: "اطلب بدربك، وفي السيارة نسلّمك." },
  carText: {
    en: "Place your order through the Nugttah app before you arrive and stay in your seat. We bring it out to you.",
    ar: "اطلب عبر تطبيق نقطة قبل وصولك وخلّك في سيارتك، ونوصّل طلبك لين عندك.",
  },
  orderDelivery: { en: "Order delivery", ar: "اطلب توصيل" },
  deliveryText: {
    en: "Staying in? Get Fly Cup delivered through HungerStation.",
    ar: "ما ودّك تطلع؟ اطلب فلاي كب للتوصيل عبر هنقرستيشن.",
  },
  branchesTitle: { en: "Two branches in Jubail", ar: "فرعان في الجبيل" },
  branchesText: {
    en: "Pick the one closest to you.",
    ar: "اختر الأقرب لك.",
  },
  directions: { en: "Get directions", ar: "الاتجاهات" },
  call: { en: "Call", ar: "اتصال" },
  hours: { en: "Opening hours", ar: "ساعات العمل" },
  onGoogle: { en: "on Google", ar: "في قوقل" },
  galleryTitle: { en: "From our Instagram", ar: "من حسابنا في إنستقرام" },
  follow: { en: "Follow", ar: "تابعنا" },
  menuTitle: { en: "The menu", ar: "المنيو" },
  menuText: {
    en: "Coffee brewed to order and desserts made for sharing, or not.",
    ar: "قهوة تُحضّر عند الطلب وحلى يستاهل المشاركة… أو لا.",
  },
  menuNote: {
    en: "Prices are in Saudi riyals (\u20C1). Items and prices can differ between branches; ask at the counter for today's selection.",
    ar: "الأسعار بالريال السعودي. قد تختلف الأصناف والأسعار بين الفروع، واسأل عن أصناف اليوم عند الكاشير.",
  },
  footerTagline: { en: "Take it on the fly.", ar: "قهوتك على الطاير." },
  footerCity: { en: "Jubail, Saudi Arabia", ar: "الجبيل، المملكة العربية السعودية" },
} satisfies Record<string, unknown>;

export type Branch = {
  id: string;
  name: Localized;
  address: Localized;
  phone: string;
  phoneDisplay: string;
  mapsUrl: string;
  rating: string;
  hours: { days: Localized; time: Localized }[];
};

export const branches: Branch[] = [
  {
    id: "al-balad",
    name: { en: "Jubail Al-Balad", ar: "الجبيل البلد" },
    address: {
      en: "King Faisal Road West, Al Balad, Jubail 35811",
      ar: "طريق الملك فيصل الغربي، البلد، الجبيل 35811",
    },
    phone: "+966565427372",
    phoneDisplay: "056 542 7372",
    mapsUrl: "https://share.google/PfPAiwJO6Ba2YGEqs",
    rating: "4.8",
    hours: [
      { days: { en: "Saturday – Thursday", ar: "السبت – الخميس" }, time: { en: "5:00 AM – 1:00 AM", ar: "5:00 ص – 1:00 ص" } },
      { days: { en: "Friday", ar: "الجمعة" }, time: { en: "12:00 PM – 1:00 AM", ar: "12:00 م – 1:00 ص" } },
    ],
  },
  {
    id: "al-fanateer",
    name: { en: "Al Fanateer", ar: "الفناتير" },
    address: {
      en: "Sudayr District, Al Fanateer, Jubail Industrial City 35811",
      ar: "حي سدير، الفناتير، الجبيل الصناعية 35811",
    },
    phone: "+966538516077",
    phoneDisplay: "053 851 6077",
    mapsUrl: "https://share.google/UkuejgnBUy8FDctCe",
    rating: "4.7",
    hours: [
      { days: { en: "Saturday – Thursday", ar: "السبت – الخميس" }, time: { en: "5:00 AM – 3:00 AM", ar: "5:00 ص – 3:00 ص" } },
      { days: { en: "Friday", ar: "الجمعة" }, time: { en: "12:30 PM – 3:00 AM", ar: "12:30 م – 3:00 ص" } },
    ],
  },
];

export type MenuItem = {
  id: string;
  name: Localized;
  description: Localized;
  price: number;
  calories?: number;
  image: string;
  /** Shown in the menu preview on the home page. */
  favourite?: true;
};
export type MenuCategory = { id: string; title: Localized; items: MenuItem[] };

export const menu: MenuCategory[] = [
  {
    id: "drip",
    title: { en: "Drip Coffee", ar: "القهوة المقطّرة" },
    items: [
      {
        id: "cold-ethiopian-v60",
        name: { en: "Cold Ethiopian V60", ar: "V60 إثيوبي بارد" },
        description: {
          en: "Drip coffee from ethiopian beans, carefully prepared to highlight its distinct flavors.",
          ar: "قهوة مقطّرة من البن الإثيوبي، تُحضّر بعناية لإبراز نكهاتها المميزة.",
        },
        price: 17,
        image: imgColdEthiopianV60.url,
        favourite: true,
      },
      {
        id: "cold-colombian-v60",
        name: { en: "Cold Colombian V60", ar: "V60 كولومبي بارد" },
        description: {
          en: "Drip coffee from colombian beans, featuring a balanced taste and rich flavor.",
          ar: "قهوة مقطّرة من البن الكولومبي، بطعم متوازن ونكهة غنية.",
        },
        price: 17,
        image: imgColdColombianV60.url,
      },
      {
        id: "hot-ethiopian-v60",
        name: { en: "Hot Ethiopian V60", ar: "V60 إثيوبي حار" },
        description: {
          en: "Hot drip coffee from ethiopian beans, carefully prepared to highlight its distinct flavors.",
          ar: "قهوة مقطّرة حارة من البن الإثيوبي، تُحضّر بعناية لإبراز نكهاتها المميزة.",
        },
        price: 16,
        image: imgHotEthiopianV60.url,
      },
      {
        id: "hot-colombian-v60",
        name: { en: "Hot Colombian V60", ar: "V60 كولومبي حار" },
        description: {
          en: "Hot drip coffee from colombian beans, featuring a balanced taste and rich flavor.",
          ar: "قهوة مقطّرة حارة من البن الكولومبي، بطعم متوازن ونكهة غنية.",
        },
        price: 16,
        image: imgHotColombianV60.url,
      },
    ],
  },
  {
    id: "cold-coffee",
    title: { en: "Cold Coffee", ar: "القهوة الباردة" },
    items: [
      {
        id: "iced-coffee-day",
        name: { en: "Iced Coffee Day", ar: "قهوة اليوم باردة" },
        description: {
          en: "Cold and refreshing black coffee, with a rich and balanced taste.",
          ar: "قهوة سوداء باردة ومنعشة بطعم غني ومتوازن.",
        },
        price: 12,
        calories: 10,
        image: imgIcedCoffeeDay.url,
        favourite: true,
      },
    ],
  },
  {
    id: "cold-beverages",
    title: { en: "Cold Beverages", ar: "المشروبات الباردة" },
    items: [
      {
        id: "cold-hibiscus",
        name: { en: "Cold Hibiscus", ar: "كركديه بارد" },
        description: {
          en: "Cold and refreshing hibiscus drink, blended with distinct flavors that give it a rich and balanced taste.",
          ar: "مشروب كركديه بارد ومنعش، ممزوج بنكهات مميزة تمنحه طعماً غنياً ومتوازناً.",
        },
        price: 17,
        image: imgColdHibiscus.url,
        favourite: true,
      },
    ],
  },
  {
    id: "hot-coffee",
    title: { en: "Hot Coffee", ar: "القهوة الحارة" },
    items: [
      {
        id: "todays-coffee",
        name: { en: "Today's Coffee", ar: "قهوة اليوم" },
        description: {
          en: "Hot black coffee, with a rich and balanced taste.",
          ar: "قهوة سوداء حارة بطعم غني ومتوازن.",
        },
        price: 11,
        calories: 10,
        image: imgTodaysCoffee.url,
      },
    ],
  },
  {
    id: "desserts",
    title: { en: "Desserts", ar: "الحلى" },
    items: [
      {
        id: "london-matilda-caramel-cake",
        name: { en: "London Matilda Caramel Cake", ar: "كيكة ماتيلدا لندن بالكراميل" },
        description: {
          en: "Layers of soft chocolate cake, filled with cream and caramel, and topped with rich chocolate.",
          ar: "طبقات من كيك الشوكولاتة الطري، محشوة بالكريمة والكراميل، ومغطاة بالشوكولاتة الغنية.",
        },
        price: 25,
        image: imgLondonMatildaCaramelCake.url,
        favourite: true,
      },
      {
        id: "pecan-cake",
        name: { en: "Pecan Cake", ar: "كيكة البيكان" },
        description: {
          en: "Layers of soft pecan cake, filled with pecan-flavored cream, and topped with a rich layer of pecans and almonds.",
          ar: "طبقات من كيك البيكان الطري، محشوة بكريمة البيكان، وتعلوها طبقة غنية من البيكان واللوز.",
        },
        price: 24,
        image: imgPecanCake.url,
        favourite: true,
      },
      {
        id: "kinder-cake",
        name: { en: "Kinder Cake", ar: "كيكة كندر" },
        description: {
          en: "Layers of soft chocolate cake, filled with kinder and hazelnuts, and topped with a rich layer of kinder.",
          ar: "طبقات من كيك الشوكولاتة الطري، محشوة بالكندر والبندق، وتعلوها طبقة غنية من الكندر.",
        },
        price: 23,
        image: imgKinderCake.url,
      },
      {
        id: "signature",
        name: { en: "Signature Fly Cup", ar: "سيجنتشر فلاي كب" },
        description: {
          en: "Layers of biscuits and rich chilled cream with condensed milk, topped with crushed biscuits",
          ar: "طبقات من البسكويت والكريمة الباردة الغنية بالحليب المكثف، يعلوها بسكويت مطحون.",
        },
        price: 22,
        image: signatureCup.url,
        favourite: true,
      },
      {
        id: "berry-cheesecake",
        name: { en: "Berry Cheesecake", ar: "تشيز كيك التوت" },
        description: {
          en: "A layer of crushed biscuit, topped with rich cheesecake cream, and decorated with delicious berry sauce.",
          ar: "طبقة من البسكويت المطحون، تعلوها كريمة التشيز كيك الغنية، ومزيّنة بصوص التوت اللذيذ.",
        },
        price: 21,
        image: imgBerryCheesecake.url,
      },
      {
        id: "mango-trifle",
        name: { en: "Mango Trifle", ar: "ترايفل المانجو" },
        description: {
          en: "Layers of soft mango cake and rich cream, topped with a layer of mango sauce and delicious mango pieces.",
          ar: "طبقات من كيك المانجو الطري والكريمة الغنية، تعلوها طبقة من صوص المانجو وقطع المانجو اللذيذة.",
        },
        price: 21,
        image: imgMangoTrifle.url,
      },
      {
        id: "new-york-cookies",
        name: { en: "New York Cookies (The Trend)", ar: "كوكيز نيويورك (الترند)" },
        description: {
          en: "Rich double chocolate cookies with smooth ice cream and crunchy bits, topped with a delicious chocolate sauce.",
          ar: "كوكيز دبل شوكولاتة غني مع آيس كريم ناعم وقطع مقرمشة، يعلوه صوص شوكولاتة لذيذ.",
        },
        price: 20,
        image: imgNewYorkCookies.url,
      },
      {
        id: "scoop-cookies",
        name: { en: "Scoop Cookies", ar: "سكوب كوكيز" },
        description: {
          en: "A layer of soft cookies, topped with rich chocolate and crispy crunch.",
          ar: "طبقة من الكوكيز الطري، تعلوها الشوكولاتة الغنية والكرنش المقرمش.",
        },
        price: 19,
        image: imgScoopCookies.url,
      },
      {
        id: "magic-pecan",
        name: { en: "Magic Pecan", ar: "ماجيك بيكان" },
        description: {
          en: "Pieces of biscuit rich in pecans and almonds, with a crunchy and delicious taste.",
          ar: "قطع بسكويت غنية بالبيكان واللوز، بطعم مقرمش ولذيذ.",
        },
        price: 17,
        image: imgMagicPecan.url,
      },
      {
        id: "chocolate-doughnut",
        name: { en: "Chocolate Doughnut", ar: "دونات الشوكولاتة" },
        description: {
          en: "Doughnut covered with dark and white belgian chocolate, and filled with strawberries and blueberries.",
          ar: "دونات مغطاة بالشوكولاتة البلجيكية الداكنة والبيضاء، ومحشوة بالفراولة والتوت الأزرق.",
        },
        price: 17,
        image: imgChocolateDoughnut.url,
      },
      {
        id: "chocolate-cookies",
        name: { en: "Chocolate Cookies", ar: "كوكيز الشوكولاتة" },
        description: {
          en: "Soft baked cookies, filled with rich chocolate.",
          ar: "كوكيز مخبوز طري، محشو بالشوكولاتة الغنية.",
        },
        price: 13,
        image: imgChocolateCookies.url,
      },
      {
        id: "crunchy-caramel",
        name: { en: "Crunchy Caramel", ar: "كرنشي كراميل" },
        description: {
          en: "Crispy crunch filled with caramel, and covered with a rich layer of chocolate.",
          ar: "كرنش مقرمش محشو بالكراميل، ومغطى بطبقة غنية من الشوكولاتة.",
        },
        price: 10,
        image: imgCrunchyCaramel.url,
      },
    ],
  },
];

/** The item featured in the "In the spotlight" card on the home page. */
export const SPOTLIGHT_ITEM_ID = "new-york-cookies";

const pageMeta: Record<PageKey, { title: Localized; description: Localized }> = {
  home: {
    title: { en: "Fly Cup — Specialty coffee in Jubail", ar: "فلاي كب — قهوة مختصة في الجبيل" },
    description: {
      en: "Fly Cup is a specialty coffee shop with two branches in Jubail: V60, coffee of the day, desserts and car-side pickup.",
      ar: "فلاي كب مقهى قهوة مختصة بفرعين في الجبيل: V60، قهوة اليوم، حلى، وتسليم الطلب للسيارة.",
    },
  },
  menu: {
    title: { en: "Menu — Fly Cup", ar: "المنيو — فلاي كب" },
    description: {
      en: "V60 drip coffee, coffee of the day, hibiscus, cakes and cookies at Fly Cup in Jubail, with prices.",
      ar: "قهوة V60 المقطّرة، قهوة اليوم، كركديه وحلى في فلاي كب بالجبيل.",
    },
  },
};

export function pageHead(lang: Lang, page: PageKey) {
  const title = pageMeta[page].title[lang];
  const description = pageMeta[page].description[lang];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
