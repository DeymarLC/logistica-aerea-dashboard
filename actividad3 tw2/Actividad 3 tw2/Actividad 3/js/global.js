/**
 * js/global.js
 * Logic for navigation and shared UI elements
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Setup Navigation Active State based on current URL
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links li a');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        // If the current page matches the link's href, add active class to parent li
        if (currentPage === linkPage || (currentPage === '' && linkPage === 'dashboard.html')) {
            link.parentElement.classList.add('active');
        }
    });

    // 2. Setup Logout Button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            // In a real app, clear session/tokens here
            window.location.href = '../index.html'; // Go back to root login
        });
    }

    // 3. Notifications Badge Setup
    const notifyBtn = document.getElementById('notifyBtn');
    if (notifyBtn) {
        notifyBtn.addEventListener('click', () => {
            alert("Tienes nuevas alertas de la torre de control.");
            const badge = notifyBtn.querySelector('.badge');
            if(badge) badge.style.display = 'none';
        });
    }
});
