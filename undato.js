import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";


const firebaseConfig = {
    apiKey: "AIzaSyBRIj6XV-ODhvEz5RUo4bLRWmWOzgP2Ce8",
    authDomain: "basededatos-16bad.firebaseapp.com",
    databaseURL: "https://basededatos-16bad-default-rtdb.firebaseio.com",
    projectId: "basededatos-16bad",
    storageBucket: "basededatos-16bad.firebasestorage.app",
    messagingSenderId: "568461938141",
    appId: "1:568461938141:web:141767f08d69d06a183a34"
  };

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

let parrafo = document.querySelector("p");

const refDatos = ref(db, "huerta");

onValue(refDatos, (snapshot) => {
    console.log(snapshot.val())
    let huerta = snapshot.val()
    parrafo.textContent = `La huerta tiene una temperatura en el suelo de ${huerta.tempSuelo}° y de humedad de ${huerta.humSuelo}`
    
   
})
