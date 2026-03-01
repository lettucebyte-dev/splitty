export const fmt = (n) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(n));

export const fmtX = (n) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(n);

/** COP input parser: "12.500" / "12,500" / "12500" → 12500 */
export const toCOPInt = (s) => {
  const digits = String(s ?? "").replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
};

/** Generate shareable plain-text summary */
export function buildSummaryText(people, computed) {
  const { pSub, pRnd, shTot, tipAmt, target, shPP } = computed;
  const lines = ["✨ Splitty ✨", ""];

  people.forEach((p) => {
    const items = p.prices.map((pr) => fmt(pr)).join(" + ");
    let detail = items;
    if (shPP > 0) detail += ` + ${fmt(shPP)} compartido`;
    lines.push(`${p.name}: ${fmt(pRnd(p))}`);
    lines.push(`  (${detail})`);
  });

  lines.push("");
  if (shTot > 0) lines.push(`Compartido: ${fmt(shTot)}`);
  if (tipAmt > 0) lines.push(`Propina: ${fmt(tipAmt)}`);
  lines.push(`Total: ${fmt(target)}`);

  return lines.join("\n");
}
