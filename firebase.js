import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {getFirestore} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import {getAuth} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
const firebaseConfig={apiKey:"AIzaSyCEW-UDgtO_PlSFA7NZl8VNrTuN5eJcOD4",authDomain:"natures-aguru.firebaseapp.com",projectId:"natures-aguru",storageBucket:"natures-aguru.firebasestorage.app",messagingSenderId:"868711568184",appId:"1:868711568184:web:41d5b679f1bd826b6667cd"};
const app=initializeApp(firebaseConfig);
export const db=getFirestore(app),auth=getAuth(app);
