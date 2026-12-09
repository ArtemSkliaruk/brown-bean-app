function Faq() {
  return (
    <section className="faq" id="faq">
      <div className="container">
        <h2>Часті запитання</h2>
        <details>
          <summary>Чи можна замовити каву з собою?</summary>
          <p>
            Так, усі напої з нашого меню можна замовити <mark>з собою</mark> у фірмовому паперовому
            стаканчику.
          </p>
        </details>
        <details>
          <summary>Які зерна ви використовуєте?</summary>
          <p>
            Ми обираємо лише <strong>преміальну арабіку та робусту</strong> з перевірених плантацій.
          </p>
        </details>
        <details>
          <summary>До котрої години ви працюєте?</summary>
          <p>Щодня з 08:00 до 22:00, без вихідних.</p>
        </details>
      </div>
    </section>
  );
}

export default Faq;
