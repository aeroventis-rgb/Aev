import type { Crumb, LandingLink, LandingTranslation } from "@/lib/landings/types";

function link(path: `/${string}`, label: string): LandingLink {
  return { href: path, label };
}

const homeEn: Crumb = { name: "Home", pathname: "/" };
const homeAr: Crumb = { name: "الرئيسية", pathname: "/" };
const servicesEn: Crumb = { name: "Our services", pathname: "/nos-services" };
const servicesAr: Crumb = { name: "خدماتنا", pathname: "/nos-services" };
const climEn: Crumb = { name: "Air conditioning", pathname: "/climatisation" };
const climAr: Crumb = { name: "التكييف", pathname: "/climatisation" };
const plumbEn: Crumb = { name: "Plumbing", pathname: "/plomberie" };
const plumbAr: Crumb = { name: "السباكة", pathname: "/plomberie" };

const sharedEn: readonly LandingLink[] = [
  link("/extraction", "Air extraction"),
  link("/traitement-air", "Air handling"),
  link("/pompe-a-chaleur-air-eau", "Air-to-water heat pump"),
  link("/chauffage-au-sol", "Underfloor heating"),
  link("/hammam-beldi", "Beldi hammam"),
  link("/climatisation", "Air conditioning"),
  link("/plomberie", "Plumbing"),
  link("/zone-intervention", "Service area"),
  link("/contact", "Contact"),
];

const sharedAr: readonly LandingLink[] = [
  link("/extraction", "شفط الهواء"),
  link("/traitement-air", "معالجة الهواء"),
  link("/pompe-a-chaleur-air-eau", "مضخة حرارية هواء-ماء"),
  link("/chauffage-au-sol", "تدفئة أرضية"),
  link("/hammam-beldi", "حمام بلدي"),
  link("/climatisation", "التكييف"),
  link("/plomberie", "السباكة"),
  link("/zone-intervention", "منطقة التدخل"),
  link("/contact", "اتصل بنا"),
];

function pair(en: LandingTranslation, ar: LandingTranslation) {
  return { en, ar };
}

export const citySeoTranslations: Record<string, { en: LandingTranslation; ar: LandingTranslation }> = {
  "climatisation-casablanca": pair(
    {
      title: "Casablanca AC: split and VRF",
      description:
        "Air conditioning in Casablanca: split, ducted and VRF for Anfa, Californie, Ain Diab, Bouskoura, Tamaris and Mohammedia. Visit, upkeep and repair.",
      serviceType: "Air conditioning",
      h1: "Air conditioning in Casablanca",
      headings: {
        services: "Split, ducted, VRF, heat pump, upkeep",
        comparison: "Villas, buildings and new builds",
        process: "Visit, study, quote, fitting and follow-up",
        faq: "Questions on air conditioning in Casablanca",
      },
      lead: [
        "Air conditioning in Casablanca has to cool and dehumidify. Toward Ain Diab and the corniche, salt settles on the outdoor unit. Anfa and Californie add the building rules. Bouskoura loads filters with dust. Tamaris takes the sea wind; Mohammedia mixes homes and premises toward Rabat.",
        "The starting point is not a capacity per square metre. Split, ducted and VRF do not fit the same ceiling. An air-to-water heat pump heats a water circuit: it does not blow air in place of the living room.",
      ],
      servicesIntro:
        "Five requests come up. The survey says which ones concern the home, from the corniche to Bouskoura, Tamaris and Mohammedia.",
      services: [
        {
          title: "Split and multi-split",
          body: "In an apartment in Anfa or Californie, the ceiling is often too low for ducts. One or more wall units treat the living room and bedrooms, if the outdoor unit is accepted on a walkway, a roof or in a plant room. Condensate is traced before drilling.",
        },
        {
          title: "Ducted",
          body: "Villas in Bouskoura, and some houses in Anfa, have a ceiling void or can reserve one on a new build. Ducted air conditioning hides the unit and spreads air through ducts. In Californie, many slabs do not leave that height. The Casablanca ducted page details grilles and hatches.",
        },
        {
          title: "VRF",
          body: "Several indoor units share a variable-flow circuit, to limit outdoor units on the facade. That concerns a small building or an office floor, not a single bedroom. In Anfa, the point is to reduce what is seen outside.",
        },
        {
          title: "Heat pump",
          body: "An air-to-water heat pump feeds a floor, radiators or a tank. It mainly interests new villas in Bouskoura, where the floor can still take a circuit. It is chosen with the plumbing and the underfloor heating. It is not a reversible split.",
        },
        {
          title: "Maintenance and repair",
          body: "A repair starts from the symptom: no more cooling, a leak, an outdoor unit that has stopped, and from real access. Filter and condensate upkeep is on the Casablanca air-conditioning maintenance page.",
        },
      ],
      comparisonIntro:
        "An apartment, a villa already lived in and a new site do not open the same access, nor the same moment to run the networks.",
      points: [
        {
          title: "Villas",
          body: "In Bouskoura, the garden often keeps the outdoor unit away from bedrooms. In Tamaris, wind and salt arrive head-on. In Anfa the plot is tighter: noise toward neighbours counts.",
        },
        {
          title: "Buildings",
          body: "Californie and Anfa add the rules and the facade. In Mohammedia, homes and premises follow one another under humid sea air. The outdoor unit and the condensate are confirmed before drilling.",
        },
        {
          title: "New builds",
          body: "While partitions are open, ducts, condensate and power supplies are reserved with the site. Coming back after plaster for a ducted system opens work that is already closed.",
        },
      ],
      image: {
        alt: "Air-to-water heat pump set on a roof, with insulated pipes in the foreground.",
        caption: "",
      },
      processIntro:
        "The order stays the same: visit, study, quote, installation, commissioning, maintenance. The facade and the condensate open the visit.",
      process: [
        "See the floor, the building manager if there is one, the condensate and the exposure: Ain Diab, Anfa, Californie, Bouskoura, Tamaris or Mohammedia.",
        "Choose split, ducted, VRF or a heat pump, then write the quote from the survey: rooms treated, places, and what stays outside the lot.",
        "Install the pipework, shelter the outdoor unit if the air is salty, connect the condensate and commission while checking the supply air.",
        "Leave filters, hatches and the outdoor unit reachable. Washing before summer is described on the Casablanca maintenance page.",
      ],
      faqs: [
        {
          question: "Split, ducted or VRF in Casablanca?",
          answer:
            "A split equips an apartment without a ceiling void, common in Californie. Ducted air conditioning suits a villa in Bouskoura or a house in Anfa when the false ceiling exists. VRF limits the outdoor units of a small building. The ducted page develops the height.",
        },
        {
          question: "Does a heat pump replace a split?",
          answer:
            "No. The heat pump heats water for a floor, radiators or a tank. Split, ducted and VRF treat the air in the rooms. A new villa can have both. The air-to-water heat pump page describes the water circuit.",
        },
        {
          question: "What does the air of Ain Diab change?",
          answer:
            "Salt and humidity attack the coil and fill the trays. Tamaris raises the same shelter question. Bouskoura dirties the filters instead.",
        },
        {
          question: "How does a repair work?",
          answer:
            "It starts from the symptom and the access: no cooling, an overflowing tray, an outdoor unit that has stopped. That is not filter washing. The building manager must be able to let the unit be reached.",
        },
        {
          question: "Is an installation price shown?",
          answer:
            "No. The amount depends on the floor, the pipework and the system kept. A figure without a visit does not describe the job. The quote follows the study.",
        },
        {
          question: "How do I reach AEROVENTIS on WhatsApp?",
          answer:
            "The WhatsApp button on this page opens the conversation at 06 60 98 96 98. Give the district, the type of home, and whether it is an installation, maintenance or a repair.",
        },
      ],
      links: [
        link("/climatisation", "Air-conditioning installation"),
        link("/climatisation-gainable-casablanca", "Ducted AC in Casablanca"),
        link("/entretien-climatisation-casablanca", "AC maintenance in Casablanca"),
        link("/climatisation-bouskoura", "Air conditioning in Bouskoura"),
        link("/climatisation-tamaris", "Air conditioning in Tamaris"),
        link("/climatisation-mohammedia", "Air conditioning in Mohammedia"),
        link("/climatisation-rabat", "Air conditioning in Rabat"),
        link("/climatisation-marrakech", "Air conditioning in Marrakech"),
        link("/plomberie-casablanca", "Plumber in Casablanca"),
        ...sharedEn,
      ],
      breadcrumbs: [homeEn, servicesEn, climEn, { name: "Air conditioning in Casablanca" }],
      sections: [
        {
          heading: "Districts and nearby areas",
          items: [
            {
              title: "Anfa and Californie",
              body: "Tight buildings and houses. The building rules and the ceiling height decide between a split and a ducted system.",
            },
            {
              title: "Ain Diab",
              body: "Salt from the corniche settles on the outdoor unit. Shelter and washing are part of the siting.",
            },
            {
              title: "Bouskoura",
              body: "Drier villas to the southwest. Garden or building-site dust clogs the filters.",
            },
            {
              title: "Tamaris",
              body: "Villas toward Dar Bouazza, facing wind and sea air. The outdoor unit must stay reachable for washing.",
            },
            {
              title: "Mohammedia",
              body: "Homes and premises on the coast toward Rabat. Humid air fills the condensate trays.",
            },
          ],
          links: [
            link("/climatisation-bouskoura", "Air conditioning in Bouskoura"),
            link("/climatisation-tamaris", "Air conditioning in Tamaris"),
            link("/climatisation-mohammedia", "Air conditioning in Mohammedia"),
          ],
        },
        {
          heading: "Why AEROVENTIS",
          paragraphs: [
            "AEROVENTIS has been working since 2017. The visit, the study and the quote come before the installation.",
          ],
        },
      ],
    },
    {
      title: "تكييف الدار البيضاء: سبليت وVRF",
      description:
        "تكييف في الدار البيضاء: سبليت وقنوات وVRF لأنفا وكاليفورنيا وعين الذئاب وبوسكورة وتماريس والمحمدية. زيارة وصيانة وإصلاح بعد المعاينة في الموقع.",
      serviceType: "التكييف",
      h1: "التكييف في الدار البيضاء",
      headings: {
        services: "سبليت وقنوات وVRF ومضخة وصيانة",
        comparison: "فيلات وعمارات وبناء جديد",
        process: "زيارة ودراسة وعرض سعر وتركيب ومتابعة",
        faq: "أسئلة حول التكييف في الدار البيضاء",
      },
      lead: [
        "يجب أن يبرّد التكييف في الدار البيضاء وأن يزيل الرطوبة. نحو عين الذئاب والكورنيش يستقر الملح على الوحدة الخارجية. تضيف أنفا وكاليفورنيا قواعد المبنى. تحمّل بوسكورة الفلاتر بالغبار. تستقبل تماريس ريح البحر، وتمزج المحمدية المساكن والمحلات نحو الرباط.",
        "لا يُنطلق من قدرة بالمتر المربع. السبليت والقنوات وVRF لا يدخلون السقف نفسه. المضخة الحرارية هواء-ماء تسخّن دائرة ماء: لا تدفع الهواء مكان غرفة الجلوس.",
      ],
      servicesIntro:
        "خمسة طلبات تتكرر. المعاينة تقول أيها يخص المسكن، من الكورنيش إلى بوسكورة وتماريس والمحمدية.",
      services: [
        {
          title: "سبليت ومتعدد السبليت",
          body: "في شقة بأنفا أو كاليفورنيا يكون السقف غالباً أخفض من أن يستقبل قنوات. تعالج وحدة جدارية أو أكثر غرفة الجلوس وغرف النوم، إذا قُبلت الوحدة الخارجية في ممر أو سطح أو محل تقني. يُرسم مسار التكاثف قبل الثقب.",
        },
        {
          title: "القنوات",
          body: "فيلات بوسكورة وبعض منازل أنفا لها فراغ فوق السقف أو يمكن حجزه في البناء الجديد. يخفي النظام بالقنوات الوحدة ويوزع الهواء عبر قنوات. في كاليفورنيا لا تترك كثير من البلاطات هذا الارتفاع. تفصّل صفحة القنوات في الدار البيضاء الفتحات والمصائد.",
        },
        {
          title: "VRF",
          body: "تشترك عدة وحدات داخلية في دائرة بتدفق متغير، للحد من الوحدات على الواجهة. يخص ذلك عمارة صغيرة أو طابق مكاتب، لا غرفة نوم وحدها. في أنفا الفائدة هي تقليل ما يظهر في الخارج.",
        },
        {
          title: "المضخة الحرارية",
          body: "تغذي المضخة هواء-ماء أرضية أو مشعات أو خزاناً. تهم أساساً فيلات بوسكورة الجديدة، حيث ما زال الأرض يستطيع استقبال دائرة. تُختار مع السباكة والتدفئة الأرضية. ليست سبليت عاكساً.",
        },
        {
          title: "الصيانة والإصلاح",
          body: "ينطلق الإصلاح من العرض: لا تبريد، أو تسرب، أو وحدة متوقفة، ومن الوصول الحقيقي. صيانة الفلاتر والتكاثف في صفحة صيانة التكييف بالدار البيضاء.",
        },
      ],
      comparisonIntro:
        "شقة وفيلا مسكونة وورش جديد لا تفتح الوصول نفسه، ولا اللحظة نفسها لتمرير الشبكات.",
      points: [
        {
          title: "الفيلات",
          body: "في بوسكورة تُبعد الحديقة غالباً الوحدة عن غرف النوم. في تماريس تصل الريح والملح مباشرة. في أنفا القطعة أضيق: يهم الضجيج نحو الجوار.",
        },
        {
          title: "العمارات",
          body: "تضيف كاليفورنيا وأنفا النظام والواجهة. في المحمدية يتتابع السكن والمحلات تحت هواء بحري رطب. تُؤكد الوحدة والتكاثف قبل الثقب.",
        },
        {
          title: "البناء الجديد",
          body: "ما دامت الفواصل مفتوحة تُحجز القنوات والتكاثف والتغذية مع الورشة. العودة بعد الجبس لنظام قنوات تفتح أعمالاً أُغلقت.",
        },
      ],
      image: {
        alt: "مضخة حرارية هواء-ماء مثبتة على سطح، مع أنابيب معزولة في المقدمة.",
        caption: "",
      },
      processIntro:
        "الترتيب ثابت: زيارة ودراسة وعرض سعر وتركيب وتشغيل وصيانة. الواجهة والتكاثف يفتتحان الزيارة.",
      process: [
        "رؤية الطابق واتحاد الملاك إن وُجد والتكاثف والتعرض: عين الذئاب أو أنفا أو كاليفورنيا أو بوسكورة أو تماريس أو المحمدية.",
        "اختيار سبليت أو قنوات أو VRF أو مضخة، ثم كتابة عرض السعر من المعاينة: الغرف المعالجة والمواضع وما يبقى خارج الصفقة.",
        "تركيب الوصلات وحماية الوحدة إذا كان الهواء مالحاً وربط التكاثف ثم التشغيل مع مراقبة هواء الدفع.",
        "ترك الفلاتر والفتحات والوحدة في المتناول. الغسل قبل الصيف موصوف في صفحة صيانة الدار البيضاء.",
      ],
      faqs: [
        {
          question: "سبليت أم قنوات أم VRF في الدار البيضاء؟",
          answer:
            "يجهّز السبليت شقة بلا فراغ فوق السقف، وهو شائع في كاليفورنيا. تستهدف القنوات فيلا في بوسكورة أو منزلاً في أنفا عندما يوجد السقف المستعار. يحد VRF من وحدات عمارة صغيرة. تطوّر صفحة القنوات موضوع الارتفاع.",
        },
        {
          question: "هل تحل المضخة الحرارية محل السبليت؟",
          answer:
            "لا. تسخّن المضخة الماء لأرضية أو مشعات أو خزان. يعالج السبليت والقنوات وVRF هواء الغرف. يمكن أن تجتمع في فيلا جديدة. تصف صفحة المضخة هواء-ماء دائرة الماء.",
        },
        {
          question: "ماذا يغيّر هواء عين الذئاب؟",
          answer:
            "يهاجم الملح والرطوبة الملف ويملآن الأحواض. تطرح تماريس سؤال الحماية نفسه. توسّخ بوسكورة الفلاتر بدل ذلك.",
        },
        {
          question: "كيف يتم الإصلاح؟",
          answer:
            "يُنطلق من العرض ومن الوصول: غياب التبريد، أو حوض يفيض، أو وحدة متوقفة. هذا ليس غسل الفلاتر. يجب أن يسمح اتحاد الملاك ببلوغ الوحدة.",
        },
        {
          question: "هل يُعرض سعر التركيب؟",
          answer:
            "لا. يتوقف المبلغ على الطابق والوصلات والنظام المعتمد. رقم من دون زيارة لا يصف الورشة. عرض السعر يتبع الدراسة.",
        },
        {
          question: "كيف أصل إلى AEROVENTIS على واتساب؟",
          answer:
            "زر واتساب في هذه الصفحة يفتح المحادثة على 06 60 98 96 98. اذكروا الحي ونوع المسكن، وهل الطلب تركيب أو صيانة أو إصلاح.",
        },
      ],
      links: [
        link("/climatisation", "تركيب أجهزة التكييف"),
        link("/climatisation-gainable-casablanca", "النظام بالقنوات في الدار البيضاء"),
        link("/entretien-climatisation-casablanca", "صيانة التكييف في الدار البيضاء"),
        link("/climatisation-bouskoura", "التكييف في بوسكورة"),
        link("/climatisation-tamaris", "التكييف في تماريس"),
        link("/climatisation-mohammedia", "التكييف في المحمدية"),
        link("/climatisation-rabat", "التكييف في الرباط"),
        link("/climatisation-marrakech", "التكييف في مراكش"),
        link("/plomberie-casablanca", "سباك في الدار البيضاء"),
        ...sharedAr,
      ],
      breadcrumbs: [homeAr, servicesAr, climAr, { name: "التكييف في الدار البيضاء" }],
      sections: [
        {
          heading: "الأحياء والمناطق المجاورة",
          items: [
            {
              title: "أنفا وكاليفورنيا",
              body: "عمارات ومنازل متلاصقة. نظام العمارة وارتفاع السقف يحسمان بين السبليت والقنوات.",
            },
            {
              title: "عين الذئاب",
              body: "ملح الكورنيش يترسب على الوحدة الخارجية. الحماية والغسل جزء من اختيار الموضع.",
            },
            {
              title: "بوسكورة",
              body: "فيلات أكثر جفافاً في الجنوب الغربي. غبار الحديقة أو الورشة يسد الفلاتر.",
            },
            {
              title: "تماريس",
              body: "فيلات جهة دار بوعزة، أمام الريح والهواء البحري. يجب أن تبقى الوحدة قابلة للغسل.",
            },
            {
              title: "المحمدية",
              body: "مساكن ومحلات على الساحل نحو الرباط. الهواء الرطب يملأ أحواض التكاثف.",
            },
          ],
          links: [
            link("/climatisation-bouskoura", "التكييف في بوسكورة"),
            link("/climatisation-tamaris", "التكييف في تماريس"),
            link("/climatisation-mohammedia", "التكييف في المحمدية"),
          ],
        },
        {
          heading: "لماذا AEROVENTIS",
          paragraphs: [
            "تعمل AEROVENTIS منذ 2017. الزيارة والدراسة وعرض السعر تسبق التركيب.",
          ],
        },
      ],
    }
  ),

  "climatisation-rabat": pair(
    {
      title: "Rabat AC: villas and winter",
      description:
        "Air conditioning in Rabat: split, ducted, VRF and heat pump for Souissi, Hay Riad and Agdal. Installation, upkeep and repair after a site visit.",
      serviceType: "Air conditioning",
      h1: "Air conditioning in Rabat",
      headings: {
        services: "Split, ducted, VRF and water heating",
        comparison: "Souissi, Hay Riad, Agdal",
        process: "From the visit to maintenance",
        faq: "Questions on air conditioning in Rabat",
      },
      lead: [
        "Air conditioning in Rabat is not a copy of Casablanca. Atlantic humidity is real, but winters are longer and wetter: in Souissi and Hay Riad the living room is also used in January. Agdal, denser and older, offers little facade and narrow stairs for bringing equipment up. The salt of Ain Diab is not the main subject there.",
        "A reversible unit can temper one room. It does not by itself size the heating of a poorly insulated villa. When the project is a floor or radiators, an air-to-water heat pump is looked at, not one more split. Fresh air for wet rooms is another network, described in the ventilation guide for a villa in Rabat.",
      ],
      servicesIntro:
        "The fabric of the city changes the unit and the access. A ducted system is not promised in Agdal because it is common in a villa in Souissi.",
      services: [
        {
          title: "Split and multi-split",
          body: "In Agdal, heights are tight and courtyards already crowded. A split or multi-split equips the living room and a bedroom without lowering a corridor. The outdoor unit must stay reachable for maintenance, often from a narrow terrace.",
        },
        {
          title: "Ducted",
          body: "In Souissi and Hay Riad, a corridor or an attic sometimes takes the unit and the ducts. On a recent estate, the false ceiling is planned with the plasterer, before paint. The duct principle is on the ducted air-conditioning page; the district itself is judged here.",
        },
        {
          title: "VRF",
          body: "A large villa in Souissi with several wings, or a floor that cannot multiply outdoor units on the terrace, can share a variable-flow circuit. Unnecessary for an Agdal apartment of one or two rooms: a split stays simpler to fit and to repair.",
        },
        {
          title: "Heat pump",
          body: "The humid winter gives a purpose to an air-to-water heat pump: it heats the water of a floor or of radiators, especially in new Hay Riad where the slab is still open. It does not cool the living room in place of a ducted system. The two subjects are visited together; they are not the same job.",
        },
        {
          title: "Maintenance and repair",
          body: "Sea humidity dirties an outdoor unit on a terrace and fills the trays, even far from spray. A repair in Rabat starts with the symptom and the stairs: access that a narrow stairwell forbids is not promised. Everyday filters stay with the occupant between visits.",
        },
      ],
      comparisonIntro:
        "Heating on winter evenings weighs in the choice as much as July heat. That is not the same trade-off as in Marrakech.",
      points: [
        {
          title: "Villas",
          body: "Souissi sometimes stretches several wings on one plot. Hay Riad lines recent houses where the outdoor unit can go to the back of the garden rather than in front of the living room. Noise toward the neighbouring bedroom is judged on site, plots often being close.",
        },
        {
          title: "Buildings",
          body: "Agdal concentrates apartments and small buildings. The rules and the space on the facade limit outdoor units. Bringing a unit up a narrow stair is part of the study, not a detail on fitting day.",
        },
        {
          title: "New builds",
          body: "In Hay Riad, reservations for ducts, condensate and, if kept, underfloor heating are decided while the site is open. A house already handed over is measured before a hidden network is discussed.",
        },
      ],
      image: {
        alt: "A heat pump being lifted onto a roof.",
        caption: "",
      },
      processIntro:
        "Visit, study, quote, installation, commissioning, then maintenance. In Rabat, the visit looks at the street, the neighbours and the rooms actually used in winter.",
      process: [
        "Survey Souissi, Hay Riad or Agdal: access, terrace, stairs, and rooms used when it rains.",
        "Decide whether reversibility is enough for the living room, or whether a heat pump and a floor make sense. The quote lists the system kept and what it does not cover.",
        "Install while limiting noise toward bedrooms, drain the condensate, then commission and check temperatures.",
        "Plan a check of filters and trays before summer. Coastal humidity blocks drains faster than dry air.",
      ],
      faqs: [
        {
          question: "Why talk about heating in Rabat?",
          answer:
            "Winter evenings are humid there, especially in villas in Souissi. A reversible unit tempers one room. An air-to-water heat pump feeds a water circuit when the home can take it. Neither is chosen without seeing the insulation.",
        },
        {
          question: "Can Agdal take a ducted system?",
          answer:
            "Rarely without heavy work. Heights are tight. A split or multi-split is generally more realistic. Hay Riad and Souissi more often leave a ceiling void, which still has to be measured.",
        },
        {
          question: "Does VRF serve a villa in Souissi?",
          answer:
            "Yes when several wings must share few outdoor units, so as not to line units along a wall seen from the street. For two rooms, a multi-split is enough and is repaired room by room.",
        },
        {
          question: "Does ocean salt concern Rabat?",
          answer:
            "Less than the Ain Diab corniche. Sea humidity still exists: an unwashed terrace unit gets dirty. Access for that washing is part of the placement choice.",
        },
        {
          question: "Is ventilation included?",
          answer:
            "No. Cooling and renewing the air are two networks. The ventilation and CMV guide for a villa in Rabat covers fresh air. Extraction from wet rooms has its own page.",
        },
        {
          question: "Where do I write for a visit in Rabat?",
          answer:
            "On the WhatsApp button of this page, at 06 60 98 96 98, or through the contact page. Specify Souissi, Hay Riad or Agdal, and whether the request is a fitting, maintenance or a repair.",
        },
      ],
      links: [
        link("/climatisation-casablanca", "Air conditioning in Casablanca"),
        link("/climatisation-marrakech", "Air conditioning in Marrakech"),
        link("/climatisation-gainable", "Ducted air conditioning"),
        link("/plomberie-rabat", "Plumber in Rabat"),
        link("/ventilation-rabat", "Ventilation in Rabat"),
        link("/blog/maitrisez-votre-climat", "Master your climate"),
        ...sharedEn,
      ],
      breadcrumbs: [homeEn, servicesEn, climEn, { name: "Air conditioning in Rabat" }],
    },
    {
      title: "تكييف الرباط: فيلات وشتاء",
      description:
        "تكييف في الرباط: سبليت وقنوات وVRF ومضخة حرارية للسويسي وحي الرياض وأكدال. تركيب وصيانة وإصلاح بعد زيارة المسكن ومعاينة الوصول والشتاء في المكان.",
      serviceType: "التكييف",
      h1: "التكييف في الرباط",
      headings: {
        services: "سبليت وقنوات وVRF وتسخين الماء",
        comparison: "السويسي وحي الرياض وأكدال",
        process: "من الزيارة إلى الصيانة",
        faq: "أسئلة حول التكييف في الرباط",
      },
      lead: [
        "تكييف الرباط لا ينسخ تكييف الدار البيضاء. رطوبة الأطلسي حقيقية، لكن الشتاء أطول وأكثر بللاً: في السويسي وحي الرياض تُستعمل غرفة الجلوس أيضاً في يناير. أكدال، الأكثف والأقدم، تقدّم واجهة قليلة وأدراجاً ضيقة لرفع المعدات. ملح عين الذئاب ليس الموضوع الرئيسي هناك.",
        "يمكن لجهاز عاكس أن يلطف غرفة. لا يحدد وحده تدفئة فيلا ضعيفة العزل. عندما يكون المشروع أرضية أو مشعات، تُنظر مضخة حرارية هواء-ماء، لا سبليت إضافي. الهواء الجديد للغرف الرطبة شبكة أخرى، موصوفة في دليل التهوية لفيلا في الرباط.",
      ],
      servicesIntro:
        "نسيج المدينة يغيّر الجهاز والوصول. لا يُوعد بنظام قنوات في أكدال لأنه شائع في فيلا بالسويسي.",
      services: [
        {
          title: "سبليت ومتعدد السبليت",
          body: "في أكدال الارتفاعات ضيقة والأفنية مزدحمة. يجهّز السبليت أو متعدد السبليت غرفة الجلوس وغرفة نوم من دون خفض ممر. يجب أن تبقى الوحدة الخارجية في المتناول للصيانة، غالباً من تراس ضيق.",
        },
        {
          title: "القنوات",
          body: "في السويسي وحي الرياض يقبل ممر أو سطح أحياناً الوحدة والقنوات. في تجزئة حديثة يُخطط السقف المستعار مع الجبّاس قبل الدهان. مبدأ القنوات في صفحة التكييف بالقنوات؛ الحي نفسه يُحكم هنا.",
        },
        {
          title: "VRF",
          body: "فيلا كبيرة في السويسي بعدة أجنحة، أو طابق لا يمكنه تكثير الوحدات على التراس، يمكن أن يشتركا في دائرة بتدفق متغير. غير لازم لشقة في أكدال من غرفة أو غرفتين: يبقى السبليت أبسط تركيباً وإصلاحاً.",
        },
        {
          title: "المضخة الحرارية",
          body: "يعطي الشتاء الرطب معنى للمضخة هواء-ماء: تسخّن ماء أرضية أو مشعات، خاصة في حي الرياض الجديد حيث البلاطة ما زالت مفتوحة. لا تبرّد الصالون مكان نظام القنوات. يُزار الموضوعان معاً، ولا يختلطان.",
        },
        {
          title: "الصيانة والإصلاح",
          body: "توسّخ الرطوبة البحرية وحدة على تراس وتملأ الأحواض، حتى بعيداً عن رذاذ الموج. يبدأ الإصلاح في الرباط بالعرض وبالدرج: لا يُوعد بوصول يمنعه بيت درج ضيق. فلاتر اليوم تبقى على الساكن بين زيارتين.",
        },
      ],
      comparisonIntro:
        "تدفئة أمسيات الشتاء تثقل الاختيار بقدر حر يوليو. ليست المقايضة نفسها كما في مراكش.",
      points: [
        {
          title: "الفيلات",
          body: "يمتد السويسي أحياناً بعدة أجنحة على القطعة نفسها. يصف حي الرياض منازل حديثة يمكن أن تذهب فيها الوحدة إلى آخر الحديقة لا أمام الصالون. يُحكم الضجيج نحو غرفة الجار في المكان، فالقطع غالباً متقاربة.",
        },
        {
          title: "العمارات",
          body: "يركّز أكدال الشقق والعمارات الصغيرة. يحد النظام والمكان على الواجهة من الوحدات. رفع وحدة عبر درج ضيق جزء من الدراسة، لا تفصيل يوم التركيب.",
        },
        {
          title: "البناء الجديد",
          body: "في حي الرياض تُقرر حجوزات القنوات والتكاثف، وإن اعتُمدت التدفئة الأرضية، والورشة مفتوحة. المنزل المسلَّم يُقاس قبل الحديث عن شبكة مخفية.",
        },
      ],
      image: {
        alt: "رفع مجموعة مضخة حرارية نحو سطح.",
        caption: "",
      },
      processIntro:
        "زيارة ودراسة وعرض سعر وتركيب وتشغيل ثم صيانة. في الرباط تنظر الزيارة إلى الشارع والجوار والغرف المشغولة فعلاً في الشتاء.",
      process: [
        "معاينة السويسي أو حي الرياض أو أكدال: الوصول والتراس والدرج والغرف المشغولة عند المطر.",
        "تقرير إن كان العكس يكفي لغرفة الجلوس، أو إن كان للمضخة والأرضية معنى. يسرد عرض السعر النظام المعتمد وما لا يغطيه.",
        "التركيب مع الحد من الضجيج نحو غرف النوم، وتصريف التكاثف، ثم التشغيل ومراقبة درجات الحرارة.",
        "التخطيط لفحص الفلاتر والأحواض قبل الصيف. رطوبة الساحل تسد المصارف أسرع من الهواء الجاف.",
      ],
      faqs: [
        {
          question: "لماذا الحديث عن التدفئة في الرباط؟",
          answer:
            "أمسيات الشتاء رطبة هناك، خاصة في فيلات السويسي. يلطف جهاز عاكس غرفة. تغذي المضخة هواء-ماء دائرة ماء عندما يستطيع المسكن استقبالها. لا تُختار أي منهما من دون رؤية العزل.",
        },
        {
          question: "هل يمكن لأكدال أن يستقبل نظام قنوات؟",
          answer:
            "نادراً من دون أعمال كبيرة. الارتفاعات ضيقة. السبليت أو متعدد السبليت أكثر واقعية عادة. يترك حي الرياض والسويسي فراغاً فوق السقف أكثر، ومع ذلك يجب قياسه.",
        },
        {
          question: "هل يخدم VRF فيلا في السويسي؟",
          answer:
            "نعم عندما يجب أن تشترك عدة أجنحة في وحدات قليلة، حتى لا تُصف الوحدات على جدار يُرى من الشارع. لغرفتين يكفي متعدد السبليت ويُصلح غرفة بغرفة.",
        },
        {
          question: "هل يخص ملح المحيط الرباط؟",
          answer:
            "أقل من كورنيش عين الذئاب. الرطوبة البحرية موجودة مع ذلك: وحدة تراس غير مغسولة تتسخ. الوصول لهذا الغسل جزء من اختيار الموضع.",
        },
        {
          question: "هل التهوية مشمولة؟",
          answer:
            "لا. التكييف وتجديد الهواء شبكتان. دليل التهوية والتهوية الميكانيكية لفيلا في الرباط يعالج الهواء الجديد. لشفط الغرف الرطبة صفحته.",
        },
        {
          question: "أين أكتب لزيارة في الرباط؟",
          answer:
            "على زر واتساب في هذه الصفحة، على 06 60 98 96 98، أو عبر صفحة الاتصال. حددوا السويسي أو حي الرياض أو أكدال، وهل الطلب تركيب أو صيانة أو إصلاح.",
        },
      ],
      links: [
        link("/climatisation-casablanca", "التكييف في الدار البيضاء"),
        link("/climatisation-marrakech", "التكييف في مراكش"),
        link("/climatisation-gainable", "التكييف بالقنوات"),
        link("/plomberie-rabat", "سباك في الرباط"),
        link("/ventilation-rabat", "التهوية في الرباط"),
        link("/blog/maitrisez-votre-climat", "تحكموا في مناخكم"),
        ...sharedAr,
      ],
      breadcrumbs: [homeAr, servicesAr, climAr, { name: "التكييف في الرباط" }],
    }
  ),

  "climatisation-marrakech": pair(
    {
      title: "Marrakech AC: dry heat",
      description:
        "Air conditioning in Marrakech: split, ducted, VRF and heat pump for the Palmeraie, Hivernage and the Ourika. Fitting and upkeep after a visit.",
      serviceType: "Air conditioning",
      h1: "Air conditioning in Marrakech",
      headings: {
        services: "Palmeraie, Hivernage, Ourika",
        comparison: "Villas, residences and new sites",
        process: "A visit in the hot hours",
        faq: "Questions on air conditioning in Marrakech",
      },
      lead: [
        "Air conditioning in Marrakech is calculated for dry heat, not for the coast. Roof terraces stay in the sun, the bays of Palmeraie villas are wide, and dust returns with the wind, especially toward the Ourika road. A capacity copied from a Casablanca apartment undersizes those rooms.",
        "Hivernage mixes residences where the facade counts. The Palmeraie stretches the pipework between an outdoor unit often far from the house and the rooms to be treated. Those are not the same metres of copper, nor the same filter rhythm. The heat pump, here, mainly serves cool nights: it heats water; it does not carry the afternoon load.",
      ],
      servicesIntro:
        "Sizing follows the sun on the roof and the real length of the pipework. A showroom model does not say where to place the outdoor unit.",
      services: [
        {
          title: "Split and multi-split",
          body: "In Hivernage, many apartments have no ceiling void: a split remains the short path for one or two rooms. In a villa, a multi-split limits visible outdoor units when the ceiling cannot take a duct. Each wall unit has its own filter care, more frequent as soon as the wind loads the dust.",
        },
        {
          title: "Ducted",
          body: "The Palmeraie often allows it, because the villas have the height. A single outdoor unit can then stay in the shade of a room or an awning, if the ceiling void was planned. Without that height, it is not invented. The ducted guide for a villa in Marrakech details the design; this page says where the district makes it realistic.",
        },
        {
          title: "VRF",
          body: "A large property, or a residence that must limit outdoor units on an already crowded terrace, can group indoor units on a variable-flow circuit. VRF does not shorten a pipe run that is too long: the outdoor unit is still placed for distance and for shade.",
        },
        {
          title: "Heat pump",
          body: "Nights cool down, especially toward the Ourika. An air-to-water heat pump can feed a floor in a villa whose slab is not closed. It does not replace the ducted system that carries the day's heat. The two are coordinated with the plumbing, while the floor is still open.",
        },
        {
          title: "Maintenance and repair",
          body: "Dust from the Ourika does not wait for the end of summer: filters load faster than in Hivernage, in the relative shelter of the residences. A repair first looks at a clogged filter, an outdoor unit stuck to a west wall, or a pipe run that is too long, before anything else.",
        },
      ],
      comparisonIntro:
        "Sun, dust and the distance to the outdoor unit count more than coastal humidity. The type of client then changes the job.",
      points: [
        {
          title: "Villas",
          body: "In the Palmeraie, the garden imposes a route and sometimes an outdoor unit far from the bedrooms. Toward the Ourika, wind and dust ask for an outdoor unit that can be cleared, not shut against a wall. The hammam or the floor, if they are planned, are surveyed on the same visit.",
        },
        {
          title: "Buildings",
          body: "Hivernage is not a riad site by default. Many properties are apartments or recent villas, with a co-ownership attentive to the facade. Access and the rules are checked before the number of outdoor units is chosen.",
        },
        {
          title: "New builds",
          body: "While the roof and the ceilings are not closed, the shade of the outdoor unit, the ducts and the water points are drawn with the structure. A villa already lived in is treated with the real height, not with the original plan.",
        },
      ],
      image: {
        alt: "Square ceiling diffuser, with exposed pipes below.",
        caption: "",
      },
      processIntro:
        "The visit is preferably made in the hot hours, to see which rooms fall behind. Then: study, quote, installation, commissioning, maintenance.",
      process: [
        "Note the orientation of the bays, the real shade of the outdoor unit and the distance, in the Palmeraie, in Hivernage or toward the Ourika.",
        "Size for dry heat. The quote separates air (split, ducted or VRF) and, if relevant, the heat pump and the floor.",
        "Place the outdoor unit where it can breathe, not in full sun against a west wall, connect the condensate, then commission.",
        "Shorten the filter-cleaning interval where dust circulates. An unreachable outdoor unit cannot be washed.",
      ],
      faqs: [
        {
          question: "Why not reuse a Casablanca calculation?",
          answer:
            "The load is not the same. Large bays, an exposed roof and dry air in Marrakech need a local survey. The Casablanca page describes coastal humidity and building rules.",
        },
        {
          question: "Does the Palmeraie impose a ducted system?",
          answer:
            "No. It often allows one thanks to the height of the villas. If the ceiling void is missing, a multi-split remains possible. The ducted guide for a villa in Marrakech explains the network design.",
        },
        {
          question: "Where does VRF make sense in Marrakech?",
          answer:
            "On a large property or a residence that must keep few outdoor units on the terrace. It does not correct an outdoor unit placed in the sun, nor an oversized pipe run across a garden.",
        },
        {
          question: "Does the Ourika road wear the filters?",
          answer:
            "Yes. Wind and dust load them faster than in Hivernage. The outdoor unit must stay clearable. Placement is part of the study, not an aesthetic choice afterwards.",
        },
        {
          question: "Does the heat pump serve the afternoon?",
          answer:
            "No. The afternoon is treated with air: split, ducted or VRF. The heat pump heats water for cool nights or a floor, when the ground can still take it.",
        },
        {
          question: "How do I describe a villa in the Palmeraie?",
          answer:
            "With the WhatsApp button, at 06 60 98 96 98, or through the contact page. The district, the number of rooms and the state of the site (new or already lived in) are enough to organise the visit.",
        },
      ],
      links: [
        link("/climatisation-casablanca", "Air conditioning in Casablanca"),
        link("/climatisation-rabat", "Air conditioning in Rabat"),
        link("/climatisation-gainable", "Ducted air conditioning"),
        link("/plomberie-marrakech", "Plumber in Marrakech"),
        link("/blog/maitrisez-votre-climat", "Master your climate"),
        ...sharedEn,
      ],
      breadcrumbs: [homeEn, servicesEn, climEn, { name: "Air conditioning in Marrakech" }],
    },
    {
      title: "تكييف مراكش: حرارة جافة",
      description:
        "تكييف في مراكش: سبليت وقنوات وVRF ومضخة حرارية للنخيل والإيفرناج وطريق أوريكا. تركيب وصيانة بعد زيارة الفيلا أو الشقة في الموقع الحار بعد المعاينة.",
      serviceType: "التكييف",
      h1: "التكييف في مراكش",
      headings: {
        services: "النخيل والإيفرناج وأوريكا",
        comparison: "فيلات وإقامات وأوراش جديدة",
        process: "زيارة في الساعات الحارة",
        faq: "أسئلة حول التكييف في مراكش",
      },
      lead: [
        "يُحسب التكييف في مراكش لحرارة جافة، لا للساحل. تبقى الأسطح الشمسية في الشمس، وفتحات فيلات النخيل واسعة، ويعود الغبار مع الريح، خاصة نحو طريق أوريكا. قدرة منسوخة من شقة في الدار البيضاء تصغّر هذه الغرف.",
        "يمزج الإيفرناج إقامات تهم فيها الواجهة. يمد النخيل الوصلات بين وحدة غالباً بعيدة عن المنزل والغرف المراد معالجتها. ليست أمتار النحاس نفسها، ولا إيقاع الفلاتر نفسه. المضخة هنا تخدم أساساً الليالي الباردة: تسخّن الماء، ولا تحمل حمل بعد الظهر.",
      ],
      servicesIntro:
        "يُحدَّد الحجم لشمس السطح ولطول الوصلات الحقيقي. طراز صالة العرض لا يقول أين توضع الوحدة.",
      services: [
        {
          title: "سبليت ومتعدد السبليت",
          body: "في الإيفرناج ليس لكثير من الشقق فراغ فوق السقف: يبقى السبليت الطريق القصير لغرفة أو غرفتين. في الفيلا يحد متعدد السبليت من الوحدات الظاهرة عندما لا يستقبل السقف قناة. لكل وحدة جدارية صيانة فلتر، أكثر تواتراً حالما تحمّل الريح الغبار.",
        },
        {
          title: "القنوات",
          body: "يسمح النخيل بذلك غالباً لأن الفيلات لها الارتفاع. يمكن لوحدة واحدة أن تبقى في ظل محل أو مظلة، إذا خُطط فراغ السقف. من دون هذا الارتفاع لا يُختلق. يفصّل دليل القنوات لفيلا في مراكش التصميم؛ تقول هذه الصفحة أين يجعل الحي ذلك واقعياً.",
        },
        {
          title: "VRF",
          body: "ملكية كبيرة، أو إقامة يجب أن تحد من الوحدات على تراس محمّل أصلاً، يمكن أن تجمع الوحدات الداخلية على دائرة بتدفق متغير. لا يقصّر VRF وصلة طويلة أكثر مما ينبغي: يُختار موضع الوحدة للمسافة وللظل.",
        },
        {
          title: "المضخة الحرارية",
          body: "تبرد الليالي، خاصة نحو أوريكا. يمكن لمضخة هواء-ماء أن تغذي أرضية في فيلا لم تُغلق بلاطتها. لا تحل محل النظام بالقنوات الذي يحمل حر النهار. يُنسَّق الاثنان مع السباكة، والأرض ما زالت مفتوحة.",
        },
        {
          title: "الصيانة والإصلاح",
          body: "غبار أوريكا لا ينتظر نهاية الصيف: تتحمّل الفلاتر أسرع مما في الإيفرناج، في الحماية النسبية للإقامات. ينظر الإصلاح أولاً إلى فلتر مسدود، أو وحدة ملتصقة بجدار غربي، أو وصلة طويلة، قبل أي حديث آخر.",
        },
      ],
      comparisonIntro:
        "الشمس والغبار والمسافة حتى الوحدة تهم أكثر من رطوبة الساحل. نوع الزبون يغيّر الورشة بعد ذلك.",
      points: [
        {
          title: "الفيلات",
          body: "في النخيل تفرض الحديقة مساراً وأحياناً وحدة بعيدة عن غرف النوم. نحو أوريكا تطلب الريح والغبار وحدة يمكن إخلاؤها، لا محبوسة على جدار. الحمام أو الأرضية، إن كانا في البرنامج، يُعاينان في الزيارة نفسها.",
        },
        {
          title: "العمارات",
          body: "الإيفرناج ليس ورش رياض افتراضياً. كثير من الأملاك شقق أو فيلات حديثة، مع ملكية مشتركة منتبهة للواجهة. يُتحقق من الوصول والنظام قبل اختيار عدد الوحدات.",
        },
        {
          title: "البناء الجديد",
          body: "ما دام السطح والأسقف غير مغلقة، يُرسم ظل الوحدة والقنوات وانتظارات الماء مع الهيكل. الفيلا المسكونة تُعالَج بالارتفاع الحقيقي، لا بمخطط الأصل.",
        },
      ],
      image: {
        alt: "موزع مربع في السقف، مع أنابيب ظاهرة تحته.",
        caption: "",
      },
      processIntro:
        "تتم الزيارة يُفضَّل في الساعات الحارة، لرؤية أي غرف تتأخر. ثم: دراسة وعرض سعر وتركيب وتشغيل وصيانة.",
      process: [
        "تسجيل توجيه الفتحات والظل الحقيقي للوحدة والمسافة، في النخيل أو الإيفرناج أو نحو أوريكا.",
        "تحديد الحجم للحرارة الجافة. يفصل عرض السعر الهواء (سبليت أو قنوات أو VRF) وعند الحاجة المضخة والأرضية.",
        "وضع الوحدة مهواة، لا في الشمس الكاملة على جدار غربي، وربط التكاثف، ثم التشغيل.",
        "تقصير فاصل تنظيف الفلاتر حيث يدور الغبار. وحدة لا يمكن بلوغها لا تُغسل.",
      ],
      faqs: [
        {
          question: "لماذا لا يُعاد حساب الدار البيضاء؟",
          answer:
            "الحمل ليس نفسه. الفتحات الكبيرة والسقف المكشوف والهواء الجاف في مراكش تطلب معاينة محلية. تصف صفحة الدار البيضاء الرطوبة وأنظمة الساحل.",
        },
        {
          question: "هل يفرض النخيل نظام قنوات؟",
          answer:
            "لا. يسمح به غالباً بفضل ارتفاع الفيلات. إن غاب فراغ السقف يبقى متعدد السبليت ممكناً. يشرح دليل القنوات لفيلا في مراكش تصميم الشبكة.",
        },
        {
          question: "أين يكون لـ VRF معنى في مراكش؟",
          answer:
            "على ملكية كبيرة أو إقامة يجب أن تبقي وحدات قليلة على التراس. لا يصحح وحدة موضوعة في الشمس، ولا وصلة مفرطة عبر حديقة.",
        },
        {
          question: "هل يُبلي طريق أوريكا الفلاتر؟",
          answer:
            "نعم. تحمّلها الريح والغبار أسرع مما في الإيفرناج. يجب أن تبقى الوحدة قابلة للإخلاء. الموضع جزء من الدراسة، لا اختيار جمالي بعد ذلك.",
        },
        {
          question: "هل تخدم المضخة بعد الظهر؟",
          answer:
            "لا. يُعالَج بعد الظهر بالهواء: سبليت أو قنوات أو VRF. تسخّن المضخة الماء لليالي الباردة أو لأرضية، عندما يستطيع الأرض استقبالها.",
        },
        {
          question: "كيف أصف فيلا في النخيل؟",
          answer:
            "بزر واتساب، على 06 60 98 96 98، أو بصفحة الاتصال. الحي وعدد الغرف وحال الورشة (جديد أو مسكون) تكفي لتنظيم الزيارة.",
        },
      ],
      links: [
        link("/climatisation-casablanca", "التكييف في الدار البيضاء"),
        link("/climatisation-rabat", "التكييف في الرباط"),
        link("/climatisation-gainable", "التكييف بالقنوات"),
        link("/plomberie-marrakech", "سباك في مراكش"),
        link("/blog/maitrisez-votre-climat", "تحكموا في مناخكم"),
        ...sharedAr,
      ],
      breadcrumbs: [homeAr, servicesAr, climAr, { name: "التكييف في مراكش" }],
    }
  ),

  "climatisation-mohammedia": pair(
    {
      title: "Mohammedia AC: sea air",
      description:
        "Air conditioning in Mohammedia: split, ducted, VRF and heat pump for coastal homes and business premises. Installation, upkeep and repair. On site.",
      serviceType: "Air conditioning",
      h1: "Air conditioning in Mohammedia",
      headings: {
        services: "Homes and business premises",
        comparison: "Houses, buildings, premises",
        process: "A visit on a short coast",
        faq: "Questions on air conditioning in Mohammedia",
      },
      lead: [
        "Air conditioning in Mohammedia is fitted on a short coast, between Casablanca and Rabat. The sea air is humid. Homes and business premises follow one another, without the facade density of Anfa or the long pipe runs of a Palmeraie villa. The outdoor unit sees the humidity; so do the condensate trays.",
        "An apartment, a house and a professional room do not call for the same number of units. A split covers few rooms. Ducted air conditioning needs a ceiling. VRF groups many units on few outdoor units. The heat pump does not cool the air: it heats water when the home has a circuit to feed.",
      ],
      servicesIntro:
        "Mohammedia is not a second Casablanca text. Salt exists, buildings are generally smaller, and business sits next to housing.",
      services: [
        {
          title: "Split and multi-split",
          body: "For an apartment or two rooms of a house, a split avoids opening a ceiling. The outdoor unit is placed where air moves and where the coil can be washed: sea humidity sticks dust to the fins. A multi-split stays readable while the rooms are few.",
        },
        {
          title: "Ducted",
          body: "A house whose corridor can be lowered takes a ducted system: one indoor unit, ducts, a single outdoor unit to protect from sea air. If the height is missing, that is said after the measure. The grille principle is on the ducted page, not copied district by district.",
        },
        {
          title: "VRF",
          body: "A business room or a small group with many rooms and few outdoor places can justify VRF. The variable-flow circuit does not serve a single bedroom. It is compared with a multi-split as soon as the number of units rises and the terrace is counted.",
        },
        {
          title: "Heat pump",
          body: "Some coastal houses also ask for water heating, for a floor or a tank. The heat pump is visited with the plumbing. It does not settle the humidity of a room: that is the role of air treated by the split, the ducted system or VRF.",
        },
        {
          title: "Maintenance and repair",
          body: "The most common repair on this coast starts from an overflowing tray or an outdoor unit that no longer blows enough. Humidity fills the condensate. That is not the same appointment as filter washing before summer, and it is not smoke control of a building: that safety network has its own subject.",
        },
      ],
      comparisonIntro:
        "On a short stretch, the type of building changes more than the distance between two districts. House, building and premises are distinguished.",
      points: [
        {
          title: "Villas and houses",
          body: "The outdoor unit can often leave the facade for a garden or an accessible roof. That is the favourable case for ducted air conditioning and, if the floor is open, for a floor heated by a heat pump. Noise toward bedrooms is checked, plots not being isolated.",
        },
        {
          title: "Buildings",
          body: "Co-ownerships are generally smaller than in Anfa, but the rules still count. The place of the outdoor unit and the condensate route are confirmed before drilling. Smoke control of a car park, if there is one, is not air conditioning.",
        },
        {
          title: "Premises and new builds",
          body: "A business room adds occupancy hours and sometimes several zones. On a new build, sleeves are planned before the finishes, as in nearby Zenata. A handover already painted is treated with the remaining heights.",
        },
      ],
      image: {
        alt: "Air-to-water heat pump under wrapping, on a pallet, before installation.",
        caption: "",
      },
      processIntro:
        "The same sequence as elsewhere: visit, study, quote, installation, commissioning, maintenance. In Mohammedia, the content starts from humidity and the type of premises.",
      process: [
        "See whether the place is a home or a business room, where to put the outdoor unit, and how condensate water leaves.",
        "Choose split, ducted, VRF or a heat pump according to the number of rooms and the height. The quote separates air, water, and what is not in the lot.",
        "Install, connect, commission and check the supply air and the drain.",
        "Leave the coil reachable for washing: sea air dirties faster than an outdoor unit sheltered inland.",
      ],
      faqs: [
        {
          question: "Is Mohammedia treated like Casablanca?",
          answer:
            "No. Sea air is a common point, not the fabric. Here, homes and business premises follow one another on a short coast. Anfa, Californie and Bouskoura are described on the Casablanca air-conditioning page.",
        },
        {
          question: "Which system for an apartment?",
          answer:
            "Most often a split or multi-split, for lack of a ceiling void. Ducted air conditioning is not promised without measuring the ceiling. VRF is aimed rather at several rooms on few outdoor units.",
        },
        {
          question: "Why does condensate come back so often?",
          answer:
            "Humid air produces a lot of water. A blocked pipe or a missing fall sends it back inside. The repair starts with that drain, not with a change of unit.",
        },
        {
          question: "Is smoke control part of air conditioning?",
          answer:
            "No. It is a safety network, for smoke from a car park or a corridor. The Mohammedia smoke-control guide presents it separately. Everyday extraction also has its page.",
        },
        {
          question: "Is a heat pump enough in summer?",
          answer:
            "No. It heats water. Summer comfort goes through the split, the ducted system or VRF. The two families are coordinated only when the home also needs water heating.",
        },
        {
          question: "How do I ask for the visit?",
          answer:
            "Write on WhatsApp at 06 60 98 96 98 from the button on this page. Say whether it is a home or a premises, and whether you start from an installation, maintenance or a breakdown.",
        },
      ],
      links: [
        link("/climatisation-casablanca", "Air conditioning in Casablanca"),
        link("/climatisation-rabat", "Air conditioning in Rabat"),
        link("/plomberie-mohammedia", "Plumbing in Mohammedia"),
        link("/ventilation-mohammedia", "Ventilation in Mohammedia"),
        link("/desenfumage", "Smoke control"),
        ...sharedEn,
      ],
      breadcrumbs: [homeEn, servicesEn, climEn, { name: "Air conditioning in Mohammedia" }],
    },
    {
      title: "تكييف المحمدية: هواء بحري",
      description:
        "تكييف في المحمدية: سبليت وقنوات وVRF ومضخة حرارية للمساكن والمحلات على الساحل الرطب. تركيب وصيانة وإصلاح بعد زيارة المكان ومعاينة الرطوبة في الموقع.",
      serviceType: "التكييف",
      h1: "التكييف في المحمدية",
      headings: {
        services: "مساكن ومحلات نشاط",
        comparison: "منازل وعمارات ومحلات",
        process: "زيارة على ساحل قصير",
        faq: "أسئلة حول التكييف في المحمدية",
      },
      lead: [
        "يُركَّب التكييف في المحمدية على ساحل قصير، بين الدار البيضاء والرباط. الهواء البحري رطب. يتتابع السكن ومحلات النشاط، من دون كثافة واجهات أنفا ولا وصلات فيلا النخيل الطويلة. ترى الوحدة الخارجية الرطوبة؛ وكذلك أحواض التكاثف.",
        "شقة ومنزل ومحل مهني لا تطلب العدد نفسه من الوحدات. يغطي السبليت غرفاً قليلة. تفترض القنوات سقفاً. يجمع VRF وحدات كثيرة على وحدات خارجية قليلة. المضخة لا تكيّف الهواء: تسخّن الماء عندما يكون للمسكن دائرة لتغذيتها.",
      ],
      servicesIntro:
        "المحمدية ليست نصاً ثانياً للدار البيضاء. الملح موجود، والعمارات أصغر عموماً، والنشاط يجاور السكن.",
      services: [
        {
          title: "سبليت ومتعدد السبليت",
          body: "لشقة أو غرفتين في منزل، يتجنب السبليت فتح سقف. توضع الوحدة حيث يتحرك الهواء وحيث يمكن غسل الملف: تلصق الرطوبة البحرية الغبار بالزعانف. يبقى متعدد السبليت واضحاً ما دامت الغرف قليلة.",
        },
        {
          title: "القنوات",
          body: "منزل يمكن خفض ممره يستقبل نظام قنوات: وحدة داخلية وقنوات ووحدة خارجية واحدة تُحمى من الهواء البحري. إن غاب الارتفاع يُقال ذلك بعد القياس. مبدأ الفتحات في صفحة القنوات، لا يُنسخ حياً بحياً.",
        },
        {
          title: "VRF",
          body: "محل نشاط أو مجموعة صغيرة بغرف كثيرة ومواضع خارجية قليلة يمكن أن تبرر VRF. دائرة التدفق المتغير لا تخدم غرفة نوم وحدها. تُقارن بمتعدد السبليت حالما يرتفع عدد الوحدات ويُحسب التراس.",
        },
        {
          title: "المضخة الحرارية",
          body: "بعض منازل الساحل تطلب أيضاً تسخين ماء، لأرضية أو خزان. تُزار المضخة مع السباكة. لا تحسم رطوبة غرفة: ذلك دور الهواء الذي يعالجه السبليت أو القنوات أو VRF.",
        },
        {
          title: "الصيانة والإصلاح",
          body: "الإصلاح الأكثر شيوعاً على هذا الساحل ينطلق من حوض يفيض أو وحدة لم تعد تدفع بما يكفي. تملأ الرطوبة التكاثف. ليس الموعد نفسه لغسل الفلاتر قبل الصيف، وليس شفط دخان عمارة: لشبكة السلامة هذه موضوعها.",
        },
      ],
      comparisonIntro:
        "على مسافة قصيرة يغيّر نوع المبنى أكثر من المسافة بين حيين. يُميَّز المنزل والعمارة والمحل.",
      points: [
        {
          title: "الفيلات والمنازل",
          body: "يمكن للوحدة غالباً أن تغادر الواجهة إلى حديقة أو سطح يمكن بلوغه. هذه الحال المواتية للقنوات، وإن كانت الأرض مفتوحة، لأرضية تسخّنها مضخة. يُتحقق من الضجيج نحو غرف النوم، فالقطع ليست معزولة.",
        },
        {
          title: "العمارات",
          body: "الملكيات المشتركة أصغر عموماً مما في أنفا، لكن النظام يبقى مهماً. يُؤكد موضع الوحدة ومسار التكاثف قبل الثقب. شفط دخان موقف، إن وُجد، ليس تكييفاً.",
        },
        {
          title: "المحلات والبناء الجديد",
          body: "يضيف محل النشاط ساعات الإشغال وأحياناً عدة مناطق. في البناء الجديد تُخطط الأكمام قبل التشطيبات، كما في زناتة القريبة. التسليم المطلي يُعالَج بالارتفاعات المتبقية.",
        },
      ],
      image: {
        alt: "مجموعة مضخة حرارية هواء-ماء تحت غلاف، على منصة، قبل التركيب.",
        caption: "",
      },
      processIntro:
        "التسلسل نفسه كما في غير مكان: زيارة ودراسة وعرض سعر وتركيب وتشغيل وصيانة. في المحمدية ينطلق المحتوى من الرطوبة ونوع المحل.",
      process: [
        "رؤية إن كنا في مسكن أو محل نشاط، وأين توضع الوحدة، وكيف يخرج ماء التكاثف.",
        "اختيار سبليت أو قنوات أو VRF أو مضخة حسب عدد الغرف والارتفاع. يفصل عرض السعر الهواء والماء وما ليس في الصفقة.",
        "التركيب والربط والتشغيل ومراقبة الدفع والتصريف.",
        "ترك الملف في المتناول للغسل: يوسّخ الهواء البحري أسرع من وحدة محمية داخل البلاد.",
      ],
      faqs: [
        {
          question: "هل تُعالَج المحمدية كالدار البيضاء؟",
          answer:
            "لا. الهواء البحري نقطة مشتركة، لا النسيج. هنا يتتابع السكن ومحلات النشاط على ساحل قصير. تُوصف أنفا وكاليفورنيا وبوسكورة في صفحة تكييف الدار البيضاء.",
        },
        {
          question: "أي نظام لشقة؟",
          answer:
            "غالباً سبليت أو متعدد السبليت، لغياب فراغ السقف. لا تُوعد القنوات من دون قياس السقف. يستهدف VRF بالأحرى عدة محلات على وحدات قليلة.",
        },
        {
          question: "لماذا يعود التكاثف كثيراً؟",
          answer:
            "ينتج الهواء الرطب ماء كثيراً. أنبوب مسدود أو ميل غائب يعيده إلى الداخل. يبدأ الإصلاح بهذا التصريف، لا بتغيير الجهاز.",
        },
        {
          question: "هل شفط الدخان جزء من التكييف؟",
          answer:
            "لا. هي شبكة سلامة، لدخان موقف أو ممر. يقدّمها دليل شفط الدخان في المحمدية على حدة. للشفط اليومي صفحته أيضاً.",
        },
        {
          question: "هل تكفي المضخة في الصيف؟",
          answer:
            "لا. تسخّن الماء. راحة الصيف تمر بالسبليت أو القنوات أو VRF. تُنسَّق العائلتان فقط عندما يكون للمسكن أيضاً حاجة لتسخين الماء.",
        },
        {
          question: "كيف أطلب الزيارة؟",
          answer:
            "اكتبوا على واتساب على 06 60 98 96 98 من زر هذه الصفحة. قولوا إن كان مسكناً أو محلاً، وهل تنطلقون من تركيب أو صيانة أو عطل.",
        },
      ],
      links: [
        link("/climatisation-casablanca", "التكييف في الدار البيضاء"),
        link("/climatisation-rabat", "التكييف في الرباط"),
        link("/plomberie-mohammedia", "السباكة في المحمدية"),
        link("/ventilation-mohammedia", "التهوية في المحمدية"),
        link("/desenfumage", "شفط الدخان"),
        ...sharedAr,
      ],
      breadcrumbs: [homeAr, servicesAr, climAr, { name: "التكييف في المحمدية" }],
    }
  ),

  "plomberie-casablanca": pair(
    {
      title: "Casablanca plumber: villas",
      description:
        "Plumber in Casablanca: plumbing for villas, buildings and new builds, underfloor heating and a beldi hammam. Visit, quote and leak repair. On site.",
      serviceType: "Plumbing",
      h1: "Plumber in Casablanca",
      headings: {
        services: "Plumbing, underfloor heating, hammam",
        comparison: "What the Casablanca fabric changes",
        process: "Visit, study, quote, fitting, follow-up",
        faq: "Questions for a plumber in Casablanca",
      },
      lead: [
        "A plumber in Casablanca works first on the state of the risers, the waiting points and the wet rooms. Plumbing in an Anfa or Californie building does not have the lengths of a Bouskoura villa, nor the same freedom to drill. Near the corniche, humidity in wet rooms and condensate from air conditioning are discharged into a network that must really accept them.",
        "Premium plumbing, on this page, means that scope: villas, buildings and new builds, with underfloor heating and a beldi hammam when the room and the floor can take them. It is not a tap replacement described from a distance. Installation, maintenance of reachable parts and repair of a leak are three distinct requests.",
      ],
      servicesIntro:
        "Four families come up. The survey says whether the existing riser can follow, or whether a new route is needed.",
      services: [
        {
          title: "Supply and drainage",
          body: "Cold water, hot water, falls and diameters are read on site. In a building, the shared stack and the manager count before a new route. In a villa, lengths to the bathrooms and the meter position change the path. A plan is not fixed without seeing the waiting points.",
        },
        {
          title: "Underfloor heating",
          body: "In Bouskoura, a new build often lets the loops be laid before the screed. In an apartment already tiled in Anfa, the height reserve is generally missing. The floor connects to a heat source, often an air-to-water heat pump, described on its page. Without an open slab, that is said.",
        },
        {
          title: "Beldi hammam",
          body: "The hammam needs a dedicated room, a supply, a drain and heating. It fits a villa that has the volume, rarely a studio. Copper and steam are coordinated with the plumbing. The technical detail is on the beldi hammam page.",
        },
        {
          title: "Repair and maintenance",
          body: "A leak, a blocked drain or air-conditioning condensate that returns to the neighbour starts from the symptom and from access to the riser. That is not a full renovation. Maintenance needs valves and hatches left reachable at installation.",
        },
      ],
      comparisonIntro:
        "Casablanca sets older or high-standing buildings, coastal villas and new estates against each other. The plumber does not open the same floors.",
      points: [
        {
          title: "Villas",
          body: "Bouskoura and some houses in Anfa or Ain Diab add several bathrooms, sometimes a hammam and a floor. The villa plumbing guide, written for Bouskoura, details the network. Here the coastal constraint is added: water discharge and room humidity.",
        },
        {
          title: "Buildings",
          body: "Anfa and Californie go through the riser and the rules. A facade drill or a waiting point in a shared duct is not decided from an architect's plan alone. The caretaker's access is part of the repair.",
        },
        {
          title: "New builds",
          body: "Waiting points are placed before partitions and the screed. That is the moment to set plumbing, underfloor heating and air-conditioning drains together. After the finishes, each omission is paid in demolition.",
        },
      ],
      image: {
        alt: "Underfloor heating being laid: pipe loops on a slab, before the screed.",
        caption: "",
      },
      processIntro:
        "Visit, study, quote, installation, commissioning, maintenance. In Casablanca, the visit starts with the risers and with where water can leave.",
      process: [
        "See the supplies, the stacks, the wet rooms and, if there is air conditioning, the condensate path.",
        "Choose diameters and routes. The quote separates new work, a takeover of existing work, the floor and the hammam, without stacking them by default.",
        "Install, fill with water, check the drains and, for a floor, the tightness before the screed.",
        "Leave valves, manifolds and hatches reachable. A part hidden behind tiles cannot be maintained.",
      ],
      faqs: [
        {
          question: "Plumber or plumbing: which page should I read?",
          answer:
            "This one. It answers both searches for Casablanca. The plumbing page presents the service for all cities. Other cities have their page, because the risers are not the same.",
        },
        {
          question: "Do you work in Anfa buildings?",
          answer:
            "Yes, after seeing the riser, the access and what the rules allow. A route drawn without that visit would be a guess. Californie raises the same co-ownership question.",
        },
        {
          question: "Can underfloor heating be laid everywhere?",
          answer:
            "No. It needs a slab or screed that is still open, common on a new build in Bouskoura, rare in an apartment already finished. The underfloor heating page explains the loops.",
        },
        {
          question: "Does a beldi hammam fit in an apartment?",
          answer:
            "Only if a room can take the water, the heating and the steam without disturbing the co-ownership. In practice it is looked at in villas. The beldi hammam page describes the technical installation.",
        },
        {
          question: "Is air conditioning connected to the sanitary network?",
          answer:
            "Its condensate must go to a real drain. That is checked with the network, especially in buildings where a leak passes to the neighbour. The Casablanca air-conditioning page treats the air.",
        },
        {
          question: "How do I ask for a quote?",
          answer:
            "Write on WhatsApp at 06 60 98 96 98; the button is at the bottom of the page. Give Casablanca, the district, and whether it is a new build, a renovation or a leak. The quote follows the visit.",
        },
      ],
      links: [
        link("/climatisation-casablanca", "Air conditioning in Casablanca"),
        link("/plomberie-rabat", "Plumber in Rabat"),
        link("/plomberie-marrakech", "Plumber in Marrakech"),
        link("/ventilation-casablanca", "Ventilation in Casablanca"),
        ...sharedEn,
      ],
      breadcrumbs: [homeEn, servicesEn, plumbEn, { name: "Plumber in Casablanca" }],
    },
    {
      title: "سباك الدار البيضاء: فيلات وعمارات",
      description:
        "سباك في الدار البيضاء: سباكة الفيلات والعمارات والبناء الجديد، مع تدفئة أرضية وحمام بلدي. زيارة وعرض سعر وإصلاح التسرب بعد المعاينة في الموقع.",
      serviceType: "السباكة",
      h1: "سباك في الدار البيضاء",
      headings: {
        services: "سباكة وتدفئة أرضية وحمام",
        comparison: "ما يغيّره البناء في الدار البيضاء",
        process: "زيارة ودراسة وعرض سعر وتركيب ومتابعة",
        faq: "أسئلة لسباك في الدار البيضاء",
      },
      lead: [
        "يعمل السباك في الدار البيضاء أولاً على حال الأعمدة ونقاط الانتظار وغرف الماء. سباكة عمارة في أنفا أو كاليفورنيا ليست لها أطوال فيلا بوسكورة، ولا الحرية نفسها للثقب. قرب الكورنيش تُصرف رطوبة غرف الماء وتكاثف التكييف في شبكة يجب أن تقبلها فعلاً.",
        "السباكة الراقية، في هذه الصفحة، تعني هذا النطاق: فيلات وعمارات وبناء جديد، مع التدفئة الأرضية والحمام البلدي عندما تستطيع الغرفة والأرض استقبالهما. ليست تبديل صنبور يوصف عن بعد. التركيب وصيانة الأعضاء في المتناول وإصلاح تسرب ثلاثة طلبات متمايزة.",
      ],
      servicesIntro:
        "أربع عائلات تتكرر. المعاينة تقول إن كان العمود القائم يستطيع المتابعة، أو إن لزم مسار جديد.",
      services: [
        {
          title: "التغذية والتصريف",
          body: "يُقرأ الماء البارد والساخن والميول والأقطار في المكان. في العمارة يهم المجرى المشترك واتحاد الملاك قبل مسار جديد. في الفيلا تغيّر الأطوال حتى الحمامات وموضع العداد المسار. لا يُثبَّت مخطط من دون رؤية نقاط الانتظار.",
        },
        {
          title: "التدفئة الأرضية",
          body: "في بوسكورة يسمح البناء الجديد غالباً بوضع الحلقات قبل المونة. في شقة مبلطة أصلاً في أنفا يغيب احتياطي الارتفاع عادة. تُربط الأرضية بمصدر حرارة، غالباً مضخة هواء-ماء، موصوفة في صفحتها. من دون بلاطة مفتوحة يُقال ذلك.",
        },
        {
          title: "حمام بلدي",
          body: "يحتاج الحمام غرفة مخصصة ومدخلاً ومصرفاً وتدفئة. يثبت في فيلا لها الحجم، ونادراً في استوديو. يُنسَّق النحاس والبخار مع السباكة. التفصيل التقني في صفحة الحمام البلدي.",
        },
        {
          title: "الإصلاح والصيانة",
          body: "تسرب أو مصرف مسدود أو تكاثف تكييف يعود عند الجار ينطلق من العرض ومن الوصول إلى العمود. هذا ليس تجديداً كاملاً. تفترض الصيانة صمامات وفتحات تُركت في المتناول عند التركيب.",
        },
      ],
      comparisonIntro:
        "تقابل الدار البيضاء عمارات قديمة أو راقية وفيلات الساحل وتجزئات جديدة. لا يفتح السباك الأرضيات نفسها.",
      points: [
        {
          title: "الفيلات",
          body: "تضيف بوسكورة وبعض منازل أنفا أو عين الذئاب عدة حمامات، وأحياناً حماماً بلدياً وأرضية. يفصّل دليل سباكة الفيلا، المكتوب لبوسكورة، الشبكة. هنا يُضاف قيد الساحل: صرف الماء ورطوبة الغرف.",
        },
        {
          title: "العمارات",
          body: "تمر أنفا وكاليفورنيا بالعمود وبالنظام. ثقب واجهة أو نقطة انتظار في مجرى مشترك لا يُقرر من مخطط المهندس وحده. وصول الحارس جزء من الإصلاح.",
        },
        {
          title: "البناء الجديد",
          body: "توضع نقاط الانتظار قبل الفواصل والمونة. هذه لحظة ضبط السباكة والتدفئة الأرضية ومصارف التكييف معاً. بعد التشطيبات يُدفع كل نسيان بهدم.",
        },
      ],
      image: {
        alt: "تركيب تدفئة أرضية: حلقات أنبوب على بلاطة، قبل المونة.",
        caption: "",
      },
      processIntro:
        "زيارة ودراسة وعرض سعر وتركيب وتشغيل وصيانة. في الدار البيضاء تبدأ الزيارة بالأعمدة وبالموضع الذي يمكن أن يخرج منه الماء.",
      process: [
        "رؤية المداخل والمجاري وغرف الماء، وإن وُجد تكييف، مسار التكاثف.",
        "اختيار الأقطار والمسارات. يفصل عرض السعر البناء الجديد واستئناف القائم والأرضية والحمام، من دون تكديسها افتراضياً.",
        "التركيب وملء الماء ومراقبة المصارف، وللأرضية الإحكام قبل المونة.",
        "ترك الصمامات والمجمعات والفتحات في المتناول. عضو مخفي خلف البلاط لا يُصان.",
      ],
      faqs: [
        {
          question: "سباك أم سباكة: ما الفرق؟",
          answer:
            "في الدار البيضاء تدل الكلمتان على المهنة نفسها. الأعمدة ليست نفسها من مدينة إلى أخرى.",
        },
        {
          question: "هل تعملون في عمارات أنفا؟",
          answer:
            "نعم، بعد رؤية العمود والوصول وما يسمح به النظام. مسار يُرسم من دون هذه الزيارة يكون فرضية. تطرح كاليفورنيا سؤال الملكية المشتركة نفسه.",
        },
        {
          question: "هل تُركَّب التدفئة الأرضية في كل مكان؟",
          answer:
            "لا. تحتاج بلاطة أو مونة ما زالت مفتوحة، وهو شائع في البناء الجديد ببوسكورة، ونادر في شقة منتهية. تشرح صفحة التدفئة الأرضية الحلقات.",
        },
        {
          question: "هل يثبت حمام بلدي في شقة؟",
          answer:
            "فقط إذا استطاعت غرفة استقبال الماء والتدفئة والبخار من دون إزعاج الملكية المشتركة. عملياً يُنظر إليه في الفيلات. تصف صفحة الحمام البلدي التركيب التقني.",
        },
        {
          question: "هل يُربط التكييف بالشبكة الصحية؟",
          answer:
            "يجب أن يذهب تكاثفه إلى مصرف حقيقي. يُتحقق من ذلك مع الشبكة، خاصة في العمارات حيث يمر التسرب إلى الجار. تعالج صفحة التكييف في الدار البيضاء الهواء.",
        },
        {
          question: "كيف أطلب عرض سعر؟",
          answer:
            "اكتبوا على واتساب على 06 60 98 96 98، والزر أسفل الصفحة. اذكروا الدار البيضاء والحي، وهل الأمر بناء جديد أو تجديد أو تسرب. عرض السعر يتبع الزيارة.",
        },
      ],
      links: [
        link("/climatisation-casablanca", "التكييف في الدار البيضاء"),
        link("/plomberie-rabat", "سباك في الرباط"),
        link("/plomberie-marrakech", "سباك في مراكش"),
        link("/ventilation-casablanca", "التهوية في الدار البيضاء"),
        ...sharedAr,
      ],
      breadcrumbs: [homeAr, servicesAr, plumbAr, { name: "سباك في الدار البيضاء" }],
    }
  ),

  "plomberie-marrakech": pair(
    {
      title: "Marrakech plumber: Palmeraie",
      description:
        "Plumber in Marrakech: plumbing for villas, buildings and new builds, underfloor heating and a beldi hammam. On-site study before fitting. After the visit.",
      serviceType: "Plumbing",
      h1: "Plumber in Marrakech",
      headings: {
        services: "Long networks, floor and hammam",
        comparison: "Palmeraie, Hivernage, Guéliz",
        process: "Before the floor is closed",
        faq: "Questions for a plumber in Marrakech",
      },
      lead: [
        "A plumber in Marrakech sizes lengths, not coastal humidity. In the Palmeraie, a villa isolates bathrooms from one another and the garden lengthens the pipes. In Hivernage and Guéliz, buildings, shared risers and co-ownership access return. Dust from open sites blocks a drain left unprotected.",
        "Plumbing covers supply, drainage and wet rooms of villas, buildings and new builds. Underfloor heating makes sense for cool nights, especially if the slab is not poured. A beldi hammam is judged in a room planned for it, common in large villas, not in a room without a drain. The quote comes after those distances have been seen.",
      ],
      servicesIntro:
        "Dry heat does not change the falls. It changes the site: sun, dust, and villas whose wet rooms are far from the meter.",
      services: [
        {
          title: "Supply and drainage",
          body: "In the Palmeraie, the route sometimes crosses a garden before reaching a wing. Diameters and inspection points are decided on that path, not on a town-house diagram. In Guéliz, the existing riser is opened first. A waiting point blocked by site dust is observed; it is not guessed.",
        },
        {
          title: "Underfloor heating",
          body: "Nights can cool, toward the Ourika even more than in town. Loops are laid before the screed, in a new build. A villa already tiled does not always have the reserve. Afternoon heat remains an air-conditioning subject, not a floor subject.",
        },
        {
          title: "Beldi hammam",
          body: "Palmeraie villas often have a room that can take heating, water and steam. Volume, fall and supply are checked before confirming. A Hivernage apartment without that room does not become a hammam by a unit placed in a bathroom that is too small.",
        },
        {
          title: "Repair and maintenance",
          body: "A leak on a long run, a drain loaded with dust, condensate from a ducted system with no discharge: the repair locates first. Maintenance needs inspection points and valves that were not buried in the garden or under the finish.",
        },
      ],
      comparisonIntro:
        "Palmeraie, Hivernage and Guéliz share neither the distances nor the age of the risers. A new build adds the screed calendar.",
      points: [
        {
          title: "Villas",
          body: "Several bathrooms, a possible hammam, a floor if the ground is open, and pipe runs that the garden lengthens. Ducted air conditioning in these villas also rejects water: the drain is planned at the same time, not after planting.",
        },
        {
          title: "Buildings",
          body: "Hivernage and Guéliz bring back risers and co-ownerships. Access to the duct and agreement for a new waiting point are checked before the quote. An isolated villa does not have that step.",
        },
        {
          title: "New builds",
          body: "That is the only simple moment for underfloor heating and for hammam waiting points. Site dust requires protecting open drains. Once the screed is poured, the network is judged by what was reserved.",
        },
      ],
      image: {
        alt: "Hammam heating circuit: copper on the floor, on the bench and on the wall.",
        caption: "",
      },
      processIntro:
        "The visit comes before fitting. Study and quote precede installation, filling and maintenance. In Marrakech, the floor and the dust set the pace.",
      process: [
        "Measure the distances between meter, wet rooms and discharges, and see whether the floor is still open.",
        "Draw supply, drains, and if relevant the floor or the hammam. The quote separates those lots.",
        "Install, fill with water, protect waiting points still open from dust, and check the falls.",
        "Leave inspection points, manifolds and valves reachable, including in a garden that will be planted.",
      ],
      faqs: [
        {
          question: "How does a plumber in Marrakech differ from the coast?",
          answer:
            "Villas lengthen the networks and dust threatens open drains. Sea humidity and salt are not the subject. Casablanca has its page for coastal buildings.",
        },
        {
          question: "Is the Palmeraie treated like a Guéliz apartment?",
          answer:
            "No. The Palmeraie adds the garden and several distant wet rooms. Guéliz adds the riser and the co-ownership. The survey does not start from the same point.",
        },
        {
          question: "Does underfloor heating serve in summer?",
          answer:
            "No. It answers cool nights, not the heat of the day. That heat is treated with air conditioning. The floor is decided only if the screed is not done.",
        },
        {
          question: "What does a beldi hammam include?",
          answer:
            "Heating, steam and water. In Marrakech, the room has a chance to exist mainly in certain villa types.",
        },
        {
          question: "Should air conditioning be planned at the same time?",
          answer:
            "For condensate, yes. A villa ducted system produces water that must leave. The Marrakech air-conditioning page and the ducted guide describe the air; the discharge is plumbing.",
        },
        {
          question: "How do I organise the visit?",
          answer:
            "WhatsApp at 06 60 98 96 98, through the button on the page. Specify Palmeraie, Hivernage, Guéliz or another district, and whether the floor is still open.",
        },
      ],
      links: [
        link("/climatisation-marrakech", "Air conditioning in Marrakech"),
        link("/plomberie-casablanca", "Plumber in Casablanca"),
        link("/plomberie-rabat", "Plumber in Rabat"),
        link("/ventilation-marrakech", "Ventilation in Marrakech"),
        ...sharedEn,
      ],
      breadcrumbs: [homeEn, servicesEn, plumbEn, { name: "Plumber in Marrakech" }],
    },
    {
      title: "سباك مراكش: النخيل وبناء جديد",
      description:
        "سباك في مراكش: سباكة الفيلات والعمارات والبناء الجديد، مع تدفئة أرضية وحمام بلدي. دراسة في الموقع قبل التركيب وبعد قياس المسافات بين الغرف هناك.",
      serviceType: "السباكة",
      h1: "سباك في مراكش",
      headings: {
        services: "شبكات طويلة وأرضية وحمام",
        comparison: "النخيل والإيفرناج وكليز",
        process: "قبل أن تُغلق الأرض",
        faq: "أسئلة لسباك في مراكش",
      },
      lead: [
        "يحدد السباك في مراكش أطوالاً، لا رطوبة الساحل. في النخيل تعزل الفيلا الحمامات بعضها عن بعض وتطيل الحديقة الأنابيب. في الإيفرناج وكليز تعود العمارات والأعمدة المشتركة ووصول الملكية المشتركة. يسد غبار الأوراش المفتوحة مصرفاً تُرك بلا حماية.",
        "تغطي السباكة التغذية والتصريف وغرف الماء في الفيلات والعمارات والبناء الجديد. للتدفئة الأرضية معنى لليالي الباردة، خاصة إذا لم تُصب البلاطة. يُحكم الحمام البلدي في غرفة معدة له، شائعة في الفيلات الكبيرة، لا في محل بلا صرف. يأتي عرض السعر بعد رؤية هذه المسافات.",
      ],
      servicesIntro:
        "الحرارة الجافة لا تغيّر الميول. تغيّر الورشة: شمس وغبار، وفيلات حماماتها بعيدة عن العداد.",
      services: [
        {
          title: "التغذية والتصريف",
          body: "في النخيل يعبر المسار أحياناً حديقة قبل بلوغ جناح. تُقرر الأقطار ونقاط التفتيش على هذا المسار، لا على مخطط منزل مدينة. في كليز تُفتح أولاً مسألة العمود القائم. نقطة انتظار سدها غبار الورشة تُلاحظ، ولا تُخمَّن.",
        },
        {
          title: "التدفئة الأرضية",
          body: "يمكن أن تبرد الليالي، نحو أوريكا أكثر مما في المدينة. توضع الحلقات قبل المونة، في بناء جديد. الفيلا المبلطة ليست لها دائماً الاحتياطي. حر بعد الظهر يبقى موضوع تكييف، لا موضوع أرضية.",
        },
        {
          title: "حمام بلدي",
          body: "لفيلات النخيل غالباً غرفة يمكن أن تستقبل التدفئة والماء والبخار. يُتحقق من الحجم والميل والمدخل قبل التأكيد. شقة في الإيفرناج بلا هذه الغرفة لا تصبح حماماً بجهاز يوضع في حمّام صغير جداً.",
        },
        {
          title: "الإصلاح والصيانة",
          body: "تسرب على مسار طويل، أو مصرف محمّل بالغبار، أو تكاثف نظام قنوات بلا صرف: يحدد الإصلاح أولاً. تفترض الصيانة نقاط تفتيش وصمامات لم تُدفن في الحديقة أو تحت الكسوة.",
        },
      ],
      comparisonIntro:
        "النخيل والإيفرناج وكليز لا يشتركون في المسافات ولا في عمر الأعمدة. يضيف البناء الجديد تقويم المونة.",
      points: [
        {
          title: "الفيلات",
          body: "عدة حمامات، وحمام بلدي ممكن، وأرضية إذا كانت الأرض مفتوحة، ووصلات تطيلها الحديقة. تكييف القنوات في هذه الفيلات يصرف ماء أيضاً: يُخطط الصرف في الوقت نفسه، لا بعد الغرس.",
        },
        {
          title: "العمارات",
          body: "يعيد الإيفرناج وكليز الأعمدة والملكيات المشتركة. يُتحقق من الوصول إلى المجرى ومن الاتفاق على نقطة انتظار جديدة قبل عرض السعر. الفيلا المنعزلة ليس لها هذه الخطوة.",
        },
        {
          title: "البناء الجديد",
          body: "هذه اللحظة البسيطة الوحيدة للتدفئة الأرضية ولانتظارات الحمام. يفرض غبار الورشة حماية المصارف المفتوحة. بعد صب المونة تُحكم الشبكة بما حُجز.",
        },
      ],
      image: {
        alt: "دائرة تدفئة حمام: نحاس على الأرض وعلى المقعد وعلى الجدار.",
        caption: "",
      },
      processIntro:
        "تُزار قبل التركيب. تسبق الدراسة وعرض السعر التركيب وملء الماء والصيانة. في مراكش تعطي الأرض والغبار الإيقاع.",
      process: [
        "قياس المسافات بين العداد وغرف الماء والمصارف، ورؤية إن كانت الأرض ما زالت مفتوحة.",
        "رسم التغذية والمصارف، وعند الحاجة الأرضية أو الحمام. يفصل عرض السعر هذه الصفقات.",
        "التركيب وملء الماء وحماية نقاط الانتظار ما زالت مفتوحة من الغبار، ومراقبة الميول.",
        "ترك نقاط التفتيش والمجمعات والصمامات في المتناول، بما في ذلك حديقة ستُغرس.",
      ],
      faqs: [
        {
          question: "بماذا يختلف سباك في مراكش عن الساحل؟",
          answer:
            "تطيل الفيلات الشبكات ويهدد الغبار المصارف المفتوحة. الرطوبة البحرية والملح ليسا الموضوع. للدار البيضاء صفحتها لعمارات الساحل.",
        },
        {
          question: "هل يُعالَج النخيل كشقة في كليز؟",
          answer:
            "لا. يضيف النخيل الحديقة وعدة غرف ماء بعيدة. يضيف كليز العمود والملكية المشتركة. المعاينة ليس لها نقطة الانطلاق نفسها.",
        },
        {
          question: "هل تخدم التدفئة الأرضية في الصيف؟",
          answer:
            "لا. تجيب عن الليالي الباردة، لا عن حر النهار. يُعالَج هذا الحر بالتكييف. لا تُقرر الأرضية إلا إذا لم تُنجز المونة.",
        },
        {
          question: "ماذا يشمل الحمام البلدي؟",
          answer:
            "التدفئة والبخار والماء. في مراكش تكون للغرفة فرصة الوجود خاصة في بعض أنواع الفيلات.",
        },
        {
          question: "هل يجب توقع التكييف في الوقت نفسه؟",
          answer:
            "للتكاثف، نعم. ينتج نظام قنوات الفيلا ماء يجب أن يخرج. تصف صفحة التكييف في مراكش ودليل القنوات الهواء؛ الصرف سباكة.",
        },
        {
          question: "كيف أنظم الزيارة؟",
          answer:
            "واتساب على 06 60 98 96 98، عبر زر الصفحة. حددوا النخيل أو الإيفرناج أو كليز أو حياً آخر، وهل الأرض ما زالت مفتوحة.",
        },
      ],
      links: [
        link("/climatisation-marrakech", "التكييف في مراكش"),
        link("/plomberie-casablanca", "سباك في الدار البيضاء"),
        link("/plomberie-rabat", "سباك في الرباط"),
        link("/ventilation-marrakech", "التهوية في مراكش"),
        ...sharedAr,
      ],
      breadcrumbs: [homeAr, servicesAr, plumbAr, { name: "سباك في مراكش" }],
    }
  ),

  "plomberie-rabat": pair(
    {
      title: "Rabat plumber: Souissi, Agdal",
      description:
        "Plumber in Rabat: plumbing for villas, buildings and new builds, underfloor heating and a beldi hammam. Visit, quote and on-site leak repair.",
      serviceType: "Plumbing",
      h1: "Plumber in Rabat",
      headings: {
        services: "Risers, floor and hammam",
        comparison: "Agdal, Souissi and Hay Riad",
        process: "See the riser before the quote",
        faq: "Questions for a plumber in Rabat",
      },
      lead: [
        "A plumber in Rabat meets two cities in the same commune. Agdal: older apartments, narrow risers, bathrooms already tiled. Souissi and Hay Riad: villas and recent houses, several bathrooms, sometimes a floor still open for heating. Ocean humidity mainly concerns the air of wet rooms, which is ventilated by a network other than plumbing.",
        "The request covers supply, drainage, new work as well as renovation. Underfloor heating is discussed because the winter is humid, provided the screed is not poured. A beldi hammam is looked at in villas that have a room for it, not in an Agdal apartment without volume. The quote lists what was seen, not a city package.",
      ],
      servicesIntro:
        "A takeover of an old riser, the network of a villa, and the lots that are laid only before the screed are kept apart.",
      services: [
        {
          title: "Supply and drainage",
          body: "In Agdal, work starts with the existing stack and with what the co-ownership lets be changed. In Souissi, lengths between the bathrooms of a large house count more than the riser. Falls are measured. A drain that is too high is not caught up on a plan.",
        },
        {
          title: "Underfloor heating",
          body: "Hay Riad and Souissi builds are the useful case: the slab can still take the loops, and the humid winter gives a reason to heat from the floor. Agdal, already finished, rarely offers that reserve. The heat source is often an air-to-water heat pump, to be confirmed on its page.",
        },
        {
          title: "Beldi hammam",
          body: "A villa in Souissi can have the volume. Supply, discharge and heating are checked before going further. Extracting very humid air is not plumbing: it is coordinated with the extraction page, and with the CMV guide for villas in Rabat.",
        },
        {
          title: "Repair and maintenance",
          body: "A leak in an apartment often goes through the riser and the neighbour below. The repair identifies that circuit before opening. In a villa, it follows a longer run. Maintenance exists only if the valves stayed visitable after fitting.",
        },
      ],
      comparisonIntro:
        "Agdal is renovated. Souissi and Hay Riad are built or extended. The plumber does not bring the same tools or the same calendar.",
      points: [
        {
          title: "Villas",
          body: "Several wet rooms, a garden, sometimes a hammam and a floor. Noise and the place of an outdoor heat pump are judged with the air conditioning, because the unit and the water networks arrive on the same plot.",
        },
        {
          title: "Buildings",
          body: "Agdal concentrates shared risers and limited access. A new bathroom is not promised without seeing the stack. The building manager is part of the visit, as for an air-conditioning unit on the facade.",
        },
        {
          title: "New builds",
          body: "Hay Riad lets plumbing, the floor and air-conditioning waiting points be reserved before the finishes. That is also the moment to leave hatches. A house already handed over is treated as a renovation, with the remaining heights.",
        },
      ],
      image: {
        alt: "Copper network of a hammam, laid on the benches, the floor and the walls.",
        caption: "",
      },
      processIntro:
        "The sequence stays visit, study, quote, installation, commissioning and maintenance. In Rabat, the quote is not written before Agdal has been distinguished from a new villa.",
      process: [
        "Identify the district, the age of the risers, the number of wet rooms and the state of the floor.",
        "Study routes and diameters. The quote separates the takeover, new work, the floor and the hammam.",
        "Install, fill with water, check the drains and the tightness of a floor before the screed.",
        "Leave the parts reachable. Coordinate extraction from wet rooms: that is not a water pipe.",
      ],
      faqs: [
        {
          question: "Are Agdal and Souissi treated together?",
          answer:
            "No. Agdal is mainly risers and renovations. Souissi and Hay Riad are villas, sometimes an open floor, sometimes a hammam. The visit starts with that distinction.",
        },
        {
          question: "Is underfloor heating systematic in Rabat?",
          answer:
            "No. The humid winter makes it useful when the screed is not done. In an apartment already tiled, height is often missing. The loops are laid in the screed, before the floor is finished.",
        },
        {
          question: "Who looks after the air of bathrooms?",
          answer:
            "Extraction and CMV, not the drain pipe. The ventilation guide for a villa in Rabat and the extraction page describe the air. Plumbing provides the water.",
        },
        {
          question: "Is a leak at the neighbour a renovation?",
          answer:
            "Not necessarily. The repair looks for the riser or the joint involved. A full takeover is decided only once the circuit has been seen, and with access to the building.",
        },
        {
          question: "Should air conditioning be linked?",
          answer:
            "Yes for condensate, which must join a real drain. The Rabat air-conditioning page describes the units. The water discharge is noted during the plumbing visit.",
        },
        {
          question: "Which WhatsApp number should I use?",
          answer:
            "06 60 98 96 98, through the button on this page. It is the only number on the site. Give Agdal, Souissi or Hay Riad, and whether the floor is still open.",
        },
      ],
      links: [
        link("/climatisation-rabat", "Air conditioning in Rabat"),
        link("/plomberie-casablanca", "Plumber in Casablanca"),
        link("/plomberie-marrakech", "Plumber in Marrakech"),
        link("/ventilation-rabat", "Ventilation in Rabat"),
        ...sharedEn,
      ],
      breadcrumbs: [homeEn, servicesEn, plumbEn, { name: "Plumber in Rabat" }],
    },
    {
      title: "سباك الرباط: السويسي وأكدال",
      description:
        "سباك في الرباط: سباكة الفيلات والعمارات والبناء الجديد، مع تدفئة أرضية وحمام بلدي. زيارة وعرض سعر وإصلاح في المكان بعد المعاينة بين الأحياء.",
      serviceType: "السباكة",
      h1: "سباك في الرباط",
      headings: {
        services: "أعمدة وأرضية وحمام",
        comparison: "أكدال والسويسي وحي الرياض",
        process: "رؤية العمود قبل عرض السعر",
        faq: "أسئلة لسباك في الرباط",
      },
      lead: [
        "يلقى السباك في الرباط مدينتين في الجماعة نفسها. أكدال: شقق أقدم وأعمدة ضيقة وحمامات مبلطة أصلاً. السويسي وحي الرياض: فيلات ومنازل حديثة وعدة حمامات، وأحياناً أرض ما زالت مفتوحة للتدفئة. تخص رطوبة المحيط أساساً هواء غرف الماء، الذي يُهوّى بشبكة غير السباكة.",
        "يشمل الطلب التغذية والتصريف، البناء الجديد كما التجديد. تُناقش التدفئة الأرضية لأن الشتاء رطب، بشرط ألا تكون المونة مصبوبة. يُنظر الحمام البلدي في الفيلات التي لها غرفة له، لا في شقة أكدال بلا حجم. يسرد عرض السعر ما شوهد، لا باقة مدينة.",
      ],
      servicesIntro:
        "يُفصل استئناف عمود قديم، وشبكة فيلا، والصفقات التي لا تُركَّب إلا قبل المونة.",
      services: [
        {
          title: "التغذية والتصريف",
          body: "في أكدال يبدأ العمل بالمجرى القائم وبما تسمح الملكية المشتركة بتغييره. في السويسي تهم الأطوال بين حمامات منزل كبير أكثر من العمود. تُقاس الميول. مصرف أعلى مما ينبغي لا يُستدرك على مخطط.",
        },
        {
          title: "التدفئة الأرضية",
          body: "حي الرياض وبناء السويسي هما الحال المفيدة: ما زالت البلاطة تستطيع أخذ الحلقات، ويعطي الشتاء الرطب سبباً للتدفئة من الأرض. أكدال المكسو نادراً ما يقدّم هذا الاحتياطي. مصدر الحرارة غالباً مضخة هواء-ماء، تُؤكد في صفحتها.",
        },
        {
          title: "حمام بلدي",
          body: "يمكن أن يكون لفيلا في السويسي الحجم. يُتحقق من المدخل والصرف والتدفئة قبل المضي. شفط الهواء الشديد الرطوبة ليس سباكة: يُنسَّق مع صفحة الشفط، ومع دليل التهوية الميكانيكية لفيلات الرباط.",
        },
        {
          title: "الإصلاح والصيانة",
          body: "تسرب في شقة يمر غالباً بالعمود وبالجار في الأسفل. يحدد الإصلاح هذه الدائرة قبل الفتح. في الفيلا يتبع مساراً أطول. لا توجد الصيانة إلا إذا بقيت الصمامات قابلة للزيارة بعد التركيب.",
        },
      ],
      comparisonIntro:
        "يُجدَّد أكدال. يُبنى السويسي وحي الرياض أو يُوسَّعان. لا يأتي السباك بالعدة نفسها ولا بالتقويم نفسه.",
      points: [
        {
          title: "الفيلات",
          body: "عدة غرف ماء وحديقة وأحياناً حمام وأرضية. يُحكم الضجيج وموضع مضخة خارجية مع التكييف، لأن الوحدة وشبكات الماء تصل إلى القطعة نفسها.",
        },
        {
          title: "العمارات",
          body: "يركّز أكدال الأعمدة المشتركة والوصول المحدود. لا يُوعد بحمام جديد من دون رؤية المجرى. اتحاد الملاك جزء من الزيارة، كما لوحدة تكييف على الواجهة.",
        },
        {
          title: "البناء الجديد",
          body: "يسمح حي الرياض بحجز السباكة والأرضية وانتظارات التكييف قبل التشطيبات. هذه أيضاً لحظة ترك فتحات. المنزل المسلَّم يُعالَج كتجديد، بالارتفاعات المتبقية.",
        },
      ],
      image: {
        alt: "شبكة نحاس لحمام، موضوعة على المقاعد والأرض والجدران.",
        caption: "",
      },
      processIntro:
        "يبقى التسلسل زيارة ودراسة وعرض سعر وتركيباً وتشغيلاً وصيانة. في الرباط لا يُكتب عرض السعر قبل تمييز أكدال عن فيلا جديدة.",
      process: [
        "تحديد الحي وعمر الأعمدة وعدد غرف الماء وحال الأرض.",
        "دراسة المسارات والأقطار. يفصل عرض السعر الاستئناف والبناء الجديد والأرضية والحمام.",
        "التركيب وملء الماء ومراقبة المصارف وإحكام أرضية قبل المونة.",
        "ترك الأعضاء في المتناول. تنسيق شفط الغرف الرطبة: هذا ليس أنبوب ماء.",
      ],
      faqs: [
        {
          question: "هل يُعالَج أكدال والسويسي معاً؟",
          answer:
            "لا. أكدال أعمدة وتجديدات أساساً. السويسي وحي الرياض فيلات، وأحياناً أرض مفتوحة، وأحياناً حمام. تبدأ الزيارة بهذا التمييز.",
        },
        {
          question: "هل التدفئة الأرضية منهجية في الرباط؟",
          answer:
            "لا. يجعلها الشتاء الرطب مفيدة عندما لا تكون المونة منجزة. في شقة مبلطة أصلاً يغيب الارتفاع غالباً. تقول صفحة التدفئة الأرضية كيف توضع الحلقات.",
        },
        {
          question: "من يتولى هواء الحمامات؟",
          answer:
            "الشفط والتهوية الميكانيكية، لا أنبوب التصريف. يصف دليل التهوية لفيلا في الرباط وصفحة الشفط الهواء. تؤمّن السباكة الماء.",
        },
        {
          question: "هل تسرب عند الجار تجديد؟",
          answer:
            "ليس بالضرورة. يبحث الإصلاح عن العمود أو الوصلة المعنية. لا يُقرر استئناف كامل إلا بعد رؤية الدائرة، ومع الوصول إلى العمارة.",
        },
        {
          question: "هل يجب ربط التكييف؟",
          answer:
            "نعم للتكاثف، الذي يجب أن يلتحق بمصرف حقيقي. تصف صفحة التكييف في الرباط الأجهزة. يُسجَّل صرف الماء أثناء زيارة السباكة.",
        },
        {
          question: "أي رقم واتساب أستعمل؟",
          answer:
            "06 60 98 96 98، عبر زر هذه الصفحة. هو الرقم الوحيد في الموقع. اذكروا أكدال أو السويسي أو حي الرياض، وهل الأرض ما زالت مفتوحة.",
        },
      ],
      links: [
        link("/climatisation-rabat", "التكييف في الرباط"),
        link("/plomberie-casablanca", "سباك في الدار البيضاء"),
        link("/plomberie-marrakech", "سباك في مراكش"),
        link("/ventilation-rabat", "التهوية في الرباط"),
        ...sharedAr,
      ],
      breadcrumbs: [homeAr, servicesAr, plumbAr, { name: "سباك في الرباط" }],
    }
  ),
};
