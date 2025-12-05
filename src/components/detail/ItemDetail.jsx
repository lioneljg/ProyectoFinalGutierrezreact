import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import ItemCount from './ItemCount';
import { CartContext } from '../../context/CartContext';

const ItemDetail = ({ id, name, img, category, description, price, stock }) => {
  const [quantityAdded, setQuantityAdded] = useState(0);
  
  const { addItem } = useContext(CartContext);

  const handleOnAdd = (quantity) => {
    setQuantityAdded(quantity);
    
    const item = {
      id, name, price
    };
    
    addItem(item, quantity);
  };

  // Calculo ficticio de cuotas para el demo visual
  const cuotas3 = (price * 1.2 / 3).toFixed(0);
  const cuotas6 = (price * 1.4 / 6).toFixed(0);

  return (
    <article className="item-detail">
      <picture>
        <img src={img} alt={name} className="item-img" />
      </picture>
      
      <section>
        <h2 className="item-header">{name}</h2>
        <span className="stock-badge">EN STOCK</span>
        
        <div className="price-block">
          <p className="price-label">Precio lista: ${(price * 1.2).toFixed(0)}</p>
          <div className="price-special">
            ${price}
          </div>
          <p className="info">Precio especial con transferencia o efectivo</p>
          
          <div className="financing">
            <div className="financing-option">
              <strong>3</strong> cuotas de <strong>${cuotas3}</strong>
            </div>
            <div className="financing-option">
              <strong>6</strong> cuotas de <strong>${cuotas6}</strong>
            </div>
          </div>
        </div>

        <div className="shipping-info">
          <div className="shipping-item green">
            🚚 Llega gratis mañana
          </div>
          <div className="shipping-item">
            📍 Retiro en sucursal Gamer Store
          </div>
        </div>

        <footer>
          {
            quantityAdded > 0 ? (
              <Link to='/cart' className='option'>Ir al Carrito</Link>
            ) : (
              <ItemCount initial={1} stock={stock} onAdd={handleOnAdd} />
            )
          }
        </footer>
        
        <div className="description-block">
          <h3>Descripción</h3>
          <p className="info">{description}</p>
        </div>
      </section>
    </article>
  );
};

export default ItemDetail;
