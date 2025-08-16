document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;

    try {
        const response = await fetch('api/login.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password,
                remember
            })
        });

        const data = await response.json();

        if (data.success) {
            // Redirect to dashboard or home page
            window.location.href = '/dashboard.html';
        } else {
            // Show error message
            alert(data.message || 'Login failed. Please try again.');
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('An error occurred. Please try again later.');
    }
});

// Social login handlers
document.querySelector('.google').addEventListener('click', () => {
    // Implement Google login
    console.log('Google login clicked');
});

document.querySelector('.facebook').addEventListener('click', () => {
    // Implement Facebook login
    console.log('Facebook login clicked');
});

document.querySelector('.apple').addEventListener('click', () => {
    // Implement Apple login
    console.log('Apple login clicked');
});
