import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
   apiKey: "AIzaSyDTk5oVm9lCSlFbgBr-e2DzX7y5HyPadwY",
  authDomain: "ecommerce-app-a9188.firebaseapp.com",
  projectId: "ecommerce-app-a9188",
  storageBucket: "ecommerce-app-a9188.firebasestorage.app",
  messagingSenderId: "374960196692",
  appId: "1:374960196692:web:64903ae208e3d62956f1c1",
  measurementId: "G-X14141132T"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);