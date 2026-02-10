// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBJZ_plSx29uhRRYwkdkkSRqKnc2kxruzM",
  authDomain: "aipoweredresumebuilder-4ffce.firebaseapp.com",
  projectId: "aipoweredresumebuilder-4ffce",
  storageBucket: "aipoweredresumebuilder-4ffce.firebasestorage.app",
  messagingSenderId: "429156913581",
  appId: "1:429156913581:web:2b70142f47dd7b3c375124",
  measurementId: "G-HCDWPE2L9R"
};

// Initialize Firebase (prevent re-initialization)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, googleProvider };