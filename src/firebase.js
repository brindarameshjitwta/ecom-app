// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAjAjjlrRnhWZZSq7hH_WhC3YOWaClcFv4",
  authDomain: "ecom-app-11da2.firebaseapp.com",
  projectId: "ecom-app-11da2",
  storageBucket: "ecom-app-11da2.appspot.com",
  messagingSenderId: "782695328825",
  appId: "1:782695328825:web:d72f320bcdbaa128b371e8",
  measurementId: "G-G82QS3Q349"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Firestore database
export const db = getFirestore(app);

// Firebase authentication
export const auth = getAuth(app);

// Google auth provider
export const googleProvider = new GoogleAuthProvider();
