function DrinkRow({ drink, isAdmin, onDelete }) {
  return (
    <tr>
      <td>{drink.name}</td>
      <td>{drink.category}</td>
      <td>{drink.volume}</td>
      <td>{drink.price}</td>
      <td>{drink.available ? 'так' : 'ні'}</td>
      {isAdmin && (
        <td>
          <button type="button" className="btn btn--small" onClick={() => onDelete(drink.id)}>
            Видалити
          </button>
        </td>
      )}
    </tr>
  );
}

export default DrinkRow;
