function Contacts() {
  return (
    <section className="contacts" id="contacts">
      <div className="container">
        <h2>Контакти</h2>
        <div className="contacts__grid">
          <article className="contacts__card">
            <h3>Завітайте до нас</h3>
            <address>
              <p><span>Адреса</span>м. Львів, вул. Прикладна, 1</p>
              <p><span>Телефон</span><a href="tel:+380671234567">+38 067 123 45 67</a></p>
              <p><span>Пошта</span><a href="mailto:hello@brownbean.example">hello@brownbean.example</a></p>
              <p><span>Графік</span>щодня з 08:00 до 22:00</p>
            </address>
          </article>
          <article className="contacts__card">
            <h3>Корисні посилання</h3>
            <ul className="contacts__links">
              <li><a href="https://uk.wikipedia.org/wiki/Кава" target="_blank">Кава у Вікіпедії</a></li>
              <li>
                <a
                  href="https://uk.wikipedia.org/wiki/%D0%9A%D0%B0%D0%B2%D0%B0_%D0%B0%D1%80%D0%B0%D0%B2%D1%96%D0%B9%D1%81%D1%8C%D0%BA%D0%B0"
                  target="_blank"
                >
                  Про каву арабіка
                </a>
              </li>
              <li><a href="https://www.youtube.com" target="_blank">Відео про приготування кави</a></li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Contacts;
