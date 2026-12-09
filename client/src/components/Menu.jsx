import DrinkCards from './DrinkCards.jsx';
import DrinkTable from './DrinkTable.jsx';

function Menu({ drinks, loading, error, isAdmin, onDelete }) {
  return (
    <section className="menu" id="menu">
      <div className="container">
        <h2>Наше меню</h2>

        <DrinkCards />

        <p className="center">
          <a href="#booking" className="btn">Замовити зараз</a>
        </p>

        <div className="table-wrapper">
          {loading && <p>Завантаження…</p>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && drinks.length === 0 && <p>Напоїв у меню немає</p>}
          {!loading && drinks.length > 0 &&
            <DrinkTable drinks={drinks} isAdmin={isAdmin} onDelete={onDelete} />}
        </div>
      </div>
    </section>
  );
}

export default Menu;
