const API = 'https://open.er-api.com/v6/latest/USD';
const CACHE = 'valyuta-kurslari';
const CURRENCIES = {
  UZS: "O'zbek so'mi", USD: 'AQSH dollari', EUR: 'Yevro', RUB: 'Rossiya rubli',
  KZT: "Qozog'iston tengesi", KGS: "Qirg'iziston somi", TRY: 'Turk lirasi',
  CNY: 'Xitoy yuani', GBP: 'Funt sterling', KRW: 'Koreya voni', AED: 'BAA dirhami',
};
const $ = (id) => document.getElementById(id);
let rates = null;

for (const [code, name] of Object.entries(CURRENCIES)) {
  $('from').add(new Option(`${code} — ${name}`, code));
  $('to').add(new Option(`${code} — ${name}`, code));
}
$('from').value = 'USD';
$('to').value = 'UZS';

function render() {
  if (!rates) return;
  const amount = Convert.parseAmount($('amount').value);
  const from = $('from').value;
  const to = $('to').value;
  $('result').textContent = amount === null ? "Miqdorni raqam bilan yozing" : Convert.format(Convert.convert(amount, from, to, rates), to);
  $('rate').textContent = `1 ${from} = ${Convert.format(Convert.convert(1, from, to, rates), to)}`;
  $('table').replaceChildren(...Object.keys(CURRENCIES).filter((c) => c !== 'UZS').map((code) => {
    const row = document.createElement('tr');
    row.insertCell().textContent = `${code} — ${CURRENCIES[code]}`;
    row.insertCell().textContent = Convert.format(Convert.convert(1, code, 'UZS', rates), 'UZS');
    return row;
  }));
}

function use(data, note) {
  rates = data.rates;
  $('status').textContent = `Kurs sanasi: ${new Date(data.time * 1000).toLocaleDateString('ru-RU')}${note}`;
  render();
}

async function load() {
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error(res.status);
    const json = await res.json();
    if (json.result !== 'success') throw new Error('API xatosi');
    const data = { rates: json.rates, time: json.time_last_update_unix };
    try { localStorage.setItem(CACHE, JSON.stringify(data)); } catch { /* xotira yopiq */ }
    use(data, '');
  } catch {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(CACHE)); } catch { /* xotira yopiq */ }
    if (saved) use(saved, ' (internet yo\'q, oxirgi saqlangan kurs)');
    else $('status').textContent = "Kurslarni yuklab bo'lmadi. Internetni tekshirib, sahifani yangilang.";
  }
}

$('form').addEventListener('input', render);
$('form').addEventListener('submit', (e) => e.preventDefault());
$('swap').addEventListener('click', () => {
  [$('from').value, $('to').value] = [$('to').value, $('from').value];
  render();
});
load();
