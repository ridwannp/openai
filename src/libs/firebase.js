// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyADUs52yKrG97X007JBesb4eLN-xi2La1U',
  authDomain: 'openai-lab-6dc52.firebaseapp.com',
  projectId: 'openai-lab-6dc52',
  storageBucket: 'openai-lab-6dc52.firebasestorage.app',
  messagingSenderId: '609142287193',
  appId: '1:609142287193:web:d47f5e6fed6718ee0f7a48',
  measurementId: 'G-7H2VP61VNK'
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)

export { auth, db }
