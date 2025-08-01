import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBYwaGhFxSj1ZPY6t8O5x9yfBk1qiOw_1w",
  authDomain: "crudmaqueta.firebaseapp.com",
  projectId: "crudmaqueta",
  storageBucket: "crudmaqueta.firebasestorage.app",
  messagingSenderId: "410468984772",
  appId: "1:410468984772:web:276d3c83cb23ce9c2ee691"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export const database = getDatabase(app);


export { auth };