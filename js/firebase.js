import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";

// Cole aqui o objeto copiado do console do Firebase
const firebaseConfig = {

  apiKey: "AIzaSyDqvkvTu48v9eSZkoEihL3_1mnSf0pVyO0",

  authDomain: "pdaw-a921f.firebaseapp.com",

  projectId: "pdaw-a921f",

  storageBucket: "pdaw-a921f.firebasestorage.app",

  messagingSenderId: "1034582477187",

  appId: "1:1034582477187:web:00683ee145bd86658a0eb6",

  measurementId: "G-P19BC4WGTE"

};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);