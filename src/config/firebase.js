import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBLFJtSNicmGRIWxzvlKUA-OZ7hvMQTgAk",
  authDomain: "ecommerce-48ba5.firebaseapp.com",
  projectId: "ecommerce-48ba5",
  storageBucket: "ecommerce-48ba5.firebasestorage.app",
  messagingSenderId: "1006381136759",
  appId: "1:1006381136759:web:fde7574b2553b18d2dff72",
  measurementId: "G-PJP4Y068DJ",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export { app, auth };

