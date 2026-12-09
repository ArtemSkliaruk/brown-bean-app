const photos = [
  {
    id: 1,
    src: '/img/gallery-1.jpg',
    alt: 'Три холдери: з цілими зернами, меленою кавою та готовим еспресо',
    caption: 'Від зерна до чашки',
    width: 640,
    height: 800
  },
  {
    id: 2,
    src: '/img/gallery-2.jpg',
    alt: 'Еспресо-машина наливає каву в чашку',
    caption: 'Свіжий еспресо щохвилини',
    width: 736,
    height: 1308
  },
  {
    id: 3,
    src: '/img/gallery-3.jpg',
    alt: 'Барна стійка з паперовими стаканчиками',
    caption: 'Затишний куточок Brown Bean',
    width: 675,
    height: 1200
  }
];

function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2>Галерея</h2>
        <div className="gallery__grid">
          {photos.map(photo => (
            <figure key={photo.id}>
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
