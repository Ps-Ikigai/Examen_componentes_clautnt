import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAl9GRFUmq4vH5O8xPgx3X3l5Zd3-1cejc",
  authDomain: "mitiendareact-906e4.firebaseapp.com",
  projectId: "mitiendareact-906e4",
  storageBucket: "mitiendareact-906e4.firebasestorage.app",
  messagingSenderId: "510586499022",
  appId: "1:510586499022:web:37aedd18fa8a324b2e459f",
  measurementId: "G-4SQJFR5T37"
};

const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);

export { firestore };