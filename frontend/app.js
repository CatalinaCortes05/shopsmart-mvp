const API_URL = 'http://localhost:8084/api';

let products = [];
let cart = [];

const productsContainer = document.getElementById('products');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const ordersContainer = document.getElementById('orders');
const message = document.getElementById('message');
const refreshBtn = document.getElementById('refreshBtn');
const orderForm = document.getElementById('orderForm');

function money(value) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(value);
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? '#b42318' : '#0f5132';
}

function renderProducts() {
  productsContainer.innerHTML = '';

  if (!products.length) {
    productsContainer.innerHTML = '<p class="empty">No hay productos disponibles en este momento.</p>';
    return;
  }

  products.forEach(product => {
    const card = document.createElement('article');
    card.className = 'card';

    const imageSrc =
      product.image_url ||
      product.imageUrl ||
      'https://via.placeholder.com/400x250?text=Producto';

    card.innerHTML = `
      <img src="${imageSrc}" alt="${product.name}">
      <div class="card__body">
        <h3>${product.name}</h3>
        <p>${product.description ?? ''}</p>
        <div class="card__price">${money(Number(product.price))}</div>
        <div class="card__stock">Stock disponible: ${product.stock}</div>
        <button class="btn btn--primary">Agregar al carrito</button>
      </div>
    `;

    card.querySelector('button').addEventListener('click', () => addToCart(product));
    productsContainer.appendChild(card);
  });
}

function renderCart() {
  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty">No hay productos en el carrito.</p>';
    cartTotal.textContent = money(0);
    return;
  }

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <strong>${item.name}</strong>
      <p>Cantidad: ${item.quantity}</p>
      <p>Subtotal: ${money(item.price * item.quantity)}</p>
      <button class="btn btn--small">Quitar</button>
    `;

    div.querySelector('button').addEventListener('click', () => removeFromCart(item.id));
    cartItemsContainer.appendChild(div);
  });

  cartTotal.textContent = money(total);
}

function renderOrders(orders) {
  ordersContainer.innerHTML = '';

  if (!orders.length) {
    ordersContainer.innerHTML = '<p class="empty">Aún no hay pedidos registrados.</p>';
    return;
  }

  orders.forEach(order => {
    const div = document.createElement('div');
    div.className = 'order-item';
    div.innerHTML = `
      <strong>Pedido #${order.id}</strong>
      <p>Cliente: ${order.customer_name ?? order.customerName}</p>
      <p>Correo: ${order.customer_email ?? order.customerEmail}</p>
      <p>Total: ${money(Number(order.total))}</p>
    `;
    ordersContainer.appendChild(div);
  });
}

function addToCart(product) {
  const found = cart.find(item => item.id === product.id);

  if (found) {
    if (found.quantity < Number(product.stock)) {
      found.quantity += 1;
    } else {
      showMessage('No puedes agregar más unidades que el stock disponible.', true);
      return;
    }
  } else {
    if (Number(product.stock) <= 0) {
      showMessage('Este producto no tiene stock disponible.', true);
      return;
    }

    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      quantity: 1
    });
  }

  showMessage('Producto agregado al carrito.');
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  renderCart();
}

async function loadProducts() {
  try {
    const response = await fetch(`${API_URL}/products`);

    if (!response.ok) {
      throw new Error('No se pudieron cargar los productos.');
    }

    products = await response.json();
    renderProducts();
  } catch (error) {
    console.error('Error cargando productos:', error);
    productsContainer.innerHTML = '<p class="empty">No fue posible cargar el catálogo.</p>';
    showMessage('Error al cargar productos desde la API.', true);
  }
}

async function loadOrders() {
  try {
    const response = await fetch(`${API_URL}/orders`);

    if (!response.ok) {
      throw new Error('No se pudieron cargar los pedidos.');
    }

    const orders = await response.json();
    renderOrders(orders);
  } catch (error) {
    console.error('Error cargando pedidos:', error);
    ordersContainer.innerHTML = '<p class="empty">No fue posible cargar los pedidos.</p>';
  }
}

orderForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  showMessage('');

  if (cart.length === 0) {
    showMessage('Agrega productos antes de confirmar el pedido.', true);
    return;
  }

  const payload = {
    customerName: document.getElementById('customerName').value.trim(),
    customerEmail: document.getElementById('customerEmail').value.trim(),
    items: cart.map(item => ({
      productId: item.id,
      quantity: item.quantity
    }))
  };

  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || 'No se pudo generar el pedido.', true);
      return;
    }

    showMessage(`Pedido #${data.order.id} generado correctamente.`);
    cart = [];
    renderCart();
    orderForm.reset();
    await loadProducts();
    await loadOrders();
  } catch (error) {
    console.error('Error generando pedido:', error);
    showMessage('Ocurrió un error al generar el pedido.', true);
  }
});

refreshBtn.addEventListener('click', async () => {
  await loadProducts();
  await loadOrders();
});

(async function init() {
  renderCart();
  await loadProducts();
  await loadOrders();
})();