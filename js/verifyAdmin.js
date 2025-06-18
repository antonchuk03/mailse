// Check authentication status on admin pages
function verifyAdmin() {
    const isAuthenticated = sessionStorage.getItem('isAuthenticated') === 'true';
    
    // If not authenticated and trying to access admin page, redirect to login
    if (!isAuthenticated && window.location.pathname.includes('admin.html')) {
        window.location.href = 'login.html';
    }
}

// Run verification immediately
verifyAdmin();

// Add event listener for page visibility changes
document.addEventListener('visibilitychange', verifyAdmin);

// Function to handle logout
function logout() {
    sessionStorage.removeItem('isAuthenticated');
    window.location.href = 'login.html';
}