import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';

const CartWidget = () => {
  const { totalQuantity } = useContext(CartContext);

  return (
    <div className="cart-widget" style={{ display: totalQuantity > 0 ? 'block' : 'none' }}>
      <span>🛒</span>
      <span>{totalQuantity}</span>
    </div>
  );
};

export default CartWidget;
