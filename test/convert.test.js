const test = require('node:test');
const assert = require('node:assert/strict');
const { parseAmount, convert, format } = require('../js/convert');
const rates = { USD: 1, UZS: 12000, EUR: 0.8 };

test("miqdorni o'qiydi", () => {
  assert.equal(parseAmount('1 250,5'), 1250.5);
  assert.equal(parseAmount('0'), 0);
  for (const bad of ['', 'abc', '-5', '1.2.3']) assert.equal(parseAmount(bad), null);
});
test('bazaviy va kesishma kurs', () => {
  assert.equal(convert(2, 'USD', 'UZS', rates), 24000);
  assert.equal(convert(8, 'EUR', 'UZS', rates), 120000);
});
test("noma'lum valyuta xato beradi", () => assert.throws(() => convert(1, 'XXX', 'USD', rates)));
test('formatlash', () => {
  assert.equal(format(1234567.5, 'UZS'), "1 234 567,5 UZS");
  assert.equal(format(0.000083, 'USD'), '0,000083 USD');
});
