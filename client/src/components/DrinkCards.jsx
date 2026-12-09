const cards = [
  {
    id: 1,
    name: 'Caramel Kiss',
    text: 'кава з карамеллю, яка робить життя солодшим',
    price: 65,
    img: '/img/caramel-kiss.png',
    alt: 'Напій Caramel Kiss з карамеллю та збитими вершками',
    width: 150,
    height: 263
  },
  {
    id: 2,
    name: 'Tiramisu Dream',
    text: 'кава-десерт, що нагадує шматочок улюбленого тірамісу',
    price: 80,
    img: '/img/tiramisu-dream.png',
    alt: 'Напій Tiramisu Dream з шапкою зі вершків',
    width: 192,
    height: 285
  },
  {
    id: 3,
    name: 'Oreo Crush',
    text: 'кава з Oreo, де печиво зустрічає вершки',
    price: 75,
    img: '/img/oreo-crush.png',
    alt: 'Напій Oreo Crush з печивом Oreo',
    width: 165,
    height: 265
  }
];

function DrinkCards() {
  return (
    <div className="cards">
      {cards.map(card => (
        <article className="card" key={card.id}>
          <img src={card.img} alt={card.alt} width={card.width} height={card.height} />
          <h3>{card.name}</h3>
          <p>{card.text}</p>
          <p className="card__price">{card.price} грн</p>
          <button type="button" className="card__add" aria-label={'Додати ' + card.name}>+</button>
        </article>
      ))}
    </div>
  );
}

export default DrinkCards;
