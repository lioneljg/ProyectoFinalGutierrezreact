import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ItemDetail from './ItemDetail';
import { getProductById } from '../../services/firestore';

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);

    getProductById(id)
      .then(response => {
        setProduct(response);
      })
      .catch(error => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container">
        <h2>Producto no encontrado</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <ItemDetail {...product} />
    </div>
  );
};

export default ItemDetailContainer;
