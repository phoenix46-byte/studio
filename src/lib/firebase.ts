
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "astrowarriors",
  appId: "1:1013607657234:web:1ea470c6875dc10e9ecdcb",
  storageBucket: "astrowarriors.firebasestorage.app",
  apiKey: "AIzaSyCHqAo_Bjzr9nQOao5QvY7qVmhdMPhmhJU",
  authDomain: "astrowarriors.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "1013607657234",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
