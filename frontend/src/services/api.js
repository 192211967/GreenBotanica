const API_BASES = [
  process.env.REACT_APP_API_BASE,
  'http://localhost/GreenBotanica/php/api',
  'http://127.0.0.1/GreenBotanica/php/api',
].filter(Boolean);

async function request(path, options = {}) {
  let lastError = null;

  for (const base of API_BASES) {
    let response;
    try {
      const mergedHeaders = {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      };

      response = await fetch(`${base}/${path}`, {
        ...options,
        headers: mergedHeaders,
      });
    } catch (error) {
      lastError = error;
      // Only retry other API bases for true network/connectivity failures.
      continue;
    }

    const raw = await response.text();
    let data = {};
    try {
      data = raw ? JSON.parse(raw) : {};
    } catch {
      data = { message: raw || 'Invalid server response' };
    }

    if (response.status === 401) {
      window.dispatchEvent(new CustomEvent('gb:unauthorized'));
    }

    // If server responded, surface this error immediately instead of masking it.
    if (!response.ok || data.success === false) {
      throw new Error(data.message || `Request failed (${response.status})`);
    }

    return data;
  }

  throw new Error(lastError?.message || 'Failed to fetch');
}

export function getProducts({ category = '', search = '' } = {}) {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (search) params.append('search', search);
  const query = params.toString();
  return request(`get_products.php${query ? `?${query}` : ''}`);
}

export function getProduct(id) {
  return request(`get_product.php?id=${id}`);
}

export function registerUser(payload) {
  return request('register.php', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function loginUser(payload) {
  return request('login.php', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getCart(token) {
  return request('get_cart.php', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function addToCart(token, payload) {
  return request('add_to_cart.php', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function updateCart(token, payload) {
  return request('update_cart.php', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function deleteCartItem(token, payload) {
  return request('delete_cart_item.php', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function placeOrder(token) {
  return request('place_order.php', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function adminAddProduct(token, payload) {
  return request('admin_add_product.php', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function adminUpdateProduct(token, payload) {
  return request('admin_update_product.php', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function adminDeleteProduct(token, payload) {
  return request('admin_delete_product.php', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}
