// Firebase client — single source of truth for the app's backend connection.
// Config values are safe to keep client-side (Firebase web config is not a secret;
// access is controlled by Firestore Security Rules, not by hiding this object).
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDAHJnbeXLrsImO2OMG3FdrThW2l0pW6LM",
  authDomain: "risksetu.firebaseapp.com",
  projectId: "risksetu",
  storageBucket: "risksetu.firebasestorage.app",
  messagingSenderId: "12935160442",
  appId: "1:12935160442:web:bb1dbbdb9000d0f69ad1c3",
  measurementId: "G-QKEL8ES5WP",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
