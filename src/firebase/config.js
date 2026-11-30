
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyB0ubNsyp3OdSboIg6A0q8T88IRXX0ETRI",
  authDomain: "nightstore-fc665.firebaseapp.com",
  projectId: "nightstore-fc665",
  storageBucket: "nightstore-fc665.firebasestorage.app",
  messagingSenderId: "580847462173",
  appId: "1:580847462173:web:642a1e95880f24c767a3f4"
};

// Initialise Firebase
const app = initializeApp(firebaseConfig);

// Initialise Firebase services
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
