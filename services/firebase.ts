import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";

import { getAuth } from "firebase/auth";

const firebaseConfig = {
 apiKey: "AIzaSyDjx2luy34Hbr5SewOhOxOlu8e27xXuJQs",

  authDomain: "formadora3-1f70a.firebaseapp.com",

  projectId: "formadora3-1f70a",

  storageBucket: "formadora3-1f70a.firebasestorage.app",

  messagingSenderId: "240623903327",

  appId: "1:240623903327:web:1970f6bc680e6b011cb1ea",


};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

export { db, auth };