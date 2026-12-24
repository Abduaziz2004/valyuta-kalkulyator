// Hisoblash mantiqi. DOM'ga bog'liq emas, shuning uchun Node'da test qilinadi.
(function (root) {
  // "1 250,5" yoki "1250.5" -> 1250.5; noto'g'ri qiymat -> null
  function parseAmount(text) {
    const clean = String(text).replace(/[\s\u00a0']/g, '').replace(',', '.');
    if (!/^(\d+\.?\d*|\.\d+)$/.test(clean)) return null;
    return Number(clean);
  }

  // rates: 1 bazaviy valyuta necha birlik ekanini ko'rsatadi (masalan {USD: 1, UZS: 12000})
  function convert(amount, from, to, rates) {
    if (!(rates[from] > 0) || !(rates[to] > 0)) throw new Error('Kurs topilmadi');
    return (amount / rates[from]) * rates[to];
  }

  function format(value, currency) {
    const digits = value !== 0 && Math.abs(value) < 1 ? 6 : 2;
    const [whole, frac = ''] = value.toFixed(digits).split('.');
    const tail = frac.replace(/0+$/, '');
    return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (tail ? ',' + tail : '') + ' ' + currency;
  }

  const api = { parseAmount, convert, format };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Convert = api;
})(typeof self !== 'undefined' ? self : this);
