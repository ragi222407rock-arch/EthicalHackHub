// ========================================
// AUTHENTICATION LOGIC (Frontend Only)
// ========================================

// Password toggle functionality
document.querySelectorAll('.password-toggle').forEach(toggle => {
    toggle.addEventListener('click', function () {
        const input = this.previousElementSibling;
        if (input && (input.type === 'password' || input.type === 'text')) {
            input.type = input.type === 'password' ? 'text' : 'password';
        }
    });
});

// Password strength checker
const passwordInput = document.getElementById('password');
if (passwordInput) {
    passwordInput.addEventListener('input', function () {
        const password = this.value;
        const strengthFill = document.getElementById('strength-fill');
        const strengthText = document.getElementById('strength-text');

        if (!strengthFill || !strengthText) return;

        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
        if (password.match(/\d/)) strength++;
        if (password.match(/[^a-zA-Z\d]/)) strength++;

        const strengthPercentage = (strength / 4) * 100;
        strengthFill.style.width = strengthPercentage + '%';

        if (strength === 0) {
            strengthText.textContent = 'Weak';
            strengthText.style.color = '#ff6b6b';
        } else if (strength <= 2) {
            strengthText.textContent = 'Fair';
            strengthText.style.color = '#ffc107';
        } else if (strength === 3) {
            strengthText.textContent = 'Good';
            strengthText.style.color = '#00e5ff';
        } else {
            strengthText.textContent = 'Strong';
            strengthText.style.color = '#00ff87';
        }
    });
}

// Login form handler
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('remember-me')?.checked || false;

        // Validate credentials
        const validEmail = 'rahulrathore2001rock@gmail.com';
        const validPassword = 'ragiSingh@2748';

        if (email !== validEmail || password !== validPassword) {
            alert('❌ Invalid credentials! Please check your email and password.');
            return;
        }

        // Authentication successful
        const user = {
            email: email,
            loggedIn: true,
            loginTime: new Date().toISOString()
        };

        // Store in localStorage
        if (rememberMe) {
            localStorage.setItem('user', JSON.stringify(user));
        } else {
            sessionStorage.setItem('user', JSON.stringify(user));
        }

        alert('✅ Login successful! Redirecting to dashboard...');
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    });
}

// Register form handler
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const terms = document.getElementById('terms').checked;

        // Validation
        if (password !== confirmPassword) {
            alert('❌ Passwords do not match!');
            return;
        }

        if (!terms) {
            alert('❌ You must agree to the Terms & Conditions');
            return;
        }

        if (password.length < 8) {
            alert('❌ Password must be at least 8 characters long');
            return;
        }

        // Registration is disabled - only admin can access
        alert('⚠️ Registration is currently disabled. This site is for admin use only.\n\nPlease contact the administrator for access.');
        return;

        /* Disabled registration code
        const user = {
            username: username,
            email: email,
            loggedIn: true,
            joinDate: new Date().toISOString()
        };

        localStorage.setItem('user', JSON.stringify(user));
        alert('Registration successful! Welcome to EthicalHackHub!');
        window.location.href = 'dashboard.html';
        */
    });
}

// Forgot password form handler
const forgotPasswordForm = document.getElementById('forgot-password-form');
if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('email').value;
        alert(`Password reset link sent to ${email}! Please check your inbox.`);

        // Redirect back to login after 2 seconds
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    });
}

// Check if user is logged in
function isLoggedIn() {
    const user = localStorage.getItem('user') || sessionStorage.getItem('user');
    return user !== null;
}

// Get current user
function getCurrentUser() {
    const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

// Logout function
function logout() {
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
    alert('Logged out successfully!');
    window.location.href = 'index.html';
}

// Social login handlers with working demo
document.getElementById('google-login')?.addEventListener('click', function () {
    showGoogleLoginModal();
});

document.getElementById('github-login')?.addEventListener('click', function () {
    showGitHubLoginModal();
});

document.getElementById('google-signup')?.addEventListener('click', function () {
    showGoogleLoginModal();
});

document.getElementById('github-signup')?.addEventListener('click', function () {
    showGitHubLoginModal();
});

// Google Login Modal (Demo)
function showGoogleLoginModal() {
    // Create modal overlay
    const modalHTML = `
        <div id="oauth-modal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.8); display: flex; align-items: center; justify-content: center; z-index: 10000;">
            <div style="background: white; border-radius: 0.5rem; max-width: 450px; width: 90%; padding: 2rem; position: relative;">
                <button onclick="closeOAuthModal()" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #666;">&times;</button>
                
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <svg viewBox="0 0 24 24" fill="currentColor" style="width: 48px; height: 48px; margin: 0 auto;">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    <h2 style="color: #202124; font-size: 1.5rem; margin: 1rem 0 0.5rem 0;">Sign in with Google</h2>
                    <p style="color: #5f6368; font-size: 0.875rem;">Choose an account to continue to EthicalHackHub</p>
                </div>

                <div id="google-accounts" style="margin: 1.5rem 0;">
                    <div onclick="selectGoogleAccount('demo@example.com')" style="display: flex; align-items: center; padding: 1rem; border: 1px solid #e0e0e0; border-radius: 0.5rem; cursor: pointer; margin-bottom: 0.75rem; transition: all 0.3s ease;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #4285F4, #34A853); display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; margin-right: 1rem;">D</div>
                        <div>
                            <div style="color: #202124; font-weight: 500;">Demo User</div>
                            <div style="color: #5f6368; font-size: 0.875rem;">demo@example.com</div>
                        </div>
                    </div>

                    <div onclick="selectGoogleAccount('user@gmail.com')" style="display: flex; align-items: center; padding: 1rem; border: 1px solid #e0e0e0; border-radius: 0.5rem; cursor: pointer; margin-bottom: 0.75rem; transition: all 0.3s ease;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #EA4335, #FBBC05); display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; margin-right: 1rem;">U</div>
                        <div>
                            <div style="color: #202124; font-weight: 500;">User Account</div>
                            <div style="color: #5f6368; font-size: 0.875rem;">user@gmail.com</div>
                        </div>
                    </div>

                    <div onclick="showCustomEmailInput()" style="display: flex; align-items: center; padding: 1rem; border: 1px solid #e0e0e0; border-radius: 0.5rem; cursor: pointer; transition: all 0.3s ease;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid #4285F4; display: flex; align-items: center; justify-content: center; color: #4285F4; font-weight: 600; margin-right: 1rem; font-size: 1.5rem;">+</div>
                        <div>
                            <div style="color: #202124; font-weight: 500;">Use another account</div>
                        </div>
                    </div>
                </div>

                <div id="custom-email-section" style="display: none; margin: 1.5rem 0;">
                    <input type="email" id="custom-email" placeholder="Enter your email" style="width: 100%; padding: 0.75rem; border: 1px solid #e0e0e0; border-radius: 0.5rem; font-size: 1rem; margin-bottom: 1rem;">
                    <button onclick="selectGoogleAccount(document.getElementById('custom-email').value)" style="width: 100%; padding: 0.75rem; background: #4285F4; color: white; border: none; border-radius: 0.5rem; font-weight: 600; cursor: pointer;">Continue</button>
                </div>

                <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid #e0e0e0; text-align: center;">
                    <p style="color: #5f6368; font-size: 0.75rem; margin: 0;">
                        ⚠️ This is a demo. In production, real Google OAuth would be used.
                    </p>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Add hover effects
    document.querySelectorAll('#google-accounts > div').forEach(el => {
        el.addEventListener('mouseenter', function () {
            this.style.background = '#f8f9fa';
            this.style.borderColor = '#4285F4';
        });
        el.addEventListener('mouseleave', function () {
            this.style.background = 'white';
            this.style.borderColor = '#e0e0e0';
        });
    });
}

// GitHub Login Modal (Demo)
function showGitHubLoginModal() {
    const modalHTML = `
        <div id="oauth-modal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.8); display: flex; align-items: center; justify-content: center; z-index: 10000;">
            <div style="background: white; border-radius: 0.5rem; max-width: 450px; width: 90%; padding: 2rem; position: relative;">
                <button onclick="closeOAuthModal()" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #666;">&times;</button>
                
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <svg viewBox="0 0 24 24" fill="#24292e" style="width: 48px; height: 48px; margin: 0 auto;">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    <h2 style="color: #24292e; font-size: 1.5rem; margin: 1rem 0 0.5rem 0;">Sign in with GitHub</h2>
                    <p style="color: #586069; font-size: 0.875rem;">Choose an account to continue to EthicalHackHub</p>
                </div>

                <div id="github-accounts" style="margin: 1.5rem 0;">
                    <div onclick="selectGitHubAccount('demo@github.com', 'demouser')" style="display: flex; align-items: center; padding: 1rem; border: 1px solid #e1e4e8; border-radius: 0.375rem; cursor: pointer; margin-bottom: 0.75rem; transition: all 0.3s ease;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #24292e, #586069); display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; margin-right: 1rem;">D</div>
                        <div>
                            <div style="color: #24292e; font-weight: 500;">demouser</div>
                            <div style="color: #586069; font-size: 0.875rem;">demo@github.com</div>
                        </div>
                    </div>

                    <div onclick="selectGitHubAccount('user@github.com', 'github-user')" style="display: flex; align-items: center; padding: 1rem; border: 1px solid #e1e4e8; border-radius: 0.375rem; cursor: pointer; margin-bottom: 0.75rem; transition: all 0.3s ease;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #2ea44f, #1a7f37); display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; margin-right: 1rem;">U</div>
                        <div>
                            <div style="color: #24292e; font-weight: 500;">github-user</div>
                            <div style="color: #586069; font-size: 0.875rem;">user@github.com</div>
                        </div>
                    </div>

                    <div onclick="selectGitHubAccount('developer@github.com', 'devmaster')" style="display: flex; align-items: center; padding: 1rem; border: 1px solid #e1e4e8; border-radius: 0.375rem; cursor: pointer; margin-bottom: 0.75rem; transition: all 0.3s ease;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #0969da, #1f6feb); display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; margin-right: 1rem;">D</div>
                        <div>
                            <div style="color: #24292e; font-weight: 500;">devmaster</div>
                            <div style="color: #586069; font-size: 0.875rem;">developer@github.com</div>
                        </div>
                    </div>

                    <div onclick="showCustomGitHubInput()" style="display: flex; align-items: center; padding: 1rem; border: 1px solid #e1e4e8; border-radius: 0.375rem; cursor: pointer; transition: all 0.3s ease;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid #24292e; display: flex; align-items: center; justify-content: center; color: #24292e; font-weight: 600; margin-right: 1rem; font-size: 1.5rem;">+</div>
                        <div>
                            <div style="color: #24292e; font-weight: 500;">Use another account</div>
                        </div>
                    </div>
                </div>

                <div id="custom-github-section" style="display: none; margin: 1.5rem 0;">
                    <input type="text" id="custom-github-username" placeholder="Enter your username" style="width: 100%; padding: 0.75rem; border: 1px solid #d1d5da; border-radius: 0.375rem; font-size: 1rem; margin-bottom: 1rem;">
                    <input type="email" id="custom-github-email" placeholder="Enter your email" style="width: 100%; padding: 0.75rem; border: 1px solid #d1d5da; border-radius: 0.375rem; font-size: 1rem; margin-bottom: 1rem;">
                    <button onclick="selectGitHubAccount(document.getElementById('custom-github-email').value, document.getElementById('custom-github-username').value)" style="width: 100%; padding: 0.75rem; background: #2ea44f; color: white; border: none; border-radius: 0.375rem; font-weight: 600; cursor: pointer;">Continue</button>
                </div>

                <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid #e1e4e8; text-align: center;">
                    <p style="color: #586069; font-size: 0.75rem; margin: 0;">
                        ⚠️ This is a demo. In production, real GitHub OAuth would be used.
                    </p>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Add hover effects
    document.querySelectorAll('#github-accounts > div').forEach(el => {
        el.addEventListener('mouseenter', function () {
            this.style.background = '#f6f8fa';
            this.style.borderColor = '#24292e';
        });
        el.addEventListener('mouseleave', function () {
            this.style.background = 'white';
            this.style.borderColor = '#e1e4e8';
        });
    });
}

// Show custom GitHub input
function showCustomGitHubInput() {
    document.getElementById('github-accounts').style.display = 'none';
    document.getElementById('custom-github-section').style.display = 'block';
}

// Show custom email input
function showCustomEmailInput() {
    document.getElementById('google-accounts').style.display = 'none';
    document.getElementById('custom-email-section').style.display = 'block';
}

// Select Google account
function selectGoogleAccount(email) {
    if (!email || email.trim() === '') {
        alert('Please enter a valid email');
        return;
    }

    // Simulate OAuth login
    const user = {
        email: email,
        name: email.split('@')[0],
        loggedIn: true,
        loginMethod: 'google',
        loginTime: new Date().toISOString()
    };

    localStorage.setItem('user', JSON.stringify(user));

    closeOAuthModal();

    // Show success message
    alert('✅ Successfully logged in with Google!\n\nEmail: ' + email);

    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 500);
}

// Select GitHub account
function selectGitHubAccount(email, username) {
    if (!email || email.trim() === '') {
        alert('Please enter a valid email');
        return;
    }

    const user = {
        email: email,
        username: username || email.split('@')[0],
        name: username || email.split('@')[0],
        loggedIn: true,
        loginMethod: 'github',
        loginTime: new Date().toISOString()
    };

    localStorage.setItem('user', JSON.stringify(user));

    closeOAuthModal();

    alert('✅ Successfully logged in with GitHub!\n\nUsername: ' + (username || email.split('@')[0]) + '\nEmail: ' + email);

    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 500);
}

// Close OAuth modal
function closeOAuthModal() {
    const modal = document.getElementById('oauth-modal');
    if (modal) {
        modal.remove();
    }
}

document.getElementById('google-signup')?.addEventListener('click', function () {
    alert('Google signup would be implemented with OAuth 2.0');
});

document.getElementById('github-signup')?.addEventListener('click', function () {
    alert('GitHub signup would be implemented with OAuth 2.0');
});

console.log('🔐 Auth module loaded successfully!');
