// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBgY3KGJ9b_xTf3Jj1vzDK6A-Wbf157CoI",
  authDomain: "auth-mohamilon-eb79b.firebaseapp.com",
  projectId: "auth-mohamilon-eb79b",
  storageBucket: "auth-mohamilon-eb79b.firebasestorage.app",
  messagingSenderId: "125468452385",
  appId: "1:125468452385:web:55a61d0d39d7c2bbf06560",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
