// Constants for authentication
const VALID_USERNAME = "mlsbrazers";
const VALID_PASSWORD = "ik9abyo7je"; // Change this to a secure password

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const errorMessage = document.getElementById("errorMessage");

  // Check if user is already authenticated
  if (sessionStorage.getItem("isAuthenticated") === "true") {
    window.location.href = "admin.html";
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
      // In a real application, this would be a server request
      // This is just a simple example
      if (username === VALID_USERNAME && password === VALID_PASSWORD) {
        // Set authentication
        sessionStorage.setItem("isAuthenticated", "true");

        // Redirect to admin panel
        window.location.href = "admin.html";
      } else {
        errorMessage.style.display = "block";
        loginForm.reset();
      }
    } catch (error) {
      console.error("Login error:", error);
      errorMessage.textContent = "An error occurred during login.";
      errorMessage.style.display = "block";
    }
  });
});
