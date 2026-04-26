import { auth, provider } from './firebase-config.js';

import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signInWithPopup,
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Register
window.register = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Registered Successfully");
      window.location.href = "login.html";
    })
    .catch(err => alert(err.message));
}

// Login
window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "dashboard.html";
    })
    .catch(err => alert(err.message));
}

// Google Login
window.googleLogin = async function () {
  try {
    const result = await signInWithPopup(auth, provider);
    alert("Google Login Success");
    window.location.href = "dashboard.html";
  } catch (error) {
    console.log(error);
    alert(error.message);
  }
}

// Session Check
onAuthStateChanged(auth, (user) => {
  if (user && location.pathname.includes("login.html")) {
    window.location.href = "dashboard.html";
  }
});