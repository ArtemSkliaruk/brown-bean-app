import { useState, useEffect } from 'react';
import { getBookings, removeBooking } from '../api.js';

function BookingsList({ adminPassword }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  // Лічильник: його збільшення запускає повторне завантаження списку
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    async function load() {
      setLoading(true);

      try {
        const data = await getBookings(adminPassword);
        setBookings(data);
        setError('');
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [adminPassword, reloadKey]);

  async function handleDelete(id) {
    try {
      await removeBooking(id, adminPassword);
      setBookings(bookings.filter(booking => booking.id !== id));
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="bookings">
      <div className="admin-bar">
        <h3>Заявки на бронювання</h3>
        <button type="button" className="btn btn--small" onClick={() => setReloadKey(reloadKey + 1)}>
          Оновити
        </button>
      </div>

      {loading && <p>Завантаження…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && bookings.length === 0 && <p>Заявок поки немає</p>}

      {bookings.length > 0 && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Ім'я</th>
                <th>Телефон</th>
                <th>Дата візиту</th>
                <th>Гостей</th>
                <th>Тип</th>
                <th>Надійшла</th>
                <th>Дія</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(booking => (
                <tr key={booking.id}>
                  <td>{booking.name}</td>
                  <td>{booking.phone}</td>
                  <td>{booking.date}</td>
                  <td>{booking.guests}</td>
                  <td>{booking.kind}</td>
                  <td>{booking.created_at}</td>
                  <td>
                    <button type="button" className="btn btn--small" onClick={() => handleDelete(booking.id)}>
                      Видалити
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default BookingsList;
