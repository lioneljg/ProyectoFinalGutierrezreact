import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ItemList from './ItemList';
import { getProducts } from '../../services/firestore';

const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);

    getProducts(categoryId)
      .then(response => {
        setProducts(response);
      })
      .catch(error => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [categoryId]);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
      </div>
    );
  }

  // Agrupar productos por categoría si estamos en la home (sin categoryId)
  const groupedProducts = !categoryId
    ? products.reduce((acc, product) => {
        const category = product.category || 'Otros';
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(product);
        return acc;
      }, {})
    : null;

  return (
    <div className="container">
      <h1>{greeting}</h1>
      
      {!categoryId ? (
        // Vista Home: Mostrar por categorías
        Object.entries(groupedProducts).map(([category, items]) => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category.charAt(0).toUpperCase() + category.slice(1)}</h2>
            <ItemList items={items} />
          </div>
        ))
      ) : (
        // Vista Categoría: Mostrar lista normal
        <ItemList items={products} />
      )}
    </div>
  );
};

export default ItemListContainer;
