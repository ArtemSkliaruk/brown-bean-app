import { useState } from 'react';
import DrinkForm from './DrinkForm.jsx';
import BookingsList from './BookingsList.jsx';

function Admin({ isAdmin, adminPassword, onLogin, onLogout, onAdd }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    setError('');
    setChecking(true);

    try {
      await onLogin(password);
      setPassword('');
    } catch (err) {
      setError(err.message);
    } finally {
      setChecking(false);
    }
  }

  return (
    <section className="admin" id="admin">
      <div className="container">
        <h2>Адмін-панель</h2>

        {!isAdmin && (
          <form className="form admin-lock" onSubmit={handleLogin}>
            <p>
              Розділ для персоналу. Введіть пароль адміністратора, щоб додавати напої
              та переглядати заявки на бронювання.
            </p>

            <label htmlFor="admin-password">Пароль</label>
            <input
              type="password"
              id="admin-password"
              autoComplete="current-password"
              value={password}
              onChange={event => setPassword(event.target.value)}
            />

            <button type="submit" className="btn" disabled={checking || password === ''}>
              {checking ? 'Перевірка…' : 'Увійти'}
            </button>

            {error && <p className="error">{error}</p>}
          </form>
        )}

        {isAdmin && (
          <>
            <div className="admin-bar">
              <p>Ви увійшли як адміністратор</p>
              <button type="button" className="btn btn--small" onClick={onLogout}>
                Вийти
              </button>
            </div>

            <h3>Додати напій</h3>
            <DrinkForm onAdd={onAdd} />

            <BookingsList adminPassword={adminPassword} />
          </>
        )}
      </div>
    </section>
  );
}

export default Admin;
