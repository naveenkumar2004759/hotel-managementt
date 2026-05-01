// Check if the user is logged in. If not, redirect to the login page.
if (localStorage.getItem('loggedIn') !== 'true') {
  window.location.href = 'login.html';
}