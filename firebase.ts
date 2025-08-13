import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

// Replace the following with your app's Firebase project configuration
// See: https://support.google.com/firebase/answer/7015592
const firebaseConfig = {
  apiKey: "AIzaSyDLu2cjy06dxffHwqCzU3byHqyExw7zYaU",
  authDomain: "ngozi-classproject.firebaseapp.com",
  projectId: "ngozi-classproject",
  storageBucket: "ngozi-classproject.firebasestorage.app", //this the bucket storage
  messagingSenderId: "238606796547",
  appId: "1:238606796547:web:228af560ad2d3acb854b36"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// TODO: Initialize Cloud Firestore, Cloud Storage and get a reference to the service
export const storage = getStorage(app); //caar is for the storage
export const db = getFirestore(app);//for the firestore database