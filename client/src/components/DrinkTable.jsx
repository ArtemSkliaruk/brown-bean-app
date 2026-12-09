import DrinkRow from './DrinkRow.jsx';

function DrinkTable({ drinks, isAdmin, onDelete }) {
  return (
    <table>
      <caption>Повний прайс напоїв Brown Bean</caption>
      <thead>
        <tr>
          <th>Назва</th>
          <th>Категорія</th>
          <th>Об'єм, мл</th>
          <th>Ціна, грн</th>
          <th>У наявності</th>
          {isAdmin && <th>Дія</th>}
        </tr>
      </thead>
      <tbody>
        {drinks.map(drink => (
          <DrinkRow key={drink.id} drink={drink} isAdmin={isAdmin} onDelete={onDelete} />
        ))}
      </tbody>
    </table>
  );
}

export default DrinkTable;
