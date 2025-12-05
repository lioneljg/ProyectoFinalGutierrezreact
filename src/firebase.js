import { initializeApp } from "firebase/app";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCsA_tyNRcmn_VRbQKBlru36bR2drFcNS4",
  authDomain: "products-38796.firebaseapp.com",
  projectId: "products-38796",
  storageBucket: "products-38796.firebasestorage.app",
  messagingSenderId: "23058922020",
  appId: "1:23058922020:web:6765a82f40c945c6cff6b1"
};

// Inicializamos la conexión con Firebase
const app = initializeApp(firebaseConfig);

export default app;
