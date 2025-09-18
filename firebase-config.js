// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDZDXXPnOki-rgTwWjFUBxPPqVIFiXXGYk",
  authDomain: "aap-stror.firebaseapp.com",
  databaseURL: "https://aap-stror-default-rtdb.firebaseio.com",
  projectId: "aap-stror",
  storageBucket: "aap-stror.firebasestorage.app",
  messagingSenderId: "655951856918",
  appId: "1:655951856918:web:86c9f80991f204be5a3c37",
  measurementId: "G-LHPNGY19KX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };se
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };