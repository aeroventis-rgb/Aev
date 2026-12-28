/**
 * Satori (next/og) draws Arabic letters in isolated form, left to right.
 * Reshape into presentation forms, then reverse the whole string so word
 * order and letter order both read right to left on the Open Graph card.
 */

const ISOLATED: Record<string, string> = {
  ء: "ﺀ",
  آ: "ﺁ",
  أ: "ﺃ",
  ؤ: "ﺅ",
  إ: "ﺇ",
  ئ: "ﺉ",
  ا: "ﺍ",
  ب: "ﺏ",
  ة: "ﺓ",
  ت: "ﺕ",
  ث: "ﺙ",
  ج: "ﺝ",
  ح: "ﺡ",
  خ: "ﺥ",
  د: "ﺩ",
  ذ: "ﺫ",
  ر: "ﺭ",
  ز: "ﺯ",
  س: "ﺱ",
  ش: "ﺵ",
  ص: "ﺹ",
  ض: "ﺽ",
  ط: "ﻁ",
  ظ: "ﻅ",
  ع: "ﻉ",
  غ: "ﻍ",
  ف: "ﻑ",
  ق: "ﻕ",
  ك: "ﻙ",
  ل: "ﻝ",
  م: "ﻡ",
  ن: "ﻥ",
  ه: "ﻩ",
  و: "ﻭ",
  ى: "ﻯ",
  ي: "ﻱ",
};

const FINAL: Record<string, string> = {
  ء: "ﺀ",
  آ: "ﺂ",
  أ: "ﺄ",
  ؤ: "ﺆ",
  إ: "ﺈ",
  ئ: "ﺊ",
  ا: "ﺎ",
  ب: "ﺐ",
  ة: "ﺔ",
  ت: "ﺖ",
  ث: "ﺚ",
  ج: "ﺞ",
  ح: "ﺢ",
  خ: "ﺦ",
  د: "ﺪ",
  ذ: "ﺬ",
  ر: "ﺮ",
  ز: "ﺰ",
  س: "ﺲ",
  ش: "ﺶ",
  ص: "ﺺ",
  ض: "ﺾ",
  ط: "ﻂ",
  ظ: "ﻆ",
  ع: "ﻊ",
  غ: "ﻎ",
  ف: "ﻒ",
  ق: "ﻖ",
  ك: "ﻚ",
  ل: "ﻞ",
  م: "ﻢ",
  ن: "ﻦ",
  ه: "ﻪ",
  و: "ﻮ",
  ى: "ﻰ",
  ي: "ﻲ",
};

const INITIAL: Record<string, string> = {
  ئ: "ﺋ",
  ب: "ﺑ",
  ت: "ﺗ",
  ث: "ﺛ",
  ج: "ﺟ",
  ح: "ﺣ",
  خ: "ﺧ",
  س: "ﺳ",
  ش: "ﺷ",
  ص: "ﺻ",
  ض: "ﺿ",
  ط: "ﻃ",
  ظ: "ﻇ",
  ع: "ﻋ",
  غ: "ﻏ",
  ف: "ﻓ",
  ق: "ﻗ",
  ك: "ﻛ",
  ل: "ﻟ",
  م: "ﻣ",
  ن: "ﻧ",
  ه: "ﻫ",
  ي: "ﻳ",
};

const MEDIAL: Record<string, string> = {
  ئ: "ﺌ",
  ب: "ﺒ",
  ت: "ﺘ",
  ث: "ﺜ",
  ج: "ﺠ",
  ح: "ﺤ",
  خ: "ﺨ",
  س: "ﺴ",
  ش: "ﺸ",
  ص: "ﺼ",
  ض: "ﻀ",
  ط: "ﻄ",
  ظ: "ﻈ",
  ع: "ﻌ",
  غ: "ﻐ",
  ف: "ﻔ",
  ق: "ﻘ",
  ك: "ﻜ",
  ل: "ﻠ",
  م: "ﻤ",
  ن: "ﻨ",
  ه: "ﻬ",
  ي: "ﻴ",
};

const LAM_ALEF: Record<string, { isolated: string; final: string }> = {
  آ: { isolated: "ﻵ", final: "ﻶ" },
  أ: { isolated: "ﻷ", final: "ﻸ" },
  إ: { isolated: "ﻹ", final: "ﻺ" },
  ا: { isolated: "ﻻ", final: "ﻼ" },
};

const RIGHT_JOINING = new Set(Object.keys(ISOLATED));
const DUAL_JOINING = new Set(Object.keys(INITIAL));
const ARABIC_RUN =
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+/g;

function connectsForward(char: string | undefined): boolean {
  return Boolean(char && DUAL_JOINING.has(char));
}

function connectsBack(char: string | undefined): boolean {
  return Boolean(char && RIGHT_JOINING.has(char) && char !== "ء");
}

function reshapeRun(text: string): string {
  const chars = [...text];
  const shaped: string[] = [];

  for (let i = 0; i < chars.length; i += 1) {
    const char = chars[i];
    const next = chars[i + 1];
    const prev = chars[i - 1];

    if (char === "ل" && next && LAM_ALEF[next]) {
      const ligature = LAM_ALEF[next];
      shaped.push(connectsForward(prev) ? ligature.final : ligature.isolated);
      i += 1;
      continue;
    }

    if (!RIGHT_JOINING.has(char)) {
      shaped.push(char);
      continue;
    }

    const joinsPrev = connectsForward(prev) && connectsBack(char);
    const joinsNext = connectsBack(next) && connectsForward(char);

    if (joinsPrev && joinsNext && MEDIAL[char]) shaped.push(MEDIAL[char]);
    else if (joinsPrev && FINAL[char]) shaped.push(FINAL[char]);
    else if (joinsNext && INITIAL[char]) shaped.push(INITIAL[char]);
    else shaped.push(ISOLATED[char] ?? char);
  }

  return shaped.join("");
}

export function shapeArabicForOg(text: string): string {
  const shaped = text.replace(ARABIC_RUN, (run) => reshapeRun(run));
  // Reverse the full line, including spaces, so Satori's LTR layout puts the
  // first Arabic word on the right and keeps each comma on the left of its word.
  return [...shaped].reverse().join("");
}
