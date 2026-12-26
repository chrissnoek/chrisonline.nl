export const example = {
  price: '100',
  cost: '70',
  vat: '0',
  discount: '20',
  target: '20',
  floor: '85',
};
type Inputs = typeof example;
// Dutch shops show prices including VAT, so the Dutch example does too.
export const examples: Record<'nl' | 'en', Inputs> = {
  nl: { ...example, cost: '50', vat: '21', floor: '75' },
  en: example,
};
const full = 10000n;

// Money in cents and rates in basis points. A blank cost differs from a recorded zero.
function parse(text: string) {
  const parts = /^(\d{1,9})(?:[.,](\d{1,2}))?$/.exec(text.trim());
  return parts ? BigInt(parts[1]) * 100n + BigInt((parts[2] ?? '').padEnd(2, '0')) : null;
}

export function checkMargin(input: Inputs) {
  const price = parse(input.price),
    discount = parse(input.discount),
    target = parse(input.target);
  const cost = parse(input.cost),
    floor = parse(input.floor),
    vat = input.vat.trim() ? parse(input.vat) : 0n;
  if (price === null || price === 0n) return { error: 'price' } as const;
  if (cost === null && input.cost.trim()) return { error: 'cost' } as const;
  if (vat === null || vat > full) return { error: 'vat' } as const;
  if (discount === null || discount > full) return { error: 'discount' } as const;
  if (target === null || target >= full) return { error: 'target' } as const;
  if (floor === null && input.floor.trim()) return { error: 'floor' } as const;
  const sale = (price * (full - discount) + full / 2n) / full;
  const belowFloor = sale < (floor ?? 0n);
  if (cost === null) return { sale, belowFloor, missing: true } as const;
  // Selling prices may include VAT; the unit cost never does.
  const withVat = full + vat;
  const gross = (sale * full + withVat / 2n) / withVat - cost;
  const margin = sale === 0n ? null : 1 - Number(cost * withVat) / Number(sale * full);
  const divisor = full - target;
  const required = (cost * withVat + divisor - 1n) / divisor;
  // A zero selling price has no defined margin, even when the cost is zero.
  const min = required === 0n ? 1n : required;
  const minimum = floor !== null && floor > min ? floor : min;
  const max = minimum > price ? null : ((price - minimum) * full) / price;
  return {
    sale,
    belowFloor,
    missing: false,
    gross,
    margin,
    minimum,
    max,
    belowTarget: sale < min,
  } as const;
}

export function displayMargin(input: Inputs, lang: 'nl' | 'en') {
  const nl = lang === 'nl';
  const result = checkMargin(input);
  const empty = ['—', '—', '—', '—', '—'];
  if (result.error) {
    const messages = nl
      ? {
          price: 'Vul een verkoopprijs boven nul in.',
          cost: 'Vul een geldige kostprijs in of laat die leeg.',
          vat: 'Kies een btw-tarief van 0 tot en met 100%.',
          discount: 'Kies een korting van 0 tot en met 100%.',
          target: 'Kies een marge van 0 tot 100% (exclusief 100%).',
          floor: 'Vul een geldige minimumprijs in of laat die leeg.',
        }
      : {
          price: 'Enter a selling price above zero.',
          cost: 'Enter a valid cost or leave it blank.',
          vat: 'Enter a VAT rate from 0% to 100%.',
          discount: 'Enter a discount from 0% to 100%.',
          target: 'Enter a margin from 0% to less than 100%.',
          floor: 'Enter a valid price floor or leave it blank.',
        };
    return { error: result.error, values: empty, status: messages[result.error] };
  }
  const locale = nl ? 'nl-NL' : 'en-US';
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: nl ? 'EUR' : 'USD' });
  const amount = (cents: bigint) => money.format(Number(cents) / 100);
  const pct = (value: number) => value.toLocaleString(locale, { maximumFractionDigits: 2 }) + '%';
  const { sale, belowFloor } = result;
  const notes: string[] = [];
  if (belowFloor)
    notes.push(
      nl
        ? 'De actieprijs ligt onder je minimumprijs.'
        : 'The sale price is below your price floor.',
    );
  if (result.missing) {
    notes.push(
      nl
        ? 'Zonder kostprijs zijn je marge en maximale korting onbekend.'
        : 'Enter a unit cost to check your margin and maximum discount.',
    );
    empty[0] = amount(sale);
    return { values: empty, status: notes.join(' ') };
  }
  const { max, minimum, gross, margin, belowTarget } = result;
  if (!sale)
    notes.push(
      nl
        ? 'Bij een actieprijs van nul is er geen margepercentage.'
        : 'Gross margin is undefined at a zero selling price.',
    );
  else if (belowTarget)
    notes.push(nl ? 'Je brutomarge is te laag.' : 'Gross margin is below your target.');
  if (max === null)
    notes.push(
      nl
        ? 'Zelfs zonder korting haal je niet alle grenzen.'
        : 'Even the original price falls short of your limits.',
    );
  if (!notes.length)
    notes.push(
      nl
        ? 'Je actieprijs en brutomarge halen beide grenzen.'
        : 'The sale price and gross margin meet both limits.',
    );
  return {
    values: [
      amount(sale),
      margin === null ? '—' : pct(margin * 100),
      amount(gross),
      amount(minimum),
      max === null ? (nl ? 'Geen ruimte' : 'Not feasible') : pct(Number(max) / 100),
    ],
    status: notes.join(' '),
  };
}
