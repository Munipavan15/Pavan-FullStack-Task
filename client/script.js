const API_URL = "http://localhost:5000";

async function register() {
  const fullName = document.getElementById("fullName").value;

  const email = document.getElementById("email").value;

  const mobile = document.getElementById("mobile").value;

  const password = document.getElementById("password").value;

  const message = document.getElementById("message");

  if (!fullName || !email || !mobile || !password) {
    message.innerHTML = "All fields are required";

    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    message.innerHTML = "Invalid Email";

    return;
  }

  if (password.length < 6) {
    message.innerHTML = "Password must be at least 6 characters";

    return;
  }

  try {
    const response = await fetch(API_URL + "/register", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        fullName,

        email,

        mobile,

        password,
      }),
    });

    const data = await response.json();

    message.innerHTML = data.message;

    if (response.ok) {
      setTimeout(() => {
        window.location = "index.html";
      }, 1500);
    }
  } catch (error) {
    message.innerHTML = "Server Error";
  }
}

async function login() {
  const email = document.getElementById("loginEmail").value;

  const password = document.getElementById("loginPassword").value;

  const message = document.getElementById("message");

  if (!email || !password) {
    message.innerHTML = "All fields are required";

    return;
  }

  try {
    const response = await fetch(API_URL + "/login", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email,

        password,
      }),
    });

    const data = await response.json();

    message.innerHTML = data.message;

    if (response.ok) {
      localStorage.setItem("fullName", data.fullName);

      window.location = "home.html";
    }
  } catch (error) {
    message.innerHTML = "Server Error";
  }
}

if (window.location.pathname.includes("home.html")) {
  const fullName = localStorage.getItem("fullName");

  if (!fullName) {
    window.location = "index.html";
  }

  document.getElementById("welcome").innerHTML = "Welcome, " + fullName;
}

function logout() {
  localStorage.removeItem("fullName");

  window.location = "index.html";
}
