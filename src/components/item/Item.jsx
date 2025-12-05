import { Link } from 'react-router-dom';

const Item = ({ id, name, img, price, stock }) => {
  return (
    <article className="item-card">
      <header>
        <h3>{name}</h3>
      </header>
      <picture>
        <img src={img} alt={name} />
      </picture>
      <section className="item-card-body">
        <p className="price">
          Precio: ${price}
        </p>
        <p>
          Stock disponible: {stock}
        </p>
      </section>
      <footer>
        {stock > 0 ? (
          <Link to={`/item/${id}`} className="option detail-btn">Ver detalle</Link>
        ) : (
          <p className="option disabled">Sin stock</p>
        )}
      </footer>
    </article>
  );
};

export default Item;
