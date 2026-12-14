'use strict';

const USERS_KEY = 'authFlow_registeredUsers';

// DOM selectors: querySelector(), getElementById() and querySelectorAll().
const registerForm = document.querySelector('#registerForm');
const registerMessage = document.getElementById('registerMessage');
const fullNameInput = document.getElementById('fullName');
const usernameInput = document.getElementById('regUsername');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('regPassword');
const confirmPasswordInput = document.getElementById('confirmPassword');
const strengthBar = document.querySelector('#strengthBar');

function readRegisteredUsers() {
    try {
        const savedUsers = localStorage.getItem(USERS_KEY); // localStorage.getItem()
        const users = savedUsers ? JSON.parse(savedUsers) : [];
        return Array.isArray(users) ? users : [];
    } catch (error) {
        console.error('Could not read registered users:', error);
        return [];
    }
}

function showMessage(element, message, type) {
    element.textContent = message; // textContent: insert text safely.
    element.className = `message show ${type}`;
}

function clearFieldErrors() {
    document.querySelectorAll('.field-error').forEach((errorElement) => {
        errorElement.textContent = '';
    });
}

function setFieldError(id, message) {
    document.getElementById(id).textContent = message;
}

function validateRegistration() {
    clearFieldErrors();
    let isValid = true;

    const fullName = fullNameInput.value.trim();
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (!/^[\p{L}][\p{L}\s.'-]{1,59}$/u.test(fullName)) {
        setFieldError('fullNameError', 'Enter a valid full name (at least 2 characters).');
        isValid = false;
    }
    if (!/^[A-Za-z0-9_]{4,20}$/.test(username)) {
        setFieldError('usernameError', 'Use 4–20 letters, numbers or underscores.');
        isValid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError('emailError', 'Enter a valid email address.');
        isValid = false;
    }
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
        setFieldError('passwordError', 'Use 8+ characters with uppercase, lowercase and a number.');
        isValid = false;
    }
    if (password !== confirmPassword || confirmPassword.length === 0) {
        setFieldError('confirmPasswordError', 'Passwords do not match.');
        isValid = false;
    }

    return isValid;
}

function showToast(message) {
    const toast = document.createElement('div'); // createElement(): create an HTML element.
    toast.className = 'toast';
    toast.textContent = message;
    document.getElementById('toastRegion').appendChild(toast);
    window.setTimeout(() => toast.remove(), 2600); // remove(): remove the created element.
}

function updatePasswordStrength() {
    const value = passwordInput.value;
    let score = 0;
    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    const widths = ['0%', '20%', '40%', '60%', '80%', '100%'];
    const shades = ['#d65b67', '#d65b67', '#dc9850', '#dc9850', '#279b70', '#16794b'];
    strengthBar.style.width = widths[score]; // Dynamic CSS style manipulation.
    strengthBar.style.backgroundColor = shades[score];
}

// Inline HTML attribute event handler: register.html calls registerUser(event).
function registerUser(event) {
    event.preventDefault();
    registerMessage.className = 'message';
    clearFieldErrors();

    if (!validateRegistration()) {
        showMessage(registerMessage, 'Please correct the highlighted fields and try again.', 'error');
        return false;
    }

    const users = readRegisteredUsers();
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const duplicate = users.some((user) =>
        user.username.toLowerCase() === username.toLowerCase() || user.email.toLowerCase() === email
    );

    if (duplicate) {
        showMessage(registerMessage, 'That username or email is already registered. Please sign in or use different details.', 'error');
        return false;
    }

    const newUser = {
        id: `user_${Date.now()}`,
        fullName: fullNameInput.value.trim(),
        username,
        email,
        password: passwordInput.value, // Plain-text password is for this frontend-only exercise. Never do this in production.
        registeredAt: new Date().toISOString()
    };

    users.push(newUser);
    try {
        localStorage.setItem(USERS_KEY, JSON.stringify(users)); // localStorage.setItem()
        showMessage(registerMessage, 'Registration successful! Redirecting you to sign in…', 'success');
        showToast('Your account has been saved in this browser.');
        registerForm.reset();
        updatePasswordStrength();
        window.setTimeout(() => { window.location.href = 'login.html?registered=1'; }, 900);
    } catch (error) {
        console.error('Could not save the account:', error);
        showMessage(registerMessage, 'Unable to save your account. Check browser storage settings and try again.', 'error');
    }
    return false;
}

// Inline mouse event helpers used by the registration card.
function highlightCard(card) {
    card.classList.add('is-highlighted');
}
function unhighlightCard(card) {
    card.classList.remove('is-highlighted');
}

window.registerUser = registerUser;
window.highlightCard = highlightCard;
window.unhighlightCard = unhighlightCard;

// Property-way event handling: onchange.
usernameInput.onchange = () => {
    usernameInput.value = usernameInput.value.trim();
};

// addEventListener(): click, keyboard, mouse and form-related events.
document.getElementById('toggleRegPassword').addEventListener('click', () => {
    const reveal = passwordInput.type === 'password';
    passwordInput.type = reveal ? 'text' : 'password';
    document.getElementById('toggleRegPassword').textContent = reveal ? 'Hide' : 'Show';
    document.getElementById('toggleRegPassword').setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
});

passwordInput.addEventListener('keyup', updatePasswordStrength); // Keyboard event.
confirmPasswordInput.addEventListener('input', () => {
    if (confirmPasswordInput.value && confirmPasswordInput.value !== passwordInput.value) {
        setFieldError('confirmPasswordError', 'Passwords do not match yet.');
    } else {
        setFieldError('confirmPasswordError', '');
    }
}); // Input/form event.
registerForm.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        registerForm.reset();
        clearFieldErrors();
        registerMessage.className = 'message';
        updatePasswordStrength();
    }
});

document.getElementById('domHint').innerHTML = '<strong>Tip:</strong> Press Escape while inside the form to reset it. This hint uses innerHTML with fixed, trusted text.';

// localStorage.removeItem() demonstration: remove only this app's registration key.
document.getElementById('removeUsersButton').addEventListener('click', () => {
    if (window.confirm('Remove all registered AuthFlow users from this browser?')) {
        localStorage.removeItem(USERS_KEY);
        showToast('Saved AuthFlow users were removed.');
    }
});

// localStorage.clear() demonstration. This clears every localStorage key for this origin.
document.getElementById('clearStorageButton').addEventListener('click', () => {
    if (window.confirm('Clear ALL local storage for this website origin? This may affect other local projects using the same origin.')) {
        localStorage.clear();
        showToast('All local storage for this origin was cleared.');
    }
});
