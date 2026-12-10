import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyAcAtHjF-3f8xqKJeg87nPaoZwZbE9ZiSg",
  authDomain: "work-project-df7bc.firebaseapp.com",
  projectId: "work-project-df7bc",
  storageBucket: "work-project-df7bc.firebasestorage.app",
  messagingSenderId: "148151897239",
  appId: "1:148151897239:web:6e559bd220f5dc93baadd2",
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)

console.log('Firebase initialized:', app.name)
