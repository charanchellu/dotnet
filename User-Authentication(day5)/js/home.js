'use strict';

const USERS_KEY = 'authFlow_registeredUsers';
const SESSION_KEY = 'authFlow_loggedInUser';

function readSession() {
    try {
        const rawSession = sessionStorage.getItem(SESSION_KEY); // sessionStorage.getItem()
        return rawSession ? JSON.parse(rawSession) : null;
    } catch (error) {
        console.error('Could not read login session:', error);
        return null;
    }
}

function readUsers() {
    try {
        const rawUsers = localStorage.getItem(USERS_KEY);
        const users = rawUsers ? JSON.parse(rawUsers) : [];
        return Array.isArray(users) ? users : [];
    } catch (error) {
        console.error('Could not read registered users:', error);
        return [];
    }
}

function logoutUser() {
    sessionStorage.removeItem(SESSION_KEY); // sessionStorage.removeItem()
    sessionStorage.clear(); // sessionStorage.clear(): clear all session keys for this tab.
    window.location.replace('login.html');
}

window.logoutUser = logoutUser;

// Protect the home page: no session means no access.
const activeSession = readSession();
if (!activeSession || !activeSession.userId) {
    window.location.replace('login.html');
} else {
    const currentUser = readUsers().find((user) => user.id === activeSession.userId);

    // If registration data was removed, the old session is no longer valid.
    if (!currentUser) {
        sessionStorage.removeItem(SESSION_KEY);
        sessionStorage.clear();
        window.location.replace('login.html');
    } else {
        document.getElementById('welcomeTitle').textContent = `Welcome, ${currentUser.fullName}!`;
        document.getElementById('profileName').textContent = currentUser.fullName;
        document.getElementById('profileUsername').textContent = `@${currentUser.username}`;
        document.getElementById('profileEmail').textContent = currentUser.email;
        document.getElementById('userInitials').textContent = currentUser.fullName
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part.charAt(0).toUpperCase())
            .join('');
    }
}

// Second logout control uses addEventListener() rather than an inline attribute.
document.getElementById('homeLogoutButton').addEventListener('click', logoutUser);

// Keyboard event: Ctrl/Cmd + Shift + L logs out from the home page.
document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'l') {
        logoutUser();
    }
});

// Mouse event: subtly emphasize the account card when the pointer enters it.
document.getElementById('welcomeCard').addEventListener('mouseenter', (event) => {
    event.currentTarget.style.boxShadow = '0 20px 42px rgba(37, 65, 133, 0.22)';
});
document.getElementById('welcomeCard').addEventListener('mouseleave', (event) => {
    event.currentTarget.style.boxShadow = '';
});
