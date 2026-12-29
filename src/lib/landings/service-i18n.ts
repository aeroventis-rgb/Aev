import type { LandingTranslation } from "@/lib/landings/types";

const homeEn = { name: "Home", pathname: "/" } as const;
const homeAr = { name: "الرئيسية", pathname: "/" } as const;
const acEn = { name: "Air conditioning", pathname: "/climatisation" } as const;
const acAr = { name: "التكييف", pathname: "/climatisation" } as const;
const servicesEn = { name: "Our services", pathname: "/nos-services" } as const;
const servicesAr = { name: "خدماتنا", pathname: "/nos-services" } as const;
const ductedEn = { name: "Ducted air conditioning", pathname: "/climatisation-gainable" } as const;
const ductedAr = { name: "التكييف بالقنوات", pathname: "/climatisation-gainable" } as const;

export const serviceTranslations: Record<string, { en: LandingTranslation; ar: LandingTranslation }> = {
  climatisation: {
    en: {
      title: "AC installation in Casablanca",
      description:
        "Air-conditioning installation in Casablanca: split, ducted and VRF after a survey of the home. Supply and fitting of brands shown on the homepage.",
      serviceType: "Air conditioning",
      h1: "Air-conditioning installation in Casablanca",
      headings: {
        services: "Split, ducted and VRF",
        comparison: "Compare the systems",
        process: "From the visit to maintenance",
        faq: "Questions on installation in Casablanca",
      },
      lead: [
        "Air-conditioning installation in Casablanca starts from the home, not from a capacity per square metre. Casablanca, Mohammedia, Tamaris and Rabat bring coastal humidity. Marrakech brings dry heat and roofs that take the full sun. Bouskoura and Zenata add dust from new estates and building sites. AEROVENTIS is an air-conditioning company in Casablanca: the site is studied before a split, a ducted system or a VRF is proposed.",
        "Supply of the units is part of the job. For anyone looking for an air-conditioning supplier in Casablanca, AEROVENTIS installs the brands already shown on the homepage. This is installation work, not a resale counter. Neighbourhood detail sits on each city page.",
      ],
      servicesIntro:
        "Three families of units cover the installation, in Casablanca as in the other cities: villas, apartments and small commercial premises.",
      services: [
        {
          title: "Split and multi-split",
          body: "One or more wall units, when the ceiling void is too low or only a few rooms need treating.",
        },
        {
          title: "Ducted",
          body: "A duct network in the ceiling void, for a villa or an open floor where the unit can be hidden and the air spread.",
        },
        {
          title: "VRF",
          body: "Several indoor units on one circuit, when few outdoor units have to serve many rooms.",
        },
      ],
      comparisonIntro:
        "The table compares the principles of an installation in Casablanca or elsewhere. It does not replace the survey: a villa in the Palmeraie and an apartment in Agdal do not start from the same plan.",
      localFit: {
        split: "Useful in apartments in Casablanca and Rabat, and in Marrakech for one exposed room while a full network is still pending.",
        gainable:
          "Relevant for villas, in a new build in Bouskoura or Hay Riad, and in a renovation when the corridor can lose a few centimetres.",
        vrv: "Kept for buildings and professional premises, where the building rules limit outdoor units on the facade.",
      },
      processIntro:
        "The sequence of an installation is the same from one city to the next. What the visit looks at changes: salt air, dust or ceiling height.",
      process: [
        "Survey of the home, the orientation and the possible place for the outdoor units.",
        "Choice of the system from that survey, room by room, with no single ratio.",
        "Pipework, condensate drains, vacuum and a check of supply-air temperatures.",
        "Filters and periodic checks, with a dedicated page for Casablanca.",
      ],
      faqs: [
        {
          question: "Which page should I read for my city?",
          answer:
            "Casablanca, Rabat, Marrakech, Mohammedia, Bouskoura, Tamaris and Zenata each have a page. VRF, ducted air conditioning in Casablanca and maintenance in Casablanca also have their own pages.",
        },
        {
          question: "Does the same unit suit the three cities?",
          answer:
            "No. Coastal humidity and salt air are not treated like the dry heat and dust of Marrakech. Sizing starts from the site.",
        },
        {
          question: "Where does an air-conditioning installation in Casablanca start?",
          answer:
            "With the number of rooms and the height available in the ceiling. A split serves few rooms. A ducted system needs a ceiling void. VRF is for a set of rooms. Casablanca neighbourhoods are detailed on the city page.",
        },
        {
          question: "Do you work outside these cities?",
          answer:
            "AEROVENTIS works in Casablanca, Rabat, Marrakech, Mohammedia, Bouskoura, Tamaris and Zenata. For another area, the contact page is where the project can be described.",
        },
        {
          question: "Is ventilation included in air conditioning?",
          answer:
            "No. Air conditioning treats temperature. Fresh air is on the ventilation page. Extraction and smoke control have their own pages: they are not the same networks.",
        },
        {
          question: "Should maintenance be planned from the install?",
          answer:
            "Yes, at least washing the filters and a check before the hot season. In Casablanca, the AC maintenance Casablanca page describes the visit.",
        },
      ],
      links: [
        { href: "/climatisation-casablanca", label: "Air conditioning in Casablanca" },
        { href: "/climatisation-rabat", label: "Air conditioning in Rabat" },
        { href: "/climatisation-marrakech", label: "Air conditioning in Marrakech" },
        { href: "/climatisation-mohammedia", label: "Air conditioning in Mohammedia" },
        { href: "/climatisation-bouskoura", label: "Air conditioning in Bouskoura" },
        { href: "/climatisation-tamaris", label: "Air conditioning in Tamaris" },
        { href: "/climatisation-zenata", label: "Air conditioning in Zenata" },
        { href: "/ventilation", label: "Ventilation" },
        { href: "/plomberie", label: "Plumbing" },
        { href: "/extraction", label: "Air extraction" },
        { href: "/desenfumage", label: "Smoke control" },
        { href: "/climatisation-vrf", label: "VRF air conditioning" },
        { href: "/climatisation-gainable", label: "Ducted air conditioning" },
        { href: "/pompe-a-chaleur-air-eau", label: "Air-to-water heat pump" },
        { href: "/entretien-climatisation-casablanca", label: "AC maintenance in Casablanca" },
        { href: "/zone-intervention", label: "Service area" },
        { href: "/blog/maitrisez-votre-climat", label: "Master your climate" },
        { href: "/contact", label: "Contact" },
      ],
      breadcrumbs: [homeEn, { name: "Air conditioning" }],
    },
    ar: {
      title: "تركيب التكييف في الدار البيضاء",
      description:
        "تركيب التكييف في الدار البيضاء: سبليت ونظام بالقنوات وVRF بعد دراسة المسكن. توريد وتركيب العلامات المعروضة في الصفحة الرئيسية، بعد المعاينة.",
      serviceType: "التكييف",
      h1: "تركيب التكييف في الدار البيضاء",
      headings: {
        services: "سبليت ونظام بالقنوات وVRF",
        comparison: "مقارنة الأنظمة",
        process: "من الزيارة إلى الصيانة",
        faq: "أسئلة حول التركيب في الدار البيضاء",
      },
      lead: [
        "تركيب التكييف في الدار البيضاء ينطلق من المسكن، لا من قدرة بالمتر المربع. الدار البيضاء والمحمدية وتماريس والرباط تفرض رطوبة الساحل. مراكش تفرض حرارة جافة وأسطحاً شديدة التعرض. بوسكورة وزناتة تضيفان غبار التجزئات والأوراش. AEROVENTIS شركة تكييف في الدار البيضاء: تدرس الموقع قبل اقتراح سبليت أو نظام بالقنوات أو VRF.",
        "توريد الأجهزة جزء من الورشة. لمن يبحث عن مورّد تكييف في الدار البيضاء، تركّب AEROVENTIS العلامات المعروضة أصلاً في الصفحة الرئيسية. هذا عمل تركيب، لا نشاط تجارة. تفصيل الأحياء موجود في صفحة كل مدينة.",
      ],
      servicesIntro:
        "ثلاث عائلات من الأجهزة تغطي التركيب، في الدار البيضاء كما في المدن الأخرى: فيلات وشقق ومجموعات خدمات صغيرة.",
      services: [
        {
          title: "سبليت ومتعدد السبليت",
          body: "وحدة جدارية أو أكثر، حين يكون فراغ السقف منخفضاً جداً أو حين لا تُعالَج إلا غرف قليلة.",
        },
        {
          title: "نظام بالقنوات",
          body: "شبكة قنوات في فراغ السقف، لفيلا أو طابق مفتوح يمكن فيه إخفاء الوحدة وتوزيع الهواء.",
        },
        {
          title: "VRF",
          body: "عدة وحدات داخلية على الدائرة نفسها، حين يجب أن تخدم وحدات خارجية قليلة غرفاً كثيرة.",
        },
      ],
      comparisonIntro:
        "يقارن الجدول مبادئ التركيب في الدار البيضاء أو في غيرها. لا يغني عن المعاينة: فيلا في النخيل وشقة في أكدال لا تنطلقان من المخطط نفسه.",
      localFit: {
        split: "مفيد في شقق الدار البيضاء والرباط، وفي مراكش لغرفة معرّضة ريثما تكتمل شبكة كاملة.",
        gainable: "مناسب للفيلات، في البناء الجديد ببوسكورة أو حي الرياض، وفي التجديد حين يستطيع الممر أن يفقد بضعة سنتيمترات.",
        vrv: "مخصص للعمارات والمحلات المهنية، حيث تحد قواعد البناية من الوحدات الخارجية على الواجهة.",
      },
      processIntro:
        "تسلسل التركيب واحد من مدينة إلى أخرى. ما تراه الزيارة يتغير: هواء مالح أو غبار أو ارتفاع السقف.",
      process: [
        "معاينة المسكن والاتجاه والمكان الممكن للوحدات الخارجية.",
        "اختيار النظام من هذه المعاينة، غرفة بغرفة، من دون نسبة واحدة.",
        "الوصلات وتصريف المكثفات والتفريغ ومراقبة درجات حرارة الدفع.",
        "الفلاتر والمراقبة الدورية، مع صفحة مخصصة للدار البيضاء.",
      ],
      faqs: [
        {
          question: "أي صفحة أقرأ حسب المدينة؟",
          answer:
            "للدار البيضاء والرباط ومراكش والمحمدية وبوسكورة وتماريس وزناتة صفحة لكل منها. لـ VRF وللنظام بالقنوات في الدار البيضاء وللصيانة في الدار البيضاء صفحاتها أيضاً.",
        },
        {
          question: "هل يناسب الجهاز نفسه المدن الثلاث؟",
          answer:
            "لا. رطوبة الساحل وهواؤه المالح لا يُعاملان كالحرارة الجافة وغبار مراكش. التحجيم ينطلق من الموقع.",
        },
        {
          question: "من أين يبدأ تركيب التكييف في الدار البيضاء؟",
          answer:
            "من عدد الغرف والارتفاع المتاح في السقف. السبليت يجهّز غرفاً قليلة. النظام بالقنوات يفترض فراغ سقف. VRF يستهدف مجموعة محلات. أحياء الدار البيضاء مفصّلة في صفحة المدينة.",
        },
        {
          question: "هل تتدخلون خارج هذه المدن؟",
          answer:
            "تتدخل AEROVENTIS في الدار البيضاء والرباط ومراكش والمحمدية وبوسكورة وتماريس وزناتة. لمنطقة أخرى، صفحة الاتصال هي مكان وصف المشروع.",
        },
        {
          question: "هل التهوية مشمولة في التكييف؟",
          answer:
            "لا. التكييف يعالج الحرارة. الهواء الجديد في صفحة التهوية. الشفط وشفط الدخان لهما صفحتاهما: ليست الشبكات نفسها.",
        },
        {
          question: "هل تُخطط الصيانة منذ التركيب؟",
          answer:
            "نعم، على الأقل غسل الفلاتر ومراقبة قبل الموسم الحار. في الدار البيضاء، تصف صفحة صيانة التكييف في الدار البيضاء الزيارة.",
        },
      ],
      links: [
        { href: "/climatisation-casablanca", label: "التكييف في الدار البيضاء" },
        { href: "/climatisation-rabat", label: "التكييف في الرباط" },
        { href: "/climatisation-marrakech", label: "التكييف في مراكش" },
        { href: "/climatisation-mohammedia", label: "التكييف في المحمدية" },
        { href: "/climatisation-bouskoura", label: "التكييف في بوسكورة" },
        { href: "/climatisation-tamaris", label: "التكييف في تماريس" },
        { href: "/climatisation-zenata", label: "التكييف في زناتة" },
        { href: "/ventilation", label: "التهوية" },
        { href: "/plomberie", label: "السباكة" },
        { href: "/extraction", label: "شفط الهواء" },
        { href: "/desenfumage", label: "شفط الدخان" },
        { href: "/climatisation-vrf", label: "تكييف VRF" },
        { href: "/climatisation-gainable", label: "التكييف بالقنوات" },
        { href: "/pompe-a-chaleur-air-eau", label: "مضخة حرارية هواء-ماء" },
        { href: "/entretien-climatisation-casablanca", label: "صيانة التكييف في الدار البيضاء" },
        { href: "/zone-intervention", label: "منطقة التدخل" },
        { href: "/blog/maitrisez-votre-climat", label: "تحكموا في مناخكم" },
        { href: "/contact", label: "اتصل بنا" },
      ],
      breadcrumbs: [homeAr, { name: "التكييف" }],
    },
  },

  "climatisation-gainable": {
    en: {
      title: "Ducted AC across three cities",
      description:
        "Ducted air conditioning in Casablanca: study of ducts, grilles and the ceiling void for villas and buildings. Neighbourhoods are on the city page.",
      serviceType: "Ducted air conditioning",
      h1: "Ducted air conditioning in Casablanca, Rabat and Marrakech",
      headings: {
        services: "Ducts, grilles and zoning",
        comparison: "Ducted, split or VRF",
        process: "From the ceiling to commissioning",
        faq: "Questions on ducted systems in Casablanca",
      },
      lead: [
        "Ducted air conditioning in Casablanca hides the unit in a ceiling void and distributes air through ducts. It is justified when several rooms must be treated without multiplying wall splits. It is not justified if the ceiling void does not exist and cannot be created.",
        "Neighbourhood detail for Casablanca — Anfa, California, Ain Diab and Bouskoura — is on the Casablanca ducted page. For Rabat and Marrakech, the choice of system is on each city's air-conditioning page.",
      ],
      servicesIntro:
        "Ducted air conditioning in Casablanca is not a hidden split. The study covers the ducts, the grilles, the return air and access to the filters.",
      services: [
        {
          title: "Duct network",
          body: "Sections, insulation and lengths to limit losses and noise, before the unit is even discussed.",
        },
        {
          title: "Grilles and return",
          body: "Placement of supply and return so air moves through the room, not only beside the grille.",
        },
        {
          title: "Zoning",
          body: "Zone dampers and thermostats when a suite and a living room should not share the same setpoint.",
        },
      ],
      comparisonIntro:
        "Even for ducted air conditioning in Casablanca, split and VRF remain options. Ducted suits only if the ceiling and the number of rooms allow it.",
      localFit: {
        split: "Still the right choice for one or two rooms, or when the ceiling cannot be lowered.",
        gainable:
          "Aimed at a villa and a large renovated apartment with a service corridor. The Casablanca page goes into neighbourhood detail.",
        vrv: "Takes over in a building where several homes or offices share the outdoor units.",
      },
      processIntro:
        "Installation is coordinated with the plasterer and the electrician. Without that coordination, the ducts arrive too late.",
      process: [
        "Check the clear height, the possible ceiling drops and the condensate route.",
        "Draw the network, the grilles and the place of the single outdoor unit.",
        "Install the unit and the ducts, then balance the airflows at commissioning.",
        "Leave a hatch: without access, the filter will not be cleaned.",
      ],
      faqs: [
        {
          question: "Is a ducted system always quieter than a split?",
          answer:
            "In the rooms, yes, if the unit is away from bedrooms and the ducts are insulated. A poorly sized network whistles. Discretion is decided at the study.",
        },
        {
          question: "Can one be installed in an apartment?",
          answer:
            "Only if a sufficient ceiling void exists or can be created, often in a corridor. Many California apartments do not have that height: the visit says so.",
        },
        {
          question: "Is a single outdoor unit enough?",
          answer:
            "That is the usual advantage for a villa. Capacity and placement depend on the duct length and the exposure, not on one standard model.",
        },
        {
          question: "Where can I read ducted air conditioning in Casablanca, neighbourhood by neighbourhood?",
          answer:
            "The ducted air-conditioning page for Casablanca covers Anfa, California, Ain Diab and Bouskoura. It points to the city's all-systems air-conditioning page.",
        },
        {
          question: "Does a ducted system heat?",
          answer:
            "In a reversible version, it can also heat. In Rabat, humid winters make that question useful. It is not a full heating system to size blindly.",
        },
        {
          question: "How does this relate to maintenance?",
          answer:
            "Filters, grilles and condensate drains are checked. The AC maintenance Casablanca page describes the visit on the coast.",
        },
      ],
      links: [
        { href: "/climatisation-gainable-casablanca", label: "Ducted AC in Casablanca" },
        { href: "/climatisation", label: "AC installation in Casablanca" },
        { href: "/climatisation-casablanca", label: "Air conditioning in Casablanca" },
        { href: "/climatisation-rabat", label: "Air conditioning in Rabat" },
        { href: "/climatisation-marrakech", label: "Air conditioning in Marrakech" },
        { href: "/entretien-climatisation-casablanca", label: "AC maintenance in Casablanca" },
        { href: "/zone-intervention", label: "Service area" },
        { href: "/blog/maitrisez-votre-climat", label: "Master your climate" },
        { href: "/contact", label: "Contact" },
      ],
      breadcrumbs: [homeEn, { name: "Ducted air conditioning" }],
    },
    ar: {
      title: "تكييف بالقنوات في ثلاث مدن",
      description:
        "تكييف بالقنوات في الدار البيضاء: دراسة القنوات والفتحات وفراغ السقف للفيلات والعمارات. تفصيل الأحياء في صفحة المدينة، بعد زيارة المسكن في المكان.",
      serviceType: "التكييف بالقنوات",
      h1: "التكييف بالقنوات في الدار البيضاء والرباط ومراكش",
      headings: {
        services: "القنوات والفتحات والتقسيم",
        comparison: "قنوات أو سبليت أو VRF",
        process: "من السقف إلى التشغيل",
        faq: "أسئلة حول النظام بالقنوات في الدار البيضاء",
      },
      lead: [
        "التكييف بالقنوات في الدار البيضاء يخفي الوحدة في سقف مستعار ويوزع الهواء عبر قنوات. يُبرَّر حين يجب معالجة عدة غرف من دون تكثير السبليت على الجدار. لا يُبرَّر إذا لم يوجد فراغ السقف ولا يمكن إنشاؤه.",
        "تفصيل أحياء الدار البيضاء — أنفا وكاليفورنيا وعين الذئاب وبوسكورة — في صفحة النظام بالقنوات للدار البيضاء. للرباط ومراكش، يُقرأ اختيار النظام في صفحات التكييف لكل مدينة.",
      ],
      servicesIntro:
        "التكييف بالقنوات في الدار البيضاء ليس سبليت مخفياً. الدراسة تخص القنوات والفتحات وراجع الهواء والوصول إلى الفلاتر.",
      services: [
        {
          title: "شبكة القنوات",
          body: "المقاطع والعزل والأطوال للحد من الفاقد والضجيج قبل الحديث عن الوحدة نفسها.",
        },
        {
          title: "الفتحات والراجع",
          body: "موضع الدفع والراجع كي يدور الهواء في الغرفة، لا قرب الشبكة فقط.",
        },
        {
          title: "التقسيم",
          body: "مخمدات ومنظمات حرارة للمنطقة حين لا ينبغي أن تكون الجناح وقاعة الجلوس على الضبط نفسه.",
        },
      ],
      comparisonIntro:
        "حتى في التكييف بالقنوات في الدار البيضاء، يبقى السبليت وVRF خيارين. النظام بالقنوات يناسب فقط إذا سمح السقف وعدد الغرف.",
      localFit: {
        split: "يبقى الخيار المناسب لغرفة أو غرفتين، أو حين لا يمكن إنزال السقف.",
        gainable: "يستهدف الفيلا والشقة الكبيرة المجددة ذات ممر تقني. صفحة الدار البيضاء تدخل في تفصيل الأحياء.",
        vrv: "يتولى الأمر في عمارة تتشارك فيها عدة مساكن أو مكاتب الوحدات الخارجية.",
      },
      processIntro: "يُنسَّق التركيب مع الجبّاس والكهربائي. من دون هذا التنسيق تصل القنوات متأخرة.",
      process: [
        "التحقق من الارتفاع الحر ومن إنزالات السقف الممكنة ومن مسار المكثفات.",
        "رسم الشبكة والفتحات ومكان الوحدة الخارجية الوحيدة.",
        "تركيب الوحدة والقنوات ثم موازنة التدفقات عند التشغيل.",
        "ترك فتحة: من دون وصول لن يُنظَّف الفلتر.",
      ],
      faqs: [
        {
          question: "هل النظام بالقنوات دائماً أهدأ من السبليت؟",
          answer:
            "داخل الغرف، نعم، إذا ابتعدت الوحدة عن غرف النوم وعُزلت القنوات. الشبكة سيئة التحجيم تصفر. الهدوء يُحسم في الدراسة.",
        },
        {
          question: "هل يمكن تركيبه في شقة؟",
          answer:
            "فقط إذا وُجد فراغ سقف كافٍ أو أمكن إنشاؤه، وغالباً في ممر. كثير من شقق كاليفورنيا ليس لها هذا الارتفاع: الزيارة تقول ذلك.",
        },
        {
          question: "هل تكفي وحدة خارجية واحدة؟",
          answer:
            "هذه هي الفائدة المعتادة للفيلا. القدرة والموضع يعتمدان على طول القنوات والتعرض، لا على نموذج واحد.",
        },
        {
          question: "أين أقرأ التكييف بالقنوات في الدار البيضاء، حياً بحياً؟",
          answer:
            "صفحة التكييف بالقنوات في الدار البيضاء تعالج أنفا وكاليفورنيا وعين الذئاب وبوسكورة. وتحيل إلى تكييف المدينة بكل الحلول.",
        },
        {
          question: "هل النظام بالقنوات يدفئ؟",
          answer:
            "في النسخة العكسية يمكنه أيضاً التدفئة. في الرباط تجعل الشتاءات الرطبة هذا السؤال مفيداً. ليست تدفئة قائمة بذاتها تُحجَّم على غير هدى.",
        },
        {
          question: "ما الصلة بالصيانة؟",
          answer:
            "تُراقب الفلاتر والفتحات والمكثفات. تصف صفحة صيانة التكييف في الدار البيضاء الزيارة على الساحل.",
        },
      ],
      links: [
        { href: "/climatisation-gainable-casablanca", label: "النظام بالقنوات في الدار البيضاء" },
        { href: "/climatisation", label: "تركيب التكييف في الدار البيضاء" },
        { href: "/climatisation-casablanca", label: "التكييف في الدار البيضاء" },
        { href: "/climatisation-rabat", label: "التكييف في الرباط" },
        { href: "/climatisation-marrakech", label: "التكييف في مراكش" },
        { href: "/entretien-climatisation-casablanca", label: "صيانة التكييف في الدار البيضاء" },
        { href: "/zone-intervention", label: "منطقة التدخل" },
        { href: "/blog/maitrisez-votre-climat", label: "تحكموا في مناخكم" },
        { href: "/contact", label: "اتصل بنا" },
      ],
      breadcrumbs: [homeAr, { name: "التكييف بالقنوات" }],
    },
  },

  "climatisation-gainable-casablanca": {
    en: {
      title: "Ducted AC in Casablanca homes",
      description:
        "Ducted air conditioning in Casablanca: study, ducts and grilles for villas in Anfa, California and Bouskoura, and apartments with a void at Ain Diab.",
      serviceType: "Ducted air conditioning",
      h1: "Ducted air conditioning in Casablanca",
      lead: [
        "Ducted air conditioning in Casablanca is decided ceiling by ceiling. In Bouskoura, a new build often lets a ceiling void be reserved in the corridors before plastering. In Anfa, some villas already have a service ceiling; others do not. In California, a large share of apartments lack the height: promising it without a visit would be false. Ain Diab adds corrosion of the outdoor unit, even when there is only one.",
        "This page covers only the hidden network in Casablanca. The principle of the ducts, for all the cities, is on the ducted air-conditioning page.",
      ],
      servicesIntro:
        "The installation covers the indoor unit, the ducts, the grilles, the return and the single outdoor unit.",
      services: [
        {
          title: "New build in Bouskoura",
          body: "Ducts are set with the plasterer and the electrician. A filter hatch is drawn before painting, not after.",
        },
        {
          title: "Anfa villas",
          body: "A corridor or a room whose ceiling can drop without cutting a door is sought. The outdoor unit is kept away from bedrooms because of neighbour noise.",
        },
        {
          title: "California and Ain Diab",
          body: "Apartments: the real ceiling void is measured. If it is missing, a split remains, as described on the city air-conditioning page. Near the sea, the single outdoor unit is protected from salt.",
        },
      ],
      comparisonIntro:
        "Even in Casablanca, a ducted system does not rule out split or VRF. It replaces them only when the ceiling and the number of rooms allow it.",
      localFit: {
        split: "Best choice in California and in Anfa apartments where a corridor cannot be lowered.",
        gainable: "Best choice in a new build in Bouskoura and in Anfa houses that already have a continuous false ceiling.",
        vrv: "Best choice for a small Anfa building or an office floor where several separate ducted systems would multiply outdoor units on the roof.",
      },
      processIntro:
        "A Casablanca ducted job fails when the ducts arrive after the plaster. Order matters more than the brand.",
      process: [
        "Measure the clear height in Anfa, California, Ain Diab or Bouskoura, and the condensate route to an existing stack.",
        "Draw ducts, grilles and return. Plan zoning only if the rooms have different uses.",
        "Install before finishes in Bouskoura, or in a ceiling opened in Anfa, then balance the airflows.",
        "Show the hatch to the client: without it, the maintenance on the dedicated page cannot be done.",
      ],
      faqs: [
        {
          question: "Can every California apartment take a ducted system?",
          answer:
            "No. Many do not have the ceiling void. The visit measures. If the height is missing, the Casablanca air-conditioning page points to a split.",
        },
        {
          question: "What does Bouskoura change?",
          answer:
            "A new build lets routes be reserved before plaster. Plots also let the outdoor unit sit further away. That is not the case of a top floor in California.",
        },
        {
          question: "Does Ain Diab damage a ducted system?",
          answer:
            "The indoor unit stays dry. The outdoor unit sees the salt. One outdoor unit is easier to protect and wash than five splits on the facade.",
        },
        {
          question: "Can bedrooms be set separately?",
          answer:
            "Yes, with zone dampers, if the network was planned for it. Adding them later on ducts that are already tight is not always possible.",
        },
        {
          question: "Is a ducted system noisy in a dense fabric like Anfa?",
          answer:
            "The unit must sit outside the bedrooms and the ducts must be insulated. A network that is too fast is heard. Balancing at commissioning is for that.",
        },
        {
          question: "Where can I read about maintenance and the other cities?",
          answer:
            "AC maintenance in Casablanca has its page. Rabat and Marrakech are on their air-conditioning pages. The ducted air-conditioning page restates the principle, without Casablanca neighbourhood detail.",
        },
      ],
      links: [
        { href: "/climatisation-gainable", label: "Ducted air conditioning" },
        { href: "/climatisation-casablanca", label: "Air conditioning in Casablanca" },
        { href: "/climatisation", label: "Air conditioning in Morocco" },
        { href: "/entretien-climatisation-casablanca", label: "AC maintenance in Casablanca" },
        { href: "/climatisation-rabat", label: "Air conditioning in Rabat" },
        { href: "/climatisation-marrakech", label: "Air conditioning in Marrakech" },
        { href: "/contact", label: "Contact" },
      ],
      breadcrumbs: [homeEn, ductedEn, { name: "Ducted air conditioning in Casablanca" }],
    },
    ar: {
      title: "تكييف بالقنوات لمساكن البيضاء",
      description:
        "تكييف بالقنوات في الدار البيضاء: دراسة وقنوات وفتحات لفيلات أنفا وكاليفورنيا وبوسكورة، ولشقق ذات سقف مستعار في عين الذئاب بعد قياس الارتفاع.",
      serviceType: "التكييف بالقنوات",
      h1: "التكييف بالقنوات في الدار البيضاء",
      lead: [
        "النظام بالقنوات في الدار البيضاء يُحسم سقفاً بسقف. في بوسكورة يسمح البناء الجديد غالباً بحجز فراغ في الممرات قبل الجبس. في أنفا لبعض الفيلات سقف تقني قائم؛ ولغيرها لا. في كاليفورنيا يفتقر جزء كبير من الشقق إلى الارتفاع: الوعد به من دون زيارة يكون غير صحيح. عين الذئاب تضيف تآكل الوحدة، حتى إن لم يكن هناك سوى واحدة.",
        "تعالج هذه الصفحة الشبكة المخفية في الدار البيضاء فقط. مبدأ القنوات، لمجموع المدن، في صفحة التكييف بالقنوات.",
      ],
      servicesIntro: "يشمل التركيب الوحدة الداخلية والقنوات والفتحات والراجع والوحدة الخارجية الوحيدة.",
      services: [
        {
          title: "بناء جديد في بوسكورة",
          body: "تُضبط القنوات مع الجبّاس والكهربائي. تُرسم فتحة الفلتر قبل الدهان، لا بعده.",
        },
        {
          title: "فيلات أنفا",
          body: "يُبحث عن ممر أو محل يمكن إنزال سقفه من دون قطع باب. تُبعد الوحدة عن غرف النوم بسبب ضجيج الجوار.",
        },
        {
          title: "كاليفورنيا وعين الذئاب",
          body: "الشقق: يُقاس فراغ السقف الحقيقي. إن غاب، يبقى السبليت، الموصوف في صفحة تكييف المدينة. قرب البحر تُحمى الوحدة الوحيدة من الملح.",
        },
      ],
      comparisonIntro:
        "حتى في الدار البيضاء لا يستبعد النظام بالقنوات السبليت ولا VRF. يحل محلهما فقط حين يسمح السقف وعدد الغرف.",
      localFit: {
        split: "أفضل خيار في كاليفورنيا وفي شقق أنفا التي لا يمكن إنزال ممر فيها.",
        gainable: "أفضل خيار في البناء الجديد ببوسكورة وفي منازل أنفا التي لها أصلاً سقف مستعار متصل.",
        vrv: "أفضل خيار لعمارة صغيرة في أنفا أو لطابق مكاتب حيث تكثر الوحدات على السطح إذا تعددت أنظمة القنوات المنفصلة.",
      },
      processIntro: "يفشل ورش القنوات في الدار البيضاء حين تصل القنوات بعد الجبس. الترتيب أهم من العلامة.",
      process: [
        "قياس الارتفاع الحر في أنفا أو كاليفورنيا أو عين الذئاب أو بوسكورة، ومسار المكثفات نحو مصرف قائم.",
        "رسم القنوات والفتحات والراجع. التخطيط للتقسيم فقط إذا اختلفت استعمالات الغرف.",
        "التركيب قبل التشطيبات في بوسكورة، أو في سقف مفتوح في أنفا، ثم موازنة التدفقات.",
        "إظهار الفتحة للعميل: من دونها لا يمكن إجراء صيانة الصفحة المخصصة.",
      ],
      faqs: [
        {
          question: "هل يمكن لكل شقق كاليفورنيا أن تنتقل إلى النظام بالقنوات؟",
          answer:
            "لا. كثير منها ليس له فراغ السقف. الزيارة تقيس. إذا غاب الارتفاع، توجّه صفحة التكييف في الدار البيضاء نحو سبليت.",
        },
        {
          question: "ماذا تغيّر بوسكورة؟",
          answer:
            "البناء الجديد يسمح بحجز الممرات قبل الجبس. القطع تسمح أيضاً بإبعاد الوحدة. ليس هذا حال طابق أخير في كاليفورنيا.",
        },
        {
          question: "هل تضر عين الذئاب بالنظام بالقنوات؟",
          answer:
            "الوحدة الداخلية في الجاف. الوحدة الخارجية ترى الملح. وحدة واحدة أسهل حماية وغسلاً من خمسة سبليت على الواجهة.",
        },
        {
          question: "هل يمكن ضبط غرف النوم على حدة؟",
          answer:
            "نعم بمخمدات منطقة، إذا خُططت الشبكة لذلك. إضافتها لاحقاً على قنوات ضيقة ليست ممكنة دائماً.",
        },
        {
          question: "هل النظام بالقنوات صاخب في نسيج كثيف مثل أنفا؟",
          answer:
            "يجب أن تكون الوحدة خارج غرف النوم وأن تُعزل القنوات. الشبكة السريعة جداً تُسمع. الموازنة عند التشغيل لهذا الغرض.",
        },
        {
          question: "أين أقرأ الصيانة والمدن الأخرى؟",
          answer:
            "لصيانة التكييف في الدار البيضاء صفحتها. الرباط ومراكش في صفحات التكييف الخاصة بهما. صفحة التكييف بالقنوات تذكّر بالمبدأ، من دون تفصيل أحياء الدار البيضاء.",
        },
      ],
      links: [
        { href: "/climatisation-gainable", label: "التكييف بالقنوات" },
        { href: "/climatisation-casablanca", label: "التكييف في الدار البيضاء" },
        { href: "/climatisation", label: "التكييف في المغرب" },
        { href: "/entretien-climatisation-casablanca", label: "صيانة التكييف في الدار البيضاء" },
        { href: "/climatisation-rabat", label: "التكييف في الرباط" },
        { href: "/climatisation-marrakech", label: "التكييف في مراكش" },
        { href: "/contact", label: "اتصل بنا" },
      ],
      breadcrumbs: [homeAr, ductedAr, { name: "التكييف بالقنوات في الدار البيضاء" }],
    },
  },

  "climatisation-vrf": {
    en: {
      title: "VRF air conditioning in Morocco",
      description:
        "VRF air conditioning in Morocco: one outdoor unit and several indoor units, for buildings, hotels and offices. Study and quote on WhatsApp after a visit.",
      serviceType: "VRF air conditioning",
      h1: "VRF air conditioning in Morocco: buildings, hotels and offices",
      headings: {
        services: "What the VRF study covers",
        comparison: "VRF, split or ducted",
        process: "The steps of a VRF project",
        faq: "Questions on VRF air conditioning",
      },
      lead: [
        "A VRF system links several indoor units to a single outdoor unit. VRF means the refrigerant flow varies. The refrigerant circulates in a shared network, and each room receives only the flow that is useful at that moment. On the French pages the same system is also named DRV.",
        "The outdoor unit sits on a roof, a terrace or in a ventilated plant room. Maintenance must stay possible. Indoor units are chosen room by room: wall-mounted if the ceiling cannot drop, cassette in a false ceiling of an office or a hall, ducted when a service corridor exists. These forms can share the same circuit.",
        "Some VRF systems offer heat recovery. A room that needs cooling and a room that needs heating then run at the same time, the circuit reusing part of the heat taken out. That is not the base arrangement. It is kept only if rooms truly have opposite needs at the same moment. Otherwise a reversible VRF is enough: it cools or it heats the whole.",
        "VRF suits buildings, hotels, offices, clinics, large villas and other commercial buildings, when many rooms must be treated without multiplying outdoor units on the facade. A small apartment stays simpler with a split. A villa with one continuous false ceiling is often better treated with a ducted system.",
        "AEROVENTIS starts from the building: heat-load study, sizing, indoor units, refrigerant networks, central control and commissioning. Maintenance is then framed on the maintenance-contract page. No price is shown. Casablanca, Rabat, Marrakech, Mohammedia, Bouskoura, Tamaris and Zenata each have a page. Local climate changes where the outdoor unit sits, not the VRF principle.",
      ],
      servicesIntro:
        "Six subjects are settled during the study, before the equipment is ordered. None of them is deduced from a floor area.",
      services: [
        {
          title: "Study and heat load",
          body: "Orientation, glazing, occupancy and hours. A hotel, offices and a clinic do not share the same profile. The survey is done on site.",
        },
        {
          title: "Sizing",
          body: "The capacity of the outdoor unit and of each indoor unit starts from the load. An outdoor unit that is too tight struggles in the hot hours. One that is too large stops and starts often.",
        },
        {
          title: "Indoor units",
          body: "Wall-mounted, cassette or ducted, sometimes all three on the same outdoor unit. The choice follows ceiling height and how air is spread.",
        },
        {
          title: "Refrigerant networks",
          body: "The pipework leaves the outdoor unit, passes through branches, then reaches each indoor unit. Lengths, rises and diameters are checked on the plan. Condensate is drained separately.",
        },
        {
          title: "Central control",
          body: "Each room can have its own setpoint. A central controller shows the zones, sets time bands and switches off empty rooms. Its place is decided before the finishes.",
        },
        {
          title: "Commissioning",
          body: "Vacuum, tightness check, opening of the refrigerant, then reading of supply-air temperatures and modes. Commissioning checks that the calculated network behaves as planned.",
        },
      ],
      comparisonIntro:
        "The table compares the three families. On a building, a hotel or offices, VRF is often the starting point. Split and ducted remain right for part of the building.",
      localFit: {
        split:
          "Useful for an isolated room or a space that does not justify a shared network. Several splits on the facade complicate follow-up of a building.",
        gainable:
          "Useful for a villa or an open floor with a continuous false ceiling and a single outdoor unit. Several separate ducted systems quickly recreate several outdoor units on the roof.",
        vrv: "Useful as soon as many rooms share few outdoor units, with different indoor units. Heat recovery is added only if opposite needs exist at the same time.",
      },
      image: {
        alt: "Outdoor air-conditioning units lined up on a roof, in an AEROVENTIS visual on placement and access for maintenance.",
        caption: "",
      },
      processIntro: "Four steps. What each one covers depends on the building, not on one standard model.",
      process: [
        "Site visit: number of rooms, ceiling heights, roof or plant-room access, electrical supply and condensate route. At this stage, VRF is not yet chosen.",
        "Heat-load study, choice of wall-mounted, cassette or ducted units, pipe routes and control scheme. The quote starts from this study. No price is published here.",
        "Install supports, pipework, units and the controller, then vacuum and commission. False ceilings are coordinated with the other trades.",
        "Filters, condensate, coils and a check of the modes. The visit framework is on the maintenance-contract page. The rhythm is set on the quote, according to the building.",
      ],
      faqs: [
        {
          question: "Are VRF and DRV the same thing?",
          answer:
            "Yes. VRF means variable refrigerant flow. DRV is the French name for the same idea. The principle is the same: one outdoor unit, several indoor units, a flow that adapts.",
        },
        {
          question: "Does VRF replace split and ducted systems?",
          answer:
            "No. Split stays suited to few rooms. Ducted stays suited to a volume with a continuous false ceiling. VRF takes over when many rooms share few outdoor units.",
        },
        {
          question: "Can cooling and heating run at the same time?",
          answer:
            "Only with heat recovery, if rooms have opposite needs at the same moment. A standard reversible VRF cools or heats the whole, not both at once.",
        },
        {
          question: "Which indoor units can be mixed?",
          answer:
            "Wall-mounted units, cassettes and ducted units can share the same circuit, within the outdoor unit and the pipe lengths. The mix is drawn room by room.",
        },
        {
          question: "In which cities can the project be studied?",
          answer:
            "In Casablanca, Rabat, Marrakech, Mohammedia, Bouskoura, Tamaris and Zenata. Each city has an air-conditioning page. The coast and Marrakech do not place the outdoor unit the same way.",
        },
        {
          question: "How do I ask for a quote, and is a price shown?",
          answer:
            "No price is shown. The WhatsApp button opens the conversation at 06 60 98 96 98. Give the city, the building and an idea of the number of rooms. The quote comes after the visit.",
        },
      ],
      links: [
        { href: "/climatisation-casablanca", label: "Air conditioning in Casablanca" },
        { href: "/climatisation-rabat", label: "Air conditioning in Rabat" },
        { href: "/climatisation-marrakech", label: "Air conditioning in Marrakech" },
        { href: "/climatisation-mohammedia", label: "Air conditioning in Mohammedia" },
        { href: "/climatisation-bouskoura", label: "Air conditioning in Bouskoura" },
        { href: "/climatisation-tamaris", label: "Air conditioning in Tamaris" },
        { href: "/climatisation-zenata", label: "Air conditioning in Zenata" },
        { href: "/climatisation", label: "Air conditioning" },
        { href: "/climatisation-gainable", label: "Ducted air conditioning" },
        { href: "/contrat-entretien", label: "Maintenance contract" },
        { href: "/nos-services", label: "Our services" },
        { href: "/zone-intervention", label: "Service area" },
        { href: "/contact", label: "Contact" },
      ],
      breadcrumbs: [homeEn, acEn, { name: "VRF air conditioning" }],
      cta: {
        title: "Quote on WhatsApp",
        body: "No price is shown. Write to 06 60 98 96 98 with the city, the building and a rough number of rooms. The quote follows the visit.",
        whatsapp: "Quote on WhatsApp",
      },
    },
    ar: {
      title: "تكييف VRF في المغرب",
      description:
        "تكييف VRF في المغرب: وحدة خارجية واحدة وعدة وحدات داخلية للعمارات والفنادق والمكاتب. الدراسة وعرض السعر عبر واتساب بعد زيارة المبنى في المكان.",
      serviceType: "تكييف VRF",
      h1: "تكييف VRF في المغرب: عمارات وفنادق ومكاتب",
      headings: {
        services: "ما تغطيه دراسة VRF",
        comparison: "VRF أو سبليت أو قنوات",
        process: "مراحل مشروع VRF",
        faq: "أسئلة حول تكييف VRF",
      },
      lead: [
        "يربط نظام VRF عدة وحدات داخلية بوحدة خارجية واحدة. VRF يعني أن تدفق وسيط التبريد متغير. يدور الوسيط في شبكة مشتركة، ولا يستقبل كل محل إلا التدفق المفيد في تلك اللحظة. في الصفحات الفرنسية يُسمّى النظام نفسه أيضاً DRV.",
        "توضع الوحدة على سطح أو تراس أو في محل تقني مهوى. يجب أن تبقى الصيانة ممكنة. تُختار الوحدات الداخلية محلاً بمحل: جدارية إذا لم ينزل السقف، كاسيت في سقف مستعار لمكتب أو بهو، بالقنوات حين يوجد ممر تقني. يمكن أن تجتمع هذه الأشكال على الدائرة نفسها.",
        "بعض أنظمة VRF تقترح استرجاع الحرارة. غرفة تطلب البرد وغرفة تطلب الحر تعملان حينئذ في الوقت نفسه، وتعيد الدائرة جزءاً من الحرارة المسحوبة. هذا ليس التركيب الأساسي. لا يُعتمد إلا إذا كانت لمحلات حاجات متعارضة فعلاً في اللحظة نفسها. وإلا يكفي VRF عكسي: يكيّف أو يدفئ المجموع.",
        "يناسب VRF العمارات والفنادق والمكاتب والعيادات والفيلات الكبيرة والمباني الخدمية الأخرى، حين يجب معالجة محلات كثيرة من دون تكثير الوحدات على الواجهة. الشقة الصغيرة تبقى أبسط بسبليت. الفيلا ذات سقف مستعار متصل واحد تُعالَج غالباً أفضل بنظام بالقنوات.",
        "تنطلق AEROVENTIS من المبنى: الميزان الحراري والتحجيم والوحدات الداخلية وشبكات وسيط التبريد والتنظيم المركزي والتشغيل. تُؤطَّر الصيانة بعد ذلك في صفحة عقد الصيانة. لا يُعرض أي سعر. للدار البيضاء والرباط ومراكش والمحمدية وبوسكورة وتماريس وزناتة صفحة لكل منها. المناخ المحلي يغيّر موضع الوحدة، لا مبدأ VRF.",
      ],
      servicesIntro: "ستة مواضيع تُحسم أثناء الدراسة، قبل طلب المعدات. لا يُستنتج أي منها من مساحة بالمتر المربع.",
      services: [
        {
          title: "الدراسة والميزان الحراري",
          body: "الاتجاه والزجاج والإشغال والمواقيت. الفندق والمكاتب والعيادة ليس لها الملف نفسه. المعاينة تتم في المكان.",
        },
        {
          title: "التحجيم",
          body: "قدرة الوحدة الخارجية وقدرة كل وحدة تنطلقان من الميزان. الوحدة الضيقة جداً تتعب في الساعات الحارة. الواسعة جداً تتوقف وتعود كثيراً.",
        },
        {
          title: "الوحدات الداخلية",
          body: "جدارية أو كاسيت أو بالقنوات، وأحياناً الثلاث على الوحدة نفسها. الاختيار يتبع ارتفاع السقف وطريقة نشر الهواء.",
        },
        {
          title: "شبكات وسيط التبريد",
          body: "تنطلق الوصلات من الوحدة وتمر بتفريعات ثم تصل إلى كل وحدة. تُراجع الأطوال والفروق والأقطار على المخطط. تُصرَّف المكثفات على حدة.",
        },
        {
          title: "التنظيم المركزي",
          body: "يمكن أن يكون لكل محل ضبطه. جهاز تحكم للمجموع يعرض المناطق ويضع نطاقاً زمنياً ويقطع المحلات الفارغة. يُحسم موضعه قبل التشطيبات.",
        },
        {
          title: "التشغيل",
          body: "التفريغ وفحص الإحكام وفتح الوسيط ثم قراءة درجات حرارة الدفع والأوضاع. التشغيل يتحقق من أن الشبكة المحسوبة تتصرف كما خُطط.",
        },
      ],
      comparisonIntro:
        "يقارن الجدول العائلات الثلاث. في عمارة أو فندق أو مكاتب يكون VRF غالباً نقطة الانطلاق. يبقى السبليت والنظام بالقنوات مناسبين لجزء من المبنى.",
      localFit: {
        split: "مفيد لغرفة معزولة أو محل لا يبرر شبكة مشتركة. عدة سبليت على الواجهة تعقّد متابعة العمارة.",
        gainable:
          "مفيد لفيلا أو طابق مفتوح بسقف مستعار متصل ووحدة واحدة. عدة أنظمة قنوات منفصلة تعيد بسرعة عدة وحدات على السطح.",
        vrv: "مفيد متى تشاركت محلات كثيرة وحدات قليلة، مع وحدات داخلية مختلفة. يُضاف استرجاع الحرارة فقط إذا وُجدت حاجات متعارضة في الوقت نفسه.",
      },
      image: {
        alt: "وحدات تكييف خارجية مصفوفة على سطح، في مشهد AEROVENTIS عن التموضع والوصول للصيانة.",
        caption: "",
      },
      processIntro: "أربع مراحل. محتوى كل منها يعتمد على المبنى، لا على نموذج واحد.",
      process: [
        "زيارة الموقع: عدد المحلات وارتفاعات السقف والوصول إلى السطح أو المحل التقني والتغذية الكهربائية ومسار المكثفات. في هذه المرحلة لم يُعتمد VRF بعد.",
        "الميزان الحراري واختيار الوحدات الجدارية أو الكاسيت أو القنوات ورسم الوصلات ومخطط التنظيم. عرض السعر ينطلق من هذه الدراسة. لا يُنشر أي سعر هنا.",
        "تركيب الحوامل والوصلات والوحدات وجهاز التحكم، ثم التفريغ والتشغيل. تُنسَّق الأسقف المستعارة مع المتدخلين الآخرين.",
        "الفلاتر والمكثفات والمبادلات ومراقبة الأوضاع. إطار الزيارات في صفحة عقد الصيانة. يُحدد الإيقاع في عرض السعر، حسب المبنى.",
      ],
      faqs: [
        {
          question: "هل VRF وDRV الشيء نفسه؟",
          answer:
            "نعم. VRF يعني تدفق الوسيط المتغير. DRV هو الاسم الفرنسي للفكرة نفسها. المبدأ واحد: وحدة خارجية، عدة وحدات داخلية، وتدفق يتكيف.",
        },
        {
          question: "هل يحل VRF محل السبليت والنظام بالقنوات؟",
          answer:
            "لا. يبقى السبليت مناسباً لغرف قليلة. يبقى النظام بالقنوات مناسباً لحجم بسقف مستعار متصل. يتولى VRF الأمر حين تتشارك محلات كثيرة وحدات قليلة.",
        },
        {
          question: "هل يمكن التكييف والتدفئة في الوقت نفسه؟",
          answer:
            "فقط مع استرجاع الحرارة، إذا كانت لمحلات حاجات متعارضة في اللحظة نفسها. VRF العكسي الكلاسيكي يكيّف أو يدفئ المجموع، لا الاثنين معاً.",
        },
        {
          question: "أي وحدات داخلية يمكن خلطها؟",
          answer:
            "يمكن أن تجتمع وحدات جدارية وكاسيت ووحدات بالقنوات على الدائرة نفسها، في حدود الوحدة وأطوال الوصلات. يُرسم الخلط غرفة بغرفة.",
        },
        {
          question: "في أي مدن يمكن دراسة المشروع؟",
          answer:
            "في الدار البيضاء والرباط ومراكش والمحمدية وبوسكورة وتماريس وزناتة. لكل مدينة صفحة تكييف. الساحل ومراكش لا يضعان الوحدة بالطريقة نفسها.",
        },
        {
          question: "كيف أطلب عرض سعر، وهل يُعرض سعر؟",
          answer:
            "لا يُعرض أي سعر. زر واتساب يفتح المحادثة على 06 60 98 96 98. اذكروا المدينة والمبنى وفكرة عن عدد المحلات. يأتي عرض السعر بعد الزيارة.",
        },
      ],
      links: [
        { href: "/climatisation-casablanca", label: "التكييف في الدار البيضاء" },
        { href: "/climatisation-rabat", label: "التكييف في الرباط" },
        { href: "/climatisation-marrakech", label: "التكييف في مراكش" },
        { href: "/climatisation-mohammedia", label: "التكييف في المحمدية" },
        { href: "/climatisation-bouskoura", label: "التكييف في بوسكورة" },
        { href: "/climatisation-tamaris", label: "التكييف في تماريس" },
        { href: "/climatisation-zenata", label: "التكييف في زناتة" },
        { href: "/climatisation", label: "التكييف" },
        { href: "/climatisation-gainable", label: "التكييف بالقنوات" },
        { href: "/contrat-entretien", label: "عقد الصيانة" },
        { href: "/nos-services", label: "خدماتنا" },
        { href: "/zone-intervention", label: "منطقة التدخل" },
        { href: "/contact", label: "اتصل بنا" },
      ],
      breadcrumbs: [homeAr, acAr, { name: "تكييف VRF" }],
      cta: {
        title: "عرض سعر على واتساب",
        body: "لا يُعرض أي سعر. اكتبوا على 06 60 98 96 98: المدينة والمبنى وفكرة عن عدد المحلات. عرض السعر يتبع الزيارة.",
        whatsapp: "عرض سعر على واتساب",
      },
    },
  },

  "contrat-entretien": {
    en: {
      title: "AC and plumbing service contract",
      description:
        "Maintenance contract for air conditioning and plumbing, for villas, buildings and new builds. Visits according to your needs, quoted via WhatsApp.",
      serviceType: "Maintenance contract",
      h1: "Maintenance contract for air conditioning and plumbing",
      headings: {
        services: "What a visit can include",
        comparison: "Why maintenance matters",
        process: "How the contract is set up",
        faq: "Questions on the maintenance contract",
      },
      lead: [
        "A maintenance contract is used to plan checks on equipment already in place. A filter loaded with dust lets less air through. A blocked condensate tray can overflow. A valve out of reach cannot be checked. The visit covers what is planned and reachable. It does not replace an installation study.",
        "The number of visits per year is adapted to each client. It is set on the quote: according to your needs, on quote. No rate is shown. The quote is personalised via WhatsApp, at 06 60 98 96 98.",
        "The contract is for villas, buildings and new builds, in Casablanca, Rabat, Marrakech, Mohammedia, Bouskoura, Tamaris and Zenata. The AC maintenance Casablanca page describes follow-up of air conditioning in that city and nearby. Here, the subject is the contract framework, once the quote is set.",
      ],
      servicesIntro:
        "The checks below may be included after the quote. They are not all kept on every contract, and the list is not fixed before the premises have been seen.",
      services: [
        {
          title: "Air conditioning: split, ducted, VRF",
          body: "May include filters, the coil or the fan if access exists, condensate drainage, the fins and the supports of the outdoor unit. A refrigerant top-up is not a routine gesture.",
        },
        {
          title: "Heat pump",
          body: "May include the filters and the airflow of the unit, the valves and the pressure gauge if they are reachable, and a look at visible leaks on the water circuit.",
        },
        {
          title: "Ventilation and extraction",
          body: "May include filters, grilles, access to the fan and signs of blockage. Fresh air and extraction are looked at separately.",
        },
        {
          title: "Underfloor heating",
          body: "May include the manifolds, the reachable outlets and traces of moisture around the manifold. The pipe buried in the slab is not opened during a visit.",
        },
        {
          title: "Plumbing",
          body: "May include reachable fittings, traps and valves, and visible seepage. A closed wall is not seen from a visit limited to reachable parts.",
        },
      ],
      comparisonIntro: "Three practical reasons to plan a visit. Without figures, and without announcing a result in advance.",
      points: [
        {
          title: "Airflow",
          body: "A dirty filter or grille lets less air through. The check consists of seeing them and, if the quote provides for it, cleaning them.",
        },
        {
          title: "Water",
          body: "Condensate from air conditioning and seepage from a water network are often seen at a tray, a trap or a valve. Looking at them avoids leaving a visible leak in place.",
        },
        {
          title: "Access",
          body: "Only what can be reached is checked: hatch, manifold, outdoor unit, plant room. The quote says what is included. What is closed stays outside the visit.",
        },
      ],
      image: {
        alt: "Air-handling units lined up in a plant room, with ducts above them.",
        caption: "",
      },
      galleryAlts: [
        "Air-to-water heat pump set on a roof, with insulated pipes in the foreground.",
        "Underfloor heating manifold, with insulated outlets running down to the slab.",
      ],
      processIntro: "Four steps. What each one covers depends on the equipment and the building.",
      process: [
        "Write on WhatsApp at 06 60 98 96 98. Give the city, whether it is a villa, a building or a new build, and the equipment concerned.",
        "A visit is used to see the reachable appliances and what can be checked. It is not yet the list of visits.",
        "The quote sets the scope and the number of visits, according to your needs. No price is published on this page. Personalised quote via WhatsApp.",
        "Visits are then planned according to that quote. The rhythm is not the same for every client.",
      ],
      faqs: [
        {
          question: "How many visits per year?",
          answer:
            "The number is adapted to each client. It is set on the quote: according to your needs, on quote. This page does not show a standard calendar.",
        },
        {
          question: "Which equipment can be covered?",
          answer:
            "Air conditioning (split, ducted and VRF), the heat pump, ventilation and extraction, underfloor heating and plumbing. The list kept is the one on the quote, after the visit.",
        },
        {
          question: "Is the price shown?",
          answer:
            "No. Personalised quote via WhatsApp, at 06 60 98 96 98. The button on this page opens that conversation. No amount is published here.",
        },
        {
          question: "Who is the contract for, and in which cities?",
          answer:
            "For villas, buildings and new builds, in Casablanca, Rabat, Marrakech, Mohammedia, Bouskoura, Tamaris and Zenata.",
        },
        {
          question: "Does a visit fix a breakdown?",
          answer:
            "Not necessarily. The contract covers the checks planned on the quote. An appliance that has stopped is looked at separately. Nothing here announces a response time.",
        },
        {
          question: "What is the difference with maintenance in Casablanca?",
          answer:
            "This page describes the contract, for several kinds of equipment and several cities. The AC maintenance Casablanca page describes follow-up of air conditioning in that city. The contract does not repeat the detail of the visit.",
        },
      ],
      links: [
        { href: "/entretien-climatisation-casablanca", label: "AC maintenance in Casablanca" },
        { href: "/climatisation", label: "Air conditioning" },
        { href: "/plomberie", label: "Plumbing" },
        { href: "/pompe-a-chaleur-air-eau", label: "Air-to-water heat pump" },
        { href: "/chauffage-au-sol", label: "Underfloor heating" },
        { href: "/extraction", label: "Air extraction" },
        { href: "/traitement-air", label: "Air handling" },
        { href: "/ventilation", label: "Ventilation" },
        { href: "/climatisation-casablanca", label: "Air conditioning in Casablanca" },
        { href: "/climatisation-rabat", label: "Air conditioning in Rabat" },
        { href: "/climatisation-marrakech", label: "Air conditioning in Marrakech" },
        { href: "/climatisation-mohammedia", label: "Air conditioning in Mohammedia" },
        { href: "/climatisation-bouskoura", label: "Air conditioning in Bouskoura" },
        { href: "/climatisation-tamaris", label: "Air conditioning in Tamaris" },
        { href: "/climatisation-zenata", label: "Air conditioning in Zenata" },
        { href: "/plomberie-casablanca", label: "Plumbing in Casablanca" },
        { href: "/plomberie-rabat", label: "Plumbing in Rabat" },
        { href: "/plomberie-marrakech", label: "Plumbing in Marrakech" },
        { href: "/plomberie-mohammedia", label: "Plumbing in Mohammedia" },
        { href: "/plomberie-bouskoura", label: "Plumbing in Bouskoura" },
        { href: "/plomberie-tamaris", label: "Plumbing in Tamaris" },
        { href: "/plomberie-zenata", label: "Plumbing in Zenata" },
      ],
      breadcrumbs: [homeEn, servicesEn, { name: "Maintenance contract" }],
      processTitles: ["First contact", "Visit and diagnosis", "Quote fitted to the site", "Planned visits"],
      cta: {
        title: "Personal quote via WhatsApp",
        body: "No rate is shown. Write to 06 60 98 96 98 with the city, the building and the equipment. The number of visits is set on the quote, according to your needs.",
        whatsapp: "Personal quote via WhatsApp",
      },
    },
    ar: {
      title: "عقد صيانة التكييف والسباكة",
      description:
        "عقد صيانة للتكييف والسباكة للفيلات والعمارات والمباني الجديدة. زيارات حسب حاجتكم، بعرض سعر، عبر واتساب بعد رؤية التجهيزات والوصول إليها في المكان.",
      serviceType: "عقد الصيانة",
      h1: "عقد صيانة التكييف والسباكة",
      headings: {
        services: "ما يمكن أن تشمله الزيارة",
        comparison: "لماذا تهم الصيانة",
        process: "كيف يُقام العقد",
        faq: "أسئلة حول عقد الصيانة",
      },
      lead: [
        "عقد الصيانة يُستخدم لتخطيط فحوصات على تجهيزات قائمة. الفلتر المحمّل بالغبار يمرر هواء أقل. حوض المكثفات المسدود قد يفيض بالماء. الصمام البعيد عن المتناول لا يُفحص. الزيارة تخص ما هو مقرر وفي المتناول. لا تحل محل دراسة تركيب.",
        "عدد الزيارات في السنة يُكيَّف لكل عميل. يُحدد في عرض السعر: حسب حاجتكم، بعرض سعر. لا تُعرض أي تعرفة. عرض السعر مخصص عبر واتساب، على 06 60 98 96 98.",
        "العقد موجّه للفيلات والعمارات والمباني الجديدة، في الدار البيضاء والرباط ومراكش والمحمدية وبوسكورة وتماريس وزناتة. تصف صفحة صيانة التكييف في الدار البيضاء متابعة تكييف في هذه المدينة وما حولها. هنا موضوع الإطار العقدي، بعد إعداد عرض السعر.",
      ],
      servicesIntro:
        "يمكن أن تُدرج الفحوصات أدناه بعد عرض السعر. لا تُعتمد كلها في كل عقد، والقائمة ليست ثابتة قبل رؤية المكان.",
      services: [
        {
          title: "التكييف: سبليت وقنوات وVRF",
          body: "قد يشمل الفلاتر والمبادل أو المروحة إذا وُجد الوصول، وتصريف المكثفات، والزعانف وحوامل الوحدة الخارجية. تعبئة الوسيط ليست حركة منهجية.",
        },
        {
          title: "المضخة الحرارية",
          body: "قد يشمل فلاتر الوحدة ودوران هوائها، والصمامات ومقياس الضغط إذا كانت في المتناول، ونظرة على التسربات الظاهرة في دائرة الماء.",
        },
        {
          title: "التهوية والشفط",
          body: "قد يشمل الفلاتر والشبكات والوصول إلى المروحة وعلامات الانسداد. الهواء الجديد والشفط يُنظر إليهما على حدة.",
        },
        {
          title: "التدفئة الأرضية",
          body: "قد يشمل المجمعات والمخارج التي في المتناول وآثار الرطوبة حول المجمع. الأنبوب المدفون في البلاطة لا يُفتح أثناء زيارة.",
        },
        {
          title: "السباكة",
          body: "قد يشمل الوصلات والمصائد والصمامات التي في المتناول، والنزيز الظاهر. الجدار المغلق لا يُرى من زيارة تقتصر على الأجزاء المتاحة.",
        },
      ],
      comparisonIntro: "ثلاثة أسباب عملية لتخطيط زيارة. من دون أرقام، ومن دون إعلان نتيجة مسبقاً.",
      points: [
        {
          title: "تدفق الهواء",
          body: "الفلتر أو الشبكة المتسخة تمرر هواء أقل. الفحص هو رؤيتها، وإذا نص عرض السعر على ذلك، تنظيفها.",
        },
        {
          title: "الماء",
          body: "مكثفات التكييف ونزيز شبكة الماء يظهران غالباً عند حوض أو مصيدة أو صمام. النظر إليها يمنع ترك تسرب ظاهر يستقر.",
        },
        {
          title: "الوصول",
          body: "لا يُفحص إلا ما يُبلغ: فتحة أو مجمع أو وحدة خارجية أو محل تقني. عرض السعر يقول ما هو مشمول. ما هو مغلق يبقى خارج المرور.",
        },
      ],
      image: {
        alt: "مراكز معالجة هواء مصفوفة في محل تقني، مع القنوات في الأعلى.",
        caption: "",
      },
      galleryAlts: [
        "مضخة حرارية هواء-ماء مثبتة على سطح، مع أنابيب معزولة في المقدمة.",
        "مجمع تدفئة أرضية، مع مخارج معزولة تنزل نحو البلاطة.",
      ],
      processIntro: "أربع مراحل. محتوى كل منها يعتمد على التجهيزات والمبنى.",
      process: [
        "الكتابة على واتساب على 06 60 98 96 98. اذكروا المدينة، وهل هي فيلا أو عمارة أو بناء جديد، والتجهيزات المعنية.",
        "المرور لرؤية الأجهزة التي في المتناول وما يمكن فحصه. ليست بعد قائمة الزيارات.",
        "يثبت عرض السعر النطاق وعدد الزيارات، حسب حاجتكم. لا يُنشر أي سعر في هذه الصفحة. عرض سعر مخصص عبر واتساب.",
        "تُخطط الزيارات بعد ذلك حسب هذا العرض. الإيقاع ليس واحداً لكل عميل.",
      ],
      faqs: [
        {
          question: "كم زيارة في السنة؟",
          answer:
            "العدد يُكيَّف لكل عميل. يُحدد في عرض السعر: حسب حاجتكم، بعرض سعر. هذه الصفحة لا تعرض تقويماً نموذجياً.",
        },
        {
          question: "أي تجهيزات يمكن أن تُغطى؟",
          answer:
            "التكييف (سبليت ونظام بالقنوات وVRF)، والمضخة الحرارية، والتهوية والشفط، والتدفئة الأرضية والسباكة. القائمة المعتمدة هي قائمة عرض السعر، بعد الزيارة.",
        },
        {
          question: "هل السعر معروض؟",
          answer:
            "لا. عرض سعر مخصص عبر واتساب، على 06 60 98 96 98. زر هذه الصفحة يفتح هذه المحادثة. لا يُنشر أي مبلغ هنا.",
        },
        {
          question: "لمن العقد، وفي أي مدن؟",
          answer:
            "للفيلات والعمارات والمباني الجديدة، في الدار البيضاء والرباط ومراكش والمحمدية وبوسكورة وتماريس وزناتة.",
        },
        {
          question: "هل تحل الزيارة عطلاً؟",
          answer:
            "ليس بالضرورة. العقد يخص الفحوصات المقررة في عرض السعر. الجهاز المتوقف يُنظر إليه على حدة. لا شيء هنا يعلن أجلاً للتدخل.",
        },
        {
          question: "ما الفرق مع الصيانة في الدار البيضاء؟",
          answer:
            "تصف هذه الصفحة العقد، لعدة تجهيزات وعدة مدن. تصف صفحة صيانة التكييف في الدار البيضاء متابعة تكييف في هذه المدينة. العقد لا يعيد تفصيل الزيارة.",
        },
      ],
      links: [
        { href: "/entretien-climatisation-casablanca", label: "صيانة التكييف في الدار البيضاء" },
        { href: "/climatisation", label: "التكييف" },
        { href: "/plomberie", label: "السباكة" },
        { href: "/pompe-a-chaleur-air-eau", label: "مضخة حرارية هواء-ماء" },
        { href: "/chauffage-au-sol", label: "تدفئة أرضية" },
        { href: "/extraction", label: "شفط الهواء" },
        { href: "/traitement-air", label: "معالجة الهواء" },
        { href: "/ventilation", label: "التهوية" },
        { href: "/climatisation-casablanca", label: "التكييف في الدار البيضاء" },
        { href: "/climatisation-rabat", label: "التكييف في الرباط" },
        { href: "/climatisation-marrakech", label: "التكييف في مراكش" },
        { href: "/climatisation-mohammedia", label: "التكييف في المحمدية" },
        { href: "/climatisation-bouskoura", label: "التكييف في بوسكورة" },
        { href: "/climatisation-tamaris", label: "التكييف في تماريس" },
        { href: "/climatisation-zenata", label: "التكييف في زناتة" },
        { href: "/plomberie-casablanca", label: "السباكة في الدار البيضاء" },
        { href: "/plomberie-rabat", label: "السباكة في الرباط" },
        { href: "/plomberie-marrakech", label: "السباكة في مراكش" },
        { href: "/plomberie-mohammedia", label: "السباكة في المحمدية" },
        { href: "/plomberie-bouskoura", label: "السباكة في بوسكورة" },
        { href: "/plomberie-tamaris", label: "السباكة في تماريس" },
        { href: "/plomberie-zenata", label: "السباكة في زناتة" },
      ],
      breadcrumbs: [homeAr, servicesAr, { name: "عقد الصيانة" }],
      processTitles: ["أول تواصل", "زيارة وتشخيص", "عرض سعر مناسب", "زيارات مخططة"],
      cta: {
        title: "عرض سعر مخصص عبر واتساب",
        body: "لا تُعرض أي تعرفة. اكتبوا على 06 60 98 96 98 مع المدينة والمبنى والتجهيزات. عدد الزيارات يُحدد في عرض السعر حسب حاجتكم.",
        whatsapp: "عرض سعر مخصص عبر واتساب",
      },
    },
  },

  "entretien-climatisation-casablanca": {
    en: {
      title: "AC maintenance in Casablanca",
      description:
        "AC maintenance in Casablanca: filters, units, condensate, pressures and electrical checks. Villas, apartments and offices, one visit or a contract.",
      serviceType: "Air-conditioning maintenance",
      h1: "AC maintenance in Casablanca",
      headings: {
        services: "What a visit includes",
        comparison: "Villas, apartments and offices",
        process: "How to ask for the visit",
        faq: "Questions on maintenance in Casablanca",
      },
      lead: [
        "This page describes AC maintenance in Casablanca: a visit to a unit already in place, to check and clean what is reachable. It does not describe a new installation. The choice of a split, a ducted system or a VRF is made on the city's air-conditioning pages.",
        "In Casablanca, coastal humidity fills condensate trays and salt settles on the outdoor unit. In Bouskoura, Zenata or near a building site, dust is more likely to clog the filters. Mohammedia and Tamaris stay on the same sea air as the Casablanca coast.",
        "The visit can be a one-off, for example before summer, or sit inside a maintenance contract. The contract can group other equipment and other cities. It is described separately. Here, the subject is air conditioning in Casablanca and nearby areas.",
      ],
      servicesIntro:
        "Five checks come up on a visit. The quote keeps those that are useful and reachable. A refrigerant top-up is not an automatic gesture.",
      services: [
        {
          title: "Filters",
          body: "Dusting the filters of the indoor unit. Between two visits, the occupant can rinse them in the season of use, after switching the unit off. The visit does not replace that gesture.",
        },
        {
          title: "Indoor and outdoor units",
          body: "Cleaning the coil and the fan indoors, and washing the fins of the outdoor unit when it can be reached. In Casablanca, salt and dust settle there.",
        },
        {
          title: "Condensate drainage",
          body: "Check of the tray and the drain pipe. A blocked circuit drips water, often onto the neighbour below in an apartment.",
        },
        {
          title: "Pressures and refrigerant",
          body: "Reading the pressures, and looking for a leak if cooling drops. The refrigerant runs in a closed circuit: a top-up without a leak search does not solve the problem. Handling the refrigerant stays with the technician.",
        },
        {
          title: "Electrical checks",
          body: "A look at the connections, the supply and the supply-air temperatures, when the panel and the terminals are reachable.",
        },
      ],
      comparisonIntro:
        "The rhythm depends on the home and the hours of use. This page does not set a single calendar, and no rate is shown on it.",
      points: [
        {
          title: "Villas",
          body: "A villa in Bouskoura, Tamaris or Casablanca often has several rooms, and an outdoor unit in the garden or on the roof. A visit before the strong heat, plus rinsing of the filters by the occupant during the season, covers summer use. If the house is also heated by the air conditioning, a second look in autumn is discussed on quote.",
        },
        {
          title: "Apartments",
          body: "In an apartment, the outdoor unit is sometimes on the facade or the roof, and the building manager or the caretaker must allow access. The condensate tray clogs faster with humidity. A visit before summer is the usual rhythm when the unit is used only in the hot season.",
        },
        {
          title: "Offices",
          body: "An office or premises that run long hours, sometimes also in heating, wear the filters faster than a home. The number of visits is set on quote, according to use and access. It is not announced in advance on this page.",
        },
      ],
      image: {
        alt: "AEROVENTIS presentation visual on preventive maintenance: filters, gauges and a check of an outdoor unit.",
        caption: "",
      },
      processIntro: "Four steps, from the message to the report. What the visit covers depends on the unit and the access.",
      process: [
        "Write on WhatsApp at 06 60 98 96 98. Give Casablanca or the nearby area, whether it is a villa, an apartment or an office, and the type of unit: split, ducted, cassette or VRF.",
        "The visit is used to see the reachable units, the filters, the condensate and what can be checked. An outdoor unit that cannot be reached is not washed from the street.",
        "A simple report says what was cleaned and what will need cleaning more often.",
        "The visit can stay a one-off. If you want planned visits, the maintenance contract sets the number of visits on quote.",
      ],
      faqs: [
        {
          question: "What does AC maintenance in Casablanca include?",
          answer:
            "The visit can cover filters, cleaning of the indoor and outdoor units if they are reachable, condensate drainage, reading of pressures and a look at the electrical connections. The list kept is the one on the quote, after the premises have been seen.",
        },
        {
          question: "How often should a visit be planned?",
          answer:
            "For a villa or an apartment used mainly in summer, a visit before the strong heat is the usual rhythm, with filter cleaning by the occupant during the season. An office that runs for long hours may need more visits. The number is set on quote.",
        },
        {
          question: "Which units are followed?",
          answer:
            "Splits, multi-splits, ducted systems, cassettes and VRF. Access matters: without a hatch, a ducted system is not cleaned like a wall split.",
        },
        {
          question: "Is a contract needed, or a one-off visit?",
          answer:
            "A one-off visit is enough for a check before summer or after a sign. The contract plans several visits and can include other equipment. Its framework is on the maintenance-contract page. No rate is shown here.",
        },
        {
          question: "Which areas around Casablanca are covered?",
          answer:
            "Casablanca, Bouskoura, Mohammedia, Tamaris and Zenata. For Rabat or Marrakech, start from the city's air-conditioning page, or from the maintenance contract if you want planned visits.",
        },
        {
          question: "How do I write on WhatsApp?",
          answer:
            "The button on this page opens WhatsApp at 06 60 98 96 98. Give the city or the area, villa, apartment or office, and the type of unit.",
        },
      ],
      links: [
        { href: "/contrat-entretien", label: "Maintenance contract" },
        { href: "/climatisation-casablanca", label: "Air conditioning in Casablanca" },
        { href: "/climatisation-gainable-casablanca", label: "Ducted AC in Casablanca" },
        { href: "/climatisation-vrf", label: "VRF air conditioning" },
        { href: "/climatisation-bouskoura", label: "Air conditioning in Bouskoura" },
        { href: "/climatisation-mohammedia", label: "Air conditioning in Mohammedia" },
        { href: "/climatisation-tamaris", label: "Air conditioning in Tamaris" },
        { href: "/climatisation-zenata", label: "Air conditioning in Zenata" },
        { href: "/zone-intervention", label: "Service area" },
        { href: "/contact", label: "Contact" },
      ],
      breadcrumbs: [homeEn, servicesEn, { name: "AC maintenance in Casablanca" }],
      processTitles: ["Message", "Visit", "Report", "Next step"],
      sections: [
        {
          heading: "Signs that an air conditioner needs maintenance",
          intro:
            "These signs are not a diagnosis. They mean a visit is useful, rather than waiting for a breakdown in the heat.",
          items: [
            {
              title: "Less cold air",
              body: "The airflow weakens or stays lukewarm, even though the filters have just been rinsed and cooling mode is selected.",
            },
            {
              title: "Water dripping",
              body: "Drops under the indoor unit, or a stain on a neighbour's ceiling. The condensate tray or pipe is often the cause.",
            },
            {
              title: "Smell or noise",
              body: "A smell at start-up, a new noise, or an outdoor unit that vibrates. Switch the unit off and have it checked.",
            },
            {
              title: "Frost",
              body: "Frost on the lines in cooling mode. Stop cooling and let it thaw. If frost returns, a check is needed, not a routine top-up.",
            },
          ],
        },
        {
          heading: "Split, ducted, cassette and VRF",
          intro:
            "The visit changes with the unit. A ceiling is not opened to reach a filter that has no hatch.",
          items: [
            {
              title: "Split and multi-split",
              body: "Filters sit on the front of the wall unit, and the fan is reachable. The outdoor unit is often on a facade, in a courtyard or on a roof. In a building, the manager must allow access for washing.",
            },
            {
              title: "Ducted",
              body: "The filter is behind a hatch. Outlets and the return add to the unit. Without a hatch planned at installation, maintenance means opening the ceiling.",
            },
            {
              title: "Cassette",
              body: "The unit sits in the ceiling of a room, shop or office. The filter and tray are checked through the cassette face, if it opens.",
            },
            {
              title: "VRF",
              body: "Several indoor units share a variable-flow refrigerant circuit. The check takes longer. It is arranged with the building or floor manager.",
            },
          ],
        },
        {
          heading: "Maintenance contract or one visit",
          paragraphs: [
            "A single visit suits a check before summer, or after a sign: smell, drips, lukewarm air. You write, the visit takes place, and the report says what was done.",
            "A maintenance contract plans visits through the year. It can cover air conditioning and other equipment, in Casablanca as in other cities. The number of visits and the scope are set on a quote. No rate is shown here. The contract does not repeat the detail of this page.",
          ],
          links: [{ href: "/contrat-entretien", label: "Maintenance contract" }],
        },
        {
          heading: "Casablanca and nearby areas",
          intro:
            "The visit covers Casablanca and nearby areas where AEROVENTIS already travels. The climate is not the same from one end to the other.",
          items: [
            {
              title: "Casablanca",
              body: "Buildings, apartments and houses, from the coast inland. Access to the outdoor unit and condensate water open the visit.",
            },
            {
              title: "Bouskoura",
              body: "Villas and gardens. Dust clogs the filters. The outdoor unit is often at ground level, easier to wash if it is not enclosed.",
            },
            {
              title: "Mohammedia",
              body: "Coastal air, close to Casablanca. The same attention to salt on the outdoor coil and to condensate trays.",
            },
            {
              title: "Tamaris",
              body: "Villas near the sea. The outdoor unit must stay reachable for washing, sheltered from direct spray when the site allows it.",
            },
            {
              title: "Zenata",
              body: "Recent houses and premises. While the district is still being built, site dust loads the filters faster.",
            },
          ],
        },
      ],
      cta: {
        title: "Ask for a visit on WhatsApp",
        body: "No rate is shown. The button opens the conversation at 06 60 98 96 98. Give the area, the home and the unit: split, ducted, cassette or VRF.",
        whatsapp: "Message on WhatsApp",
      },
    },
    ar: {
      title: "صيانة التكييف في الدار البيضاء",
      description:
        "صيانة التكييف في الدار البيضاء: فلاتر ووحدات ومكثفات وضغوط وفحوصات كهربائية. فيلات وشقق ومكاتب، بزيارة ظرفية أو بعقد بعد رؤية الجهاز في المكان.",
      serviceType: "صيانة التكييف",
      h1: "صيانة التكييف في الدار البيضاء",
      headings: {
        services: "ما تشمله الزيارة",
        comparison: "فيلات وشقق ومكاتب",
        process: "كيف تُطلب الزيارة",
        faq: "أسئلة حول الصيانة في الدار البيضاء",
      },
      lead: [
        "تصف هذه الصفحة صيانة التكييف في الدار البيضاء: زيارة لجهاز قائم، لفحص وتنظيف ما هو في المتناول. لا تصف تركيباً جديداً. اختيار سبليت أو نظام بالقنوات أو VRF يتم في صفحات تكييف المدينة.",
        "في الدار البيضاء تملأ رطوبة الساحل أحواض المكثفات ويستقر الملح على الوحدة الخارجية. في بوسكورة أو زناتة أو قرب ورش، الغبار هو الذي يسد الفلاتر أكثر. المحمدية وتماريس تبقيان على هواء البحر نفسه الذي للساحل البيضاوي.",
        "يمكن أن تكون الزيارة ظرفية، مثلاً قبل الصيف، أو تدخل في عقد صيانة. يمكن للعقد أن يجمع تجهيزات أخرى ومدناً أخرى. يُوصف على حدة. هنا موضوع التكييف في الدار البيضاء والقطاعات المجاورة.",
      ],
      servicesIntro:
        "خمسة فحوصات تتكرر في الزيارة. يعتمد عرض السعر ما هو مفيد وفي المتناول. تعبئة الوسيط ليست حركة تلقائية.",
      services: [
        {
          title: "الفلاتر",
          body: "إزالة غبار فلاتر الوحدة الداخلية. بين زيارتين يمكن للساكن شطفها في فترة الاستعمال، بعد إيقاف الجهاز. الزيارة لا تحل محل هذه الحركة.",
        },
        {
          title: "الوحدتان الداخلية والخارجية",
          body: "تنظيف المبادل والمروحة في الداخل، وغسل زعانف الوحدة الخارجية حين يمكن بلوغها. في الدار البيضاء يستقر عليها الملح والغبار.",
        },
        {
          title: "تصريف المكثفات",
          body: "فحص الحوض وأنبوب التصريف. الدائرة المسدودة تُقطر الماء، وغالباً عند الجار في الطابق الأسفل داخل شقة.",
        },
        {
          title: "الضغوط ووسيط التبريد",
          body: "قراءة الضغوط، والبحث عن تسرب إذا ضعف البرد. يدور الوسيط في دائرة مغلقة: التعبئة من دون بحث عن تسرب لا تحل المشكلة. التعامل مع الوسيط يبقى للتقني.",
        },
        {
          title: "الفحوصات الكهربائية",
          body: "نظرة على الوصلات والتغذية ودرجات حرارة الدفع، حين يكون الصندوق والأطراف في المتناول.",
        },
      ],
      comparisonIntro: "الإيقاع يعتمد على المسكن وساعات التشغيل. هذه الصفحة لا تثبت تقويماً واحداً، ولا تُعرض فيها أي تعرفة.",
      points: [
        {
          title: "الفيلات",
          body: "فيلا في بوسكورة أو تماريس أو داخل الدار البيضاء لها غالباً عدة غرف، ووحدة في الحديقة أو على السطح. زيارة قبل الحر الشديد، مع شطف الفلاتر من الساكن أثناء الموسم، تغطي استعمال الصيف. إذا كانت الدار تُدفأ أيضاً بالتكييف، تُناقش نظرة ثانية في الخريف بعرض سعر.",
        },
        {
          title: "الشقق",
          body: "في شقة تكون الوحدة أحياناً على الواجهة أو السطح، ويجب أن يسمح السنديك أو الحارس بالمرور. حوض المكثفات ينسد أسرع مع الرطوبة. زيارة قبل الصيف هي الإيقاع المعتاد حين لا يُستعمل الجهاز إلا في الموسم الحار.",
        },
        {
          title: "المكاتب",
          body: "مكتب أو محل يعمل ساعات طويلة، وأحياناً في التدفئة أيضاً، يستهلك الفلاتر أسرع من مسكن. عدد الزيارات يُحدد بعرض سعر، حسب الاستعمال والوصول. لا يُعلن مسبقاً في هذه الصفحة.",
        },
      ],
      image: {
        alt: "مشهد تقديم AEROVENTIS عن الصيانة الوقائية: فلاتر ومقاييس ضغط وفحص وحدة خارجية.",
        caption: "",
      },
      processIntro: "أربع مراحل، من الرسالة إلى التقرير. محتوى الزيارة يعتمد على الجهاز والوصول.",
      process: [
        "الكتابة على واتساب على 06 60 98 96 98. اذكروا الدار البيضاء أو القطاع المجاور، وهل هي فيلا أو شقة أو مكتب، ونوع الجهاز: سبليت أو قنوات أو كاسيت أو VRF.",
        "المرور لرؤية الوحدات التي في المتناول والفلاتر والمكثفات وما يمكن فحصه. الوحدة التي لا يمكن بلوغها لا تُغسل من الشارع.",
        "تقرير بسيط يقول ما نُظّف وما سيحتاج تنظيفاً أكثر تكراراً.",
        "يمكن أن تبقى الزيارة ظرفية. إذا أردتم مرورات مخططة، يحدد عقد الصيانة عدد الزيارات بعرض سعر.",
      ],
      faqs: [
        {
          question: "ماذا تشمل صيانة التكييف في الدار البيضاء؟",
          answer:
            "يمكن أن تغطي الزيارة الفلاتر وتنظيف الوحدتين الداخلية والخارجية إذا كانتا في المتناول، وتصريف المكثفات، وقراءة الضغوط، ونظرة على الوصلات الكهربائية. القائمة المعتمدة هي قائمة عرض السعر، بعد رؤية المكان.",
        },
        {
          question: "بأي وتيرة تُخطط زيارة؟",
          answer:
            "لفيلا أو شقة تُستعمل خاصة في الصيف، زيارة قبل الحر الشديد هي الإيقاع المعتاد، مع تنظيف الفلاتر من الساكن أثناء الموسم. المكتب الذي يعمل طويلاً قد يطلب مرورات أكثر. يُحدد العدد بعرض سعر.",
        },
        {
          question: "أي أجهزة تُتابع؟",
          answer:
            "السبليت ومتعدد السبليت والأنظمة بالقنوات والكاسيت وVRF. الوصول مهم: من دون فتحة لا يُنظَّف النظام بالقنوات كما يُنظَّف سبليت جداري.",
        },
        {
          question: "هل يلزم عقد أم زيارة ظرفية؟",
          answer:
            "تكفي زيارة ظرفية لفحص قبل الصيف أو بعد علامة. العقد يخطط عدة زيارات ويمكن أن يشمل تجهيزات أخرى. إطاره في صفحة عقد الصيانة. لا تُعرض أي تعرفة هنا.",
        },
        {
          question: "أي قطاعات حول الدار البيضاء مشمولة؟",
          answer:
            "الدار البيضاء وبوسكورة والمحمدية وتماريس وزناتة. للرباط أو مراكش، انطلقوا من صفحة تكييف المدينة، أو من عقد الصيانة إذا أردتم زيارات مخططة.",
        },
        {
          question: "كيف أكتب على واتساب؟",
          answer:
            "زر هذه الصفحة يفتح واتساب على 06 60 98 96 98. اذكروا المدينة أو القطاع، فيلا أو شقة أو مكتب، ونوع الجهاز.",
        },
      ],
      links: [
        { href: "/contrat-entretien", label: "عقد الصيانة" },
        { href: "/climatisation-casablanca", label: "التكييف في الدار البيضاء" },
        { href: "/climatisation-gainable-casablanca", label: "النظام بالقنوات في الدار البيضاء" },
        { href: "/climatisation-vrf", label: "تكييف VRF" },
        { href: "/climatisation-bouskoura", label: "التكييف في بوسكورة" },
        { href: "/climatisation-mohammedia", label: "التكييف في المحمدية" },
        { href: "/climatisation-tamaris", label: "التكييف في تماريس" },
        { href: "/climatisation-zenata", label: "التكييف في زناتة" },
        { href: "/zone-intervention", label: "منطقة التدخل" },
        { href: "/contact", label: "اتصل بنا" },
      ],
      breadcrumbs: [homeAr, servicesAr, { name: "صيانة التكييف في الدار البيضاء" }],
      processTitles: ["رسالة", "زيارة", "تقرير", "المتابعة"],
      sections: [
        {
          heading: "علامات تدل على حاجة المكيف إلى صيانة",
          intro:
            "هذه العلامات ليست تشخيصاً. تعني أن الزيارة مفيدة، بدل انتظار عطل في الحر.",
          items: [
            {
              title: "هواء أقل برودة",
              body: "يضعف الدفع أو يبقى فاتراً، رغم غسل الفلاتر واختيار وضع التبريد.",
            },
            {
              title: "ماء يتساقط",
              body: "قطرات تحت الوحدة الداخلية، أو بقعة في سقف الجار. الحوض أو أنبوب التكاثف غالباً هو السبب.",
            },
            {
              title: "رائحة أو ضجيج",
              body: "رائحة عند التشغيل، أو صوت جديد، أو وحدة خارجية تهتز. أوقفوا الجهاز واطلبوا فحصه.",
            },
            {
              title: "صقيع",
              body: "صقيع على الوصلات في وضع التبريد. أوقفوا التبريد واتركوه يذوب. إذا عاد الصقيع يلزم فحص، لا تعبئة روتينية.",
            },
          ],
        },
        {
          heading: "سبليت وقنوات وكاسيت وVRF",
          intro:
            "تتغير الزيارة حسب الجهاز. لا يُفتح سقف للوصول إلى فلتر بلا فتحة.",
          items: [
            {
              title: "سبليت ومتعدد",
              body: "الفلاتر في واجهة الوحدة الجدارية، والمروحة في المتناول. الوحدة الخارجية غالباً على الواجهة أو في فناء أو على السطح. في العمارة يجب أن يسمح المدير بالوصول للغسل.",
            },
            {
              title: "قنوات",
              body: "الفلتر خلف فتحة. تُضاف الفتحات والراجع إلى الوحدة. من دون فتحة عند التركيب تصبح الصيانة فتحاً للسقف.",
            },
            {
              title: "كاسيت",
              body: "الوحدة في سقف محل أو متجر أو مكتب. يُفحص الفلتر والحوض من واجهة الكاسيت إذا كانت تُفتح.",
            },
            {
              title: "VRF",
              body: "عدة وحدات داخلية تشترك في دائرة تبريد بتدفق متغير. الفحص أطول. يُرتَّب مع مدير العمارة أو الطابق.",
            },
          ],
        },
        {
          heading: "عقد صيانة أو زيارة ظرفية",
          paragraphs: [
            "تكفي زيارة ظرفية لفحص قبل الصيف أو بعد علامة: رائحة أو قطرات أو هواء فاتر. تكتبون، تتم الزيارة، ويقول التقرير ما أُنجز.",
            "عقد الصيانة يخطط زيارات خلال السنة. يمكن أن يشمل التكييف وتجهيزات أخرى، في الدار البيضاء كما في مدن أخرى. عدد الزيارات والنطاق يُحددان في عرض السعر. لا تُعرض أي تعرفة هنا. العقد لا يعيد تفصيل هذه الصفحة.",
          ],
          links: [{ href: "/contrat-entretien", label: "عقد الصيانة" }],
        },
        {
          heading: "الدار البيضاء والقطاعات المجاورة",
          intro:
            "تغطي الزيارة الدار البيضاء والقطاعات القريبة التي تنتقل إليها AEROVENTIS أصلاً. المناخ ليس واحداً من طرف إلى آخر.",
          items: [
            {
              title: "الدار البيضاء",
              body: "عمارات وشقق ومنازل، من الساحل نحو الداخل. الوصول إلى الوحدة وماء التكاثف يفتتحان الزيارة.",
            },
            {
              title: "بوسكورة",
              body: "فيلات وحدائق. الغبار يسد الفلاتر. الوحدة الخارجية غالباً على الأرض، وأسهل للغسل إن لم تكن محصورة.",
            },
            {
              title: "المحمدية",
              body: "هواء ساحلي قريب من الدار البيضاء. الانتباه نفسه للملح على الملف الخارجي ولأحواض التكاثف.",
            },
            {
              title: "تماريس",
              body: "فيلات قرب البحر. يجب أن تبقى الوحدة قابلة للغسل، ومحمية من الرذاذ المباشر عندما يسمح الموضع.",
            },
            {
              title: "زناتة",
              body: "منازل ومحلات حديثة. ما دام الحي قيد البناء، غبار الورشة يحمّل الفلاتر أسرع.",
            },
          ],
        },
      ],
      cta: {
        title: "طلب زيارة على واتساب",
        body: "لا تُعرض أي تعرفة. الزر يفتح المحادثة على 06 60 98 96 98. حددوا القطاع والمسكن والجهاز: سبليت أو قنوات أو كاسيت أو VRF.",
        whatsapp: "راسلنا على واتساب",
      },
    },
  },
};
