// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCldpVJpp13jVPkM60CZXUKL8xIZ50uHYM",
  authDomain: "yakerah-creations.firebaseapp.com",
  projectId: "yakerah-creations",
  storageBucket: "yakerah-creations.firebasestorage.app",
  messagingSenderId: "910901739207",
  appId: "1:910901739207:web:179c94a01eca6962ab88e2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCldpVJpp13jVPkM60CZXUKL8xIZ50uHYM",
    authDomain: "yakerah-creations.firebaseapp.com",
    projectId: "yakerah-creations",
    storageBucket: "yakerah-creations.firebasestorage.app",
    messagingSenderId: "910901739207",
    appId: "1:910901739207:web:179c94a01eca6962ab88e2"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
