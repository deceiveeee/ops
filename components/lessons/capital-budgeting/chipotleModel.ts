// Dollar amounts in millions. Historical inputs are separated from editable assumptions.
export const plan = { total: 683.7, newBuild: 502.7, existing: 149, low: 315, high: 345 };
export const actual = { sales: 3.213, netCost: 1.3, buyback: 331.3, price: 59.83 };
export const midpoint = (plan.low + plan.high) / 2;
export const other = plan.total - plan.newBuild - plan.existing;

export function project(cost: number, flows: number[], rate: number) {
  function value(r: number) {
    return flows.reduce((v, flow, i) => v + flow / (1 + r) ** (i + 1), -cost);
  }
  // All cases have one cash outlay and strictly positive subsequent flows.
  let lo = -0.999, hi = 1;
  while (value(hi) > 0) hi *= 2;
  for (let k = 0; k < 64; k++) {
    const mid = (hi + lo) / 2;
    if (value(mid) > 0) lo = mid;
    else hi = mid;
  }
  return { npv: value(rate / 100), irr: 100 * (hi + lo) / 2 };
}

export function restaurant(margin: number, rate: number) {
  const cash = actual.sales * margin / 100;
  const flows = Array<number>(10).fill(cash);
  return { cash, payback: actual.netCost / cash, ...project(actual.netCost, flows, rate) };
}

export function acquisition(yearTwo: number, rate: number) {
  // Approximate frozen share count, rounded announcement values and closing price as proxy.
  const premium = 715 - 715 / 1.34;
  const outlay = premium + 57.5 * 0.75;
  const flows = [7.5, ...Array<number>(9).fill(yearTwo)].map(x => x * 0.75);
  return { premium, outlay, ...project(outlay, flows, rate) };
}

export function allocate(stores: number, reservePct: number) {
  const newBuild = plan.newBuild * stores / midpoint;
  const unspent = plan.newBuild - newBuild;
  const reserve = unspent * reservePct / 100;
  return { newBuild, reserve, buyback: unspent - reserve };
}
