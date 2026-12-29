import type { CityId } from "@/lib/landings/slugs";
import type { Crumb, LandingLink, LandingTranslation } from "@/lib/landings/types";

type LocaleCopy = "en" | "ar";

type AreaI18n = {
  name: string;
  inCity: string;
  meta: string;
  climate: string;
  buildings: string;
  works: string;
  soil: string;
};

const CITY_IDS: readonly CityId[] = [
  "casablanca",
  "rabat",
  "marrakech",
  "mohammedia",
  "bouskoura",
  "tamaris",
  "zenata",
];

const NEW_CLIM_CITIES: readonly CityId[] = ["bouskoura", "tamaris", "zenata"];
const PLUMB_CITIES: readonly CityId[] = ["mohammedia", "bouskoura", "tamaris", "zenata"];

const NEIGHBORS: Record<CityId, readonly CityId[]> = {
  casablanca: ["mohammedia", "bouskoura", "tamaris"],
  rabat: ["mohammedia", "casablanca"],
  marrakech: ["casablanca", "rabat"],
  mohammedia: ["casablanca", "zenata", "rabat"],
  bouskoura: ["casablanca", "tamaris"],
  tamaris: ["casablanca", "bouskoura"],
  zenata: ["mohammedia", "casablanca"],
};

const EN_AREAS: Record<CityId, AreaI18n> = {
  casablanca: {
    name: "Casablanca",
    inCity: "in Casablanca",
    meta: "coastal buildings and villas.",
    climate: "Atlantic humidity, and salt toward the corniche, weigh on air intakes and outdoor units.",
    buildings: "the buildings of Anfa or Californie and the villas",
    works: "Building managers often limit what can be seen on the facade.",
    soil: "humidity and salt",
  },
  rabat: {
    name: "Rabat",
    inCity: "in Rabat",
    meta: "Souissi, Agdal and Hay Riad.",
    climate: "The ocean air stays humid, without the same salt as Ain Diab.",
    buildings: "the houses of Souissi, the flats of Agdal and Hay Riad",
    works: "Ceiling heights change a great deal from one district to the next.",
    soil: "sea humidity",
  },
  marrakech: {
    name: "Marrakech",
    inCity: "in Marrakech",
    meta: "the Palmeraie, Guéliz and Hivernage.",
    climate: "The heat is dry, the sun is strong and dust circulates.",
    buildings: "the villas of the Palmeraie, Guéliz and Hivernage",
    works: "Exposed roofs dirty filters and air intakes faster than on the coast.",
    soil: "dust",
  },
  mohammedia: {
    name: "Mohammedia",
    inCity: "in Mohammedia",
    meta: "the coast between Casablanca and Rabat.",
    climate: "The city is coastal, between Casablanca and Rabat: the sea air is humid.",
    buildings: "homes and business premises",
    works: "Housing and activity zones follow one another over a short stretch.",
    soil: "sea air",
  },
  bouskoura: {
    name: "Bouskoura",
    inCity: "in Bouskoura",
    meta: "the villas south-west of Casablanca.",
    climate: "Garden or building-site dust dominates, more than ocean salt.",
    buildings: "the villas and recent housing estates",
    works: "On a new build, networks are often reserved before plastering.",
    soil: "building-site or garden dust",
  },
  tamaris: {
    name: "Tamaris",
    inCity: "in Tamaris",
    meta: "the villas facing the sea air.",
    climate: "Coastal villas, toward Dar Bouazza, take the sea air head-on.",
    buildings: "houses exposed to wind and humidity",
    works: "Salt reaches outdoor units more directly than inland in Casablanca.",
    soil: "salt and wind",
  },
  zenata: {
    name: "Zenata",
    inCity: "in Zenata",
    meta: "the new buildings in the area.",
    climate: "The area is new, between Casablanca and Mohammedia, still close to the coast.",
    buildings: "recent buildings and ongoing sites",
    works: "Sleeves and ducts are planned before the finishes.",
    soil: "building-site dust",
  },
};

const AR_AREAS: Record<CityId, AreaI18n> = {
  casablanca: {
    name: "الدار البيضاء",
    inCity: "في الدار البيضاء",
    meta: "مباني وفيلات الساحل.",
    climate: "رطوبة الأطلسي، والملح نحو الكورنيش، يثقلان مآخذ الهواء والوحدات الخارجية.",
    buildings: "مباني أنفا أو كاليفورنيا والفيلات",
    works: "غالباً ما يحد اتحاد الملاك مما يظهر على الواجهة.",
    soil: "الرطوبة والملح",
  },
  rabat: {
    name: "الرباط",
    inCity: "في الرباط",
    meta: "السويسي وأكدال وحي الرياض.",
    climate: "يبقى هواء المحيط رطباً، من دون ملح عين الذئاب نفسه.",
    buildings: "منازل السويسي وشقق أكدال وحي الرياض",
    works: "تتغير ارتفاعات السقف كثيراً من حي إلى آخر.",
    soil: "الرطوبة البحرية",
  },
  marrakech: {
    name: "مراكش",
    inCity: "في مراكش",
    meta: "النخيل وكليز والإيفرناج.",
    climate: "الحرارة جافة والشمس قوية والغبار يتنقل.",
    buildings: "فيلات النخيل وكليز والإيفرناج",
    works: "الأسطح المكشوفة توسّخ الفلاتر ومآخذ الهواء أسرع من الساحل.",
    soil: "الغبار",
  },
  mohammedia: {
    name: "المحمدية",
    inCity: "في المحمدية",
    meta: "الساحل بين الدار البيضاء والرباط.",
    climate: "المدينة ساحلية، بين الدار البيضاء والرباط: الهواء البحري فيها رطب.",
    buildings: "المساكن ومحلات النشاط",
    works: "يتتابع السكن ومناطق النشاط على مسافة قصيرة.",
    soil: "الهواء البحري",
  },
  bouskoura: {
    name: "بوسكورة",
    inCity: "في بوسكورة",
    meta: "الفيلات جنوب غرب الدار البيضاء.",
    climate: "يسود غبار الحديقة أو الورشة، أكثر من ملح المحيط.",
    buildings: "الفيلات والتجزئات الحديثة",
    works: "في البناء الجديد غالباً ما تُحجز الشبكات قبل أعمال الجبس.",
    soil: "غبار الورشة أو الحديقة",
  },
  tamaris: {
    name: "تماريس",
    inCity: "في تماريس",
    meta: "الفيلات المواجهة للهواء البحري.",
    climate: "فيلات الساحل، جهة دار بوعزة، تستقبل الهواء البحري مباشرة.",
    buildings: "المنازل المعرضة للريح والرطوبة",
    works: "يصل الملح إلى الأجهزة الخارجية مباشرة أكثر مما في داخل الدار البيضاء.",
    soil: "الملح والريح",
  },
  zenata: {
    name: "زناتة",
    inCity: "في زناتة",
    meta: "المباني الجديدة في القطاع.",
    climate: "القطاع جديد، بين الدار البيضاء والمحمدية، وما زال قريباً من الساحل.",
    buildings: "المباني الحديثة والورش الجارية",
    works: "تُخطط الأكمام والقنوات قبل التشطيبات.",
    soil: "غبار الورشة",
  },
};

function link(path: `/${string}`, label: string): LandingLink {
  return { href: path, label };
}

function cap(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function metaDescription(slug: string, lead: string, pads: readonly string[]): string {
  let text = lead.replace(/\s+/g, " ").trim();
  if (text.length > 160) throw new Error(`long ${slug} ${text.length}: ${text}`);
  const fillers = [
    ...pads,
    slug.endsWith(":ar") || /[\u0600-\u06FF]/.test(text)
      ? "الزيارة في المكان قبل التركيب."
      : "The visit on site comes before installation.",
    slug.endsWith(":ar") || /[\u0600-\u06FF]/.test(text) ? "بعد المعاينة." : "After the survey.",
    slug.endsWith(":ar") || /[\u0600-\u06FF]/.test(text) ? "في المكان." : "On site.",
  ];
  for (const pad of fillers) {
    if (text.length >= 140) break;
    const next = `${text} ${pad}`;
    if (next.length <= 160) text = next;
  }
  if (text.length < 140 || text.length > 160) {
    throw new Error(`${slug} description ${text.length}: ${text}`);
  }
  return text;
}

function pageTitle(slug: string, title: string): string {
  const full = /aeroventis/i.test(title) ? title : `${title} | AEROVENTIS`;
  if (full.length > 60) throw new Error(`title ${slug} ${full.length}: ${full}`);
  return title;
}

function slideCopy(locale: LocaleCopy, subjectEn: string, subjectAr: string): { alt: string; caption: string } {
  if (locale === "en") {
    return {
      alt: `AEROVENTIS presentation image: ${subjectEn}.`,
      caption: `AEROVENTIS presentation: ${subjectEn}.`,
    };
  }
  return {
    alt: `صورة عرض AEROVENTIS: ${subjectAr}.`,
    caption: `عرض AEROVENTIS: ${subjectAr}.`,
  };
}

function crumbs(
  locale: LocaleCopy,
  parent: Crumb,
  current: string
): readonly Crumb[] {
  const home: Crumb = { name: locale === "en" ? "Home" : "الرئيسية", pathname: "/" };
  const services: Crumb = {
    name: locale === "en" ? "Our services" : "خدماتنا",
    pathname: "/nos-services",
  };
  return [home, services, parent, { name: current }];
}

function visitFaq(locale: LocaleCopy, areaName: string): { question: string; answer: string } {
  if (locale === "en") {
    return {
      question: "How do I ask for a visit?",
      answer: `Give ${areaName}, the type of building and whether it is a new build or a renovation on the contact page. A technician then arranges a visit to see the place.`,
    };
  }
  return {
    question: "كيف أطلب زيارة؟",
    answer: `اذكروا ${areaName} ونوع المبنى وهل هو بناء جديد أو تجديد في صفحة الاتصال. يتفق تقني بعد ذلك على مرور لمعاينة المكان.`,
  };
}

function ventilationCity(locale: LocaleCopy, id: CityId): LandingTranslation {
  const area = (locale === "en" ? EN_AREAS : AR_AREAS)[id];
  const slug = `ventilation-${id}`;
  if (locale === "en") {
    return {
      title: pageTitle(slug, `Ventilation in ${area.name}`),
      description: metaDescription(
        slug,
        `Ventilation ${area.inCity}: fresh air and ducts for ${area.meta}`,
        ["The airflow is measured on site.", "Extraction and smoke control are other networks."]
      ),
      serviceType: "Ventilation",
      h1: `Ventilation in ${area.name}`,
      lead: [
        `Ventilation ${area.inCity} renews the air; it does not only stir it. ${area.climate}`,
        `${area.works} ${cap(area.buildings)} do not start from the same duct layout. Extraction from wet rooms can join that network. Smoke control remains a separate safety network.`,
      ],
      servicesIntro: `Three points are looked at ${area.inCity} before a network is drawn.`,
      services: [
        {
          title: "Fresh air",
          body: "Air inlets or an outdoor intake, placed away from exhausts and from the dust sources of the site.",
        },
        {
          title: "Ducts and grilles",
          body: "Sections and routes that limit noise and losses, in the ceiling void that is actually available.",
        },
        {
          title: "Airflows",
          body: "A balance between the air brought in and the air extracted, room by room, after the survey.",
        },
      ],
      comparisonIntro: `What is decided on site ${area.inCity}, once the home has been seen.`,
      points: [
        {
          title: "Make-up air",
          body: "Extraction without an air inlet puts the volume under negative pressure. That is checked before installation.",
        },
        {
          title: "Noise",
          body: "Duct speed and the fan position are judged on the real layout.",
        },
        {
          title: "Maintenance",
          body: `Filters and fans must stay reachable: ${area.soil} dirties them.`,
        },
      ],
      image: slideCopy("en", "ventilation and air quality, including extraction", ""),
      processIntro: `The order is the same everywhere. What the visit looks at ${area.inCity} is not.`,
      process: [
        `See ${area.buildings}, the possible air intakes and the exhausts. ${area.works}`,
        "Choose the fresh-air network and, if needed, extraction from wet rooms, without a single ratio.",
        `Install the ducts, balance the airflows and check the direction of the air ${area.inCity}.`,
        `Leave access for later checks: ${area.soil} dirties filters and air intakes.`,
      ],
      faqs: [
        {
          question: `What changes ventilation ${area.inCity}?`,
          answer: `${area.climate} ${area.works} The airflow is calculated on the real home.`,
        },
        {
          question: "Does ventilation replace air conditioning?",
          answer:
            "No. Ventilation renews the air. Air conditioning treats the temperature. The two networks are coordinated; they are not the same job.",
        },
        {
          question: "Are extraction and smoke control included?",
          answer:
            "Kitchen and bathroom extraction can be part of the project. Smoke control is another network, described on its own page, meant for smoke rather than daily comfort.",
        },
        {
          question: "Is a false ceiling required?",
          answer: `${area.works} If there is no ceiling void, the duct route is found another way, or the project is limited to the rooms that can be treated.`,
        },
        visitFaq("en", area.name),
      ],
      links: tradeLinks("en", "ventilation", id),
      breadcrumbs: crumbs(
        "en",
        { name: "Ventilation", pathname: "/ventilation" },
        `Ventilation in ${area.name}`
      ),
    };
  }
  return {
    title: pageTitle(slug, `التهوية ${area.inCity}`),
    description: metaDescription(
      slug,
      `التهوية ${area.inCity}: هواء جديد وقنوات لـ ${area.meta}`,
      ["يُقاس التدفق في المكان.", "الشفط وشفط الدخان شبكتان أخريان."]
    ),
    serviceType: "التهوية",
    h1: `التهوية ${area.inCity}`,
    lead: [
      `التهوية ${area.inCity} تجدّد الهواء، ولا تكتفي بتحريكه. ${area.climate}`,
      `${area.works} ${area.buildings} لا تنطلق من مخطط القنوات نفسه. يمكن أن يلتحق شفط الغرف الرطبة بهذه الشبكة. أما شفط الدخان فيبقى شبكة سلامة مستقلة.`,
    ],
    servicesIntro: `ثلاث نقاط تُنظر ${area.inCity} قبل رسم الشبكة.`,
    services: [
      {
        title: "الهواء الجديد",
        body: "مداخل هواء أو مأخذ خارجي، بعيداً عن المصارف وعن مصادر الغبار في الموقع.",
      },
      {
        title: "القنوات والفوهات",
        body: "مقاطع ومسارات تحد من الضجيج والفقد، داخل الفراغ المتاح فوق السقف.",
      },
      {
        title: "التدفقات",
        body: "توازن بين الهواء الداخل والهواء المسحوب، غرفة بغرفة، بعد المعاينة.",
      },
    ],
    comparisonIntro: `ما يُحسم في الموقع ${area.inCity} بعد رؤية المسكن.`,
    points: [
      {
        title: "التعويض",
        body: "الشفط من دون مدخل هواء يضع الحجم تحت ضغط منخفض. يُتحقق من ذلك قبل التركيب.",
      },
      {
        title: "الضجيج",
        body: "سرعة الهواء في القنوات وموضع المروحة يُحكمان على المخطط الحقيقي.",
      },
      {
        title: "الصيانة",
        body: `يجب أن تبقى الفلاتر والمراوح في المتناول: ${area.soil} يوسّخها.`,
      },
    ],
    image: slideCopy("ar", "", "التهوية وجودة الهواء، بما في ذلك الشفط"),
    processIntro: `الترتيب واحد في كل مكان. ما تراه الزيارة ${area.inCity} ليس كذلك.`,
    process: [
      `رؤية ${area.buildings} ومآخذ الهواء الممكنة والمصارف. ${area.works}`,
      "اختيار شبكة الهواء الجديد، وعند الحاجة شفط الغرف الرطبة، من دون نسبة واحدة.",
      `تركيب القنوات وموازنة التدفقات والتحقق من اتجاه الهواء ${area.inCity}.`,
      `ترك منفذ للمتابعة: ${area.soil} يوسّخ الفلاتر ومآخذ الهواء.`,
    ],
    faqs: [
      {
        question: `ما الذي يغيّر التهوية ${area.inCity}؟`,
        answer: `${area.climate} ${area.works} يُحسب التدفق على المسكن الحقيقي.`,
      },
      {
        question: "هل تحل التهوية محل التكييف؟",
        answer:
          "لا. التهوية تجدّد الهواء. التكييف يعالج الحرارة. تُنسَّق الشبكتان، ولا تختلطان.",
      },
      {
        question: "هل الشفط وشفط الدخان مشمولان؟",
        answer:
          "يمكن أن يكون شفط المطابخ والحمامات جزءاً من المشروع. شفط الدخان شبكة أخرى، موصوفة في صفحتها، مخصصة للدخان لا للراحة اليومية.",
      },
      {
        question: "هل يلزم سقف مستعار؟",
        answer: `${area.works} إن لم يوجد فراغ فوق السقف، يُوجد مسار آخر للقنوات، أو يقتصر المشروع على الغرف التي يمكن معالجتها.`,
      },
      visitFaq("ar", area.name),
    ],
    links: tradeLinks("ar", "ventilation", id),
    breadcrumbs: crumbs(
      "ar",
      { name: "التهوية", pathname: "/ventilation" },
      `التهوية ${area.inCity}`
    ),
  };
}

function plomberieCity(locale: LocaleCopy, id: CityId): LandingTranslation {
  const area = (locale === "en" ? EN_AREAS : AR_AREAS)[id];
  const slug = `plomberie-${id}`;
  if (locale === "en") {
    return {
      title: pageTitle(slug, `Plumbing in ${area.name}`),
      description: metaDescription(
        slug,
        `Plumbing ${area.inCity}: supply and drainage for ${area.meta}`,
        ["Risers and drains are checked before the route is drawn.", "The visit comes before installation."]
      ),
      serviceType: "Plumbing",
      h1: `Plumbing in ${area.name}`,
      lead: [
        `Plumbing ${area.inCity} is decided on the state of the supplies, the drains and the wet rooms. ${area.climate}`,
        `${area.works} ${cap(area.buildings)} do not offer the same risers or the same connection heights.`,
      ],
      servicesIntro: `Three families of work come up ${area.inCity}. The survey says which ones apply.`,
      services: [
        {
          title: "Supply",
          body: "Cold and hot water distribution, with the real pipe route and the fittings that are planned.",
        },
        {
          title: "Drainage",
          body: "Falls, diameters and connection to existing stacks, checked before a route is fixed.",
        },
        {
          title: "Wet rooms",
          body: "Bathrooms and fittings, in a new build or a renovation, according to access and the state of the support.",
        },
      ],
      comparisonIntro: `What is decided on site ${area.inCity}.`,
      points: [
        {
          title: "Existing work",
          body: "In a renovation, the state of the risers and the waiting points is seen before a new route is promised.",
        },
        {
          title: "New build",
          body: area.works,
        },
        {
          title: "Coordination",
          body: "Condensate drains from air conditioning and sanitary networks often cross. They are surveyed together.",
        },
      ],
      image: slideCopy("en", "residential and commercial solutions", ""),
      processIntro: `The same order from one area to the next. ${area.inCity}, the survey changes.`,
      process: [
        `See ${area.buildings}, the water supplies and the stacks. ${area.works}`,
        "Choose diameters and routes from what exists, not from a standard diagram.",
        `Install, fill with water and check the drains ${area.inCity}.`,
        "Leave the fittings reachable for a later check, without taking down the finishes.",
      ],
      faqs: [
        {
          question: `What changes plumbing ${area.inCity}?`,
          answer: `${cap(area.buildings)} do not have the same risers. ${area.works}`,
        },
        {
          question: "Is plumbing linked to air conditioning?",
          answer:
            "Condensate from air conditioning must go to a real drain. That connection is checked with the sanitary network; it is not assumed.",
        },
        {
          question: "Do you work on renovations?",
          answer:
            "Yes, after seeing the existing pipes. A route drawn without opening or without checking the waiting points would be wrong.",
        },
        {
          question: "Are all wet rooms treated the same way?",
          answer: `${area.climate} Access, room ventilation and the position of the drains count as much as the fitting that is chosen.`,
        },
        visitFaq("en", area.name),
      ],
      links: tradeLinks("en", "plomberie", id),
      breadcrumbs: crumbs(
        "en",
        { name: "Plumbing", pathname: "/plomberie" },
        `Plumbing in ${area.name}`
      ),
    };
  }
  return {
    title: pageTitle(slug, `السباكة ${area.inCity}`),
    description: metaDescription(
      slug,
      `السباكة ${area.inCity}: تغذية وتصريف لـ ${area.meta}`,
      ["تُراجع الأعمدة والمصارف قبل رسم المسار.", "الزيارة تسبق التركيب."]
    ),
    serviceType: "السباكة",
    h1: `السباكة ${area.inCity}`,
    lead: [
      `تُقرر السباكة ${area.inCity} على حالة التغذية والمصارف وغرف الماء. ${area.climate}`,
      `${area.works} ${area.buildings} لا تقدّم الأعمدة نفسها ولا ارتفاعات الربط نفسها.`,
    ],
    servicesIntro: `ثلاث عائلات من الأعمال تتكرر ${area.inCity}. المعاينة تقول أيها ينطبق.`,
    services: [
      {
        title: "التغذية",
        body: "توزيع الماء البارد والساخن، مع المسار الحقيقي للأنابيب والأجهزة المتوقعة.",
      },
      {
        title: "التصريف",
        body: "الميول والأقطار والربط بالمجاري القائمة، بعد التحقق قبل تثبيت المسار.",
      },
      {
        title: "غرف الماء",
        body: "الحمامات والأجهزة، في بناء جديد أو تجديد، حسب الوصول وحالة السند.",
      },
    ],
    comparisonIntro: `ما يُحسم في المكان ${area.inCity}.`,
    points: [
      {
        title: "القائم",
        body: "في التجديد، تُرى حالة الأعمدة ونقاط الانتظار قبل الوعد بمسار جديد.",
      },
      {
        title: "البناء الجديد",
        body: area.works,
      },
      {
        title: "التنسيق",
        body: "مصارف تكاثف التكييف والشبكات الصحية كثيراً ما تتقاطع. تُعاين معاً.",
      },
    ],
    image: slideCopy("ar", "", "حلول سكنية ومهنية"),
    processIntro: `الترتيب نفسه من قطاع إلى آخر. ${area.inCity}، تتغير المعاينة.`,
    process: [
      `رؤية ${area.buildings} ومداخل الماء والمجاري. ${area.works}`,
      "اختيار الأقطار والمسارات مما هو قائم، لا من مخطط نموذجي.",
      `التركيب وملء الماء ومراقبة المصارف ${area.inCity}.`,
      "ترك الأعضاء في المتناول لمراقبة لاحقة، من دون تفكيك التشطيبات.",
    ],
    faqs: [
      {
        question: `ما الذي يغيّر السباكة ${area.inCity}؟`,
        answer: `${area.buildings} ليست لها الأعمدة نفسها. ${area.works}`,
      },
      {
        question: "هل ترتبط السباكة بالتكييف؟",
        answer:
          "يجب أن يذهب تكاثف التكييف إلى مصرف حقيقي. يُتحقق من هذا الربط مع الشبكة الصحية، ولا يُفترض.",
      },
      {
        question: "هل تعملون في التجديد؟",
        answer:
          "نعم، بعد رؤية الأنابيب القائمة. مسار يُرسم من دون فتح أو من دون معاينة نقاط الانتظار يكون خاطئاً.",
      },
      {
        question: "هل تُعالَج غرف الماء كلها بالطريقة نفسها؟",
        answer: `${area.climate} الوصول وتهوية الغرفة وموضع المصارف تهم بقدر الجهاز المختار.`,
      },
      visitFaq("ar", area.name),
    ],
    links: tradeLinks("ar", "plomberie", id),
    breadcrumbs: crumbs(
      "ar",
      { name: "السباكة", pathname: "/plomberie" },
      `السباكة ${area.inCity}`
    ),
  };
}

function climCity(locale: LocaleCopy, id: CityId): LandingTranslation {
  const area = (locale === "en" ? EN_AREAS : AR_AREAS)[id];
  const slug = `climatisation-${id}`;
  if (locale === "en") {
    return {
      title: pageTitle(slug, `Air conditioning in ${area.name}`),
      description: metaDescription(
        slug,
        `Air conditioning ${area.inCity}: split, ducted or VRF for ${area.meta}`,
        ["The choice follows the survey of the home.", "Ceiling height often decides."]
      ),
      serviceType: "Air conditioning",
      h1: `Air conditioning in ${area.name}`,
      lead: [
        `Air conditioning ${area.inCity} is not a power figure per square metre. ${area.climate}`,
        `${area.works} ${cap(area.buildings)} impose different outdoor-unit places and different ceiling heights.`,
      ],
      servicesIntro: `Three families of units. ${area.inCity}, the survey says which one makes sense.`,
      services: [
        {
          title: "Split and multi-split",
          body: "A few rooms, or a ceiling too low for ducts. The outdoor unit must stay reachable and acceptable on the facade.",
        },
        {
          title: "Ducted",
          body: "Several rooms from a ceiling void, when the height exists and the ducts have a route.",
        },
        {
          title: "VRF",
          body: "Several rooms on few outdoor units, more for a small group of premises than for a single room.",
        },
      ],
      comparisonIntro: `The table recalls the principles. The local line says what weighs ${area.inCity}.`,
      localFit: {
        split: `${cap(area.buildings)}: a split stays relevant when the ceiling void is missing. ${area.climate}`,
        gainable: `Possible if a continuous false ceiling exists. ${area.works}`,
        vrv: "Kept for several rooms fed by few outdoor units. Unnecessary for a single room.",
      },
      image: slideCopy("en", "outdoor units and their placement", ""),
      processIntro: `The same steps as elsewhere. ${area.inCity}, the content changes.`,
      process: [
        `Survey ${area.buildings}, the orientation and the possible place for the outdoor units. ${area.works}`,
        "Choose split, ducted or VRF from that survey, room by room.",
        `Install the pipework, drain the condensate and check supply temperatures ${area.inCity}.`,
        `Plan the washing: ${area.soil} dirties filters and outdoor units.`,
      ],
      faqs: [
        {
          question: `Which system is looked at first ${area.inCity}?`,
          answer: `${area.works} If there is no ceiling void, the starting point is more often a split. Ducted air conditioning needs a real height, measured on site.`,
        },
        {
          question: "Does the local climate change the choice?",
          answer: `${area.climate} That is not the same starting point as an inland city or another stretch of coast.`,
        },
        {
          question: "Is ventilation included?",
          answer:
            "No. Air conditioning treats the temperature. Fresh air, extraction and smoke control have their own pages: they are other networks.",
        },
        {
          question: "Where can I see the other areas?",
          answer:
            "Casablanca, Rabat and Marrakech have their pages. Mohammedia, Bouskoura, Tamaris and Zenata do too. The air-conditioning page presents the full range of systems.",
        },
        visitFaq("en", area.name),
      ],
      links: [
        link("/climatisation", "Air conditioning in Morocco"),
        link(`/ventilation-${id}`, `Ventilation ${area.inCity}`),
        link(`/plomberie-${id}`, `Plumbing ${area.inCity}`),
        ...NEIGHBORS[id].map((neighbor) =>
          link(`/climatisation-${neighbor}`, `Air conditioning in ${EN_AREAS[neighbor].name}`)
        ),
        link("/contact", "Contact"),
      ],
      breadcrumbs: crumbs(
        "en",
        { name: "Air conditioning", pathname: "/climatisation" },
        `Air conditioning in ${area.name}`
      ),
    };
  }
  return {
    title: pageTitle(slug, `التكييف ${area.inCity}`),
    description: metaDescription(
      slug,
      `التكييف ${area.inCity}: سبليت أو قنوات أو VRF لـ ${area.meta}`,
      ["يتبع الاختيار معاينة المسكن.", "ارتفاع السقف يحسم غالباً."]
    ),
    serviceType: "التكييف",
    h1: `التكييف ${area.inCity}`,
    lead: [
      `التكييف ${area.inCity} لا يُختصر في قدرة بالمتر المربع. ${area.climate}`,
      `${area.works} ${area.buildings} تفرض مواضع مختلفة للوحدات الخارجية وارتفاعات سقف مختلفة.`,
    ],
    servicesIntro: `ثلاث عائلات من الأجهزة. ${area.inCity}، المعاينة تقول أيها له معنى.`,
    services: [
      {
        title: "سبليت ومتعدد السبليت",
        body: "غرف قليلة، أو سقف أخفض من أن يستقبل قنوات. يجب أن تبقى الوحدة الخارجية في المتناول ومقبولة على الواجهة.",
      },
      {
        title: "القنوات",
        body: "عدة غرف من فراغ فوق السقف، عندما يوجد الارتفاع ويكون للقنوات مسار.",
      },
      {
        title: "VRF",
        body: "عدة محلات على وحدات خارجية قليلة، لمجموعة صغيرة من المحلات أكثر مما لغرفة واحدة.",
      },
    ],
    comparisonIntro: `يذكر الجدول المبادئ. سطر القطاع يقول ما يثقل ${area.inCity}.`,
    localFit: {
      split: `${area.buildings}: يبقى السبليت مناسباً عندما يغيب الفراغ فوق السقف. ${area.climate}`,
      gainable: `ممكن إذا وُجد سقف مستعار متصل. ${area.works}`,
      vrv: "مخصص لعدة محلات تغذيها وحدات خارجية قليلة. غير لازم لغرفة واحدة.",
    },
    image: slideCopy("ar", "", "الوحدات الخارجية ومواضعها"),
    processIntro: `الخطوات نفسها كما في غير مكان. ${area.inCity}، يتغير المحتوى.`,
    process: [
      `معاينة ${area.buildings} والتوجيه والموضع الممكن للوحدات الخارجية. ${area.works}`,
      "اختيار السبليت أو القنوات أو VRF من هذه المعاينة، غرفة بغرفة.",
      `تركيب الوصلات وتصريف التكاثف ومراقبة درجات هواء الدفع ${area.inCity}.`,
      `التخطيط للغسل: ${area.soil} يوسّخ الفلاتر والوحدات الخارجية.`,
    ],
    faqs: [
      {
        question: `أي نظام يُنظر أولاً ${area.inCity}؟`,
        answer: `${area.works} إن لم يوجد فراغ فوق السقف، يُبدأ غالباً بسبليت. التكييف بالقنوات يفترض ارتفاعاً حقيقياً يُقاس.`,
      },
      {
        question: "هل يغيّر المناخ المحلي الاختيار؟",
        answer: `${area.climate} ليست نقطة الانطلاق نفسها لمدينة داخلية أو لقطاع ساحلي آخر.`,
      },
      {
        question: "هل التهوية مشمولة؟",
        answer:
          "لا. التكييف يعالج الحرارة. الهواء الجديد والشفط وشفط الدخان لها صفحاتها: إنها شبكات أخرى.",
      },
      {
        question: "أين أرى القطاعات الأخرى؟",
        answer:
          "للدار البيضاء والرباط ومراكش صفحاتها. وللمحمدية وبوسكورة وتماريس وزناتة كذلك. صفحة التكييف تعرض مجموع الحلول.",
      },
      visitFaq("ar", area.name),
    ],
    links: [
      link("/climatisation", "التكييف في المغرب"),
      link(`/ventilation-${id}`, `التهوية ${area.inCity}`),
      link(`/plomberie-${id}`, `السباكة ${area.inCity}`),
      ...NEIGHBORS[id].map((neighbor) =>
        link(`/climatisation-${neighbor}`, `التكييف في ${AR_AREAS[neighbor].name}`)
      ),
      link("/contact", "اتصل بنا"),
    ],
    breadcrumbs: crumbs(
      "ar",
      { name: "التكييف", pathname: "/climatisation" },
      `التكييف ${area.inCity}`
    ),
  };
}

function tradeLinks(
  locale: LocaleCopy,
  service: "ventilation" | "plomberie",
  city: CityId
): LandingLink[] {
  const areas = locale === "en" ? EN_AREAS : AR_AREAS;
  const area = areas[city];
  const other = service === "ventilation" ? "plomberie" : "ventilation";
  const serviceLabel =
    locale === "en"
      ? service === "ventilation"
        ? "Ventilation"
        : "Plumbing"
      : service === "ventilation"
        ? "التهوية"
        : "السباكة";
  const otherLabel =
    locale === "en"
      ? other === "ventilation"
        ? "Ventilation"
        : "Plumbing"
      : other === "ventilation"
        ? "التهوية"
        : "السباكة";
  const climateLabel = locale === "en" ? "Air conditioning" : "التكييف";
  const links: LandingLink[] = [
    link(`/${service}`, serviceLabel),
    link(`/${other}-${city}`, `${otherLabel} ${area.inCity}`),
    link(`/climatisation-${city}`, `${climateLabel} ${area.inCity}`),
  ];
  if (service === "ventilation") {
    links.push(
      link("/extraction", locale === "en" ? "Air extraction" : "شفط الهواء"),
      link("/desenfumage", locale === "en" ? "Smoke control" : "شفط الدخان")
    );
  }
  for (const neighbor of NEIGHBORS[city]) {
    const neighborName = areas[neighbor].name;
    const label =
      locale === "en"
        ? `${service === "ventilation" ? "Ventilation" : "Plumbing"} in ${neighborName}`
        : `${service === "ventilation" ? "التهوية" : "السباكة"} في ${neighborName}`;
    links.push(link(`/${service}-${neighbor}`, label));
  }
  links.push(
    link("/zone-intervention", locale === "en" ? "Service area" : "منطقة التدخل"),
    link("/contact", locale === "en" ? "Contact" : "اتصل بنا")
  );
  return links;
}

function cityHubLinks(locale: LocaleCopy, prefix: "ventilation" | "plomberie"): LandingLink[] {
  const areas = locale === "en" ? EN_AREAS : AR_AREAS;
  return CITY_IDS.map((id) => {
    const name = areas[id].name;
    const label =
      locale === "en"
        ? `${prefix === "ventilation" ? "Ventilation" : "Plumbing"} in ${name}`
        : `${prefix === "ventilation" ? "التهوية" : "السباكة"} في ${name}`;
    return link(`/${prefix}-${id}`, label);
  });
}

const homeEn: Crumb = { name: "Home", pathname: "/" };
const homeAr: Crumb = { name: "الرئيسية", pathname: "/" };
const servicesEn: Crumb = { name: "Our services", pathname: "/nos-services" };
const servicesAr: Crumb = { name: "خدماتنا", pathname: "/nos-services" };

const ventilationHubEn: LandingTranslation = {
  title: pageTitle("ventilation:en", "Ventilation and air quality"),
  description: metaDescription(
    "ventilation:en",
    "Ventilation and air quality: fresh-air supply, ducts and grilles for villas and buildings in Morocco.",
    ["From Casablanca to Marrakech, coast included.", "The airflow is measured on site."]
  ),
  serviceType: "Ventilation",
  h1: "Ventilation and air quality",
  lead: [
    "Ventilation renews indoor air. It does not cool a room in place of air conditioning, and it does not extract smoke from a car park.",
    "AEROVENTIS studies the fresh-air supply, the ducts, the grilles and, when the project needs it, extraction from wet rooms. Casablanca, Mohammedia, Bouskoura, Tamaris, Zenata, Rabat and Marrakech do not share the same outdoor air: each local page says how.",
  ],
  servicesIntro: "Three subjects come up on every visit. The city page adds what the site changes.",
  services: [
    {
      title: "Fresh air",
      body: "Where the air comes from, and how it enters without taking back an exhaust or a dusty zone.",
    },
    {
      title: "Network",
      body: "Ducts, grilles and fan, with a route that stays reachable.",
    },
    {
      title: "Associated extraction",
      body: "Kitchens and bathrooms can be connected. Smoke control cannot: it has its own page.",
    },
  ],
  comparisonIntro: "What is settled before a piece of equipment is discussed.",
  points: [
    {
      title: "Need",
      body: "Air renewal, extraction from wet rooms, or both. The word ventilation is not enough.",
    },
    {
      title: "Make-up air",
      body: "The air that leaves must be replaceable. Otherwise the home is put under negative pressure.",
    },
    {
      title: "Local climate",
      body: "Coastal humidity or Marrakech dust: the same airflow is not protected in the same way.",
    },
  ],
  image: slideCopy("en", "ventilation and air quality, including extraction", ""),
  processIntro: "The city detail is on the local pages. Here, the order of the steps.",
  process: [
    "Visit the building, the possible air intakes and the rooms to be treated.",
    "Size the fresh air and the useful extraction, without copying a flow from another city.",
    "Install, balance and check the direction of the air.",
    "Plan access to filters and fans for later checks.",
  ],
  faqs: [
    {
      question: "Which page should I read for my area?",
      answer:
        "Each city or area has a ventilation page: Casablanca, Rabat, Marrakech, Mohammedia, Bouskoura, Tamaris and Zenata. This page presents ventilation for all of those cities.",
    },
    {
      question: "How is extraction different?",
      answer:
        "Extraction removes stale air from a kitchen, a bathroom or a plant room. Whole-building ventilation brings fresh air in. The two are coordinated. The extraction page covers the first case.",
    },
    {
      question: "And smoke control?",
      answer:
        "It is a safety network for smoke, not comfort ventilation. It is described on the smoke-control page and is not sized like air renewal.",
    },
    {
      question: "Is air conditioning needed as well?",
      answer:
        "Only if the need is temperature. Ventilation does not replace a split or a ducted system. The air-conditioning pages cover that subject.",
    },
    {
      question: "How do I ask for a visit?",
      answer:
        "The contact page is where the city, the type of building and the need are given: fresh air, extraction, or both.",
    },
  ],
  links: [
    ...cityHubLinks("en", "ventilation"),
    link("/extraction", "Air extraction"),
    link("/desenfumage", "Smoke control"),
    link("/traitement-air", "Air handling"),
    link("/plomberie", "Plumbing"),
    link("/climatisation", "Air conditioning"),
    link("/contact", "Contact"),
  ],
  breadcrumbs: [homeEn, servicesEn, { name: "Ventilation and air quality" }],
};

const ventilationHubAr: LandingTranslation = {
  title: pageTitle("ventilation:ar", "التهوية وجودة الهواء"),
  description: metaDescription(
    "ventilation:ar",
    "التهوية وجودة الهواء: إمداد بالهواء الجديد وقنوات وفوهات للفيلات والمباني في المغرب.",
    ["من الدار البيضاء إلى مراكش، بما في ذلك الساحل.", "يُقاس التدفق في المكان."]
  ),
  serviceType: "التهوية",
  h1: "التهوية وجودة الهواء",
  lead: [
    "تجدّد التهوية الهواء الداخلي. لا تبرّد غرفة مكان التكييف، ولا تشفط دخان موقف سيارات.",
    "تدرس AEROVENTIS إمداد الهواء الجديد والقنوات والفوهات، وعند حاجة المشروع شفط الغرف الرطبة. الدار البيضاء والمحمدية وبوسكورة وتماريس وزناتة والرباط ومراكش ليس لها الهواء الخارجي نفسه: توضّح كل صفحة محلية ذلك.",
  ],
  servicesIntro: "ثلاثة مواضيع تتكرر في كل زيارة. صفحة المدينة تضيف ما يغيّره الموقع.",
  services: [
    {
      title: "الهواء الجديد",
      body: "من أين يأتي الهواء، وكيف يدخل من دون أن يعيد مصرفاً أو منطقة غبار.",
    },
    {
      title: "الشبكة",
      body: "قنوات وفوهات ومروحة، مع مسار يبقى قابلاً للزيارة.",
    },
    {
      title: "الشفط المرافق",
      body: "يمكن ربط المطابخ والحمامات. شفط الدخان لا: له صفحته.",
    },
  ],
  comparisonIntro: "ما يُحسم قبل الحديث عن جهاز.",
  points: [
    {
      title: "الحاجة",
      body: "تجديد الهواء، أو شفط الغرف الرطبة، أو الاثنان. كلمة تهوية لا تكفي.",
    },
    {
      title: "التعويض",
      body: "يجب أن يُعوَّض الهواء الخارج. وإلا يصبح المسكن تحت ضغط منخفض.",
    },
    {
      title: "المناخ المحلي",
      body: "رطوبة الساحل أو غبار مراكش: التدفق نفسه لا يُحمى بالطريقة نفسها.",
    },
  ],
  image: slideCopy("ar", "", "التهوية وجودة الهواء، بما في ذلك الشفط"),
  processIntro: "تفصيل كل مدينة في الصفحات المحلية. هنا ترتيب الخطوات.",
  process: [
    "زيارة المبنى ومآخذ الهواء الممكنة والغرف المراد معالجتها.",
    "تحديد الهواء الجديد والشفط المفيد، من دون نسخ تدفق من مدينة أخرى.",
    "التركيب والموازنة والتحقق من اتجاه الهواء.",
    "التخطيط للوصول إلى الفلاتر والمراوح للمتابعة.",
  ],
  faqs: [
    {
      question: "أي صفحة أقرأ حسب القطاع؟",
      answer:
        "لكل مدينة أو قطاع صفحة تهوية: الدار البيضاء والرباط ومراكش والمحمدية وبوسكورة وتماريس وزناتة. هذه الصفحة تعرض التهوية لمجموع هذه المدن.",
    },
    {
      question: "بماذا يختلف الشفط؟",
      answer:
        "الشفط يخرج الهواء الفاسد من مطبخ أو حمّام أو محل تقني. تهوية المجموع تدخل الهواء الجديد. تُنسَّق الشبكتان. صفحة الشفط تفصّل الحالة الأولى.",
    },
    {
      question: "وشفط الدخان؟",
      answer:
        "هو شبكة سلامة للدخان، لا تهوية راحة. يُوصف في صفحة شفط الدخان ولا يُحدَّد كما يُحدَّد تجديد الهواء.",
    },
    {
      question: "هل يلزم تكييف إضافة؟",
      answer:
        "فقط إذا كانت الحاجة هي الحرارة. التهوية لا تحل محل سبليت أو نظام قنوات. صفحات التكييف تعالج هذا الموضوع.",
    },
    {
      question: "كيف أطلب زيارة؟",
      answer:
        "صفحة الاتصال هي مكان ذكر المدينة ونوع المبنى والحاجة: هواء جديد أو شفط أو الاثنان.",
    },
  ],
  links: [
    ...cityHubLinks("ar", "ventilation"),
    link("/extraction", "شفط الهواء"),
    link("/desenfumage", "شفط الدخان"),
    link("/traitement-air", "معالجة الهواء"),
    link("/plomberie", "السباكة"),
    link("/climatisation", "التكييف"),
    link("/contact", "اتصل بنا"),
  ],
  breadcrumbs: [homeAr, servicesAr, { name: "التهوية وجودة الهواء" }],
};

const plomberieHubEn: LandingTranslation = {
  title: pageTitle("plomberie:en", "Home and commercial plumbing"),
  description: metaDescription(
    "plomberie:en",
    "Plumbing for villas and buildings: supply, drainage and wet rooms on the coast and in Marrakech.",
    ["The survey of the risers comes before the route."]
  ),
  serviceType: "Plumbing",
  h1: "Residential and commercial plumbing",
  lead: [
    "Plumbing covers supply, drainage and wet rooms, in a new build as in a renovation. It is not a fitting placed on an unknown waiting point.",
    "The local pages describe Casablanca, Rabat, Marrakech, Mohammedia, Bouskoura, Tamaris and Zenata. Condensate from air conditioning is connected there when a real drain exists.",
  ],
  servicesIntro: "Three families of work. The city page says what the building changes.",
  services: [
    {
      title: "Supply",
      body: "Cold and hot water, according to the fittings planned and the pipe route.",
    },
    {
      title: "Drainage",
      body: "Falls, diameters and connection to the stacks, checked before the route is drawn.",
    },
    {
      title: "Wet rooms",
      body: "Residential bathrooms or commercial rooms, with the real access of the site.",
    },
  ],
  comparisonIntro: "What is checked before a plan is fixed.",
  points: [
    {
      title: "Existing work",
      body: "In a renovation, risers and waiting points are seen. A plan without that visit would be a guess.",
    },
    {
      title: "New build",
      body: "Reservations are made before the finishes, especially in Bouskoura and Zenata where the site is often still open.",
    },
    {
      title: "Condensate",
      body: "Water from air conditioning goes to a drain. That point is surveyed with the sanitary work.",
    },
  ],
  image: slideCopy("en", "installation and site work", ""),
  processIntro: "The order is stable. The content depends on the area, set out on each city page.",
  process: [
    "See the supplies, the stacks and the wet rooms.",
    "Choose routes and diameters from that survey.",
    "Install, fill with water and check the flows.",
    "Leave valves and hatches reachable for a later check.",
  ],
  faqs: [
    {
      question: "Where are the pages by area?",
      answer:
        "Casablanca, Rabat, Marrakech, Mohammedia, Bouskoura, Tamaris and Zenata each have a plumbing page. This page links them.",
    },
    {
      question: "Do you work with air conditioning?",
      answer:
        "Yes, for condensate and for the waiting points that should be planned together. The choice of split or ducted stays on the air-conditioning pages.",
    },
    {
      question: "Is wet-room ventilation part of plumbing?",
      answer:
        "No. Water drainage and air extraction are two networks. Extraction is on its own page.",
    },
    {
      question: "Are a flat and a villa treated the same way?",
      answer:
        "No. A building adds the manager, the shared risers and access. A villa adds the length of the network and often a garden or a crawl space.",
    },
    {
      question: "How do I ask for a visit?",
      answer:
        "Describe the city and the type of wet rooms on the contact page. The visit is to see the pipes, not to send a plan drawn blind.",
    },
  ],
  links: [
    ...cityHubLinks("en", "plomberie"),
    link("/pompe-a-chaleur-air-eau", "Air-to-water heat pump"),
    link("/chauffage-au-sol", "Underfloor heating"),
    link("/hammam-beldi", "Beldi hammam"),
    link("/ventilation", "Ventilation"),
    link("/climatisation", "Air conditioning"),
    link("/zone-intervention", "Service area"),
    link("/contact", "Contact"),
  ],
  breadcrumbs: [homeEn, servicesEn, { name: "Residential and commercial plumbing" }],
};

const plomberieHubAr: LandingTranslation = {
  title: pageTitle("plomberie:ar", "سباكة سكنية ومهنية"),
  description: metaDescription(
    "plomberie:ar",
    "سباكة للفيلات والمباني: تغذية وتصريف وغرف ماء على الساحل وفي مراكش.",
    ["معاينة الأعمدة تسبق رسم المسار."]
  ),
  serviceType: "السباكة",
  h1: "سباكة سكنية ومهنية",
  lead: [
    "تغطي السباكة التغذية والتصريف وغرف الماء، في البناء الجديد كما في التجديد. لا تُختصر في جهاز يوضع على نقطة انتظار مجهولة.",
    "تصف الصفحات المحلية الدار البيضاء والرباط ومراكش والمحمدية وبوسكورة وتماريس وزناتة. يُربط تكاثف التكييف هناك عندما يوجد مصرف حقيقي.",
  ],
  servicesIntro: "ثلاث عائلات من الأعمال. صفحة المدينة تقول ما يغيّره البناء.",
  services: [
    {
      title: "التغذية",
      body: "ماء بارد وماء ساخن، حسب الأجهزة المتوقعة ومسار الأنابيب.",
    },
    {
      title: "التصريف",
      body: "ميول وأقطار وربط بالمجاري، بعد المعاينة قبل الرسم.",
    },
    {
      title: "غرف الماء",
      body: "حمامات سكنية أو محلات مهنية، مع وصول الورشة الحقيقي.",
    },
  ],
  comparisonIntro: "ما يُتحقق منه قبل تثبيت مخطط.",
  points: [
    {
      title: "القائم",
      body: "في التجديد تُرى الأعمدة ونقاط الانتظار. مخطط من دون هذه الزيارة يكون فرضية.",
    },
    {
      title: "البناء الجديد",
      body: "تُحجز المواضع قبل التشطيبات، خاصة في بوسكورة وزناتة حيث تكون الورشة غالباً ما زالت مفتوحة.",
    },
    {
      title: "التكاثف",
      body: "ماء التكييف يذهب إلى مصرف. تُعاين هذه النقطة مع الأعمال الصحية.",
    },
  ],
  image: slideCopy("ar", "", "التركيب والتنفيذ"),
  processIntro: "الترتيب ثابت. المحتوى يتبع القطاع، المفصَّل في كل صفحة مدينة.",
  process: [
    "رؤية المداخل والمجاري وغرف الماء.",
    "اختيار المسارات والأقطار من هذه المعاينة.",
    "التركيب وملء الماء ومراقبة الجريان.",
    "ترك الصمامات والفتحات في المتناول لمراقبة لاحقة.",
  ],
  faqs: [
    {
      question: "أين صفحات القطاعات؟",
      answer:
        "للدار البيضاء والرباط ومراكش والمحمدية وبوسكورة وتماريس وزناتة صفحة سباكة لكل منها. هذه الصفحة تربطها.",
    },
    {
      question: "هل تعملون مع التكييف؟",
      answer:
        "نعم للتكاثف ولنقاط الانتظار التي تُخطط معاً. اختيار السبليت أو القنوات يبقى في صفحات التكييف.",
    },
    {
      question: "هل تهوية غرف الماء من السباكة؟",
      answer:
        "لا. تصريف الماء وشفط الهواء شبكتان. الشفط في صفحته.",
    },
    {
      question: "هل تُعالَج الشقة والفيلا بالطريقة نفسها؟",
      answer:
        "لا. المبنى يضيف اتحاد الملاك والأعمدة المشتركة والوصول. الفيلا تضيف أطوال الشبكة وغالباً حديقة أو فراغاً صحياً.",
    },
    {
      question: "كيف أطلب زيارة؟",
      answer:
        "صفوا المدينة ونوع غرف الماء في صفحة الاتصال. المرور لرؤية الأنابيب، لا لإرسال مخطط أعمى.",
    },
  ],
  links: [
    ...cityHubLinks("ar", "plomberie"),
    link("/pompe-a-chaleur-air-eau", "مضخة حرارية هواء-ماء"),
    link("/chauffage-au-sol", "تدفئة أرضية"),
    link("/hammam-beldi", "حمام بلدي"),
    link("/ventilation", "التهوية"),
    link("/climatisation", "التكييف"),
    link("/zone-intervention", "منطقة التدخل"),
    link("/contact", "اتصل بنا"),
  ],
  breadcrumbs: [homeAr, servicesAr, { name: "سباكة سكنية ومهنية" }],
};

const extractionHubEn: LandingTranslation = {
  title: pageTitle("extraction:en", "Air extraction"),
  description: metaDescription(
    "extraction:en",
    "Air extraction from kitchens, bathrooms and plant rooms, distinct from smoke control and air conditioning.",
    ["Make-up air is checked at the same time."]
  ),
  serviceType: "Air extraction",
  h1: "Air extraction",
  lead: [
    "Extraction removes stale air: a kitchen, a wet room, a plant room. It does not by itself renew a whole home, and it is not smoke control.",
    "Without a make-up air inlet, the volume is put under negative pressure. AEROVENTIS looks at both together, from Casablanca to Marrakech, including Mohammedia, Bouskoura, Tamaris and Zenata.",
  ],
  servicesIntro: "Three frequent cases. The building says which one is really in play.",
  services: [
    {
      title: "Kitchens",
      body: "A hood or kitchen extract, with an exhaust and make-up air, not only a motor.",
    },
    {
      title: "Bathrooms",
      body: "Wet rooms, where extraction limits condensation if air can enter elsewhere.",
    },
    {
      title: "Plant rooms",
      body: "An exhaust of loaded air, placed away from fresh-air intakes and openings.",
    },
  ],
  comparisonIntro: "What keeps three networks from being mixed up.",
  points: [
    {
      title: "Extraction",
      body: "Everyday stale air: kitchen, bathroom, plant room. Flow and exhaust are seen on site.",
    },
    {
      title: "Ventilation",
      body: "Fresh air for the whole volume. A separate page, often complementary.",
    },
    {
      title: "Smoke control",
      body: "Smoke in a fire. Another network, another page, not a comfort use.",
    },
  ],
  image: slideCopy("en", "air networks and installation", ""),
  processIntro: "Extraction is installed after the exhaust and the make-up air have been seen.",
  process: [
    "Identify the room, the possible exhaust and where make-up air can enter.",
    "Choose the flow and the route without taking extracted air back through a fresh-air intake.",
    "Install, check the direction of the air and the noise in the room.",
    "Leave the fan and the exhaust reachable for cleaning.",
  ],
  faqs: [
    {
      question: "Are extraction and ventilation the same thing?",
      answer:
        "No. Extraction takes stale air out of a room. Ventilation brings fresh air to the whole. A kitchen often needs both.",
    },
    {
      question: "Is this smoke control?",
      answer:
        "No. Smoke control concerns fire smoke in corridors, a car park or a stairwell. A kitchen hood does not do that job.",
    },
    {
      question: "Why talk about make-up air?",
      answer:
        "Extracted air must be replaced. Otherwise doors slam, flows drop and other units lose their setting.",
    },
    {
      question: "Which areas?",
      answer:
        "Casablanca, Rabat, Marrakech, Mohammedia, Bouskoura, Tamaris and Zenata. The coast adds humidity. Marrakech adds dust on the exhausts.",
    },
    {
      question: "How do I ask for a visit?",
      answer:
        "Give the city and the room concerned on the contact page: kitchen, bathroom or plant room.",
    },
  ],
  links: [
    link("/ventilation", "Ventilation and air quality"),
    link("/traitement-air", "Air handling"),
    link("/hammam-beldi", "Beldi hammam"),
    link("/desenfumage", "Smoke control"),
    ...cityHubLinks("en", "ventilation"),
    link("/contact", "Contact"),
  ],
  breadcrumbs: [homeEn, servicesEn, { name: "Air extraction" }],
};

const extractionHubAr: LandingTranslation = {
  title: pageTitle("extraction:ar", "شفط الهواء"),
  description: metaDescription(
    "extraction:ar",
    "شفط هواء المطابخ والحمامات والمحلات التقنية، مستقل عن شفط الدخان وعن التكييف.",
    ["يُتحقق من هواء التعويض في الوقت نفسه."]
  ),
  serviceType: "شفط الهواء",
  h1: "شفط الهواء",
  lead: [
    "يخرج الشفط الهواء الفاسد: مطبخ أو غرفة ماء أو محل تقني. لا يجدّد وحده مسكناً بأكمله، وليس شفط دخان.",
    "من دون مدخل هواء للتعويض يصبح الحجم تحت ضغط منخفض. تنظر AEROVENTIS إلى الاثنين معاً، من الدار البيضاء إلى مراكش، بما في ذلك المحمدية وبوسكورة وتماريس وزناتة.",
  ],
  servicesIntro: "ثلاث حالات متكررة. المبنى يقول أيها مطروح فعلاً.",
  services: [
    {
      title: "المطابخ",
      body: "شفاط أو شفط مطبخ، مع مصرف وتعويض، لا محرك فقط.",
    },
    {
      title: "الحمامات",
      body: "غرف رطبة، حيث يحد الشفط من التكاثف إذا استطاع الهواء أن يدخل من موضع آخر.",
    },
    {
      title: "المحلات التقنية",
      body: "مصرف هواء محمّل، بعيداً عن مآخذ الهواء الجديد وعن الفتحات.",
    },
  ],
  comparisonIntro: "ما يمنع الخلط بين ثلاث شبكات.",
  points: [
    {
      title: "الشفط",
      body: "هواء فاسد يومي: مطبخ أو حمّام أو محل. التدفق والمصرف يُريان في المكان.",
    },
    {
      title: "التهوية",
      body: "هواء جديد لمجموع الحجم. صفحة مستقلة، وغالباً مكمّلة.",
    },
    {
      title: "شفط الدخان",
      body: "دخان عند الحريق. شبكة أخرى وصفحة أخرى، لا استعمال راحة.",
    },
  ],
  image: slideCopy("ar", "", "الشبكات الهوائية والتركيب"),
  processIntro: "يُركَّب الشفط بعد رؤية المصرف والتعويض.",
  process: [
    "تحديد الغرفة والمصرف الممكن وموضع دخول هواء التعويض.",
    "اختيار التدفق والمسار من دون إعادة الهواء المسحوب عبر مأخذ هواء جديد.",
    "التركيب والتحقق من اتجاه الهواء ومن الضجيج في الغرفة.",
    "ترك المروحة والمصرف في المتناول للتنظيف.",
  ],
  faqs: [
    {
      question: "هل الشفط والتهوية الشيء نفسه؟",
      answer:
        "لا. الشفط يخرج الهواء الفاسد من غرفة. التهوية تدخل الهواء الجديد إلى المجموع. المطبخ يحتاج غالباً إلى الاثنين.",
    },
    {
      question: "هل هذا شفط دخان؟",
      answer:
        "لا. شفط الدخان يخص دخان الحريق في الممرات أو موقف أو بيت درج. شفاط المطبخ لا يؤدي هذا الدور.",
    },
    {
      question: "لماذا الحديث عن التعويض؟",
      answer:
        "يجب تعويض الهواء المسحوب. وإلا تصفق الأبواب وينخفض التدفق وتختل الأجهزة الأخرى.",
    },
    {
      question: "في أي قطاعات؟",
      answer:
        "الدار البيضاء والرباط ومراكش والمحمدية وبوسكورة وتماريس وزناتة. الساحل يضيف الرطوبة. مراكش تضيف الغبار على المصارف.",
    },
    {
      question: "كيف أطلب زيارة؟",
      answer:
        "اذكروا المدينة والغرفة المعنية في صفحة الاتصال: مطبخ أو حمّام أو محل تقني.",
    },
  ],
  links: [
    link("/ventilation", "التهوية وجودة الهواء"),
    link("/traitement-air", "معالجة الهواء"),
    link("/hammam-beldi", "حمام بلدي"),
    link("/desenfumage", "شفط الدخان"),
    ...cityHubLinks("ar", "ventilation"),
    link("/contact", "اتصل بنا"),
  ],
  breadcrumbs: [homeAr, servicesAr, { name: "شفط الهواء" }],
};

const desenfumageHubEn: LandingTranslation = {
  title: pageTitle("desenfumage:en", "Smoke control"),
  description: metaDescription(
    "desenfumage:en",
    "Smoke control for corridors, car parks and stairwells: a safety network, distinct from ventilation.",
    ["It is not used for everyday comfort."]
  ),
  serviceType: "Smoke control",
  h1: "Smoke control",
  lead: [
    "Smoke control is meant for smoke in a fire, in a corridor, a car park or a stairwell. It is neither comfort ventilation nor kitchen extraction.",
    "The network is defined with the building: volumes, openings, emergency access and fan positions. AEROVENTIS studies it on the Casablanca coast, in Rabat and in Marrakech, without mixing it with air renewal.",
  ],
  servicesIntro: "Three works come up. Each one is surveyed on the drawings and on site.",
  services: [
    {
      title: "Corridors",
      body: "Corridors and halls where smoke must be extractable without serving as everyday ventilation.",
    },
    {
      title: "Car parks",
      body: "Closed volumes, with a sweep and exhausts that do not take back the fresh air of the homes.",
    },
    {
      title: "Stairwells",
      body: "Protection of the escape route, distinct from a simple bathroom extractor.",
    },
  ],
  comparisonIntro: "What smoke control is not.",
  points: [
    {
      title: "Not comfort",
      body: "It is not there to cool an office or to dry a bathroom.",
    },
    {
      title: "Not a hood",
      body: "Kitchen extraction has its own page. It does not clear smoke from a car park.",
    },
    {
      title: "Access",
      body: "Fans, hatches and controls must stay reachable for tests and later checks.",
    },
  ],
  image: slideCopy("en", "quality, safety and compliance", ""),
  processIntro: "The study starts from the building, not from a single diagram.",
  process: [
    "Read the volumes concerned, the exits and the possible place for the fans.",
    "Keep this network distinct from comfort ventilation and from everyday extraction.",
    "Install, connect the controls and check the direction of the sweep.",
    "Plan the tests and the access for later checks, without taking down the finishes.",
  ],
  faqs: [
    {
      question: "Does smoke control replace ventilation?",
      answer:
        "No. Ventilation renews the air every day. Smoke control is meant for smoke. Both can exist. One is not sized in place of the other.",
    },
    {
      question: "Is kitchen extraction enough?",
      answer:
        "No. A hood or a bathroom extractor is not smoke control for a corridor, a car park or a stairwell.",
    },
    {
      question: "Which buildings are concerned?",
      answer:
        "More often buildings and premises that have shared corridors, a car park or a stairwell. An isolated villa does not usually have the same subject.",
    },
    {
      question: "Which areas?",
      answer:
        "Casablanca, Mohammedia, Zenata, Rabat, Marrakech, and Bouskoura and Tamaris when the project includes these works. The service-area page lists them.",
    },
    {
      question: "How do I ask for a visit?",
      answer:
        "Describe the work — corridor, car park or stair — and the city on the contact page. The study is done on the drawings and on site.",
    },
  ],
  links: [
    link("/extraction", "Air extraction"),
    link("/ventilation", "Ventilation"),
    link("/traitement-air", "Air handling"),
    link("/climatisation", "Air conditioning"),
    link("/zone-intervention", "Service area"),
    link("/contact", "Contact"),
  ],
  breadcrumbs: [homeEn, servicesEn, { name: "Smoke control" }],
};

const desenfumageHubAr: LandingTranslation = {
  title: pageTitle("desenfumage:ar", "شفط الدخان"),
  description: metaDescription(
    "desenfumage:ar",
    "شفط دخان الممرات والمواقف وبيوت الدرج: شبكة سلامة مستقلة عن التهوية.",
    ["لا يُستعمل للراحة اليومية."]
  ),
  serviceType: "شفط الدخان",
  h1: "شفط الدخان",
  lead: [
    "يستهدف شفط الدخان الدخان عند الحريق، في ممر أو موقف أو بيت درج. ليس تهوية راحة ولا شفط مطبخ.",
    "تُحدد الشبكة مع المبنى: الأحجام والفتحات ووصول النجدة وموضع المراوح. تدرسها AEROVENTIS على ساحل الدار البيضاء وفي الرباط ومراكش، من دون خلطها بتجديد الهواء.",
  ],
  servicesIntro: "ثلاثة أعمال تتكرر. يُعاين كل منها على المخطط وفي المكان.",
  services: [
    {
      title: "الممرات",
      body: "ممرات وبهو حيث يجب أن يُسحب الدخان من دون أن تعمل الشبكة كتهوية يومية.",
    },
    {
      title: "المواقف",
      body: "أحجام مغلقة، مع كنس ومصارف لا تعيد الهواء الجديد للمساكن.",
    },
    {
      title: "بيوت الدرج",
      body: "حماية مسار الخروج، مستقلة عن شفاط حمّام بسيط.",
    },
  ],
  comparisonIntro: "ما ليس شفط الدخان.",
  points: [
    {
      title: "ليست الراحة",
      body: "ليست لتبريد مكتب ولا لتجفيف حمّام.",
    },
    {
      title: "ليست شفاطاً",
      body: "شفط المطبخ له صفحته. لا يشفط دخان موقف.",
    },
    {
      title: "الوصول",
      body: "يجب أن تبقى المراوح والفتحات وأجهزة التحكم في المتناول للتجارب والمتابعة.",
    },
  ],
  image: slideCopy("ar", "", "الجودة والسلامة والمطابقة"),
  processIntro: "تنطلق الدراسة من المبنى، لا من مخطط واحد.",
  process: [
    "قراءة الأحجام المعنية والمخارج والموضع الممكن للمراوح.",
    "تمييز هذه الشبكة عن تهوية الراحة وعن الشفط اليومي.",
    "التركيب وربط أجهزة التحكم والتحقق من اتجاه الكنس.",
    "التخطيط للتجارب وللوصول للمتابعة، من دون تفكيك التشطيبات.",
  ],
  faqs: [
    {
      question: "هل يحل شفط الدخان محل التهوية؟",
      answer:
        "لا. التهوية تجدّد الهواء يومياً. شفط الدخان معد للدخان. يمكن أن تجتمعا. لا تُحدَّد إحداهما مكان الأخرى.",
    },
    {
      question: "هل يكفي شفط المطبخ؟",
      answer:
        "لا. شفاط أو شفاط حمّام ليس شفط دخان لممر أو موقف أو بيت درج.",
    },
    {
      question: "أي مبانٍ معنية؟",
      answer:
        "غالباً المباني والمحلات التي لها ممرات مشتركة أو موقف أو بيت درج. الفيلا المنعزلة ليس لها عادة الموضوع نفسه.",
    },
    {
      question: "في أي قطاعات؟",
      answer:
        "الدار البيضاء والمحمدية وزناتة والرباط ومراكش، وكذلك بوسكورة وتماريس عندما يتضمن المشروع هذه الأعمال. صفحة منطقة التدخل تسردها.",
    },
    {
      question: "كيف أطلب زيارة؟",
      answer:
        "صفوا العمل — ممر أو موقف أو درج — والمدينة في صفحة الاتصال. تتم الدراسة على المخططات وفي المكان.",
    },
  ],
  links: [
    link("/extraction", "شفط الهواء"),
    link("/ventilation", "التهوية"),
    link("/traitement-air", "معالجة الهواء"),
    link("/climatisation", "التكييف"),
    link("/zone-intervention", "منطقة التدخل"),
    link("/contact", "اتصل بنا"),
  ],
  breadcrumbs: [homeAr, servicesAr, { name: "شفط الدخان" }],
};

const cassetteHubEn: LandingTranslation = {
  title: pageTitle("climatisation-cassette:en", "Cassette air conditioning"),
  description: metaDescription(
    "climatisation-cassette:en",
    "Cassette air conditioning: air from the ceiling of a shop, an office or a hall, after the visit.",
    ["The false ceiling and the condensate are checked on site."]
  ),
  serviceType: "Cassette air conditioning",
  h1: "Cassette air conditioning",
  lead: [
    "A cassette supplies air from the ceiling, usually in a false ceiling of a shop, an office or a hall. It does not suit a ceiling that cannot be lowered.",
    "AEROVENTIS keeps it only after the visit: available height, condensate route, place of the outdoor unit and access to the filter. Casablanca, Mohammedia, Bouskoura, Tamaris, Zenata, Rabat and Marrakech.",
  ],
  servicesIntro: "Three points decide whether a cassette has a place. The visit settles them.",
  services: [
    {
      title: "The ceiling",
      body: "A false ceiling must take the unit and a fascia that opens for the filter. Without that height, a wall split remains the starting point.",
    },
    {
      title: "Air distribution",
      body: "Air leaves the ceiling toward the room. Direction and obstacles (beams, partitions, a mezzanine) are seen on site, not on a drawing alone.",
    },
    {
      title: "Condensate",
      body: "Water produced in cooling must leave. The fall and the discharge point are drawn before drilling.",
    },
  ],
  comparisonIntro: "What sets the cassette apart from other indoor units.",
  points: [
    {
      title: "Cassette",
      body: "A ceiling unit, for a room that already has a false ceiling or can receive one.",
    },
    {
      title: "Wall split",
      body: "A wall unit, when the ceiling cannot come down. The air-conditioning page describes that case.",
    },
    {
      title: "Ducted",
      body: "A duct network for several rooms, when a technical corridor exists. That is not a cassette.",
    },
  ],
  image: slideCopy("en", "air supplied from a false ceiling", ""),
  processIntro: "The cassette is chosen after the ceiling has been seen, not before.",
  process: [
    "See the room, the ceiling height, access to the outdoor unit and the condensate route.",
    "Decide whether the cassette fits, or whether a split or a ducted system answers better.",
    "Install, commission and check the supply air and the water drain.",
    "Leave the fascia and the filter reachable for maintenance.",
  ],
  faqs: [
    {
      question: "Does a cassette suit a villa?",
      answer:
        "Sometimes, in a hall or a room with a false ceiling. In bedrooms, a split or a ducted system is often simpler. The visit says so.",
    },
    {
      question: "Is a false ceiling required?",
      answer:
        "Yes, to house the unit and open the fascia. Without that reserve, the cassette is not promised.",
    },
    {
      question: "Is this a VRF system?",
      answer:
        "No. A cassette can be connected to a simple outdoor unit or, in a building, to a VRF circuit. The circuit is chosen separately, on the VRF air-conditioning page.",
    },
    {
      question: "How is the filter maintained?",
      answer:
        "Through the fascia, if it opens. Access is part of the study. A closed ceiling without a hatch is not kept.",
    },
    {
      question: "Which areas?",
      answer:
        "Casablanca, Mohammedia, Bouskoura, Tamaris, Zenata, Rabat and Marrakech. The quote follows the visit of the room.",
    },
    {
      question: "How do I ask for a visit?",
      answer:
        "Give the city and the type of room on the contact page, or write on WhatsApp. A technician then arranges a visit.",
    },
  ],
  links: [
    link("/climatisation", "Air conditioning"),
    link("/climatisation-vrf", "VRF air conditioning"),
    link("/climatisation-gainable", "Ducted air conditioning"),
    link("/froid-commercial", "Commercial refrigeration"),
    link("/nos-services", "Our services"),
    link("/contact", "Contact"),
  ],
  breadcrumbs: [homeEn, servicesEn, { name: "Cassette air conditioning" }],
};

const cassetteHubAr: LandingTranslation = {
  title: pageTitle("climatisation-cassette:ar", "تكييف كاسيت"),
  description: metaDescription(
    "climatisation-cassette:ar",
    "تكييف كاسيت: توزيع من سقف محل أو متجر أو مكتب، بعد الزيارة.",
    ["يُتحقق من السقف المستعار ومن التكاثف في المكان."]
  ),
  serviceType: "تكييف كاسيت",
  h1: "تكييف كاسيت",
  lead: [
    "يوزّع الكاسيت الهواء من السقف، عادة داخل سقف مستعار لمتجر أو مكتب أو بهو. لا يناسب سقفاً لا يمكن خفضه.",
    "لا تعتمده AEROVENTIS إلا بعد الزيارة: الارتفاع المتاح ومسار التكاثف وموضع الوحدة الخارجية والوصول إلى الفلتر. الدار البيضاء والمحمدية وبوسكورة وتماريس وزناتة والرباط ومراكش.",
  ],
  servicesIntro: "ثلاث نقاط تقرر إن كان للكاسيت موضع. الزيارة تحسمها.",
  services: [
    {
      title: "السقف",
      body: "يجب أن يستقبل السقف المستعار الوحدة وواجهة تُفتح للفلتر. من دون هذا الارتفاع يبقى السبليت الجداري نقطة البداية.",
    },
    {
      title: "التوزيع",
      body: "ينطلق الهواء من السقف نحو الغرفة. الاتجاه والعوائق (جسور أو فواصل أو طابق نصفي) تُرى في المكان، لا على مخطط وحده.",
    },
    {
      title: "التكاثف",
      body: "يجب أن يخرج الماء الناتج في التبريد. يُرسم الميل ونقطة الصرف قبل الثقب.",
    },
  ],
  comparisonIntro: "ما يميّز الكاسيت عن الوحدات الداخلية الأخرى.",
  points: [
    {
      title: "الكاسيت",
      body: "وحدة في السقف، لمحل له سقف مستعار أو يمكن أن يستقبله.",
    },
    {
      title: "سبليت جداري",
      body: "وحدة على الجدار، عندما لا ينزل السقف. صفحة التكييف تصف هذه الحالة.",
    },
    {
      title: "القنوات",
      body: "شبكة قنوات لعدة غرف، عندما يوجد ممر تقني. هذا ليس كاسيت.",
    },
  ],
  image: slideCopy("ar", "", "توزيع الهواء من سقف مستعار"),
  processIntro: "يُختار الكاسيت بعد رؤية السقف، لا قبلها.",
  process: [
    "رؤية المحل وارتفاع السقف والوصول إلى الوحدة الخارجية ومسار التكاثف.",
    "تقرير إن كان الكاسيت يثبت، أو إن كان سبليت أو نظام قنوات يجيب أفضل.",
    "التركيب والتشغيل والتحقق من الدفع ومن تصريف الماء.",
    "ترك الواجهة والفلتر في المتناول للصيانة.",
  ],
  faqs: [
    {
      question: "هل يناسب الكاسيت فيلا؟",
      answer:
        "أحياناً، في بهو أو غرفة لها سقف مستعار. في غرف النوم يكون السبليت أو القنوات غالباً أبسط. الزيارة تقول ذلك.",
    },
    {
      question: "هل يلزم سقف مستعار؟",
      answer:
        "نعم لإيواء الوحدة وفتح الواجهة. من دون هذا الاحتياطي لا يُوعد بالكاسيت.",
    },
    {
      question: "هل هذا نظام VRF؟",
      answer:
        "لا. يمكن ربط الكاسيت بوحدة خارجية بسيطة أو، في مبنى، بدائرة VRF. تُختار الدائرة على حدة، في صفحة تكييف VRF.",
    },
    {
      question: "كيف يُصان الفلتر؟",
      answer:
        "من الواجهة، إذا كانت تُفتح. الوصول جزء من الدراسة. سقف مغلق من دون فتحة لا يُعتمد.",
    },
    {
      question: "في أي قطاعات؟",
      answer:
        "الدار البيضاء والمحمدية وبوسكورة وتماريس وزناتة والرباط ومراكش. عرض السعر يتبع زيارة المحل.",
    },
    {
      question: "كيف أطلب زيارة؟",
      answer:
        "اذكروا المدينة ونوع المحل في صفحة الاتصال، أو اكتبوا على واتساب. يتفق تقني بعد ذلك على مرور.",
    },
  ],
  links: [
    link("/climatisation", "التكييف"),
    link("/climatisation-vrf", "تكييف VRF"),
    link("/climatisation-gainable", "التكييف بالقنوات"),
    link("/froid-commercial", "التبريد التجاري"),
    link("/nos-services", "خدماتنا"),
    link("/contact", "اتصل بنا"),
  ],
  breadcrumbs: [homeAr, servicesAr, { name: "تكييف كاسيت" }],
};

const froidHubEn: LandingTranslation = {
  title: pageTitle("froid-commercial:en", "Commercial refrigeration"),
  description: metaDescription(
    "froid-commercial:en",
    "Commercial refrigeration studied for the professional room. This is not comfort cooling for an office or a villa.",
    ["The unit and the access are seen on site."]
  ),
  serviceType: "Commercial refrigeration",
  h1: "Commercial refrigeration",
  lead: [
    "Commercial refrigeration keeps a professional room cold. It does not cool a living room, an office or a bedroom the way a split does.",
    "The unit, the outdoor group and the insulation are chosen after seeing the volume, the openings and the use. AEROVENTIS works in Casablanca, Mohammedia, Bouskoura, Tamaris, Zenata, Rabat and Marrakech.",
  ],
  servicesIntro: "Three questions come up before equipment is fixed. None is settled at a distance.",
  services: [
    {
      title: "The room",
      body: "Volume, insulation, doors and what the room must keep. Real use counts as much as the floor area.",
    },
    {
      title: "The outdoor unit",
      body: "An outdoor place or a plant room, with access for maintenance and a heat rejection that does not return into the room.",
    },
    {
      title: "Maintenance",
      body: "Filters, condensate and seals, where they can be reached. The frequency is set on the quote, after the visit.",
    },
  ],
  comparisonIntro: "What separates commercial refrigeration from comfort cooling.",
  points: [
    {
      title: "Commercial refrigeration",
      body: "A professional room whose storage temperature is the subject. The detail is set on site.",
    },
    {
      title: "Air conditioning",
      body: "Comfort in an occupied room: villa, office, shop open to the public. Another page, another need.",
    },
    {
      title: "Visit",
      body: "Without seeing the room, the insulation and the access to the outdoor unit, no machine is kept.",
    },
  ],
  image: slideCopy("en", "outdoor units and their placement", ""),
  processIntro: "Commercial refrigeration is sized in the room, not from a single model.",
  process: [
    "See the room, its use, its openings and the possible place for the outdoor unit.",
    "Choose the unit and the route from that survey. No price is shown here.",
    "Install, bring to temperature and check that the temperature held matches the use described.",
    "Leave the maintenance parts reachable.",
  ],
  faqs: [
    {
      question: "Is this office air conditioning?",
      answer:
        "No. Comfort cooling treats an occupied room. Commercial refrigeration treats a room whose subject is storage. Both can exist; they are not the same job.",
    },
    {
      question: "Can a price be given without a visit?",
      answer:
        "No. Volume, insulation, openings and access to the outdoor unit change the project. The quote follows the visit.",
    },
    {
      question: "Which rooms?",
      answer:
        "A professional room whose cold must be held. The exact type — store, laboratory, shop — is said on site, not in a fixed list.",
    },
    {
      question: "And maintenance?",
      answer:
        "It covers what is reachable: filters, condensate, outdoor unit. The rhythm is set on the quote. The maintenance contract describes planned visits.",
    },
    {
      question: "Which areas?",
      answer:
        "Casablanca, Mohammedia, Bouskoura, Tamaris, Zenata, Rabat and Marrakech.",
    },
    {
      question: "How do I ask for a visit?",
      answer:
        "Give the city and the room on the contact page, or write on WhatsApp. A technician then arranges a visit.",
    },
  ],
  links: [
    link("/climatisation", "Air conditioning"),
    link("/climatisation-cassette", "Cassette air conditioning"),
    link("/ventilation", "Ventilation"),
    link("/contrat-entretien", "Maintenance contract"),
    link("/nos-services", "Our services"),
    link("/contact", "Contact"),
  ],
  breadcrumbs: [homeEn, servicesEn, { name: "Commercial refrigeration" }],
};

const froidHubAr: LandingTranslation = {
  title: pageTitle("froid-commercial:ar", "التبريد التجاري"),
  description: metaDescription(
    "froid-commercial:ar",
    "تبريد تجاري يُدرس حسب المحل المهني. ليس تكييف راحة لمكتب أو فيلا.",
    ["تُرى الوحدة والوصول في المكان."]
  ),
  serviceType: "التبريد التجاري",
  h1: "التبريد التجاري",
  lead: [
    "يحافظ التبريد التجاري على البرودة في محل مهني. لا يكيّف غرفة جلوس أو مكتباً أو غرفة نوم كما يفعل السبليت.",
    "يُختار الجهاز والمجموعة والعزل بعد رؤية الحجم والفتحات والاستعمال. تعمل AEROVENTIS في الدار البيضاء والمحمدية وبوسكورة وتماريس وزناتة والرباط ومراكش.",
  ],
  servicesIntro: "ثلاثة أسئلة تتكرر قبل تثبيت جهاز. لا يُحسم أي منها عن بعد.",
  services: [
    {
      title: "المحل",
      body: "الحجم والعزل والأبواب وما يجب أن يحفظه المحل. الاستعمال الحقيقي يهم بقدر المساحة.",
    },
    {
      title: "المجموعة",
      body: "موضع خارجي أو محل تقني، مع وصول للصيانة وطرد حرارة لا يعود إلى المحل.",
    },
    {
      title: "الصيانة",
      body: "فلاتر وتكاثف وحشوات، حيث يمكن بلوغها. يُحدد التواتر في عرض السعر، بعد الزيارة.",
    },
  ],
  comparisonIntro: "ما يفصل التبريد التجاري عن تكييف الراحة.",
  points: [
    {
      title: "التبريد التجاري",
      body: "محل مهني موضوعه حرارة الحفظ. يُحدد التفصيل في المكان.",
    },
    {
      title: "التكييف",
      body: "راحة غرفة مشغولة: فيلا أو مكتب أو متجر مفتوح للجمهور. صفحة أخرى وحاجة أخرى.",
    },
    {
      title: "الزيارة",
      body: "من دون رؤية المحل والعزل ووصول المجموعة، لا يُعتمد أي جهاز.",
    },
  ],
  image: slideCopy("ar", "", "المجموعات الخارجية ومواضعها"),
  processIntro: "يُحدَّد التبريد التجاري داخل المحل، لا من طراز واحد.",
  process: [
    "رؤية المحل واستعماله وفتحاته والموضع الممكن للمجموعة.",
    "اختيار الجهاز والمسار من هذه المعاينة. لا يُعرض أي سعر هنا.",
    "التركيب والوصول إلى البرودة والتحقق من أن الحرارة المحفوظة تطابق الاستعمال الموصوف.",
    "ترك أعضاء الصيانة في المتناول.",
  ],
  faqs: [
    {
      question: "هل هذا تكييف مكتب؟",
      answer:
        "لا. تكييف الراحة يعالج غرفة مشغولة. التبريد التجاري يعالج محلاً موضوعه الحفظ. يمكن أن يجتمعا، ولا يختلطان.",
    },
    {
      question: "هل يمكن التسعير من دون زيارة؟",
      answer:
        "لا. الحجم والعزل والفتحات ووصول المجموعة تغيّر المشروع. عرض السعر يتبع الزيارة.",
    },
    {
      question: "أي محلات؟",
      answer:
        "محل مهني يجب حفظ برودته. النوع الدقيق — مخزن أو مختبر أو متجر — يُقال في المكان، لا في قائمة ثابتة.",
    },
    {
      question: "والصيانة؟",
      answer:
        "تشمل ما هو في المتناول: فلاتر وتكاثف ومجموعة. يُحدد الإيقاع في عرض السعر. عقد الصيانة يصف الزيارات المخططة.",
    },
    {
      question: "في أي قطاعات؟",
      answer:
        "الدار البيضاء والمحمدية وبوسكورة وتماريس وزناتة والرباط ومراكش.",
    },
    {
      question: "كيف أطلب زيارة؟",
      answer:
        "اذكروا المدينة والمحل في صفحة الاتصال، أو اكتبوا على واتساب. يتفق تقني بعد ذلك على مرور.",
    },
  ],
  links: [
    link("/climatisation", "التكييف"),
    link("/climatisation-cassette", "تكييف كاسيت"),
    link("/ventilation", "التهوية"),
    link("/contrat-entretien", "عقد الصيانة"),
    link("/nos-services", "خدماتنا"),
    link("/contact", "اتصل بنا"),
  ],
  breadcrumbs: [homeAr, servicesAr, { name: "التبريد التجاري" }],
};

function pair(en: LandingTranslation, ar: LandingTranslation) {
  return { en, ar };
}

export const extraPageTranslations: Record<string, { en: LandingTranslation; ar: LandingTranslation }> = {
  ventilation: pair(ventilationHubEn, ventilationHubAr),
  plomberie: pair(plomberieHubEn, plomberieHubAr),
  extraction: pair(extractionHubEn, extractionHubAr),
  desenfumage: pair(desenfumageHubEn, desenfumageHubAr),
  "climatisation-cassette": pair(cassetteHubEn, cassetteHubAr),
  "froid-commercial": pair(froidHubEn, froidHubAr),
  ...Object.fromEntries(
    NEW_CLIM_CITIES.map((id) => [`climatisation-${id}`, pair(climCity("en", id), climCity("ar", id))])
  ),
  ...Object.fromEntries(
    CITY_IDS.map((id) => [`ventilation-${id}`, pair(ventilationCity("en", id), ventilationCity("ar", id))])
  ),
  ...Object.fromEntries(
    PLUMB_CITIES.map((id) => [`plomberie-${id}`, pair(plomberieCity("en", id), plomberieCity("ar", id))])
  ),
};
