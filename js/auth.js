function checkAuth() {
  // Check if user is authenticated (you should implement proper authentication)
  const isAuthenticated = sessionStorage.getItem("isAuthenticated");
  if (!isAuthenticated) {
    window.location.href = "/login.html";
  }
}
