# Day 5 – User Registration, Login and Home Page

A responsive frontend authentication learning project built with HTML, CSS and Vanilla JavaScript.

## Project structure

```text
User-Authentication(day5)/
├── register.html
├── login.html
├── home.html
├── css/
│   └── style.css
├── js/
│   ├── register.js
│   ├── login.js
│   └── home.js
└── README.md
```

## Run locally

1. Open this folder in VS Code.
2. Start `register.html` using the VS Code Live Server extension.
3. Register with a unique username and email address.
4. Sign in using the same username and password.
5. Confirm that the home page displays your account details.
6. Log out and try opening `home.html` directly; it should redirect to `login.html`.

Use the same Live Server origin for all pages so `localStorage` and `sessionStorage` are shared between them. Do not mix `file://` and Live Server URLs.

## Browser storage keys

- `authFlow_registeredUsers` – registered demo accounts in localStorage.
- `authFlow_loggedInUser` – active login session in sessionStorage.

The registration page includes demo controls for `localStorage.removeItem()` and `localStorage.clear()`. The logout flow demonstrates `sessionStorage.removeItem()` and `sessionStorage.clear()`.

## DOM and event concepts shown

- Selectors: `getElementById()`, `querySelector()`, `querySelectorAll()`.
- Content: `textContent` and `innerHTML`.
- Dynamic styles: `element.style` and CSS classes.
- Elements: `createElement()`, `appendChild()` and `remove()`.
- Events: inline HTML handlers, event properties and `addEventListener()`.
- Events include click, keyboard, mouse, input, change and submit.

## Security warning

This is only a frontend training exercise. Passwords are stored as plain text in localStorage because the task specifically asks for a browser-only demonstration. This is not safe for real accounts. Production authentication must use a backend, securely hashed passwords, and server-side session or token validation.
