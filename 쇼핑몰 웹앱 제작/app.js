const products = [
  {id:'hoop', name:'오르 미니 후프', category:'귀걸이', price:149000, original:179000, tag:'타임딜', description:'부드러운 곡선이 귀를 감싸는 볼륨 후프. 한 쌍으로 구성됩니다.'},
  {id:'drop', name:'루나 드롭 목걸이', category:'목걸이', price:219000, tag:'신상품', description:'가는 체인 끝에 맺힌 골드 물방울. 체인 길이는 42cm입니다.'},
  {id:'ring', name:'온다 웨이브 링', category:'반지', price:189000, tag:'신상품', description:'잔잔한 물결을 닮은 골드 링. 샘플 규격은 12호입니다.'},
  {id:'chain', name:'리엔 링크 팔찌', category:'팔찌', price:239000, original:279000, tag:'타임딜', description:'가볍게 엮은 페이퍼클립 링크. 체인 길이는 17cm입니다.'}
];
const q = (selector) => document.querySelector(selector);
const money = (value) => value.toLocaleString('ko-KR') + '원';
const image = (product) => '<img src="assets/' + product.id + '.webp" alt="' + product.name + '">';
let category = '전체';
let query = '';
let cart = {};
try { cart = JSON.parse(localStorage.getItem('luve-cart')) || {}; } catch {}
const is18 = (metal) => metal === '18K';
const price = (product, metal) => product.price + (is18(metal) ? 65000 : 0);

function renderProducts() {
  const list = products.filter(product =>
    (category === '전체' || product.category === category || product.tag === category) &&
    (product.name + ' ' + product.category + ' ' + product.tag + ' 14k 18k 골드').toLowerCase().includes(query)
  );
  q('#results').textContent = list.length ? list.length + '개 상품' : '조건에 맞는 상품이 없습니다.';
  q('#products').innerHTML = list.map(product =>
    '<button class="card" data-product="' + product.id + '"><div class="card-media">' +
    image(product) + '<span class="badge">' + product.tag + '</span></div><h3>' + product.name +
    '</h3><p class="metal">14K · 18K</p><p class="price">' + money(product.price) +
    (product.original ? '<del>' + money(product.original) + '</del>' : '') + '</p></button>'
  ).join('');
  document.querySelectorAll('.filters button, nav button').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.category === category))
  );
}

function renderBag() {
  let total = 0;
  let count = 0;
  const rows = Object.entries(cart).map(([key, quantity]) => {
    const [id, metal] = key.split(':');
    const product = products.find(item => item.id === id);
    if (!product || !Number.isSafeInteger(quantity) || quantity < 1) return '';
    total += price(product, metal) * quantity;
    count += quantity;
    return '<div class="bag-row">' + image(product) + '<div><p><b>' + product.name +
      '</b></p><p>' + metal + ' · ' + money(price(product, metal)) + '</p><button data-key="' +
      key + '" data-delta="-1" aria-label="수량 줄이기">−</button> ' + quantity +
      ' <button data-key="' + key + '" data-delta="1" aria-label="수량 늘리기">+</button></div>' +
      '<button data-key="' + key + '" data-delta="0" aria-label="' + product.name + ' 삭제">삭제</button></div>';
  }).join('');
  q('#count').textContent = count;
  q('#bag-content').innerHTML = count ? rows + '<div class="bag-total"><span>상품 합계</span><span>' +
    money(total) + '</span></div>' : '<p>장바구니가 비어 있습니다.</p>';
}

function changeBag(key, delta) {
  const quantity = delta ? (cart[key] || 0) + delta : 0;
  if (quantity > 0) cart[key] = quantity;
  else delete cart[key];
  try { localStorage.setItem('luve-cart', JSON.stringify(cart)); } catch {}
  renderBag();
}

function showProduct(product) {
  q('#detail-content').innerHTML = '<div class="detail-layout">' + image(product) +
    '<div><span class="eyebrow">' + product.category + '</span><h2 id="detail-title">' + product.name +
    '</h2><p>' + product.description + '</p><p id="detail-price" class="price"></p>' +
    '<label for="metal">골드 함량</label><select id="metal"><option>14K</option><option>18K</option></select>' +
    '<button class="primary" id="add">장바구니 담기</button></div></div>';
  const metal = q('#metal');
  const updatePrice = () => { q('#detail-price').textContent = money(price(product, metal.value)); };
  metal.addEventListener('change', updatePrice);
  updatePrice();
  q('#add').onclick = () => {
    changeBag(product.id + ':' + metal.value, 1);
    q('#detail').close();
    q('#bag').showModal();
  };
  q('#detail').showModal();
}

document.querySelectorAll('[data-category]').forEach(button => button.onclick = () => {
  category = button.dataset.category;
  q('#query').value = query = '';
  renderProducts();
  q('#catalog').scrollIntoView({behavior:'smooth'});
});
q('#products').onclick = event => {
  const card = event.target.closest('[data-product]');
  if (card) showProduct(products.find(product => product.id === card.dataset.product));
};
q('#search-toggle').onclick = () => {
  const panel = q('#search-panel');
  panel.hidden = !panel.hidden;
  q('#search-toggle').setAttribute('aria-expanded', String(!panel.hidden));
  if (!panel.hidden) q('#query').focus();
};
function search() {
  category = '전체';
  query = q('#query').value.trim().toLowerCase();
  renderProducts();
}
q('#query').addEventListener('input', search);
q('#query').addEventListener('keydown', event => { if (event.key === 'Enter') q('#search-go').click(); });
q('#search-go').onclick = () => { search(); q('#catalog').scrollIntoView({behavior:'smooth'}); };
q('#bag-toggle').onclick = () => q('#bag').showModal();
q('#bag-content').onclick = event => {
  const button = event.target.closest('[data-key]');
  if (!button) return;
  changeBag(button.dataset.key, Number(button.dataset.delta));
  const replacement = Array.from(q('#bag-content').querySelectorAll('[data-key]')).find(item =>
    item.dataset.key === button.dataset.key && item.dataset.delta === button.dataset.delta
  );
  (replacement || q('#bag .close')).focus();
};
document.querySelectorAll('dialog .close').forEach(button => button.onclick = () => button.closest('dialog').close());
renderProducts();
renderBag();
