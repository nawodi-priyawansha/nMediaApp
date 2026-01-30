// firebaseConfig.js
import { initializeApp } from 'firebase/app';

// REPLACE THE STRINGS BELOW WITH YOUR ACTUAL KEYS FROM THE CONSOLE
const firebaseConfig = {
  apiKey: "AIzaSyDzxci392dQ0JMYunBwon07-ret06y-iyE",
  authDomain: "nmedia-5bb9d.firebaseapp.com",
  projectId: "nmedia-5bb9d",
  storageBucket: "nmedia-5bb9d.firebasestorage.app",
  messagingSenderId: "497183264547",
  appId: "1:497183264547:web:ad4e3e920fbbdeec404696"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;    