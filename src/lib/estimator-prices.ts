/**
 * Indicative fourni-posé ranges in DH TTC.
 * Edit the numbers here. The estimator reads only this file.
 */

export const ESTIMATE_ROUND_TO = 500;

export const ESTIMATOR_PRICES = {
  split: {
    /** Per-room area ceilings, in m², and the matching wall-unit range. */
    bands: [
      { maxArea: 15, btu: 9000, courante: [5000, 7500], superieure: [7500, 10000] },
      { maxArea: 25, btu: 12000, courante: [5500, 8500], superieure: [8000, 11000] },
      { maxArea: 40, btu: 18000, courante: [7000, 11000], superieure: [10000, 13000] },
      { maxArea: 50, btu: 24000, courante: [8500, 13500], superieure: [12000, 15000] },
    ],
    /** Used when the visitor does not give a room count. */
    oneRoomMaxSurface: 50,
    surfacePerRoom: 25,
  },
  multisplit: {
    byRooms: {
      2: [14500, 20000],
      3: [19000, 28000],
      4: [25000, 35000],
    },
    inferRooms: [
      { maxSurface: 45, rooms: 2 },
      { maxSurface: 75, rooms: 3 },
      { maxSurface: 120, rooms: 4 },
    ],
  },
  gainable: {
    minSurface: 60,
    maxSurface: 300,
    lowBase: 10000,
    lowPerM2: 325,
    highBase: 20000,
    highPerM2: 500,
  },
  vrf: {
    minSurface: 150,
    maxSurface: 400,
    lowPerM2: 425,
    highPerM2: 650,
  },
  cassette: {
    bands: [
      { maxArea: 40, btu: 18000, range: [10500, 14000] },
      { maxArea: 55, btu: 24000, range: [13000, 17500] },
      { maxArea: 80, btu: 36000, range: [19000, 26000] },
      { maxArea: 110, btu: 48000, range: [23000, 32000] },
    ],
  },
  entretien: {
    split: [300, 600],
    gainable: [1500, 3500],
  },
} as const;

export type EstimateKind = "range" | "quote";

export type EstimateResult = {
  kind: EstimateKind;
  low: number | null;
  high: number | null;
  /** Display unit after the amount, before rounding is applied to low/high. */
  period: "total" | "visit" | "year";
  quoteLabel: "devis" | "visit";
};

export type EstimateInput = {
  system: string;
  surface: number | null;
  rooms: number | null;
  /** Entretien only: split visit or gainable yearly visit. */
  maintenance?: "split" | "gainable" | "";
};

export function roundEstimate(value: number): number {
  return Math.round(value / ESTIMATE_ROUND_TO) * ESTIMATE_ROUND_TO;
}

export function formatDhAmount(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function parsePositiveNumber(raw: string): number | null {
  const match = raw.replace(",", ".").match(/(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const value = Number(match[1]);
  if (!Number.isFinite(value) || value <= 0) return null;
  return value;
}

export function parseRoomCount(raw: string): number | null {
  const value = Number(raw.trim());
  if (!Number.isInteger(value) || value < 1 || value > 40) return null;
  return value;
}

function quote(quoteLabel: "devis" | "visit" = "visit"): EstimateResult {
  return { kind: "quote", low: null, high: null, period: "total", quoteLabel };
}

function range(low: number, high: number, period: EstimateResult["period"] = "total"): EstimateResult {
  const rounded = period === "total";
  return {
    kind: "range",
    low: rounded ? roundEstimate(low) : low,
    high: rounded ? roundEstimate(high) : high,
    period,
    quoteLabel: "visit",
  };
}

function splitRooms(surface: number, rooms: number | null): number {
  if (rooms) return rooms;
  if (surface <= ESTIMATOR_PRICES.split.oneRoomMaxSurface) return 1;
  return Math.ceil(surface / ESTIMATOR_PRICES.split.surfacePerRoom);
}

function splitBand(area: number) {
  return ESTIMATOR_PRICES.split.bands.find((band) => area <= band.maxArea) ?? null;
}

function cassetteBand(area: number) {
  return ESTIMATOR_PRICES.cassette.bands.find((band) => area <= band.maxArea) ?? null;
}

function multisplitRooms(surface: number | null, rooms: number | null): number | null {
  if (rooms) return rooms >= 2 && rooms <= 4 ? rooms : null;
  if (surface == null) return null;
  return ESTIMATOR_PRICES.multisplit.inferRooms.find((row) => surface <= row.maxSurface)?.rooms ?? null;
}

/** Indicative range for one estimator choice. Unknown or out-of-scope jobs stay on quote. */
export function estimateProject(input: EstimateInput): EstimateResult {
  const surface = input.surface;
  const rooms = input.rooms;

  if (input.system === "split") {
    if (surface == null) return quote("devis");
    const count = splitRooms(surface, rooms);
    const band = splitBand(surface / count);
    if (!band) return quote("devis");
    return range(count * band.courante[0], count * band.superieure[1]);
  }

  if (input.system === "multisplit") {
    const count = multisplitRooms(surface, rooms);
    if (!count) return quote("visit");
    const pair = ESTIMATOR_PRICES.multisplit.byRooms[count as 2 | 3 | 4];
    return range(pair[0], pair[1]);
  }

  if (input.system === "gainable") {
    if (surface == null || surface < ESTIMATOR_PRICES.gainable.minSurface || surface > ESTIMATOR_PRICES.gainable.maxSurface) {
      return quote("visit");
    }
    const { lowBase, lowPerM2, highBase, highPerM2 } = ESTIMATOR_PRICES.gainable;
    return range(lowBase + lowPerM2 * surface, highBase + highPerM2 * surface);
  }

  if (input.system === "vrf") {
    if (surface == null || surface < ESTIMATOR_PRICES.vrf.minSurface || surface > ESTIMATOR_PRICES.vrf.maxSurface) {
      return quote("visit");
    }
    return range(ESTIMATOR_PRICES.vrf.lowPerM2 * surface, ESTIMATOR_PRICES.vrf.highPerM2 * surface);
  }

  if (input.system === "cassette") {
    if (surface == null) return quote("devis");
    const count = rooms ?? 1;
    const band = cassetteBand(surface / count);
    if (!band) return quote("devis");
    return range(count * band.range[0], count * band.range[1]);
  }

  if (input.system === "entretien") {
    if (input.maintenance === "gainable") {
      return range(ESTIMATOR_PRICES.entretien.gainable[0], ESTIMATOR_PRICES.entretien.gainable[1], "year");
    }
    if (input.maintenance === "split") {
      return range(ESTIMATOR_PRICES.entretien.split[0], ESTIMATOR_PRICES.entretien.split[1], "visit");
    }
    return quote("devis");
  }

  return quote("visit");
}

const BTU_PER_KW = 3412;

/** Casablanca cooling-load rule of thumb, in watts per m². */
export const COOLING_WATTS_PER_M2 = {
  split: 100,
  multisplit: 100,
  cassette: 110,
  gainable: 115,
  vrf: 125,
} as const;

export type PowerEstimate = {
  kw: number;
  btu: number;
  unitBtu: number | null;
  rooms: number | null;
  wattsPerM2: number;
};

function roundKw(value: number): number {
  return Math.round(value * 10) / 10;
}

function roundBtu(value: number): number {
  return Math.round(value / 100) * 100;
}

/** Indicative cooling power. Does not change the price range. */
export function estimatePower(input: EstimateInput): PowerEstimate | null {
  const surface = input.surface;
  if (surface == null && input.system !== "multisplit") return null;

  if (input.system === "split" || input.system === "cassette") {
    if (surface == null) return null;
    const rooms = input.system === "split" ? splitRooms(surface, input.rooms) : (input.rooms ?? 1);
    const area = surface / rooms;
    const band = input.system === "split" ? splitBand(area) : cassetteBand(area);
    if (!band) return null;
    const unitBtu = band.btu;
    const btu = rooms * unitBtu;
    return { kw: roundKw(btu / BTU_PER_KW), btu, unitBtu, rooms, wattsPerM2: COOLING_WATTS_PER_M2[input.system] };
  }

  if (input.system === "multisplit") {
    const rooms = multisplitRooms(surface, input.rooms);
    if (!rooms) return null;
    const watts = COOLING_WATTS_PER_M2.multisplit;
    /** Without a surface, use 20 m² per room, the same room size as the split rule. */
    const area = surface ?? rooms * 20;
    const kw = roundKw((area * watts) / 1000);
    return { kw, btu: roundBtu(kw * BTU_PER_KW), unitBtu: roundBtu((kw * BTU_PER_KW) / rooms), rooms, wattsPerM2: watts };
  }

  if (input.system === "gainable" || input.system === "vrf") {
    if (surface == null) return null;
    const watts = COOLING_WATTS_PER_M2[input.system];
    const kw = roundKw((surface * watts) / 1000);
    return { kw, btu: roundBtu(kw * BTU_PER_KW), unitBtu: null, rooms: null, wattsPerM2: watts };
  }

  return null;
}

export function formatEstimateRange(result: EstimateResult, labels: { ttc: string; quote: string; visitQuote: string; perVisit: string; perYear: string }): string {
  if (result.kind !== "range" || result.low == null || result.high == null) {
    return result.quoteLabel === "devis" ? labels.quote : labels.visitQuote;
  }
  const amount = `${formatDhAmount(result.low)} – ${formatDhAmount(result.high)} ${labels.ttc}`;
  if (result.period === "visit") return `${amount} ${labels.perVisit}`;
  if (result.period === "year") return `${amount} ${labels.perYear}`;
  return amount;
}
