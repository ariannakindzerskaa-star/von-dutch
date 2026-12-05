let products = [];
let cart = getJsonCookie('vonDutchCart');

function saveJsonCookie(name, value, days = 7) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  const encodedValue = encodeURIComponent(JSON.stringify(value));
  document.cookie = `${name}=${encodedValue}; expires=${expires}; path=/; SameSite=Lax`;
}

function getJsonCookie(name) {
  const cookies = document.cookie ? document.cookie.split('; ') : [];
  for (const cookie of cookies) {
    const [cookieName, ...rest] = cookie.split('=');
    if (cookieName === name) {
      try {
        return JSON.parse(decodeURIComponent(rest.join('=')));
      } catch (e) {
        console.error('Помилка читання JSON з Cookie:', e);
        return null;
      }
    }
  } 
  return null;
}

async function loadProducts() {
  try{
    const responce = await fetch('store_db.json');
    if (!response.ok) {
      throw new Error('HTTP статус: ${response.status}`);
    }
    products = await response.json();
    renderProducts(products, 'products-container');
  } catch (error) {
    console.error('Помилка завантаження store_db.json:', error);
    const container = document.getElementById('products-container');
    if (container) {
      container.innerHTML =
        '<p class="text-danger fw-bold">Не вдалося завантажити store_db.json. Перевірте запуск через Live Server або GitHub Pages / Vercel.</p>';
    }
  }
}

function renderProducts(productsList, containerId = 'products-container') {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';

  if (!Array.isArray(productsList) || productsList.length === 0) {
    container.innerHTML = '<p class="fw-bold">Товарів поки немає.</p>';
    return;
  }

  productsList.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div>
        <img src="${product.image}" alt="${product.title}" class="mb-3">
        <h5 class="fw-bold fs-6">${product.title}</h5>
      </div>
      <div>
        <p class="fw-bold fs-5 mb-2">${product.price} UAH</p>
        <button class="btn-black-rect w-100" onclick="addToCart(${product.id})">В кошик</button>
      </div>
    `;
    container.appendChild(card);
  });
}



  













