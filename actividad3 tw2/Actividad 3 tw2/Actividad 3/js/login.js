document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    const errorMsg = document.getElementById('errorMsg');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Disable button during "auth"
        loginBtn.innerHTML = '<span class="material-symbols-outlined" style="animation: spin 1s linear infinite;">sync</span> Autenticando...';
        loginBtn.disabled = true;
        errorMsg.style.display = 'none';

        // Simulate network delay
        setTimeout(() => {
            // Success - Redirect to dashboard (Bypass validation for demo)
            window.location.href = 'pages/dashboard.html';
        }, 1200);
    });

    const guestBtn = document.getElementById('guestBtn');
    if (guestBtn) {
        guestBtn.addEventListener('click', () => {
            guestBtn.innerHTML = '<span class="material-symbols-outlined" style="animation: spin 1s linear infinite;">sync</span> Ingresando...';
            guestBtn.disabled = true;
            setTimeout(() => {
                window.location.href = 'pages/cliente_dashboard.html';
            }, 800);
        });
    }
});
