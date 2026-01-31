// ========================================
// DASHBOARD FUNCTIONALITY
// ========================================

// User menu dropdown
const userMenuBtn = document.getElementById('user-menu-btn');
const userDropdown = document.getElementById('user-dropdown');

if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userDropdown.classList.toggle('show');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        userDropdown.classList.remove('show');
    });
}

// Notification button
const notificationBtn = document.getElementById('notification-btn');
if (notificationBtn) {
    notificationBtn.addEventListener('click', () => {
        alert('You have 3 new notifications:\n\n1. New course available: Advanced Web Security\n2. Lab "Active Directory Enumeration" unlocked\n3. Achievement earned: Bug Bounty Hunter');
    });
}

// Check if user is logged in
function checkDashboardAccess() {
    const user = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (!user) {
        alert('Please login to access the dashboard');
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Update user name in dashboard
function updateDashboardUser() {
    const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (userStr) {
        try {
            const user = JSON.parse(userStr);
            const userName = user.username || user.email?.split('@')[0] || 'User';

            // Update name in welcome section
            const welcomeText = document.querySelector('.welcome-section h2');
            if (welcomeText) {
                welcomeText.innerHTML = `👋 Welcome back, <span class="gradient-text">${userName}</span>`;
            }

            // Update name in header
            const userNameElement = document.querySelector('.user-name');
            if (userNameElement) {
                userNameElement.textContent = userName;
            }

            // Update avatar
            const userAvatar = document.querySelector('.user-avatar');
            if (userAvatar) {
                userAvatar.textContent = userName.charAt(0).toUpperCase();
            }
        } catch (e) {
            console.error('Error parsing user data:', e);
        }
    }
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    // Check access
    if (!checkDashboardAccess()) {
        return;
    }

    // Update user info
    updateDashboardUser();

    // Animate progress bars
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });

    // Animate stats
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 30;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 30);
    });
});

// Course continue buttons
document.querySelectorAll('.dashboard-course-card .btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const courseName = btn.closest('.dashboard-course-card').querySelector('h4').textContent;
        alert(`Opening course: ${courseName}\n\nThis would normally take you to the course player.`);
    });
});

// Lab start buttons
document.querySelectorAll('.dashboard-lab-card').forEach(card => {
    card.addEventListener('click', () => {
        const labName = card.querySelector('h4').textContent;
        alert(`Opening lab: ${labName}\n\nThis would normally launch the lab environment.`);
    });
});

// Tool cards
document.querySelectorAll('.tool-card').forEach(tool => {
    tool.addEventListener('click', (e) => {
        e.preventDefault();
        const toolName = tool.querySelector('h4').textContent;
        alert(`Opening ${toolName} guide\n\nThis would normally take you to the tool documentation and tutorials.`);
    });
});

console.log('📊 Dashboard loaded successfully!');
