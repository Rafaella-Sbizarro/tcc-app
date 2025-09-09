// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDKsZfMM7JtP3Lru3z6hz7CobiZR6lxAIM",
  authDomain: "inicio-ff855.firebaseapp.com",
  projectId: "inicio-ff855",
  storageBucket: "inicio-ff855.firebasestorage.app",
  messagingSenderId: "1005515244640",
  appId: "1:1005515244640:web:f02a725a0679803a396f05",
  databaseURL: "https://inicio-ff855-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const db = getDatabase(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();