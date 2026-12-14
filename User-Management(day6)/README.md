# Day 6 – User Management Dashboard

A responsive user directory built using HTML, CSS and Vanilla JavaScript. It retrieves sample user records from the [DummyJSON Users API](https://dummyjson.com/users) with the Fetch API.

## Features

- Fetches API records with `async`/`await`, `fetch()` and `response.json()`.
- Uses API pagination parameters (`limit=10` and `skip`) to retrieve every page of user data.
- Dynamically creates user cards with profile photo, ID, name, age, gender, email, phone, address, company and department.
- Search by first name or last name.
- Filter by gender, age (above/below 30) and company department.
- Sort by first name (A–Z / Z–A) or age (ascending / descending).
- Client-side pagination with 10 users per page.
- Loading, empty-result and API-error states.
- Refresh button, total/gender/department statistics and a user-details modal.
- Responsive layout for desktop, tablet and mobile.

## Project structure

```text
User-Management(day6)/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Run locally

1. Open this folder in VS Code.
2. Start `index.html` with the Live Server extension (or serve the folder through any local HTTP server).
3. Ensure internet access is available so the browser can reach `https://dummyjson.com/users`.

No framework, package installation or API key is required.

## API pagination approach

The dashboard first requests `https://dummyjson.com/users?limit=10&skip=0`, reads the API's `total` count, and then requests the remaining pages using `limit=10` with increasing `skip` values. Search, filters, sorting and the visible 10-user pages are then applied to the complete in-memory dataset, so they work across all fetched users rather than only the currently loaded API page.

## Notes

DummyJSON is a sample-data API. It provides placeholder user records for frontend practice, not a production user database.
