// Dummy login credentials
const validUser = "admin";
const validPass = "1234";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      if (username === validUser && password === validPass) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
      } else {
        document.getElementById("error-msg").innerText = "Invalid Credentials!";
      }
      
    });
  }

  // Protect dashboard
  if (window.location.pathname.includes("dashboard.html")) {
    if (localStorage.getItem("loggedIn") !== "true") {
      window.location.href = "index.html";
    }
  }
});

// Logout function
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

function openDashboard() {
  window.open(
    "https://ap2.ca.analytics.ibm.com/bi/?perspective=dashboard&pathRef=.my_folders%2Fq5",
    "_blank"
  );
}