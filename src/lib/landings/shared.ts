export const COMPARISON_ROWS_BY_LOCALE = {
  fr: [
    {
      label: "Principe",
      split: "Une unité intérieure murale traite une pièce et se raccorde à un groupe extérieur.",
      gainable: "Une unité dans le faux plafond souffle dans plusieurs pièces par des gaines isolées.",
      vrv: "Plusieurs unités intérieures partagent un circuit de fluide à débit variable.",
    },
    {
      label: "Travaux",
      split: "Percements, liaisons frigorifiques et évacuation des condensats. Peu de plâtrerie.",
      gainable: "Faux plafond, réseau de gaines, bouches et une trappe d'accès pour les filtres.",
      vrv: "Étude du circuit, nombreuses liaisons et, souvent, un local technique.",
    },
    {
      label: "À privilégier",
      split: "Une ou quelques pièces, ou un appartement sans hauteur de plénum.",
      gainable: "Une villa ou un grand plateau quand le plafond peut accueillir les gaines.",
      vrv: "Un immeuble, des bureaux ou plusieurs locaux alimentés par peu de groupes extérieurs.",
    },
  ],
  en: [
    {
      label: "Principle",
      split: "A wall-mounted indoor unit serves one room and connects to an outdoor unit.",
      gainable: "A unit in the false ceiling supplies several rooms through insulated ducts.",
      vrv: "Several indoor units share a variable-flow refrigerant circuit.",
    },
    {
      label: "Works",
      split: "Openings, refrigerant lines and condensate drainage. Little plaster work.",
      gainable: "False ceiling, duct network, outlets and a filter access hatch.",
      vrv: "Circuit study, many connections and, often, a plant room.",
    },
    {
      label: "Best suited",
      split: "One or a few rooms, or a flat without plenum height.",
      gainable: "A villa or a large floor when the ceiling can take the ducts.",
      vrv: "A building, offices or several rooms served by few outdoor units.",
    },
  ],
  ar: [
    {
      label: "المبدأ",
      split: "وحدة داخلية جدارية تعالج غرفة وتتصل بوحدة خارجية.",
      gainable: "وحدة في السقف المستعار تغذي عدة غرف عبر قنوات معزولة.",
      vrv: "عدة وحدات داخلية تشترك في دائرة تبريد بتدفق متغير.",
    },
    {
      label: "الأشغال",
      split: "فتحات وخطوط تبريد وتصريف المكثفات. القليل من أعمال الجبس.",
      gainable: "سقف مستعار وشبكة قنوات وفتحات وباب وصول للفلاتر.",
      vrv: "دراسة الدائرة ووصلات كثيرة وغالباً محل تقني.",
    },
    {
      label: "يُفضَّل عندما",
      split: "غرفة أو بضع غرف، أو شقة بلا ارتفاع كاف للسقف المستعار.",
      gainable: "فيلا أو طابق واسع عندما يستوعب السقف القنوات.",
      vrv: "عمارة أو مكاتب أو عدة محلات تغذيها وحدات خارجية قليلة.",
    },
  ],
} as const;

export const COMPARISON_ROWS = COMPARISON_ROWS_BY_LOCALE.fr;

export function comparisonRowsFor(locale: string) {
  if (locale === "en" || locale === "ar") return COMPARISON_ROWS_BY_LOCALE[locale];
  return COMPARISON_ROWS_BY_LOCALE.fr;
}

export const PROCESS_TITLES = [
  "Visite technique",
  "Étude",
  "Pose et mise en service",
  "Entretien",
] as const;
