import { Link } from "react-router";
import "./Card.css";
export const Card = (props) => {
  const { id, title, price, address, date, image } = props;
  return (
    <Link to={`./product/${id}`} className="content__item item">
      <div className="item__image">
        <img src={image} alt={title} />
      </div>
      <h5 className="item__title">{title}</h5>
      <strong className="item__price">{price} ₽</strong>
      <div className="item__info">
        <span className="item__row">{address}</span>
        <span className="item__row">{date}</span>
      </div>
    </Link>
  );
};
