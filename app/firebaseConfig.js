import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD2pxE3fQBZNwLkysmAcHE8LL9M5b1X5s4",
  authDomain: "authproviders-71231.firebaseapp.com",
  projectId: "authproviders-71231",
  storageBucket: "authproviders-71231.appspot.com",
  messagingSenderId: "272343294445",
  appId: "1:272343294445:web:1828d2334767b980acc7e4",
};

// Inicializo aplikacionin
const app = initializeApp(firebaseConfig);

// Inicializo Auth dhe Provider
export const auth = getAuth(app);
export const githubProvider = new GithubAuthProvider();



