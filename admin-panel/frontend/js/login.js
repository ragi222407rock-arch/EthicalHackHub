/**
 * Login Page JavaScript
 * Handles admin authentication
 */

const API_URL = 'http://localhost:5000/api';

// Get form elements
const loginForm = document.getElementById('loginForm');
const loginBtn = document.getElementById('loginBtn');
const btnText = document.getElementById('btnText');
const btnLoader = document.getElementById('btnLoader');
const errorMessage = document.getElementById('errorMessage');

// Check if already logged in
if (localStorage.getItem('adminToken')) {
    window.location.href = 'dashboard.html';
}

// Handle form submission
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    // Hide previous errors
    errorMessage.style.display = 'none';

    // Show loader
    loginBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (data.success) {
            // Store token and admin info
            localStorage.setItem('adminToken', data.data.token);
            localStorage.setItem('adminInfo', JSON.stringify(data.data.admin));

            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        } else {
            // Show error
            showError(data.message || 'Login failed');
        }

    } catch (error) {
        console.error('Login error:', error);
        showError('Network error. Please check if server is running.');
    } finally {
        // Hide loader
        loginBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
});

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}
