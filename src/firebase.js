import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAk489L5sd8PkNJxEmpwL5GKYjqdjOHAaU",
  authDomain: "practice-sumaim.firebaseapp.com",
  databaseURL: "https://practice-sumaim-default-rtdb.firebaseio.com",
  projectId: "practice-sumaim",
  storageBucket: "practice-sumaim.firebasestorage.app",
  messagingSenderId: "300999668189",
  appId: "1:300999668189:web:17ead10de82bf3aa408634"
};

// Initialize Firebase Core Engine Node
const app = initializeApp(firebaseConfig);

// Export instances for context state management
export const auth = getAuth(app);
export const db = getFirestore(app);

// Export clean logic actions for your components
export { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
};