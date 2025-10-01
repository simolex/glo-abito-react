import "./Header.css";
export const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-box">
          <a href="#!" className="header__logo">
            <img src="./image/icons/logo.svg" alt="Logo" />
            <span>Abito</span>
          </a>
          <div className="header__controls">
            <button className="header__login btn btn--outline">
              Вход и регистрация
            </button>
            <button className="header__submit btn btn--primary">
              Подать объявление
            </button>
          </div>
          <div className="header__menu">
            <img src="./image/icons/menu.svg" alt="menu-icon" />
          </div>
        </div>
      </div>
    </header>
  );
};
