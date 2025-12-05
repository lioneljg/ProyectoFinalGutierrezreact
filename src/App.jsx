import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/layout/NavBar';
import ItemListContainer from './components/item/ItemListContainer';
import ItemDetailContainer from './components/detail/ItemDetailContainer';
import Cart from './components/cart/Cart';
import CheckoutForm from './components/checkout/CheckoutForm';
import OrderSuccess from './components/checkout/OrderSuccess';
import { CartProvider } from './context/CartContext';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <NavBar />
        <Routes>
          <Route path="/" element={<ItemListContainer greeting="Bienvenido a mi tienda" />} />
          <Route path="/category/:categoryId" element={<ItemListContainer greeting="Listado por categoría" />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<CheckoutForm />} />
          <Route path="/success/:orderId" element={<OrderSuccess />} />
          <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
