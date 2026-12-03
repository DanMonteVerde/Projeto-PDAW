// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDqvkvTu48v9eSZkoEihL3_1mnSf0pVyO0",
  authDomain: "pdaw-a921f.firebaseapp.com",
  projectId: "pdaw-a921f",
  storageBucket: "pdaw-a921f.firebasestorage.app",
  messagingSenderId: "1034582477187",
  appId: "1:1034582477187:web:00683ee145bd86658a0eb6",
  measurementId: "G-P19BC4WGTE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);