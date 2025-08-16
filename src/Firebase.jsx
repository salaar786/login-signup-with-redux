// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDMUMAzd7ZOH1dPIIHBCYRWU5I5FCpGLmo",
  authDomain: "redux-toolkit-5007c.firebaseapp.com",
  projectId: "redux-toolkit-5007c",
  storageBucket: "redux-toolkit-5007c.appspot.com",
  messagingSenderId: "800137570360",
  appId: "1:800137570360:web:79d67661ee69b59ef8decd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Auth object ko export karo
export const auth = getAuth(app);
