document.addEventListener('DOMContentLoaded', () => {
    // Get DOM elements
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const togglePasswordBtn = document.querySelector('.toggle-password');
    const eyeIcon = document.getElementById('eyeIcon');
    const submitButton = document.getElementById('loginBtn');
    const buttonText = submitButton.querySelector('.btn-text');
    const spinner = document.getElementById('spinner');

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Toggle password visibility
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        // Toggle eye icon
        if (type === 'text') {
            eyeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.97 0-9-4.03-9-9 0-1.306.252-2.55.708-3.675M15 12a3 3 0 11-6 0 3 3 0 016 0zm6 0c0 1.306-.252 2.55-.708 3.675M9.88 9.88l4.24 4.24" />';
        } else {
            eyeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0zm6 0c0 5-4.03 9-9 9S3 17 3 12 7.03 3 12 3s9 4.03 9 9z" />';
        }
    });

    // Real-time email validation
    emailInput.addEventListener('input', () => {
        validateEmail();
    });

    // Real-time password validation
    passwordInput.addEventListener('input', () => {
        validatePassword();
    });

    // Email validation function
    function validateEmail() {
        const email = emailInput.value.trim();
        if (!email) {
            showError(emailInput, emailError, 'Email is required');
            return false;
        }
        if (!emailRegex.test(email)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            return false;
        }
        showSuccess(emailInput, emailError);
        return true;
    }

    // Password validation function
    function validatePassword() {
        const password = passwordInput.value.trim();
        if (!password) {
            showError(passwordInput, passwordError, 'Password is required');
            return false;
        }
        if (password.length < 8) {
            showError(passwordInput, passwordError, 'Password must be at least 8 characters');
            return false;
        }
        showSuccess(passwordInput, passwordError);
        return true;
    }

    // Show error message
    function showError(input, errorElement, message) {
        input.classList.add('border-red-500');
        input.classList.remove('border-gray-300', 'focus:border-blue-500');
        errorElement.textContent = message;
    }

    // Show success
    function showSuccess(input, errorElement) {
        input.classList.remove('border-red-500');
        input.classList.add('border-gray-300', 'focus:border-blue-500');
        errorElement.textContent = '';
    }

    // Handle form submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        // Validate all fields
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        if (!isEmailValid || !isPasswordValid) {
            return;
        }
        // Show loading state
        submitButton.disabled = true;
        buttonText.classList.add('opacity-0');
        spinner.classList.remove('hidden');
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1200));
            // Redirect on success
            window.location.href = '/dashboard';
        } catch (error) {
            alert('Login failed. Please try again.');
        } finally {
            submitButton.disabled = false;
            buttonText.classList.remove('opacity-0');
            spinner.classList.add('hidden');
        }
    });

    // Prevent form submission on Enter key when fields are invalid
    loginForm.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            if (!validateEmail() || !validatePassword()) {
                e.preventDefault();
            }
        }
    });
});
