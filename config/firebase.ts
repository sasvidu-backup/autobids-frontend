import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {getAuth, GoogleAuthProvider} from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDRyWJ29mrrAvMn1opEum6Oq0wLy8amJrg",
  authDomain: "autobidslk-c0b75.firebaseapp.com",
  projectId: "autobidslk-c0b75",
  storageBucket: "autobidslk-c0b75.firebasestorage.app",
  messagingSenderId: "487035473367",
  appId: "1:487035473367:web:af0cfdbf21d41b1b7e8f92"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

