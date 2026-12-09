import { useState, useEffect } from 'react';
import './style.css';
import './extra.css';

import { getDrinks, createDrink, removeDrink, login } from './api.js';

import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Info from './components/Info.jsx';
import Menu from './components/Menu.jsx';
import Admin from './components/Admin.jsx';
import Gallery from './components/Gallery.jsx';
import Reviews from './components/Reviews.jsx';
import Booking from './components/Booking.jsx';
import Faq from './components/Faq.jsx';
import Contacts from './components/Contacts.jsx';
import Footer from './components/Footer.jsx';

function App() {
  // Список напоїв приходить із сервера
  const [drinks, setDrinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Пароль адміністратора (порожній рядок означає, що вхід не виконано)
  const [adminPassword, setAdminPassword] = useState('');
  const isAdmin = adminPassword !== '';

  // Завантаження списку один раз, коли компонент з'явився на екрані
  useEffect(() => {
    async function load() {
      try {
        const data = await getDrinks();
        setDrinks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  // Вхід: пароль запам'ятовуємо лише після підтвердження сервером
  async function handleLogin(password) {
    await login(password);
    setAdminPassword(password);
  }

  function handleLogout() {
    setAdminPassword('');
  }

  // Додавання: спершу запит, потім зміна стану. Помилку покаже форма, яка викликала функцію
  async function addDrink(drink) {
    const created = await createDrink({
      ...drink,
      volume: Number(drink.volume),
      price: Number(drink.price)
    }, adminPassword);

    setDrinks([...drinks, created]);
    setError('');
  }

  // Видалення: спершу запит, потім filter
  async function deleteDrink(id) {
    try {
      await removeDrink(id, adminPassword);
      setDrinks(drinks.filter(drink => drink.id !== id));
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Info />
        <Menu
          drinks={drinks}
          loading={loading}
          error={error}
          isAdmin={isAdmin}
          onDelete={deleteDrink}
        />
        <Admin
          isAdmin={isAdmin}
          adminPassword={adminPassword}
          onLogin={handleLogin}
          onLogout={handleLogout}
          onAdd={addDrink}
        />
        <Gallery />
        <Reviews />

        <div className="silk">
          <Booking />
          <Faq />
        </div>

        <Contacts />
      </main>

      <Footer />
    </>
  );
}

export default App;
