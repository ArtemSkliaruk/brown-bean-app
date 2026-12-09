function Header() {
  return (
    <header className="header" id="top">
      <div className="container header__inner">
        <a href="#top" className="logo">
          <img src="/img/logo.png" alt="Логотип Brown Bean" width="40" height="55" />
          <span>Brown Bean</span>
        </a>
        <nav className="nav">
          <a href="#about">Про нас</a>
          <a href="#menu">Меню</a>
          <a href="#contacts">Контакти</a>
          <a href="#admin">Адмін</a>
          <a href="#gallery">Галерея</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
