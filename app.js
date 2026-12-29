const get = id => document.getElementById(id);
function read(key) {
  try { return localStorage.getItem('redcats.' + key); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem('redcats.' + key, value); } catch { /* Keep controls usable without storage. */ }
}

const fortunes = [
  ['大吉', '大胆な挑戦が実を結ぶ日。'],
  ['中吉', 'ひらめきを形にしてみよう。'],
  ['小吉', '小さな発見が次のヒントに。'],
  ['吉', 'いつもの手順で着実に前進。'],
  ['末吉', '焦らず一歩ずつ進もう。'],
  ['凶', '今日はひと休み。保存も忘れずに。']
];
get('draw').onclick = () => {
  const [luck, message] = fortunes[Math.floor(Math.random() * fortunes.length)];
  get('luck').textContent = luck;
  get('message').textContent = message;
};

const stored = read('count');
let count = /^-?\d+$/.test(stored) ? BigInt(stored) : 0n;
function update(value) {
  count = value;
  get('number').textContent = String(count);
  save('count', count);
}
update(count);
get('plus').onclick = () => update(count + 1n);
get('minus').onclick = () => update(count - 1n);
get('reset').onclick = () => update(0n);

function theme(value) {
  document.documentElement.dataset.theme = value;
  get('mode').textContent = value === 'dark' ? 'ダークモード' : 'ライトモード';
  for (const id of ['light', 'dark']) get(id).setAttribute('aria-pressed', id === value);
  save('theme', value);
}
theme(read('theme') === 'light' ? 'light' : 'dark');
get('light').onclick = () => theme('light');
get('dark').onclick = () => theme('dark');

// Project a rippling grid into the banner.
function point(i, j) {
  const t = j / 32;
  const x = i * 10 + t * 85;
  const y = 148 + 100*t + (32 + 54*Math.sin(i/19)) *
    Math.sin(i/9 - 2*t) + 18*Math.cos(i/5 + t*4);
  return x.toFixed(1) + ',' + y.toFixed(1);
}
function line(length, at) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  path.setAttribute('points', Array.from({length}, (_, n) => at(n)).join(' '));
  get('wave').append(path);
}
for (let j = 0; j <= 32; j++) line(81, i => point(i, j));
for (let i = 0; i <= 80; i++) line(33, j => point(i, j));
