'use strict';

const USERS_KEY = 'authFlow_registeredUsers';
const SESSION_KEY = 'authFlow_loggedInUser';

const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('loginUsername');
const passwordInput = document.getElementById('loginPassword');
const loginMessage = document.getElementById('loginMessage');

function showLoginMessage(message, type) {
    loginMessage.textContent = message;
    loginMessage.className = `message show ${type}`;
}

function getUsers() {
    try {
        const rawUsers = localStorage.getItem(USERS_KEY); // localStorage.getItem()
        const users = rawUsers ? JSON.parse(rawUsers) : [];
        return Array.isArray(users) ? users : [];
    } catch (error) {
        console.error('Could not read registered users:', error);
        return [];
    }
}

function loginUser(event) {
    event.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
        showLoginMessage('Please enter both your username and password.', 'error');
        return;
    }

    const matchedUser = getUsers().find((user) =>
        user.username.toLowerCase() === username.toLowerCase() && user.password === password
    );

    if (!matchedUser) {
        showLoginMessage('Invalid username or password. Please try again.', 'error');
        passwordInput.value = '';
        passwordInput.focus();
        return;
    }

    // Store only the account identifier in the session; home.html reads the profile from localStorage.
    const sessionUser = {
        userId: matchedUser.id,
        username: matchedUser.username,
        signedInAt: new Date().toISOString()
    };

    try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser)); // sessionStorage.setItem()
        window.location.href = 'home.html';
    } catch (error) {
        console.error('Could not create login session:', error);
        showLoginMessage('Could not start a session. Please check browser storage settings.', 'error');
    }
}

// Property-way event handling: the form's onsubmit property.
loginForm.onsubmit = loginUser;

// Event-listener way: click and keyboard events.
document.getElementById('toggleLoginPassword').addEventListener('click', () => {
    const reveal = passwordInput.type === 'password';
    passwordInput.type = reveal ? 'text' : 'password';
    document.getElementById('toggleLoginPassword').textContent = reveal ? 'Hide' : 'Show';
});

passwordInput.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        passwordInput.value = '';
        loginMessage.className = 'message';
    }
});

loginForm.addEventListener('input', () => {
    if (loginMessage.classList.contains('show')) {
        loginMessage.className = 'message';
    }
});

document.getElementById('loginCard').addEventListener('mouseenter', (event) => {
    event.currentTarget.style.borderRadius = '18px'; // Mouse event + dynamic CSS style.
});

// Inform the user when redirected after successful registration.
const query = new URLSearchParams(window.location.search);
if (query.get('registered') === '1') {
    showLoginMessage('Registration complete. You can now sign in.', 'success');
}

// If a valid session already exists, skip the login page.
if (sessionStorage.getItem(SESSION_KEY)) { // sessionStorage.getItem()
    window.location.replace('home.html');
}
