// Authentication JavaScript

// Handle login
function handleLogin(event) {
    event.preventDefault();
    
    const email = event.target.querySelector('input[type="email"]').value;
    const password = event.target.querySelector('input[type="password"]').value;
    
    // Mock authentication - in real app, this would call backend API
    if (email && password) {
        const user = {
            id: 1,
            name: 'John Doe',
            email: email,
            avatar: 'https://i.pravatar.cc/150?img=10',
            loginTime: new Date().toISOString()
        };
        
        storage.set('user', user);
        showToast('Login successful! Redirecting...', 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } else {
        showToast('Please enter valid credentials', 'danger');
    }
}

// Handle signup
function handleSignup(event) {
    event.preventDefault();
    
    const fullName = event.target.querySelector('input[type="text"]').value;
    const email = event.target.querySelector('input[type="email"]').value;
    const password = event.target.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = event.target.querySelectorAll('input[type="password"]')[1].value;
    
    // Validation
    if (password !== confirmPassword) {
        showToast('Passwords do not match!', 'danger');
        return;
    }
    
    if (password.length < 8) {
        showToast('Password must be at least 8 characters long', 'danger');
        return;
    }
    
    // Mock signup - in real app, this would call backend API
    const user = {
        id: Date.now(),
        name: fullName,
        email: email,
        avatar: 'https://i.pravatar.cc/150?img=10',
        signupTime: new Date().toISOString()
    };
    
    storage.set('user', user);
    showToast('Account created successfully! Redirecting...', 'success');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Login with Google
function loginWithGoogle() {
    showToast('Google login would be implemented with OAuth', 'info');
    
    // Mock Google login
    const user = {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@gmail.com',
        avatar: 'https://i.pravatar.cc/150?img=10',
        provider: 'google'
    };
    
    storage.set('user', user);
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Login with Facebook
function loginWithFacebook() {
    showToast('Facebook login would be implemented with OAuth', 'info');
    
    // Mock Facebook login
    const user = {
        id: 2,
        name: 'Jane Smith',
        email: 'jane.smith@facebook.com',
        avatar: 'https://i.pravatar.cc/150?img=11',
        provider: 'facebook'
    };
    
    storage.set('user', user);
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Signup with Google
function signupWithGoogle() {
    loginWithGoogle();
}

// Signup with Facebook
function signupWithFacebook() {
    loginWithFacebook();
}

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', () => {
    // If on login/signup page and already logged in, redirect to home
    if ((window.location.pathname.includes('login.html') || 
         window.location.pathname.includes('signup.html')) && 
        isLoggedIn()) {
        window.location.href = 'index.html';
    }
});
