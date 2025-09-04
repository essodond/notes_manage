document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('login-btn');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    // Focus on username input when page loads
    usernameInput.focus();

    // Sample user credentials (in a real app, this would be handled server-side)
    const users = [
        { username: 'admin', password: 'admin123', role: 'admin' },
        { username: 'enseignant', password: 'prof123', role: 'teacher' }
    ];

    // Add animation to input fields when focused
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('active');
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('active');
            }
        });
    });

    // Handle login button click
    loginBtn.addEventListener('click', function() {
        // Adding loading animation to button
        loginBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Connexion...';
        loginBtn.disabled = true;
        
        // Simulate a server request
        setTimeout(() => {
            const username = usernameInput.value;
            const password = passwordInput.value;
            
            // Basic validation
            if (!username || !password) {
                showError('Veuillez remplir tous les champs');
                return;
            }
            
            // Check credentials (this would be a server request in a real app)
            const user = users.find(u => u.username === username && u.password === password);
            
            if (user) {
                // Store user info in session storage (in a real app, this would be a JWT token)
                sessionStorage.setItem('currentUser', JSON.stringify({
                    username: user.username,
                    role: user.role
                }));
                
                // Redirect based on role
                if (user.role === 'admin') {
                    window.location.href = 'admin-dashboard.html';
                } else {
                    window.location.href = 'teacher-dashboard.html';
                }
            } else {
                showError('Nom d\'utilisateur ou mot de passe incorrect');
            }
        }, 1000);
    });

    // Handle enter key press
    passwordInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            loginBtn.click();
        }
    });

    // Show error message
    function showError(message) {
        // Reset button
        loginBtn.innerHTML = 'Se connecter';
        loginBtn.disabled = false;
        
        // Create error element if it doesn't exist
        let errorElement = document.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message alert alert-danger mt-3';
            loginBtn.parentElement.appendChild(errorElement);
        }
        
        // Show and shake the error message
        errorElement.textContent = message;
        errorElement.style.animation = 'none';
        setTimeout(() => {
            errorElement.style.animation = 'shake 0.5s';
        }, 10);
    }

    // Add shake animation to CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
});