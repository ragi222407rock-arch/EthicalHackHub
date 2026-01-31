// ========================================
// TOAST NOTIFICATION SYSTEM
// ========================================

/**
 * Show a toast notification
 * @param {string} message - The message to display
 * @param {string} type - Type of notification: 'success', 'error', 'warning', 'info'
 * @param {number} duration - Duration in milliseconds (default: 3000)
 */
function showToast(message, type = 'info', duration = 3000) {
    // Create toast container if it doesn't exist
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 99999;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        document.body.appendChild(toastContainer);
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    // Icon based on type
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };

    // Colors based on type
    const colors = {
        success: { bg: 'rgba(0, 255, 135, 0.1)', border: '#00ff87', text: '#00ff87' },
        error: { bg: 'rgba(255, 71, 87, 0.1)', border: '#ff4757', text: '#ff4757' },
        warning: { bg: 'rgba(254, 202, 87, 0.1)', border: '#feca57', text: '#feca57' },
        info: { bg: 'rgba(0, 229, 255, 0.1)', border: '#00e5ff', text: '#00e5ff' }
    };

    const color = colors[type] || colors.info;

    toast.style.cssText = `
        background: ${color.bg};
        border: 1px solid ${color.border};
        border-left: 4px solid ${color.border};
        color: ${color.text};
        padding: 1rem 1.5rem;
        border-radius: 8px;
        min-width: 300px;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideIn 0.3s ease;
        backdrop-filter: blur(10px);
        cursor: pointer;
    `;

    toast.innerHTML = `
        <span style="font-size: 1.25rem;">${icons[type]}</span>
        <span style="flex: 1; color: #fff;">${message}</span>
        <button onclick="this.parentElement.remove()" style="background: none; border: none; color: ${color.text}; font-size: 1.25rem; cursor: pointer; padding: 0; line-height: 1;">×</button>
    `;

    // Add animation keyframes if not already added
    if (!document.getElementById('toast-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
            .toast:hover {
                transform: scale(1.02);
                transition: transform 0.2s ease;
            }
        `;
        document.head.appendChild(style);
    }

    // Add to container
    toastContainer.appendChild(toast);

    // Auto remove after duration
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duration);

    // Click to dismiss
    toast.addEventListener('click', () => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    });
}

// Convenience functions
function showSuccess(message, duration = 3000) {
    showToast(message, 'success', duration);
}

function showError(message, duration = 3000) {
    showToast(message, 'error', duration);
}

function showWarning(message, duration = 3000) {
    showToast(message, 'warning', duration);
}

function showInfo(message, duration = 3000) {
    showToast(message, 'info', duration);
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { showToast, showSuccess, showError, showWarning, showInfo };
}

console.log('🎨 Toast notification system loaded!');
