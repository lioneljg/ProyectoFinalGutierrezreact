import { useParams, Link } from 'react-router-dom';

const OrderSuccess = () => {
  const { orderId } = useParams();

  return (
    <div className="order-success">
      <h1>¡Gracias por tu compra!</h1>
      <p>Tu número de orden es: <b>{orderId}</b></p>
      <Link to="/" className="option">Volver al inicio</Link>
    </div>
  );
};

export default OrderSuccess;
