// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Replace with your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAJqFVtZ4GF1eycSKM4v5QgAZPBcT40CZM",
  authDomain: "smart-task-manager-c3ff3.firebaseapp.com",
  projectId: "smart-task-manager-c3ff3",
  storageBucket: "smart-task-manager-c3ff3.firebasestorage.app",
  messagingSenderId: "437392450583",
  appId: "1:437392450583:web:0675628c2eff57cdbb2852",
  measurementId: "G-2DZM5PT362"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);


