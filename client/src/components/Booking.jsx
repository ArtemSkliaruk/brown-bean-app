import { useState } from 'react';
import { createBooking } from '../api.js';

const emptyForm = {
  name: '',
  phone: '',
  date: '',
  guests: 2,
  kind: 'Столик у залі',
  agree: false
};

function Booking() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [sending, setSending] = useState(false);

  // Сьогоднішня дата у форматі РРРР-ММ-ДД: раніше обрати не можна
  const today = new Date().toISOString().slice(0, 10);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (form.name.trim() === '') {
      setError("Вкажіть ім'я");
      return;
    }

    if (!/^[+0-9()\-\s]{7,20}$/.test(form.phone.trim())) {
      setError('Вкажіть коректний номер телефону');
      return;
    }

    if (form.date === '') {
      setError('Оберіть дату візиту');
      return;
    }

    if (!form.agree) {
      setError('Потрібна згода на обробку персональних даних');
      return;
    }

    setSending(true);

    try {
      await createBooking({ ...form, guests: Number(form.guests) });
      setSuccess("Дякуємо, " + form.name.trim() + "! Заявку прийнято, ми зв'яжемося з вами для підтвердження.");
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="booking" id="booking">
      <div className="container booking__inner">
        <div className="booking__text">
          <h2>Готові спробувати?</h2>
          <p>
            Затишна атмосфера, аромат свіжої кави і щирі посмішки — усе для того, щоб ви відчули тепло і
            комфорт з першого кроку в BROWN BEAN.
          </p>
          <p>Завітайте до нас або замовте каву з собою — і відчуйте смак, який зігріває.</p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <h3>Забронювати столик або напій з собою</h3>

          <label htmlFor="name">Ім'я</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Ваше ім'я"
            maxLength={100}
            value={form.name}
            onChange={handleChange}
          />

          <label htmlFor="phone">Телефон</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="+380 __ ___ __ __"
            maxLength={20}
            value={form.phone}
            onChange={handleChange}
          />

          <label htmlFor="date">Дата візиту</label>
          <input
            type="date"
            id="date"
            name="date"
            min={today}
            value={form.date}
            onChange={handleChange}
          />

          <label htmlFor="guests">Кількість гостей</label>
          <input
            type="number"
            id="guests"
            name="guests"
            min="1"
            max="12"
            value={form.guests}
            onChange={handleChange}
          />

          <label htmlFor="kind">Тип замовлення</label>
          <select id="kind" name="kind" value={form.kind} onChange={handleChange}>
            <option>Столик у залі</option>
            <option>Напій з собою</option>
          </select>

          <label className="form__check" htmlFor="agree">
            <input
              type="checkbox"
              id="agree"
              name="agree"
              checked={form.agree}
              onChange={handleChange}
            />
            Погоджуюсь на обробку персональних даних
          </label>

          <button type="submit" className="btn" disabled={sending}>
            {sending ? 'Надсилання…' : 'Отримати заявку'}
          </button>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}
        </form>
      </div>
    </section>
  );
}

export default Booking;
