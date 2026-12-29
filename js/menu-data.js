/**
 * مطعم الأصلي - أصل المشوي
 * قاعدة بيانات المنيو والفروع والإعدادات الرسمية المعتمدة
 */

const RESTAURANT_CONFIG = {
  brandName: "الأصلي",
  tagline: "أصل المشوي",
  subtitle: "حاتي وكبابجي — بركة السبع",
  description: "أشهى المشويات المصرية على الفحم، طواجن الفرن البلدي، صواني العائلة والملوك، وسندوتشات الحاتي المخصوصة بأعلى جودة ولحوم بلدية طازجة.",
  logoUrl: "assets/logo.jpg",
  heroUrl: "assets/hero.jpg",
  facebookUrl: "https://www.facebook.com/share/1BsfdVRMMt/",
  currency: "ج.م",
  whatsappNumber: "201061465200", // الرقم المعتمد بالصيغة الدولية
  branches: [
    {
      id: "branch-west",
      name: "الفرع الأول: بركة السبع غرب",
      shortName: "فرع غرب",
      address: "بركة السبع غرب – شارع جمال عبد الناصر – طريق شبين الكوم",
      phones: ["01061465200", "01279547317", "0482993095"],
      whatsapp: "201061465200",
      features: "صالة طعام مجهزة • سفري • خدمة توصيل للمنازل"
    },
    {
      id: "branch-east",
      name: "الفرع الثاني: بركة السبع شرق",
      shortName: "فرع شرق",
      address: "بركة السبع شرق – موقف مصر",
      phones: ["01206170001", "0482991771"],
      whatsapp: "201206170001",
      features: "تيك أواي • سفري • خدمة توصيل سريعة"
    }
  ],
  policies: {
    deliveryNotice: "يتم تحديد رسوم التوصيل وتأكيدها من إدارة المطعم حسب عنوان التوصيل المحدد.",
    orderNotice: "الطلب عبر الموقع يجهز رسالتك المنسقة للمطعم عبر واتساب، ويبدأ التنفيذ فور رد وتأكيد المطعم.",
    cashOnDelivery: "الدفع عند الاستلام نقداً (كاش) أو عبر المحافظ الإلكترونية / إنستاباي بالتنسيق مع المطعم."
  }
};

const CATEGORIES = [
  {
    id: "sewany",
    name: "صواني الأصلي",
    icon: "crown",
    badge: "العزومات الكبرى",
    description: "صواني العائلة والمناسبات والملوك، تشكيلات مشويات ومحاشي وأرز تكفي حتى 7 أفراد"
  },
  {
    id: "meshweyat",
    name: "مشويات الأصلي",
    icon: "flame",
    badge: "شوي فحم بلدي",
    description: "ريش، كباب، طرب، كفتة ضاني وعجالي، نيفة، استيك، وفراخ مشوية على الفحم"
  },
  {
    id: "meals",
    name: "وجبات الأصلي",
    icon: "utensils",
    badge: "وجبات فردية متكاملة",
    description: "وجبات مشويات ميكس مع الأرز والسلطات والعيش البلدي الطازج"
  },
  {
    id: "telt_meals",
    name: "وجبات التلت",
    icon: "scale",
    badge: "1/3 كيلو صافي",
    description: "وجبات تلت كيلو مشويات على الفحم مع الأرز والسلطات"
  },
  {
    id: "kitchen",
    name: "مطبخ الأصلي",
    icon: "soup",
    badge: "طواجن بلدي ومحاشي",
    description: "طواجن الفرن، ورقة اللحمة والكبدة، مكرونات بشاميل، ومحاشي وشوربات"
  },
  {
    id: "sandwiches",
    name: "سندوتشات وحواوشي",
    icon: "sandwich",
    badge: "سندوتشات الحاتي",
    description: "سندوتشات كباب وكفتة وطرب وحواوشي ضاني ومخصوص سخن من الفرن"
  }
];

const PRODUCTS = [
  // ===================== صواني الأصلي (Family Platters) =====================
  {
    id: "platter-asly",
    name: "صينية الأصلي",
    category: "sewany",
    price: 1865,
    servingCount: "5 أفراد",
    contents: [
      "1/3 كفتة ضاني",
      "1/2 كباب بلدي",
      "1/4 سجق ضاني",
      "1/4 ممبار",
      "1/2 ريش ضاني",
      "محشي مشكل بلدي",
      "طاجن كوارع ورق عنب",
      "3 أرز بسمتي فاخر"
    ],
    description: "الصينية الأشهر والأكثر طلباً، تشكيلة ملكية متكاملة من الريش والكباب والكفتة والسجق والممبار مع طاجن كوارع ورق عنب و3 أرز بسمتي ومحاشي مشكلة.",
    available: true,
    verified: true,
    isPlatter: true,
    badge: "الأكثر طلباً ⭐"
  },
  {
    id: "platter-molouk",
    name: "صينية الملوك",
    category: "sewany",
    price: 1825,
    servingCount: "7 أفراد",
    contents: [
      "1/2 شيش طاووك",
      "3/4 مشكل مشويات",
      "1/2 سجق ضاني",
      "3/4 فرخة مشوية",
      "1/3 ممبار",
      "محشي مشكل",
      "1/4 كبدة",
      "4 أرز بسمتي"
    ],
    description: "صينية العزومات الكبرى تكفي 7 أفراد، مزيج غني من الشيش والمشكل والسجق والفراخ والممبار والكبدة مع المحاشي و4 أرز بسمتي.",
    available: true,
    verified: true,
    isPlatter: true,
    badge: "تكفي 7 أفراد 👑"
  },
  {
    id: "platter-akeela",
    name: "صينية الأكيلة",
    category: "sewany",
    price: 1415,
    servingCount: "4 أفراد",
    contents: [
      "1/2 فرخة مشوية",
      "1/2 مشكل مشويات",
      "1/4 استيك مشوي",
      "1/2 كفتة بلدي",
      "1/4 ممبار",
      "1/4 سجق ضاني",
      "محشي مشكل",
      "3 أرز بسمتي"
    ],
    description: "صينية لعشاق المشويات المتنوعة تكفي 4 أفراد تضم نصف فرخة، نصف مشكل، ربع استيك، نصف كفتة، ممبار، سجق، محشي، و3 أرز بسمتي.",
    available: true,
    verified: true,
    isPlatter: true,
    badge: "لعشاق الميكس"
  },
  {
    id: "platter-bahga",
    name: "صينية البهجة",
    category: "sewany",
    price: 2210,
    servingCount: "6 أفراد",
    contents: [
      "1/3 كفتة ضاني",
      "1/3 ريش ضاني",
      "1/4 سجق ضاني",
      "1/3 كباب",
      "1/2 شيش طاووك",
      "1/3 نيفة بلدي",
      "محشي مشكل",
      "1/4 كبدة",
      "1/4 ممبار",
      "4 أرز بسمتي"
    ],
    description: "أكبر وأفخم صواني الأصلي على الإطلاق تكفي 6 أفراد، تشكيلة ريش وكباب ونيفة وكفتة وسجق وشيش وممبار وكبدة ومحاشي مع 4 أرز بسمتي.",
    available: true,
    verified: true,
    isPlatter: true,
    badge: "فخامة الأصلي"
  },
  {
    id: "platter-family",
    name: "صينية العائلة",
    category: "sewany",
    price: 1185,
    servingCount: "5 أفراد",
    contents: [
      "3/4 كفتة ضاني",
      "1/4 ممبار",
      "1/3 سجق ضاني",
      "فرخة مشوية كاملة",
      "محشي مشكل",
      "3 أرز بسمتي"
    ],
    description: "صينية اقتصادية وغنية تكفي 5 أفراد، فرخة كاملة مع كفتة ضاني وسجق وممبار ومحاشي و3 أرز بسمتي.",
    available: true,
    verified: true,
    isPlatter: true,
    badge: "عائلية توفير"
  },
  {
    id: "platter-omr",
    name: "صينية ليلة العمر (زوجي)",
    category: "sewany",
    price: 1705,
    servingCount: "شخصين (زوجي)",
    contents: [
      "1/4 سجق ضاني",
      "4 حمام محمر بلدي",
      "محشي مشكل",
      "1/2 مشكل مشويات",
      "1/4 ممبار",
      "1/2 فرخة مشوية",
      "4 أرز بسمتي"
    ],
    description: "صينية العرسان والأفراح الملكية، 4 حمام بلدي محمر مع نصف مشكل وسجق وممبار ونصف فرخة ومحاشي وأرز بسمتي.",
    available: true,
    verified: true,
    isPlatter: true,
    badge: "خاصة للعرسان ❤️"
  },
  {
    id: "platter-1",
    name: "صينية رقم (1)",
    category: "sewany",
    price: 1290,
    servingCount: "4-5 أفراد",
    contents: [
      "فرخة كاملة مشوية",
      "1/4 ممبار",
      "1/4 سجق",
      "1/4 كفتة",
      "1/2 كباب بلدي",
      "1/2 أرز بسمتي"
    ],
    description: "فرخة كاملة مشوية، ربع ممبار، ربع سجق، ربع كفتة، نصف كباب، نصف أرز بسمتي.",
    available: true,
    verified: true,
    isPlatter: true
  },
  {
    id: "platter-2",
    name: "صينية رقم (2)",
    category: "sewany",
    price: 2380,
    servingCount: "6-7 أفراد",
    contents: [
      "1 كيلو كباب كامل",
      "1 كيلو كفتة ضاني كامل",
      "1/2 سجق ضاني",
      "1/2 طرب مشوي",
      "1/2 ممبار",
      "1/2 أرز بسمتي"
    ],
    description: "كيلو كباب كامل + كيلو كفتة ضاني كامل + نصف سجق + نصف طرب + نصف ممبار + نصف أرز بسمتي.",
    available: true,
    verified: true,
    isPlatter: true,
    badge: "وزن ثقيل 2.5 كجم مشويات"
  },
  {
    id: "platter-3",
    name: "صينية رقم (3)",
    category: "sewany",
    price: 1150,
    servingCount: "4 أفراد",
    contents: [
      "3/4 فراخ مشوية",
      "3/4 كفتة",
      "1/2 ممبار",
      "1/2 سجق",
      "1/2 أرز بسمتي",
      "1 سيرفيس محاشي مشكل"
    ],
    description: "ثلاثة أرباع فراخ + ثلاثة أرباع كفتة + نصف ممبار + نصف سجق + نصف أرز بسمتي + سيرفيس محاشي مشكل.",
    available: true,
    verified: true,
    isPlatter: true
  },
  {
    id: "platter-4",
    name: "صينية رقم (4)",
    category: "sewany",
    price: 1420,
    servingCount: "4-5 أفراد",
    contents: [
      "1/2 كباب",
      "3/4 كفتة ضاني",
      "1/4 سجق",
      "1/4 طرب",
      "1/4 ممبار",
      "1/2 أرز بسمتي"
    ],
    description: "نصف كباب + ثلاثة أرباع كفتة ضاني + ربع سجق + ربع طرب + ربع ممبار + نصف أرز بسمتي.",
    available: true,
    verified: true,
    isPlatter: true
  },
  {
    id: "platter-5",
    name: "صينية رقم (5)",
    category: "sewany",
    price: 1400,
    servingCount: "5 أفراد",
    contents: [
      "فرخة ونصف مشوية",
      "1/2 كفتة",
      "1/2 طرب",
      "1/2 سجق",
      "1/2 أرز بسمتي",
      "1 محاشي مشكل"
    ],
    description: "فرخة ونصف + نصف كفتة + نصف طرب + نصف سجق + نصف أرز بسمتي + سيرفيس محاشي مشكل.",
    available: true,
    verified: true,
    isPlatter: true
  },
  {
    id: "platter-6",
    name: "صينية رقم (6)",
    category: "sewany",
    price: 1090,
    servingCount: "3-4 أفراد",
    contents: [
      "1/2 فرخة مشوية",
      "1/2 كفتة",
      "1/2 طرب",
      "1/2 سجق",
      "1/2 أرز بسمتي",
      "1 محاشي مشكل"
    ],
    description: "نصف فرخة + نصف كفتة + نصف طرب + نصف سجق + نصف أرز بسمتي + سيرفيس محاشي مشكل.",
    available: true,
    verified: true,
    isPlatter: true
  },

  // ===================== مشويات الأصلي (Grilled Meats) =====================
  {
    id: "grill-reyesh",
    name: "كيلو ريش ضاني",
    category: "meshweyat",
    price: 1050,
    description: "ريش ضاني بلدي طازجة متبلة بخلطة الأصلي السرية ومشوية على الفحم الهادئ حتى النضج المثالي.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو ريش", price: 1050 },
      { id: "half-kg", name: "1/2 كيلو ريش", price: 525 },
      { id: "quarter-kg", name: "1/4 كيلو ريش", price: 265 }
    ],
    badge: "مفضل الحاتي ⭐"
  },
  {
    id: "grill-kebab",
    name: "كيلو كباب بلدي",
    category: "meshweyat",
    price: 1000,
    description: "كباب بلدي طري ومتبل على أصوله من أنقى قطعيات اللحم البلدي الطازج.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو كباب", price: 1000 },
      { id: "half-kg", name: "1/2 كيلو كباب", price: 500 },
      { id: "quarter-kg", name: "1/4 كيلو كباب", price: 250 }
    ]
  },
  {
    id: "grill-steak",
    name: "استيك مشوي",
    category: "meshweyat",
    price: 1000,
    description: "شرائح استيك لحم بلدي طازجة مشوية على الجريل والفحم بطراوة ونكهة تدوب في الفم.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو استيك", price: 1000 },
      { id: "half-kg", name: "1/2 كيلو استيك", price: 500 },
      { id: "quarter-kg", name: "1/4 كيلو استيك", price: 250 }
    ]
  },
  {
    id: "grill-neefa",
    name: "كيلو نيفة بلدي",
    category: "meshweyat",
    price: 1000,
    description: "نيفة ضاني بلدي على أصولها، لحم ضاني متبل ومطهو بطريقة الحاتي التقليدية.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو نيفة", price: 1000 },
      { id: "half-kg", name: "1/2 كيلو نيفة", price: 500 },
      { id: "quarter-kg", name: "1/4 كيلو نيفة", price: 250 }
    ]
  },
  {
    id: "grill-moshakal",
    name: "كيلو مشكل مشويات الأصلي",
    category: "meshweyat",
    price: 800,
    description: "تشكيلة منتقاة من كباب، كفتة، وطرب بلدي مشوية على الفحم لتجربة نكهات الأصلي المتنوعة.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو مشكل", price: 800 },
      { id: "half-kg", name: "1/2 كيلو مشكل", price: 400 },
      { id: "quarter-kg", name: "1/4 كيلو مشكل", price: 200 }
    ],
    badge: "الأكثر طلباً"
  },
  {
    id: "grill-kebda",
    name: "كيلو كبدة مشوية",
    category: "meshweyat",
    price: 800,
    description: "كبدة بلدي طازجة مقطعة شرائح ومتبلة ومشوية على الفحم.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو كبدة", price: 800 },
      { id: "half-kg", name: "1/2 كيلو كبدة", price: 400 },
      { id: "quarter-kg", name: "1/4 كيلو كبدة", price: 200 }
    ]
  },
  {
    id: "grill-makhasi",
    name: "كيلو مخاصي",
    category: "meshweyat",
    price: 600,
    description: "مخاصي بلدي طازجة متبلة ومطهوة على الفحم بتتبيلة حاتي مميزة.",
    available: true,
    verified: true
  },
  {
    id: "grill-tarb",
    name: "كيلو طرب بلدي",
    category: "meshweyat",
    price: 540,
    description: "طرب بلدي أصيل ملفوف بمنديل الضاني الخفيف المشوي على الفحم لنكهة دسمة وغنية.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو طرب", price: 540 },
      { id: "half-kg", name: "1/2 كيلو طرب", price: 270 },
      { id: "quarter-kg", name: "1/4 كيلو طرب", price: 135 }
    ]
  },
  {
    id: "grill-kofta-dani",
    name: "كيلو كفتة ضاني",
    category: "meshweyat",
    price: 540,
    description: "كفتة حاتي ضاني مفرومة بتوابل شرقية ونسبة دهن متوازنة مشوية على السيخ.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو كفتة ضاني", price: 540 },
      { id: "half-kg", name: "1/2 كيلو كفتة ضاني", price: 270 },
      { id: "quarter-kg", name: "1/4 كيلو كفتة ضاني", price: 135 }
    ]
  },
  {
    id: "grill-sojok-dani",
    name: "كيلو سجق ضاني",
    category: "meshweyat",
    price: 440,
    description: "سجق ضاني بلدي مبهر بتتبيلة الأصلي الخاصة مشوي على الجريل والفحم.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو سجق ضاني", price: 440 },
      { id: "half-kg", name: "1/2 كيلو سجق ضاني", price: 220 },
      { id: "quarter-kg", name: "1/4 كيلو سجق ضاني", price: 110 }
    ]
  },
  {
    id: "grill-kofta-agali",
    name: "كيلو كفتة عجالي",
    category: "meshweyat",
    price: 390,
    description: "كفتة لحم بقري عجالي طازجة مشوية على الفحم خفيفة ولذيذة.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو كفتة عجالي", price: 390 },
      { id: "half-kg", name: "1/2 كيلو كفتة عجالي", price: 195 },
      { id: "quarter-kg", name: "1/4 كيلو كفتة عجالي", price: 100 }
    ]
  },
  {
    id: "grill-rakaba-tourki",
    name: "رقبة تركي",
    category: "meshweyat",
    price: 400,
    description: "رقبة لحم متبلة ومطهوة ببطء في الفرن لنعومة وطراوة فائقة.",
    available: true,
    verified: true
  },
  {
    id: "grill-moza-tourki",
    name: "موزة تركي",
    category: "meshweyat",
    price: 400,
    description: "موزة تركي شهية مطهوة بعناية مع الصوص الغني.",
    available: true,
    verified: true
  },
  {
    id: "grill-moza",
    name: "موزة بلدي",
    category: "meshweyat",
    price: 400,
    description: "موزة بتلو بلدي دايبة في الفرن بتتبيلة شرقية أصيلة.",
    available: true,
    verified: true
  },
  {
    id: "grill-moza-fatta",
    name: "موزة بالفتة",
    category: "meshweyat",
    price: 440,
    description: "موزة بلدي محمرة تقدم فوق طبق فتة مصري أصيل بالأرز والصلصة والخل والثوم.",
    available: true,
    verified: true
  },
  {
    id: "grill-farkha-sheesh",
    name: "فرخة شيش مشوية",
    category: "meshweyat",
    price: 310,
    description: "دجاجة كاملة مقطعة شيش ومتبلة بخلطة الشيش الخاصة ومشوية على الفحم.",
    available: true,
    verified: true
  },
  {
    id: "grill-farkha-shawayah",
    name: "فرخة شواية",
    category: "meshweyat",
    price: 300,
    description: "دجاجة كاملة متبلة ومحمرة على شواية الفحم الدوارة.",
    available: true,
    verified: true
  },
  {
    id: "grill-hamam-pair",
    name: "جوز حمام (مشوي / محمر)",
    category: "meshweyat",
    price: 350,
    description: "جوز حمام بلدي جامبو محشو بالأرز المتبل أو الفريك ومحمر بالسمن البلدي.",
    available: true,
    verified: true
  },
  {
    id: "grill-mombar",
    name: "كيلو ممبار بلدي",
    category: "meshweyat",
    price: 320,
    description: "ممبار بلدي مقرمش من الخارج ومحشو بخلطة الأرز والخضرة المميزة ومحمر ذهبي.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو ممبار", price: 320 },
      { id: "half-kg", name: "1/2 كيلو ممبار", price: 160 },
      { id: "quarter-kg", name: "1/4 كيلو ممبار", price: 80 }
    ]
  },
  {
    id: "grill-sheesh-tawook",
    name: "كيلو شيش طاووق",
    category: "meshweyat",
    price: 420,
    description: "قطع أوراك وصدور دجاج طازجة متبلة بالزبادي والبهارات ومشوية على الفحم.",
    available: true,
    verified: true,
    options: [
      { id: "1kg", name: "1 كيلو شيش طاووق", price: 420 },
      { id: "half-kg", name: "1/2 كيلو شيش طاووق", price: 210 },
      { id: "quarter-kg", name: "1/4 كيلو شيش طاووق", price: 105 }
    ]
  },

  // ===================== وجبات الأصلي (Individual Meals) =====================
  {
    id: "meal-quarter-chicken-quarter-kofta",
    name: "وجبة 1/4 فرخة + 1/4 كفتة + أرز",
    category: "meals",
    price: 215,
    description: "ربع فرخة مشوية على الفحم مع ربع كيلو كفتة حاتي وأرز وسلطات وعيش طازج.",
    available: true,
    verified: true,
    badge: "الأكثر طلباً ⭐"
  },
  {
    id: "meal-quarter-chicken-eighth-kofta",
    name: "وجبة 1/4 فرخة + 1/8 كفتة + أرز",
    category: "meals",
    price: 165,
    description: "ربع فرخة مشوية مع ثمن كيلو كفتة وأرز وسلطات.",
    available: true,
    verified: true
  },
  {
    id: "meal-hamam-kadab-eighth-kofta",
    name: "وجبة حمام كداب + 1/8 كفتة",
    category: "meals",
    price: 165,
    description: "قطعة حمام كداب محشوة أرز مع ثمن كيلو كفتة حاتي وسلطات.",
    available: true,
    verified: true
  },
  {
    id: "meal-hamam-quarter-moshakal",
    name: "وجبة حمام + 1/4 مشكل",
    category: "meals",
    price: 375,
    description: "حمامة بلدي محشوة ومحمرة مع ربع كيلو مشويات مشكل وأرز وسلطات.",
    available: true,
    verified: true,
    badge: "وجبة مميزة"
  },
  {
    id: "meal-mix-quarter-moshakal-quarter-chicken",
    name: "وجبة ميكس (1/4 مشكل + 1/4 فرخة)",
    category: "meals",
    price: 280,
    description: "ربع كيلو مشكل مشويات مع ربع فرخة مشوية وأرز وسلطات.",
    available: true,
    verified: true
  },
  {
    id: "meal-quarter-sheesh-quarter-kofta",
    name: "وجبة 1/4 شيش طاووق + 1/4 كفتة + أرز",
    category: "meals",
    price: 240,
    description: "ربع شيش طاووق مشوي مع ربع كفتة حاتي وطبق أرز وسلطات.",
    available: true,
    verified: true
  },
  {
    id: "meal-quarter-sheesh-eighth-kofta",
    name: "وجبة 1/4 شيش طاووق + 1/8 كفتة + أرز",
    category: "meals",
    price: 190,
    description: "ربع شيش طاووق مشوي مع ثمن كفتة وأرز وسلطات.",
    available: true,
    verified: true
  },
  {
    id: "meal-mix-sheesh-moshakal",
    name: "وجبة ميكس (1/4 شيش طاووق + 1/4 مشكل)",
    category: "meals",
    price: 305,
    description: "تشكيلة ربع شيش طاووق مع ربع مشكل مشويات وأرز وسلطات.",
    available: true,
    verified: true
  },
  {
    id: "meal-mix-sheesh-hamama",
    name: "وجبة ميكس (1/4 شيش طاووق + حمامة)",
    category: "meals",
    price: 280,
    description: "ربع كيلو شيش طاووق على الفحم مع حمامة بلدي محشوة وأرز وسلطات.",
    available: true,
    verified: true
  },

  // ===================== وجبات التلت (1/3 Kilo Meals) =====================
  {
    id: "telt-reyesh",
    name: "وجبة تلت ريش ضاني",
    category: "telt_meals",
    price: 395,
    description: "تلت كيلو ريش ضاني بلدي مشوية على الفحم مع الأرز والسلطات والعيش.",
    available: true,
    verified: true
  },
  {
    id: "telt-kebab",
    name: "وجبة تلت كباب بلدي",
    category: "telt_meals",
    price: 375,
    description: "تلت كيلو كباب بلدي مشوي على الفحم مع الأرز والسلطات والعيش.",
    available: true,
    verified: true
  },
  {
    id: "telt-neefa",
    name: "وجبة تلت نيفة",
    category: "telt_meals",
    price: 375,
    description: "تلت كيلو نيفة ضاني طازجة مشوية مع الأرز والسلطات.",
    available: true,
    verified: true
  },
  {
    id: "telt-steak",
    name: "وجبة تلت استيك",
    category: "telt_meals",
    price: 375,
    description: "تلت كيلو استيك لحم بلدي مشوي مع الأرز والسلطات.",
    available: true,
    verified: true
  },
  {
    id: "telt-moshakal",
    name: "وجبة تلت مشكل مشويات",
    category: "telt_meals",
    price: 320,
    description: "تلت كيلو مشكل من كباب وكفتة وطرب مع الأرز والسلطات.",
    available: true,
    verified: true,
    badge: "مفضل الحاتي"
  },
  {
    id: "telt-kebda",
    name: "وجبة تلت كبدة مشوية",
    category: "telt_meals",
    price: 300,
    description: "تلت كيلو كبدة بلدي مشوية على الفحم مع الأرز والسلطات.",
    available: true,
    verified: true
  },
  {
    id: "telt-kofta-dani",
    name: "وجبة تلت كفتة ضاني",
    category: "telt_meals",
    price: 205,
    description: "تلت كيلو كفتة ضاني مشوية على الفحم مع الأرز والسلطات.",
    available: true,
    verified: true
  },
  {
    id: "telt-tarb",
    name: "وجبة تلت طرب",
    category: "telt_meals",
    price: 205,
    description: "تلت كيلو طرب بلدي شهي مع الأرز والسلطات.",
    available: true,
    verified: true
  },
  {
    id: "telt-sojok",
    name: "وجبة تلت سجق",
    category: "telt_meals",
    price: 165,
    description: "تلت كيلو سجق ضاني بلدي مشوي مع الأرز والسلطات.",
    available: true,
    verified: true
  },
  {
    id: "telt-sheesh-tawook",
    name: "وجبة تلت شيش طاووق",
    category: "telt_meals",
    price: 160,
    description: "تلت كيلو شيش طاووق متبل على الفحم مع الأرز والسلطات.",
    available: true,
    verified: true
  },
  {
    id: "telt-kofta-agali",
    name: "وجبة تلت كفتة عجالي",
    category: "telt_meals",
    price: 145,
    description: "تلت كيلو كفتة بقري عجالي مع الأرز والسلطات.",
    available: true,
    verified: true
  },
  {
    id: "telt-mombar",
    name: "وجبة تلت ممبار",
    category: "telt_meals",
    price: 120,
    description: "تلت كيلو ممبار بلدي محمر مقرمش مع السلطات.",
    available: true,
    verified: true
  },

  // ===================== مطبخ الأصلي (Kitchen / Tagines) =====================
  {
    id: "kitchen-fawakeh-asly",
    name: "طاجن فواكه الأصلي",
    category: "kitchen",
    price: 220,
    description: "طاجن فواكه لحوم مشكلة مع صوص الفرن البلدي والتوابل الخاصة.",
    available: true,
    verified: true,
    badge: "تخصص الأصلي 🍲"
  },
  {
    id: "kitchen-warka-kebda",
    name: "ورقة كبدة",
    category: "kitchen",
    price: 220,
    description: "ورقة كبدة بلدي في الفرن بالبصل والفلفل الألوان والتوابل الشرقية.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-warka-lahma",
    name: "ورقة لحمة",
    category: "kitchen",
    price: 220,
    description: "ورقة لحمة بلدي دايبة في الفرن مع شرائح البطاطس والخضار والأعشاب.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-tagine-khodar-lahma",
    name: "طاجن خضار باللحمة",
    category: "kitchen",
    price: 220,
    description: "طاجن خضار مشكل طازج مع قطع اللحم البلدي في صلصة الطماطم المسبكة.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-tagine-akawy-basal",
    name: "طاجن عكاوي بالبصل",
    category: "kitchen",
    price: 220,
    description: "عكاوي بلدي مكرملة بالبصل والفلفل الأسود ومطهوة في الطاجن الفخاري حتى الذوبان.",
    available: true,
    verified: true,
    badge: "ملوكي"
  },
  {
    id: "kitchen-tagine-kaware-enab",
    name: "طاجن كوارع ورق عنب",
    category: "kitchen",
    price: 220,
    description: "طاجن ورق عنب محشو ومغطى بقطع الكوارع البلدي المخلية والمحمرة بالفرن.",
    available: true,
    verified: true,
    badge: "الأكثر طلباً ⭐"
  },
  {
    id: "kitchen-hamam-kadab",
    name: "حمام كداب (قطعة)",
    category: "kitchen",
    price: 115,
    description: "أوراك دجاج مخلية ومحشوة بالأرز بالخلطة والكبد والقوانص ومحمرة ذهبية.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-aroz-meamar-lahma",
    name: "طاجن أرز معمر باللحمة",
    category: "kitchen",
    price: 130,
    description: "أرز معمر فلاحي بالسمن البلدي والقشطة وقطع اللحم البلدي في الفرن.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-mahshi-moshakal",
    name: "محشي مشكل بلدي",
    category: "kitchen",
    price: 60,
    description: "طبق محشي مشكل (كوسة، باذنجان، فلفل) بخلطة الأرز المصرية البلدي.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-mahshi-enab",
    name: "محشي ورق عنب",
    category: "kitchen",
    price: 60,
    description: "أصابع ورق عنب بالليمون ودبس الرمان مطهوة بعناية.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-shorba-kaware",
    name: "شوربة كوارع",
    category: "kitchen",
    price: 60,
    description: "شوربة كوارع غنية ودسمة بالليمون والثوم ومستكة وحبهان.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-fatta-sada",
    name: "طبق فتة سادة",
    category: "kitchen",
    price: 50,
    description: "فتة مصرية بالعيش المحمص والأرز والصلصة والخل والثوم.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-pasta-spaghetti",
    name: "مكرونة اسباجتي",
    category: "kitchen",
    price: 50,
    description: "مكرونة اسباجتي بصلصة الطماطم المسبكة الخاصة.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-pasta-bechamel",
    name: "مكرونة بشاميل",
    category: "kitchen",
    price: 40,
    description: "قطعة مكرونة فرن بصوص البشاميل الغني واللحم المفروم والجبن المحمر.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-aroz-meamar",
    name: "أرز معمر سادة",
    category: "kitchen",
    price: 35,
    description: "طاجن أرز معمر فلاحي بالقشطة والحليب والسمن البلدي.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-aroz-basmati",
    name: "أرز بسمتي",
    category: "kitchen",
    price: 35,
    description: "طبق أرز بسمتي أصفر حبة طويلة متبل ببهارات الكبسة.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-aroz-khelta",
    name: "أرز بالخلطة",
    category: "kitchen",
    price: 35,
    description: "أرز مصري بالخلطة والمكسرات والكبد والقرفة.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-aroz-kabeer",
    name: "سيرفيس أرز كبير",
    category: "kitchen",
    price: 70,
    description: "سيرفيس أرز عائلي كبير يكفي عدة أفراد.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-khodar-sada",
    name: "خضار اليوم سادة",
    category: "kitchen",
    price: 30,
    description: "طاجن خضار بلدي طازج مطهو في الصلصة اليومية.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-shorba-lesan",
    name: "شوربة لسان عصفور",
    category: "kitchen",
    price: 25,
    description: "شوربة لسان عصفور بلدي ساخنة وخفيفة.",
    available: true,
    verified: true
  },
  {
    id: "kitchen-molokhia",
    name: "ملوخية خضراء بالتقلية",
    category: "kitchen",
    price: 25,
    description: "طاجن ملوخية خضراء طازجة بطشة الثوم والكزبرة والسمن البلدي.",
    available: true,
    verified: true
  },

  // ===================== سندوتشات الأصلي (Sandwiches) =====================
  {
    id: "sand-kebab",
    name: "سندوتش كباب",
    category: "sandwiches",
    price: 80,
    description: "سندوتش قطع كباب مشوي على الفحم في عيش بلدي طازج مع الطحينة والسلطة الخضراء.",
    available: true,
    verified: true
  },
  {
    id: "sand-kofta",
    name: "سندوتش كفتة",
    category: "sandwiches",
    price: 30,
    description: "سندوتش صوابع كفتة مشوية على الفحم مع الطحينة والسلطة.",
    available: true,
    verified: true
  },
  {
    id: "sand-kebda",
    name: "سندوتش كبدة",
    category: "sandwiches",
    price: 50,
    description: "سندوتش كبدة مشوية ومتبلة مع الطحينة والليمون.",
    available: true,
    verified: true
  },
  {
    id: "sand-kofta-dani",
    name: "سندوتش كفتة ضاني",
    category: "sandwiches",
    price: 35,
    description: "سندوتش كفتة ضاني دسمة وشهية مع الطحينة في العيش البلدي.",
    available: true,
    verified: true
  },
  {
    id: "sand-tarb",
    name: "سندوتش طرب",
    category: "sandwiches",
    price: 60,
    description: "سندوتش طرب مشوي على الفحم مع الطحينة وسلطة الحاتي.",
    available: true,
    verified: true
  },
  {
    id: "sand-sheesh-tawook",
    name: "سندوتش شيش طاووق",
    category: "sandwiches",
    price: 50,
    description: "سندوتش قطع شيش طاووق متبلة مشوية مع الثومية أو الطحينة.",
    available: true,
    verified: true
  },
  {
    id: "sand-hawawshi-dani",
    name: "حواوشي ضاني",
    category: "sandwiches",
    price: 40,
    description: "رغيف حواوشي بلدي محشو باللحم الضاني المتبل والمشوي مقرمش على الفحم.",
    available: true,
    verified: true,
    badge: "مقرمش ولذيذ ⭐"
  },
  {
    id: "sand-hawawshi-makhsoos",
    name: "حواوشي مخصوص",
    category: "sandwiches",
    price: 30,
    description: "رغيف حواوشي بخلطة الأصلي المميزة بالبهارات الشرقية والفلفل.",
    available: true,
    verified: true
  }
];
