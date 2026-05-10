// Pure calculation functions (mirrored from index.html script)

function calculateTip(bill, tipPercent) {
  if (typeof bill !== 'number' || typeof tipPercent !== 'number') return 0;
  if (isNaN(bill) || isNaN(tipPercent) || bill < 0 || tipPercent < 0) return 0;
  return bill * (tipPercent / 100);
}

function calculateTotal(bill, tipPercent) {
  if (typeof bill !== 'number' || bill < 0) return 0;
  return bill + calculateTip(bill, tipPercent);
}

function calculatePerPerson(total, numPeople) {
  if (typeof numPeople !== 'number' || isNaN(numPeople) || numPeople <= 0) return 0;
  return total / numPeople;
}

// ─── calculateTip ────────────────────────────────────────────────────────────

describe('calculateTip', () => {
  // AC: bill × 0.18 gives correct tip
  test('18% of $100 bill equals $18.00', () => {
    expect(calculateTip(100, 18)).toBe(18);
  });

  test('18% of $55.50 bill is correct', () => {
    expect(calculateTip(55.50, 18)).toBeCloseTo(9.99);
  });

  test('10% of $50 bill equals $5.00', () => {
    expect(calculateTip(50, 10)).toBe(5);
  });

  test('15% of $80 bill equals $12.00', () => {
    expect(calculateTip(80, 15)).toBe(12);
  });

  test('20% of $200 bill equals $40.00', () => {
    expect(calculateTip(200, 20)).toBe(40);
  });

  // AC: custom tip percentage is used for calculation
  test('custom tip of 22% is applied correctly', () => {
    expect(calculateTip(100, 22)).toBe(22);
  });

  test('custom tip of 7.5% is applied correctly', () => {
    expect(calculateTip(100, 7.5)).toBeCloseTo(7.5);
  });

  test('0% tip returns $0.00', () => {
    expect(calculateTip(100, 0)).toBe(0);
  });

  // AC: reset clears to $0.00 (bill of 0 yields 0 tip)
  test('$0.00 bill returns $0.00 tip', () => {
    expect(calculateTip(0, 18)).toBe(0);
  });

  test('returns 0 for negative bill amount', () => {
    expect(calculateTip(-10, 18)).toBe(0);
  });

  test('returns 0 for negative tip percent', () => {
    expect(calculateTip(100, -5)).toBe(0);
  });

  test('returns 0 for NaN bill', () => {
    expect(calculateTip(NaN, 18)).toBe(0);
  });

  test('returns 0 for non-number bill', () => {
    expect(calculateTip('abc', 18)).toBe(0);
  });

  // AC: accepts decimal bill amounts
  test('handles decimal bill amount', () => {
    expect(calculateTip(25.75, 20)).toBeCloseTo(5.15);
  });
});

// ─── calculateTotal ──────────────────────────────────────────────────────────

describe('calculateTotal', () => {
  test('total = bill + tip (18% on $100 = $118)', () => {
    expect(calculateTotal(100, 18)).toBe(118);
  });

  test('total = bill + tip (20% on $50 = $60)', () => {
    expect(calculateTotal(50, 20)).toBe(60);
  });

  test('total with 0% tip equals bill amount', () => {
    expect(calculateTotal(75, 0)).toBe(75);
  });

  // AC: reset gives $0.00 total
  test('$0.00 bill returns $0.00 total', () => {
    expect(calculateTotal(0, 18)).toBe(0);
  });

  test('returns 0 for negative bill', () => {
    expect(calculateTotal(-20, 15)).toBe(0);
  });

  test('handles decimal amounts', () => {
    expect(calculateTotal(40.00, 15)).toBeCloseTo(46.00);
  });
});

// ─── calculatePerPerson ──────────────────────────────────────────────────────

describe('calculatePerPerson', () => {
  // AC: changing number of people updates per-person amount
  test('splits $118 total between 2 people = $59 each', () => {
    expect(calculatePerPerson(118, 2)).toBe(59);
  });

  test('splits $120 total between 3 people = $40 each', () => {
    expect(calculatePerPerson(120, 3)).toBe(40);
  });

  test('1 person pays the full total', () => {
    expect(calculatePerPerson(100, 1)).toBe(100);
  });

  test('5 people split $200 = $40 each', () => {
    expect(calculatePerPerson(200, 5)).toBe(40);
  });

  test('handles uneven splits with decimals', () => {
    expect(calculatePerPerson(100, 3)).toBeCloseTo(33.33, 1);
  });

  // AC: reset gives $0.00 per person
  test('$0.00 total with 1 person = $0.00 per person', () => {
    expect(calculatePerPerson(0, 1)).toBe(0);
  });

  test('returns 0 when numPeople is 0', () => {
    expect(calculatePerPerson(100, 0)).toBe(0);
  });

  test('returns 0 for negative people count', () => {
    expect(calculatePerPerson(100, -3)).toBe(0);
  });

  test('returns 0 for NaN people', () => {
    expect(calculatePerPerson(100, NaN)).toBe(0);
  });
});

// ─── Integration scenarios ───────────────────────────────────────────────────

describe('end-to-end calculation scenarios', () => {
  // AC: bill × 0.18 shows correct tip
  test('AC — $85.00 bill at 18%: tip=$15.30, total=$100.30, per-person=$100.30 for 1', () => {
    const bill = 85;
    const tip  = calculateTip(bill, 18);
    const total = calculateTotal(bill, 18);
    const perPerson = calculatePerPerson(total, 1);

    expect(tip).toBeCloseTo(15.3);
    expect(total).toBeCloseTo(100.3);
    expect(perPerson).toBeCloseTo(100.3);
  });

  // AC: changing people updates per-person
  test('AC — $120 bill at 15%, 4 people: each pays $34.50', () => {
    const total = calculateTotal(120, 15);   // 120 + 18 = 138
    expect(calculatePerPerson(total, 4)).toBeCloseTo(34.5);
  });

  // AC: custom tip used correctly
  test('AC — $200 bill with custom 25% tip = $50 tip', () => {
    expect(calculateTip(200, 25)).toBe(50);
  });

  // AC: reset clears to $0.00
  test('AC — after reset (bill=0, tip=18%, people=1) all values are $0.00', () => {
    const bill = 0;
    const tip  = calculateTip(bill, 18);
    const total = calculateTotal(bill, 18);
    const perPerson = calculatePerPerson(total, 1);

    expect(tip).toBe(0);
    expect(total).toBe(0);
    expect(perPerson).toBe(0);
  });
});
