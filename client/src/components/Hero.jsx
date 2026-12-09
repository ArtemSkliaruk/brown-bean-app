function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1>Смак, який зігріває</h1>
          <p>Кава, приготована з любов'ю та увагою до деталей.</p>
          <a href="#menu" className="btn">Переглянути меню</a>
        </div>
        <img
          className="hero__img"
          src="/img/hero-cup.png"
          alt="Паперовий стаканчик, з якого ллється кава, на тлі кавових зерен"
          width="1027"
          height="495"
        />
      </div>
    </section>
  );
}

export default Hero;
