// Усі запити до сервера в одному місці.
// Адреси відносні (без порту): у розробці їх перехоплює проксі Vite, на хостингу сервер сам.

async function request(url, options, fallbackMessage) {
  let response;

  try {
    response = await fetch(url, options);
  } catch (err) {
    throw new Error('Сервер недоступний. Перевірте з\'єднання');
  }

  // Тіло читаємо завжди: при помилці там лежить текст від сервера
  let data = null;
  try {
    data = await response.json();
  } catch (err) {
    data = null;
  }

  if (!response.ok) {
    throw new Error((data && data.error) || fallbackMessage);
  }

  return data;
}

function jsonOptions(method, body, adminPassword) {
  const headers = { 'Content-Type': 'application/json' };

  if (adminPassword) {
    headers['x-admin-password'] = adminPassword;
  }

  return { method, headers, body: JSON.stringify(body) };
}

function adminOptions(method, adminPassword) {
  return { method, headers: { 'x-admin-password': adminPassword } };
}

// ----- Напої -----
export function getDrinks() {
  return request('/api/items', undefined, 'Не вдалося отримати список. Перевірте, чи запущено сервер');
}

export function createDrink(drink, adminPassword) {
  return request('/api/items', jsonOptions('POST', drink, adminPassword), 'Не вдалося додати напій');
}

export async function removeDrink(id, adminPassword) {
  await request('/api/items/' + id, adminOptions('DELETE', adminPassword), 'Не вдалося видалити напій');
}

// ----- Адміністратор -----
export async function login(password) {
  await request('/api/login', jsonOptions('POST', { password }), 'Не вдалося перевірити пароль');
}

// ----- Бронювання -----
export function createBooking(booking) {
  return request('/api/bookings', jsonOptions('POST', booking), 'Не вдалося надіслати заявку');
}

export function getBookings(adminPassword) {
  return request('/api/bookings', adminOptions('GET', adminPassword), 'Не вдалося отримати заявки');
}

export async function removeBooking(id, adminPassword) {
  await request('/api/bookings/' + id, adminOptions('DELETE', adminPassword), 'Не вдалося видалити заявку');
}
