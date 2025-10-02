import { useOutletContext, useParams } from "react-router";

export const Product = () => {
  const { prodId } = useParams();
  const { products } = useOutletContext();

  const findProduct = products.find((item) => String(item.id) === prodId);

  return (
    <>
      <section className="content">
        <div className="container">
          {findProduct ? (
            <div className="content__box">
              <div className="content__product product">
                <div className="product__main">
                  <h2 className="product__title">{findProduct.title}</h2>
                  <div className="product__image">
                    <img src={findProduct.image} alt={findProduct.title} />
                  </div>
                  <p className="product__description">
                    {findProduct.description}
                    <br />
                  </p>
                </div>
                <div className="product__controls">
                  <div className="product__price">{findProduct.price} ₽</div>
                  <button className=" btn btn--primary btn--large">
                    Показать телефон
                  </button>
                </div>
              </div>
              <div className="content__side sidebar">
                <h3 className="sidebar__title">Сервисы и услуги</h3>
                <div className="sidebar__box">
                  <div className="sidebar__list">
                    <div className="sidebar__service service">
                      <img
                        src="/image/icons/delivery.svg"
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
                        src="/image/icons/auto.svg"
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
                        src="/image/icons/online.svg"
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
          ) : (
            <h2 className="product__title">Товар не найден</h2>
          )}
        </div>
      </section>
    </>
  );
};
