// Configuração pública do Firebase para o aplicativo Web da NEXUS STORE.
const firebaseConfig = {
  apiKey: "AIzaSyDoVWjU_7dR-fFQx6BdHQEI_JqOISmqKWY",
  authDomain: "nexus-store-74d99.firebaseapp.com",
  projectId: "nexus-store-74d99",
  storageBucket: "nexus-store-74d99.firebasestorage.app",
  messagingSenderId: "869177259679",
  appId: "1:869177259679:web:318557ac110549c43594aa",
  measurementId: "G-K4EC8X7YB7"
};
firebase.initializeApp(firebaseConfig);
const nexusAuth = firebase.auth();
const nexusDb = firebase.firestore();
