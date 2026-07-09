import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBEMNiPVxg9Nt5ptkVRTDI2RXApkLsd6qs",
  authDomain: "flora-bouquet.firebaseapp.com",
  projectId: "flora-bouquet",
  storageBucket: "flora-bouquet.firebasestorage.app",
  messagingSenderId: "201957495005",
  appId: "1:201957495005:web:c435bb2bfb6bdc2f238b34",
  measurementId: "G-4ZXWTDVT9D"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);