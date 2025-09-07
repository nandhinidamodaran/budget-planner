// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your Firebase config (already have this from Firebase console)
const firebaseConfig = {
  apiKey: "AIzaSyAiReSYB7Zu12g2I1KTwpsJTK-vknDR1Q4",
  authDomain: "budget-planner-27b05.firebaseapp.com",
  projectId: "budget-planner-27b05",
  storageBucket: "budget-planner-27b05.firebasestorage.app",
  messagingSenderId: "956544276974",
  appId: "1:956544276974:web:ebe9f684b639392bd816ff"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore + Auth
export const db = getFirestore(app);
export const auth = getAuth(app);