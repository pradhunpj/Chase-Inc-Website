// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // Import Firestore
import { getStorage } from "firebase/storage"; 
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB2F1Cs_xX66k1fNzFgjIIb8hlN1qApy6o",
  authDomain: "chase-inc-a5f53.firebaseapp.com",
  projectId: "chase-inc-a5f53",
  storageBucket: "chase-inc-a5f53.firebasestorage.app",
  messagingSenderId: "4096459566",
  appId: "1:4096459566:web:184265380aec7442c7b0bf",
  measurementId: "G-PXQ3TBZZR1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);   // Export the Database as 'db'
export const storage = getStorage(app); // Export the Storage as 'storage'
export default app;