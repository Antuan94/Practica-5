// ============================================================
// Firebase - Configuración
// 1. Crea un proyecto en https://console.firebase.google.com/
// 2. Habilita Authentication > Email/Password
// 3. Crea una base de datos Cloud Firestore
// 4. Copia aquí la configuración de tu app web
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// TODO: Sustituye estos valores por los de tu proyecto Firebase.
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};

// Comprueba si la configuración sigue teniendo placeholders.
export const firebaseConfigurado = Object.values(firebaseConfig).every(
  (v) => typeof v === "string" && !v.startsWith("TU_")
);

let app = null;
let auth = null;
let db = null;

if (firebaseConfigurado) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export { app, auth, db };
