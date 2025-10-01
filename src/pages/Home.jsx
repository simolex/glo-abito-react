import { Card } from "../components/Card/Card";
import { Header } from "../components/Header/Header";

import { allCards } from "../constants";

export const Home = () => {
  return (
    <>
      <Header></Header>
      <main className="main">
        <section className="search">
          <div className="container">
            <div className="search__box">
              <input type="text" />
              <button className="search__btn btn btn--primary">
                <img
                  className="search__icon"
                  src="./image/icons/search.svg"
                  alt="search"
                />
                <span className="search__search">Найти</span>
              </button>
            </div>
          </div>
        </section>
        <section className="content">
          <div className="container">
            <div className="content__box">
              <div className="content__main">
                <h2 className="content__title">Рекомендации для вас</h2>
                <div className="content__cards">
                  {allCards.map((card) => (
                    <Card
                      key={card.id}
                      title={card.title}
                      price={card.price}
                      address={card.address}
                      date={card.date}
                      image={card.image}
                    />
                  ))}
                </div>
              </div>
              <div className="content__side sidebar">
                <h3 className="sidebar__title">Сервисы и услуги</h3>
                <div className="sidebar__box">
                  <div className="sidebar__list">
                    <div className="sidebar__service service">
                      <img
                        src="./image/icons/delivery.svg"
                        alt="delivery-icon"
                        className="service__image"
                      />
                      <h5 className="service__title">Доставка</h5>
                      <p className="service__text">
                        Проверка при получении и возможность бесплатно вернуть
                        товар
                      </p>
                    </div>
                    <div className="sidebar__service service">
                      <img
                        src="./image/icons/auto.svg"
                        alt="auto-icon"
                        className="service__image"
                      />
                      <h5 className="service__title">Автотека</h5>
                      <p className="service__text">
                        Отчёт с историей авто: пробег, владельцы, сведения о
                        залоге, ДТП и ремонтах
                      </p>
                    </div>
                    <div className="sidebar__service service">
                      <img
                        src="./image/icons/online.svg"
                        alt="online-icon"
                        className="service__image"
                      />
                      <h5 className="service__title">
                        Онлайн-бронирование жилья
                      </h5>
                      <p className="service__text">
                        Посуточная аренда квартир и домов: большой выбор
                        вариантов для поездок по России
                      </p>
                    </div>
                  </div>
                  <div className="sidebar__footer footer">
                    <div className="footer__tm">© ООО «Абито», 2011–2021</div>
                    <a href="#!" className="footer__police">
                      Политика конфиденциальности
                    </a>
                    <a href="#!" className="footer__data">
                      Обработка данных
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
