import { test } from 'node:test';
import assert from 'node:assert/strict';
import { example, checkMargin, displayMargin } from '../src/lib/discount-margin.ts';
const check = (changes = {}) => checkMargin({ ...example, ...changes });

test('gross margin uses the discounted selling price and both limits', () => {
  assert.deepEqual(check(), {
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
  }))
    for (const value of bad) assert.equal(check({ [field]: value }).error, field);
});
