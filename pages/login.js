function handleLogin() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const error = document.getElementById('error-message');

  if (username === "admin" && password === "password") {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "hotel.html";
  } else {
    error.style.display = "block";
  }
}