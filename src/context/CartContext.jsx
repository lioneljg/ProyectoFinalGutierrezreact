import { createContext, useState } from "react";

// Contexto del carrito
export const CartContext = createContext({
  cart: [],
  addItem: () => {},
  removeItem: () => {},
  clearCart: () => {},
  totalQuantity: 0,
  totalPrice: 0
});

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  console.log('Carrito:', cart);

  // Agregar producto
  const addItem = (item, quantity) => {
    if (!isInCart(item.id)) {
      setCart(prev => [...prev, { ...item, quantity }]);
    } else {
      console.error('El producto ya está en el carrito');
    }
  };

  // Eliminar producto
  const removeItem = (itemId) => {
    const cartUpdated = cart.filter(prod => prod.id !== itemId);
    setCart(cartUpdated);
  };

  // Vaciar carrito
  const clearCart = () => {
    setCart([]);
  };

  // Verificar si existe el producto
  const isInCart = (itemId) => {
    return cart.some(prod => prod.id === itemId);
  };

  // Cantidad total de items
  const totalQuantity = cart.reduce((acc, prod) => acc + prod.quantity, 0);

  // Total a pagar
  const totalPrice = cart.reduce((acc, prod) => acc + (prod.price * prod.quantity), 0);

  return (
    <CartContext.Provider value={{ 
      cart, 
      addItem, 
      removeItem, 
      clearCart, 
      totalQuantity,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
