/**
 * Calcula el desglose completo de la cuenta.
 *
 * El redondeo para datáfonos (pesos enteros) se ajusta distribuyendo
 * el residuo entre quienes menos consumieron, de modo que la suma
 * de pagos redondeados siempre cuadre con el total objetivo.
 */
export function computeAll(people, shared, tipPre, tipCustom) {
  const pSub = (p) => p.prices.reduce((s, v) => s + v, 0);

  const shTot = shared.reduce((s, i) => s + i.price, 0);
  const subPeople = people.reduce((s, p) => s + pSub(p), 0);
  const subAll = subPeople + shTot;

  const tipAmt =
    tipPre != null ? subAll * (tipPre / 100) : Number(tipCustom) || 0;

  const grand = subAll + tipAmt;
  const n = people.length || 1;
  const shPP = (shTot + tipAmt) / n; // compartido + propina por persona

  const pTotExact = (p) => pSub(p) + shPP;

  // Redondeo inicial
  const baseRounded = people.map((p) => ({
    id: p.id,
    sub: pSub(p),
    exact: pTotExact(p),
    rounded: Math.round(pTotExact(p)),
  }));

  const sumRounded = baseRounded.reduce((s, x) => s + x.rounded, 0);

  // Total objetivo en pesos enteros (para datáfono)
  const target = Math.round(grand);
  let residue = target - sumRounded;

  // Ajuste: distribuir residuo empezando por quien gastó menos
  const adjusted = [...baseRounded].sort((a, b) => a.sub - b.sub);
  let i = 0;
  while (residue !== 0 && adjusted.length > 0) {
    adjusted[i].rounded += residue > 0 ? 1 : -1;
    residue += residue > 0 ? -1 : 1;
    i = (i + 1) % adjusted.length;
  }

  const payMap = new Map(adjusted.map((x) => [x.id, x.rounded]));
  const pRnd = (p) => payMap.get(p.id) ?? Math.round(pTotExact(p));
  const sumRnd = people.reduce((s, p) => s + pRnd(p), 0);
  const diff = target - sumRnd; // debería ser 0

  const hasPrices = people.some((p) => p.prices.length > 0);

  return {
    pSub,
    shTot,
    subAll,
    tipAmt,
    grand,
    target,
    n,
    shPP,
    pTotExact,
    pRnd,
    sumRnd,
    diff,
    hasPrices,
  };
}
