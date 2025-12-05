import { getFirestore, collection, getDocs, addDoc, Timestamp, query, where, doc, getDoc } from 'firebase/firestore';
import app from '../firebase';

const db = getFirestore(app);

export const getProducts = async (categoryId) => {
  try {
    // productos de la colección 'items'
    const collectionRef = collection(db, 'items');
    
    // Si hay categoryId, filtramos por categoría
    const q = categoryId 
      ? query(collectionRef, where('category', '==', categoryId))
      : collectionRef;

    const querySnapshot = await getDocs(q);
    const products = querySnapshot.docs.map(doc => {
      return { id: doc.id, ...doc.data() };
    });
    return products;
  } catch (error) {
    console.error('Error al obtener productos:', error);
    throw error;
  }
};

export const getProductById = async (itemId) => {
  try {
    const docRef = doc(db, 'items', itemId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error al obtener producto:', error);
    throw error;
  }
};

export const createOrder = async (order) => {
  try {
    const docRef = await addDoc(collection(db, 'orders'), order);
    return docRef.id;
  } catch (error) {
    console.error('Error al crear la orden:', error);
    throw error;
  }
};
