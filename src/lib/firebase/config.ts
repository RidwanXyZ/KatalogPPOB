import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'



// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAzjDPpAxfAesh7GBWKKBdzfsCprRDHOAE",
  authDomain: "catalog-84129.firebaseapp.com",
  projectId: "catalog-84129",
  storageBucket: "catalog-84129.firebasestorage.app",
  messagingSenderId: "83168380790",
  appId: "1:83168380790:web:1bf4319d82d1d24d265c57"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)