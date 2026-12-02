// Firebase Web SDK initialization for the static site.
// Load this module from the page with: <script type="module" src="/firebase-init.js"></script>
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyBU1KkywF4GH-sr7HMun4rR5sGq5gqaS78",
  authDomain: "ksmeatmart-ed5ab.firebaseapp.com",
  projectId: "ksmeatmart-ed5ab",
  storageBucket: "ksmeatmart-ed5ab.firebasestorage.app",
  messagingSenderId: "312155128268",
  appId: "1:312155128268:web:0fcc0b72b6e272318d5d69",
  measurementId: "G-LM339DZVRJ",
};

export const app = initializeApp(firebaseConfig);

// Analytics is unavailable in some browsers and non-browser environments.
export const analytics = isSupported()
  .then((supported) => (supported ? getAnalytics(app) : null))
  .catch((error) => {
    console.warn("Firebase Analytics could not be initialized.", error);
    return null;
  });
