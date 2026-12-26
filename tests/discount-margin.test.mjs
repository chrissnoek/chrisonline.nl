import { test } from 'node:test';
import assert from 'node:assert/strict';
import { example, examples, checkMargin, displayMargin } from '../src/lib/discount-margin.ts';
const check = (changes = {}) => checkMargin({ ...example, ...changes });

test('gross margin uses the discounted selling price and both limits', () => {
  const { margin, ...amounts } = check();
  assert.equal(margin, 0.125);
  assert.deepEqual(amounts, {
    sale: 8000n,
    belowFloor: true,
    missing: false,
    gross: 1000n,
    minimum: 8750n,
    max: 1250n,
    belowTarget: true,
  });
  assert.equal(displayMargin(example, 'nl').values[1], '12,5%');
  assert.equal(displayMargin(example, 'en').values[1], '12.5%');
  assert.equal(check({ floor: '90' }).max, 1000n);
  assert.equal(check({ discount: '12,50' }).belowTarget, false);
  assert.equal(check({ discount: '15' }).belowFloor, false);
});
test('unknown is distinct from zero and a price floor can be checked independently', () => {
  assert.deepEqual(check({ cost: '' }), { sale: 8000n, belowFloor: true, missing: true });
  assert.equal(check({ cost: '0', floor: '' }).minimum, 1n);
  assert.equal(check({ cost: '105' }).max, null);
  assert.equal(check({ cost: '80' }).max, 0n);
  assert.equal(check({ discount: '100' }).gross, -7000n);
  assert.equal(displayMargin({ ...example, discount: '100' }, 'en').values[1], '—');
});
test('round the required amount up and the available discount down', () => {
  const r = check({ price: '30', cost: '10.01', floor: '', target: '30', discount: '10.25' });
  assert.equal(r.minimum, 1430n);
  assert.equal(r.max, 5233n);
  assert.equal(r.sale, 2693n);
  assert.equal(check({ cost: '70.01' }).minimum, 8752n);
});
test('reject invalid or ambiguous inputs instead of showing the previous result', () => {
  for (const [field, bad] of Object.entries({
    price: ['0', '-1', '1,000', ''],
    cost: ['-3', '1e2'],
    target: ['100', '120'],
    discount: ['100.01', 'NaN'],
    floor: ['1.000,00', 'X'],
    vat: ['-1', '101', '21%'],
  }))
    for (const value of bad) assert.equal(check({ [field]: value }).error, field);
});
test('margin leaves out the VAT that is included in the selling price', () => {
  const r = check({ price: '80', cost: '60', vat: '21', discount: '0', floor: '' });
  assert.equal(r.gross, 612n);
  assert.equal(r.margin.toFixed(4), '0.0925');
  assert.equal(r.minimum, 9075n);
  assert.equal(r.max, null);
  assert.deepEqual(displayMargin(examples.nl, 'nl').values, [
    '€\u00a080,00',
    '24,38%',
    '€\u00a016,12',
    '€\u00a075,63',
    '24,37%',
  ]);
  assert.deepEqual(check({ vat: '' }), check({ vat: '0' }));
  // Whatever the rate, selling at the required price reaches the target and one cent less does not.
  for (const vat of ['0', '5.5', '9', '21', '25'])
    for (const cost of ['0.37', '12.34', '49.99']) {
      const { minimum } = check({ cost, vat, floor: '' });
      const at = (cents) =>
        check({ price: (Number(cents) / 100).toFixed(2), cost, vat, floor: '', discount: '0' });
      assert.equal(at(minimum).belowTarget, false);
      assert.equal(at(minimum).margin >= 0.2 - 1e-9, true);
      assert.equal(at(minimum - 1n).belowTarget, true);
      assert.equal(at(minimum - 1n).margin < 0.2, true);
    }
});
