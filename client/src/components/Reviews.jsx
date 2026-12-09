const reviews = [
  { id: 1, name: 'Марія', text: '«Найкраща кава в місті! Атмосфера просто чарівна.»', img: '/img/guest-maria.png', alt: 'Фото гості Марії', height: 99 },
  { id: 2, name: 'Олег', text: '«Кожен напій готується з душею. Я завжди тут за еспресо!»', img: '/img/guest-oleg.png', alt: 'Фото гостя Олега', height: 100 },
  { id: 3, name: 'Наталя', text: '«Люблю цей затишок і аромат свіжих зерен.»', img: '/img/guest-natalia.png', alt: 'Фото гості Наталі', height: 100 }
];

function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="container">
        <h2>Що кажуть наші гості</h2>
        {reviews.map(review => (
          <article className="review" key={review.id}>
            <img src={review.img} alt={review.alt} width="100" height={review.height} />
            <blockquote>
              <p>{review.text}</p>
              <footer>— {review.name}</footer>
            </blockquote>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
