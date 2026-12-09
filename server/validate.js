// Перевірка даних на сервері: клієнтські перевірки обійти легко, тому серверні обов'язкові

export const CATEGORIES = ['Десертна кава', 'Класична кава', 'Чай', 'Холодні напої'];
export const BOOKING_KINDS = ['Столик у залі', 'Напій з собою'];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const PHONE_RE = /^[+0-9()\-\s]{7,20}$/;

// Перевірка текстового поля: тип, довжина, відсутність символів < та >
function cleanText(value, label, max, required) {
  if (value === undefined || value === null || value === '') {
    return required ? { error: label + " обов'язкове" } : { value: '' };
  }

  if (typeof value !== 'string') {
    return { error: label + ': некоректне значення' };
  }

  const text = value.trim();

  if (text === '') {
    return required ? { error: label + " обов'язкове" } : { value: '' };
  }

  if (text.length > max) {
    return { error: label + ': не більше ' + max + ' символів' };
  }

  if (/[<>]/.test(text)) {
    return { error: label + ' не може містити символи < і >' };
  }

  return { value: text };
}

export function validateDrink(body) {
  const data = body || {};

  const name = cleanText(data.name, 'Назва', 100, true);
  if (name.error) return { error: name.error };

  const description = cleanText(data.description, 'Опис', 500, false);
  if (description.error) return { error: description.error };

  const image = cleanText(data.image, "Ім'я файлу", 200, false);
  if (image.error) return { error: image.error };

  const category = data.category || CATEGORIES[0];
  if (!CATEGORIES.includes(category)) {
    return { error: 'Невідома категорія' };
  }

  const volume = Number(data.volume);
  if (!Number.isFinite(volume) || volume < 100 || volume > 1000) {
    return { error: "Об'єм має бути від 100 до 1000 мл" };
  }

  const price = Number(data.price);
  if (!Number.isFinite(price) || price < 1 || price > 1000) {
    return { error: 'Ціна має бути від 1 до 1000 грн' };
  }

  const date = data.date || '';
  if (date !== '' && !DATE_RE.test(date)) {
    return { error: 'Дата має бути у форматі РРРР-ММ-ДД' };
  }

  return {
    value: {
      name: name.value,
      category: category,
      volume: Math.round(volume),
      price: price,
      date: date,
      image: image.value,
      description: description.value,
      available: data.available ? 1 : 0
    }
  };
}

export function validateBooking(body) {
  const data = body || {};

  const name = cleanText(data.name, "Ім'я", 100, true);
  if (name.error) return { error: name.error };

  const phone = cleanText(data.phone, 'Телефон', 20, true);
  if (phone.error) return { error: phone.error };
  if (!PHONE_RE.test(phone.value)) {
    return { error: 'Вкажіть коректний номер телефону' };
  }

  if (typeof data.date !== 'string' || !DATE_RE.test(data.date)) {
    return { error: 'Оберіть дату візиту' };
  }

  // Дозволяємо вчорашню дату на випадок різниці часових поясів
  const earliest = new Date();
  earliest.setUTCDate(earliest.getUTCDate() - 1);
  if (data.date < earliest.toISOString().slice(0, 10)) {
    return { error: 'Дата візиту не може бути в минулому' };
  }

  const guests = Number(data.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 12) {
    return { error: 'Кількість гостей має бути від 1 до 12' };
  }

  if (!BOOKING_KINDS.includes(data.kind)) {
    return { error: 'Оберіть тип замовлення зі списку' };
  }

  if (data.agree !== true) {
    return { error: 'Потрібна згода на обробку персональних даних' };
  }

  return {
    value: {
      name: name.value,
      phone: phone.value,
      date: data.date,
      guests: guests,
      kind: data.kind
    }
  };
}
