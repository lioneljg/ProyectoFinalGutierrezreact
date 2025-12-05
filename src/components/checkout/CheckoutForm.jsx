import { useState, useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { createOrder } from '../../services/firestore';
import { Timestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

const CheckoutForm = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleConfirm = async (event) => {
    event.preventDefault();

    if (!name || !phone || !email) {
      alert('Por favor completá todos los campos');
      return;
    }

    setLoading(true);

    try {
      const order = {
        buyer: {
          name,
          phone,
          email
        },
        items: cart,
        total: totalPrice,
        date: Timestamp.fromDate(new Date())
      };

      const id = await createOrder(order);
      clearCart();
      navigate(`/success/${id}`);
    } catch (error) {
      console.error('Error al procesar la orden', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h1>Generando su orden...</h1>;
  }

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      <form onSubmit={handleConfirm} className="checkout-form">
        <div className="form-group">
          <label>Nombre</label>
          <input
            type="text"
            value={name}
            onChange={({ target }) => setName(target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Teléfono</label>
          <input
            type="tel"
            value={phone}
            onChange={({ target }) => setPhone(target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            required
          />
        </div>
        <div className="total">
          <h3>Total a pagar: ${totalPrice}</h3>
        </div>
        <button type="submit" className="option">Confirmar Orden</button>
      </form>
    </div>
  );
};

export default CheckoutForm;
