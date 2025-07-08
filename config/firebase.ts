import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {getAuth, GoogleAuthProvider} from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBSy4BgbBXnCgXu3LGDDxr38JtbZAdOZ2M",
  authDomain: "autobids-e5bde.firebaseapp.com",
  projectId: "autobids-e5bde",
  storageBucket: "autobids-e5bde.firebasestorage.app",
  messagingSenderId: "42577459683",
  appId: "1:42577459683:web:8641bc5a1485c0e53748d6",
  measurementId: "G-5GKWZYBFY6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

