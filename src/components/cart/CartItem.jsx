import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';

const CartItem = ({ id, name, price, quantity }) => {
  const { removeItem } = useContext(CartContext);

  return (
    <div className="cart-item">
      <h4>{name}</h4>
      <p>Cantidad: {quantity}</p>
      <p>Precio unitario: ${price}</p>
      <p>Subtotal: ${price * quantity}</p>
      <button onClick={() => removeItem(id)}>Eliminar</button>
    </div>
  );
};

export default CartItem;
