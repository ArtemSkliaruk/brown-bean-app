function About() {
  return (
    <section className="about" id="about">
      <div className="container about__inner">
        <div className="about__col about__col--left">
          <h2>Brown Bean — це</h2>
          <p>Якість зерен — ми обираємо лише преміальну арабіку та робусту з перевірених плантацій.</p>
          <p>Ручне обсмаження — кожна партія обсмажується з увагою до найменших деталей.</p>
        </div>
        <div className="about__col about__col--right">
          <p>Тепло та турбота — кава, приготована з душею для кожного гостя.</p>
          <p>Атмосфера затишку — місце, де хочеться залишитися довше.</p>
          <a href="#info" className="about__more">Дізнатися більше про нас »</a>
        </div>
        <figure className="about__figure">
          <img
            src="/img/about-cup.png"
            alt="Кава, що наливається в паперовий стаканчик"
            width="1027"
            height="612"
          />
          <figcaption>Кожна порція — свіжозварена з цільних зерен</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default About;
