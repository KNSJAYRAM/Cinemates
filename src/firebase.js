import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCRqtc52XK1RbDdicMcnAgURY8fUTCW8Ww",
  authDomain: "cinemates-91712.firebaseapp.com",
  projectId: "cinemates-91712",
  storageBucket: "cinemates-91712.firebasestorage.app",
  messagingSenderId: "52779214530",
  appId: "1:52779214530:web:763cc184706f4bd2523d5b",
  measurementId: "G-31HCTC4FEG"
};

import { getFirestore } from "firebase/firestore";

const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
