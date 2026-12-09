import { useState } from 'react';

const emptyForm = {
  name: '',
  category: 'Десертна кава',
  volume: 300,
  price: '',
  date: '',
  image: '',
  description: '',
  available: true
};

function DrinkForm({ onAdd }) {
  // Стан форми: значення всіх полів в одному об'єкті
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  // Лічильник, щоб після додавання очистити поле вибору файлу
  const [fileKey, setFileKey] = useState(0);

  function handleChange(event) {
    const { name, value, type, checked, files } = event.target;

    let newValue = value;
    if (type === 'checkbox') {
      newValue = checked;
    }
    if (type === 'file') {
      newValue = files.length > 0 ? files[0].name : '';
    }

    setForm({ ...form, [name]: newValue });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSuccess('');

    if (form.name.trim() === '') {
      setError('Вкажіть назву напою');
      return;
    }

    if (Number(form.volume) < 100 || Number(form.volume) > 1000) {
      setError("Об'єм має бути від 100 до 1000 мл");
      return;
    }

    if (Number(form.price) < 1 || Number(form.price) > 1000) {
      setError('Ціна має бути від 1 до 1000 грн');
      return;
    }

    setError('');

    // Очищаємо форму лише після того, як сервер підтвердив додавання
    try {
      await onAdd(form);
      setSuccess('Напій «' + form.name.trim() + '» додано до меню');
      setForm(emptyForm);
      setFileKey(fileKey + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="form form--admin" onSubmit={handleSubmit}>
      <div className="form__field">
        <label htmlFor="drink-name">Назва напою</label>
        <input
          type="text"
          id="drink-name"
          name="name"
          placeholder="Наприклад, Caramel Kiss"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      <div className="form__field">
        <label htmlFor="drink-category">Категорія</label>
        <select
          id="drink-category"
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option>Десертна кава</option>
          <option>Класична кава</option>
          <option>Чай</option>
          <option>Холодні напої</option>
        </select>
      </div>

      <div className="form__field">
        <label htmlFor="drink-volume">Об'єм, мл</label>
        <input
          type="number"
          id="drink-volume"
          name="volume"
          min="100"
          max="1000"
          step="50"
          value={form.volume}
          onChange={handleChange}
        />
      </div>

      <div className="form__field">
        <label htmlFor="drink-price">Ціна, грн</label>
        <input
          type="number"
          id="drink-price"
          name="price"
          min="1"
          max="1000"
          value={form.price}
          onChange={handleChange}
        />
      </div>

      <div className="form__field">
        <label htmlFor="drink-date">Дата додавання в меню</label>
        <input
          type="date"
          id="drink-date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />
      </div>

      <div className="form__field">
        <label htmlFor="drink-image">Фото напою</label>
        <input
          key={fileKey}
          type="file"
          id="drink-image"
          name="image"
          accept="image/*"
          onChange={handleChange}
        />
      </div>

      <div className="form__field form__field--wide">
        <label htmlFor="drink-desc">Опис</label>
        <textarea
          id="drink-desc"
          name="description"
          rows="3"
          placeholder="Короткий опис смаку"
          value={form.description}
          onChange={handleChange}
        />
      </div>

      <div className="form__field form__field--wide">
        <label className="form__check" htmlFor="drink-available">
          <input
            type="checkbox"
            id="drink-available"
            name="available"
            checked={form.available}
            onChange={handleChange}
          />
          Є в наявності
        </label>
      </div>

      <button type="submit" className="btn">Додати напій</button>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </form>
  );
}

export default DrinkForm;
