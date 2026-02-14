import { initializeApp, getApps, getApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyCDP6Kyc6C5NY-HLXj48oCyVf49_gE6pOo",
  authDomain: "pravino-758cb.firebaseapp.com",
  projectId: "pravino-758cb",
  storageBucket: "pravino-758cb.firebasestorage.app",
  messagingSenderId: "867977690159",
  appId: "1:867977690159:web:3e2b53900f6302dd971ada",
  measurementId: "G-STE7TEBMNT"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp()

export const db = getFirestore(app)


// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyCDP6Kyc6C5NY-HLXj48oCyVf49_gE6pOo",
//   authDomain: "pravino-758cb.firebaseapp.com",
//   projectId: "pravino-758cb",
//   storageBucket: "pravino-758cb.firebasestorage.app",
//   messagingSenderId: "867977690159",
//   appId: "1:867977690159:web:3e2b53900f6302dd971ada",
//   measurementId: "G-STE7TEBMNT"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);