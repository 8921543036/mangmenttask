import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyBkn9GHTHRe4XOeVOtrECtyYzNDopUfriI",
  authDomain: "taskmanagment123.firebaseapp.com",
  projectId: "taskmanagment123",
  storageBucket: "taskmanagment123.firebasestorage.app",
  messagingSenderId: "1039614380397",
  appId: "1:1039614380397:web:e61037a9d8275ecdcbf264",
  measurementId: "G-4CWB25KHQQ",
  databaseURL: "https://taskmanagment123-default-rtdb.asia-southeast1.firebasedatabase.app"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
