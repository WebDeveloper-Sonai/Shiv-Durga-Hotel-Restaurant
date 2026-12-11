# The Shiv Durga Hotel & Restaurant

A responsive hotel and restaurant ordering website with a customer experience and a browser-based administration dashboard.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-fb4a36?style=for-the-badge)](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/)
[![Frontend](https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-ffbda1?style=for-the-badge)](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/)

## Live Website

**[Open The Shiv Durga Hotel & Restaurant](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/)**

## Overview

This project provides a complete restaurant-focused interface for browsing the menu, managing a cart, placing demo orders, reserving tables, viewing order history, and submitting reviews. It also includes an administrator dashboard for menu, order, reservation, customer, review, staff, and profile management.

The deployed version is a standalone frontend demo. Data is stored in browser `localStorage`, so it works without a PHP server, database, or external API.

## Features

### Customer

- Responsive restaurant homepage
- Categorized menu with search and sorting
- Cart quantity and item management
- Checkout and demo payment selection
- Order history and order status
- Table reservations
- Customer profile management
- Customer registration and login
- Published customer reviews
- Scroll, page, card, form, modal, and cart animations

### Administrator

- Earnings and activity dashboard
- Menu item and category management
- Order status management
- Reservation management
- Customer and staff management
- Review moderation
- Administrator profile settings

## Demo Accounts

| Account | Email | Password |
| --- | --- | --- |
| Customer | `customer@shivdurga.test` | `demo123` |
| Administrator | `admin@shivdurga.test` | `admin123` |

The customer login and administrator login links are available in the live demo.

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Font Awesome
- Browser `localStorage`

No framework or build system is required.

## Project Structure

```text
.
├── frontend/
│   ├── Admin/
│   │   └── Administrator stylesheets
│   ├── assets/
│   │   ├── fontawesome/
│   │   └── fonts/
│   ├── css/
│   │   ├── app.css
│   │   └── fonts.css
│   ├── icons/
│   ├── images/
│   ├── js/
│   │   ├── app.js
│   │   └── demo-data.js
│   ├── uploads/
│   ├── index.html
│   └── index.css
└── README.md
```

## Run Locally

Clone the repository:

```bash
git clone https://github.com/webdeveloper-sonai/Shiv-Durga-Hotel-Restaurant.git
cd Shiv-Durga-Hotel-Restaurant
```

Serve the `frontend` directory:

```bash
python -m http.server 8000 --directory frontend
```

Open `http://localhost:8000/` in your browser.

You can also open `frontend/index.html` directly or use VS Code Live Server.

## GitHub Pages

The repository is configured to serve the website through GitHub Pages:

**https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/**

## Demo Data Reset

Changes made through the interface are saved in browser `localStorage`. To restore the original demo:

1. Open browser developer tools.
2. Open **Application** or **Storage**.
3. Remove `shivDurgaDemo.v2` from **Local Storage**.
4. Refresh the page.

## Notes

- This is a frontend-only demonstration.
- Demo orders, reservations, reviews, accounts, and administrator updates are not sent to a server.
- Resetting browser storage restores the seeded demo data.
- The original PHP and MySQL implementation is not included in this standalone frontend.

## License

This project is available under the license included in the `frontend` directory.

## Author

**Sonai Das**

- GitHub: [@webdeveloper-sonai](https://github.com/webdeveloper-sonai)
- Website: [The Shiv Durga Hotel & Restaurant](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/)
