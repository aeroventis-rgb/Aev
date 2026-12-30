import assert from "node:assert/strict";
import { estimatePower, estimateProject, formatEstimateRange, roundEstimate } from "../src/lib/estimator-prices.ts";

const labels = {
  ttc: "DH TTC",
  quote: "Sur devis",
  visitQuote: "Sur devis après visite",
  perVisit: "/ visite",
  perYear: "/ an",
};

function shown(input) {
  return formatEstimateRange(estimateProject(input), labels);
}

assert.equal(roundEstimate(58750), 59000);
assert.equal(roundEstimate(106250), 106500);

const gainable120 = estimateProject({ system: "gainable", surface: 120, rooms: null });
assert.equal(gainable120.low, 49000);
assert.equal(gainable120.high, 80000);
assert.equal(shown({ system: "gainable", surface: 120, rooms: null }), "49 000 – 80 000 DH TTC");

const gainable150 = estimateProject({ system: "gainable", surface: 150, rooms: null });
assert.equal(gainable150.low, 59000);
assert.equal(gainable150.high, 95000);

const gainable200 = estimateProject({ system: "gainable", surface: 200, rooms: null });
assert.equal(gainable200.low, 75000);
assert.equal(gainable200.high, 120000);

const split = estimateProject({ system: "split", surface: 60, rooms: 3 });
assert.equal(split.low, 16500);
assert.equal(split.high, 33000);

const vrf = estimateProject({ system: "vrf", surface: 250, rooms: null });
assert.equal(vrf.low, 106500);
assert.equal(vrf.high, 162500);

const multi = estimateProject({ system: "multisplit", surface: null, rooms: 3 });
assert.equal(multi.low, 19000);
assert.equal(multi.high, 28000);

assert.equal(estimateProject({ system: "gainable", surface: 40, rooms: null }).kind, "quote");
assert.equal(estimateProject({ system: "vrf", surface: 120, rooms: null }).kind, "quote");
assert.equal(estimateProject({ system: "entretien", surface: null, rooms: null, maintenance: "split" }).low, 300);
assert.equal(estimateProject({ system: "entretien", surface: null, rooms: null, maintenance: "gainable" }).high, 3500);

const splitPower = estimatePower({ system: "split", surface: 60, rooms: 3 });
assert.equal(splitPower?.unitBtu, 12000);
assert.equal(splitPower?.btu, 36000);
assert.equal(estimatePower({ system: "gainable", surface: 120, rooms: null })?.kw, 13.8);
assert.equal(estimatePower({ system: "vrf", surface: 250, rooms: null })?.kw, 31.3);
assert.equal(estimatePower({ system: "multisplit", surface: null, rooms: 3 })?.rooms, 3);
assert.equal(estimateProject({ system: "gainable", surface: 120, rooms: null }).low, 49000);

console.log("estimator price checks passed");
console.log("gainable 120", shown({ system: "gainable", surface: 120, rooms: null }));
console.log("gainable 150", shown({ system: "gainable", surface: 150, rooms: null }));
console.log("gainable 200", shown({ system: "gainable", surface: 200, rooms: null }));
console.log("split 3 rooms 60 m²", shown({ system: "split", surface: 60, rooms: 3 }));
console.log("VRF 250", shown({ system: "vrf", surface: 250, rooms: null }));
console.log("multisplit 3", shown({ system: "multisplit", surface: null, rooms: 3 }));
