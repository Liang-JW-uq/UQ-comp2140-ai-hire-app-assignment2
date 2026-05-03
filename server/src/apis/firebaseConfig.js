// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDh8Z5M_iw-kvTTOI5xYgJ0VZ_CTt99I2o",
  authDomain: "sim-hire-app.firebaseapp.com",
  projectId: "sim-hire-app",
  storageBucket: "sim-hire-app.firebasestorage.app",
  messagingSenderId: "1022426234082",
  appId: "1:1022426234082:web:dfd2defd38024ffd1732bb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);