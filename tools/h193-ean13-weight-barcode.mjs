#!/usr/bin/env node
/**
 * H193 Grocery Label Printing Scale — EAN-13 Weight/Price Barcode Generator & Validator
 * Reference guide: https://tespotech.com/barcode-label-printing-scale-pos-integration-guide/
 *
 * Usage:
 *   node tools/h193-ean13-weight-barcode.mjs --prefix 21 --plu 04582 --value 01345
 *   node tools/h193-ean13-weight-barcode.mjs --verify 2104582013453
 */

export function computeEan13CheckDigit(first12) {
  if (!/^\d{12}$/.test(first12)) {
    throw new Error(`Expected exactly 12 digits, received "${first12}"`);
  }
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const digit = Number(first12[i]);
    sum += i % 2 === 0 ? digit : digit * 3;
  }
  return String((10 - (sum % 10)) % 10);
}

export function buildScaleEan13({ prefix = "21", plu, value }) {
  const p = String(prefix).padStart(2, "0");
  const code = String(plu).padStart(5, "0");
  const val = String(value).padStart(5, "0");
  const base12 = `${p}${code}${val}`;
  if (!/^\d{12}$/.test(base12)) {
    throw new Error(`Invalid segments: prefix=${p}, plu=${code}, value=${val}`);
  }
  const check = computeEan13CheckDigit(base12);
  return { prefix: p, plu: code, value: val, checkDigit: check, ean13: `${base12}${check}` };
}

export function verifyEan13(code13) {
  if (!/^\d{13}$/.test(code13)) return { valid: false, reason: "Must be 13 numeric digits" };
  const expected = computeEan13CheckDigit(code13.slice(0, 12));
  return {
    valid: code13[12] === expected,
    prefix: code13.slice(0, 2),
    plu: code13.slice(2, 7),
    embeddedValue: code13.slice(7, 12),
    actualCheckDigit: code13[12],
    expectedCheckDigit: expected,
  };
}

// CLI execution
const args = process.argv.slice(2);
const getArg = (flag) => {
  const idx = args.indexOf(flag);
  return idx >= 0 ? args[idx + 1] : undefined;
};

if (args.includes("--verify")) {
  console.log(JSON.stringify(verifyEan13(getArg("--verify") || ""), null, 2));
} else {
  const prefix = getArg("--prefix") || "21";
  const plu = getArg("--plu") || "04582";
  const value = getArg("--value") || "01345";
  console.log(JSON.stringify(buildScaleEan13({ prefix, plu, value }), null, 2));
}
