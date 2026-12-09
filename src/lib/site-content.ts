import type { Lang, Localized, PageKey } from "./i18n";

export const INSTAGRAM_URL = "https://www.instagram.com/fly_cup7/";
export const INSTAGRAM_HANDLE = "@fly_cup7";
export const DELIVERY_URL =
  "https://hungerstation.com/sa-en/restaurants/regions/al-jubail/al-jawharah/fly-cup-197967";

export const ui = {
  brand: { en: "Fly Cup", ar: "فلاي كب" },
  nav: {
    home: { en: "Home", ar: "الرئيسية" },
    menu: { en: "Menu", ar: "المنيو" },
    locations: { en: "Branches", ar: "الفروع" },
  },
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
  favouritesTitle: { en: "Favourites from the bar", ar: "الأكثر طلباً" },
  favouritesText: {
    en: "A short list of what people come back for.",
    ar: "قائمة قصيرة بما يعود الناس لأجله.",
  },
  fullMenu: { en: "Full menu", ar: "المنيو كاملاً" },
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
    en: "Prices are in Saudi riyals. Items and prices can differ between branches; ask at the counter for today's selection.",
    ar: "الأسعار بالريال السعودي. قد تختلف الأصناف والأسعار بين الفروع، واسأل عن أصناف اليوم عند الكاشير.",
  },
  currency: { en: "SAR", ar: "ر.س" },
  locationsTitle: { en: "Our branches", ar: "فروعنا" },
  locationsText: {
    en: "Both branches serve the same coffee and desserts. Friday mornings we open after prayers.",
    ar: "نفس القهوة ونفس الحلى في الفرعين. يوم الجمعة نفتح بعد الصلاة.",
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

export type MenuItem = { name: Localized; description: Localized; price?: number; favourite?: true };
export type MenuCategory = { id: string; title: Localized; items: MenuItem[] };

export const menu: MenuCategory[] = [
  {
    id: "drip",
    title: { en: "Drip coffee", ar: "القهوة المقطّرة" },
    items: [
      {
        name: { en: "Cold Ethiopian V60", ar: "V60 إثيوبي بارد" },
        description: { en: "Ethiopian beans brewed by hand to bring out their distinct notes, served over ice.", ar: "بن إثيوبي يُحضّر يدوياً لإبراز إيحاءاته المميزة، يُقدّم مع الثلج." },
        price: 17,
        favourite: true,
      },
      {
        name: { en: "Cold Colombian V60", ar: "V60 كولومبي بارد" },
        description: { en: "Colombian beans with a balanced, rich cup, served over ice.", ar: "بن كولومبي بطعم متوازن وغني، يُقدّم مع الثلج." },
        price: 17,
      },
      {
        name: { en: "Hot Ethiopian V60", ar: "V60 إثيوبي حار" },
        description: { en: "Ethiopian beans brewed by hand to bring out their distinct notes.", ar: "بن إثيوبي يُحضّر يدوياً لإبراز إيحاءاته المميزة." },
        price: 16,
      },
      {
        name: { en: "Hot Colombian V60", ar: "V60 كولومبي حار" },
        description: { en: "Colombian beans with a balanced, rich cup.", ar: "بن كولومبي بطعم متوازن وغني." },
        price: 16,
      },
    ],
  },
  {
    id: "daily",
    title: { en: "Coffee of the day & coolers", ar: "قهوة اليوم والمشروبات الباردة" },
    items: [
      {
        name: { en: "Iced Coffee of the Day", ar: "قهوة اليوم باردة" },
        description: { en: "Cold, refreshing black coffee with a rich, balanced taste.", ar: "قهوة سوداء باردة ومنعشة بطعم غني ومتوازن." },
        price: 12,
        favourite: true,
      },
      {
        name: { en: "Today's Coffee", ar: "قهوة اليوم حارة" },
        description: { en: "Hot black coffee with a rich, balanced taste.", ar: "قهوة سوداء حارة بطعم غني ومتوازن." },
      },
      {
        name: { en: "Cold Hibiscus", ar: "كركديه بارد" },
        description: { en: "A chilled, refreshing hibiscus drink.", ar: "مشروب كركديه بارد ومنعش." },
      },
    ],
  },
  {
    id: "desserts",
    title: { en: "Desserts", ar: "الحلى" },
    items: [
      {
        name: { en: "Signature Fly Cup", ar: "سيجنتشر فلاي كب" },
        description: { en: "Layers of biscuit and chilled cream with condensed milk, topped with crushed biscuit.", ar: "طبقات من البسكويت والكريمة الباردة بالحليب المكثف، يعلوها بسكويت مطحون." },
        favourite: true,
      },
      {
        name: { en: "London Matilda Caramel Cake", ar: "كيكة ماتيلدا لندن بالكراميل" },
        description: { en: "Soft chocolate cake layered with cream and caramel under rich chocolate.", ar: "كيكة شوكولاتة طرية بطبقات الكريمة والكراميل، مغطاة بالشوكولاتة الغنية." },
        favourite: true,
      },
      {
        name: { en: "Pecan Cake", ar: "كيكة البيكان" },
        description: { en: "Soft pecan cake with pecan cream, topped with pecans and almonds.", ar: "كيكة بيكان طرية بكريمة البيكان، يعلوها البيكان واللوز." },
      },
      {
        name: { en: "Kinder Cake", ar: "كيكة كندر" },
        description: { en: "Soft chocolate cake filled with Kinder and hazelnuts.", ar: "كيكة شوكولاتة طرية محشوة بالكندر والبندق." },
      },
      {
        name: { en: "Berry Cheesecake", ar: "تشيز كيك التوت" },
        description: { en: "Crushed biscuit base, rich cheesecake cream and berry sauce.", ar: "قاعدة بسكويت مطحون، كريمة تشيز كيك غنية وصوص التوت." },
      },
      {
        name: { en: "Mango Trifle", ar: "ترايفل المانجو" },
        description: { en: "Soft mango cake and cream with mango sauce and fresh mango pieces.", ar: "كيكة مانجو طرية وكريمة مع صوص المانجو وقطع المانجو." },
      },
      {
        name: { en: "Scoop Cookies", ar: "سكوب كوكيز" },
        description: { en: "Soft cookie topped with rich chocolate and a crispy crunch.", ar: "كوكيز طري تعلوه الشوكولاتة الغنية وقرمشة لذيذة." },
      },
      {
        name: { en: "Magic Pecan", ar: "ماجيك بيكان" },
        description: { en: "Crunchy biscuit pieces loaded with pecans and almonds.", ar: "قطع بسكويت مقرمشة غنية بالبيكان واللوز." },
      },
      {
        name: { en: "Chocolate Doughnut", ar: "دونات الشوكولاتة" },
        description: { en: "Doughnut covered in dark and white Belgian chocolate.", ar: "دونات مغطاة بالشوكولاتة البلجيكية الداكنة والبيضاء." },
      },
    ],
  },
];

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
      en: "V60 drip coffee, coffee of the day, hibiscus and desserts at Fly Cup in Jubail.",
      ar: "قهوة V60 المقطّرة، قهوة اليوم، كركديه وحلى في فلاي كب بالجبيل.",
    },
  },
  locations: {
    title: { en: "Branches & opening hours — Fly Cup", ar: "الفروع وساعات العمل — فلاي كب" },
    description: {
      en: "Addresses, opening hours, phone numbers and directions for Fly Cup's Al-Balad and Al Fanateer branches in Jubail.",
      ar: "عناوين وساعات عمل وأرقام واتجاهات فرعي فلاي كب في البلد والفناتير بالجبيل.",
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
