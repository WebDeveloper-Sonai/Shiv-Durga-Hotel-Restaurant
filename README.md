<div align="center">

# 🍽️ The Shiv Durga Hotel & Restaurant

### Where hot flavors meet cool comfort

[![Live Demo](https://img.shields.io/badge/🌐_LIVE_DEMO-Visit_the_Website-fb4a36?style=for-the-badge)](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=323330)](#tech-stack)
[![License](https://img.shields.io/badge/License-MIT-2ea44f?style=for-the-badge)](./frontend/LICENSE)

A responsive restaurant ordering experience for customers, with a complete browser-based administration dashboard.

[**Explore Live Website**](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/) · [**Customer Login**](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/frontend/index.html?page=login) · [**Admin Login**](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/frontend/index.html?page=admin-login)

</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [Demo Accounts](#-demo-accounts)
- [How It Works](#-how-it-works)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Run Locally](#-run-locally)
- [Browser Data](#-browser-data)
- [Screens & Pages](#-screens--pages)
- [Roadmap](#-roadmap)
- [Author](#-author)
- [License](#-license)

---

## ✨ Overview

**The Shiv Durga Hotel & Restaurant** is a polished frontend demo inspired by a real restaurant ordering system. Visitors can explore the menu, add dishes to a cart, complete checkout, track demo orders, reserve tables, submit reviews, and manage their profile.

The project also includes an interactive administrator dashboard for managing menu items, orders, reservations, customers, reviews, staff, and restaurant settings.

> [!NOTE]
> This is a frontend-only deployment. Orders, registrations, reservations, and admin changes are stored locally in the browser; no PHP server or database is required.

---

## 🚀 Live Demo

<div align="center">

### [🍛 Launch The Shiv Durga Hotel & Restaurant](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/)

Try the menu, place a demo order, reserve a table, or explore the administrator dashboard.

**Recommended:** Sign in with the demo accounts below before exploring protected pages.

</div>

---

## 🌟 Features

<table>
  <tr>
    <td width="50%">

### 🛎️ Customer Experience

- Browse a categorized restaurant menu
- Search and sort dishes
- Add, remove, and update cart items
- Select takeaway or cash payment
- Place and track demo orders
- Reserve a table
- Submit customer reviews
- Register and manage a profile
- Smooth page, card, form, and scroll animations

    </td>
    <td width="50%">

### 👨‍🍳 Administration

- Visual earnings and activity dashboard
- Menu item and category controls
- Order status management
- Table reservation management
- Customer and staff management
- Review moderation
- Popular-item controls
- Administrator profile settings
- Responsive admin navigation

    </td>
  </tr>
</table>

---

## 🔐 Demo Accounts

| Role | Email | Password | Recommended Destination |
| :---: | :--- | :--- | :--- |
| Customer | `customer@shivdurga.test` | `demo123` | Menu, Cart, Orders, Profile |
| Administrator | `admin@shivdurga.test` | `admin123` | Dashboard and Management |

<details>
<summary><b>📌 How to open the demo accounts</b></summary>

1. Open the [live website](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/).
2. Select **Sign in** for a customer account.
3. Use the customer credentials shown above.
4. Open **Administrator sign in** from the login page to access the dashboard.

</details>

---

## ⚙️ How It Works

```mermaid
flowchart LR
    A[Visitor] --> B[Home Page]
    B --> C[Browse Menu]
    C --> D[Add to Cart]
    D --> E[Demo Checkout]
    E --> F[Order History]
    B --> G[Table Reservation]
    B --> H[Customer Review]

    A --> I[Admin Login]
    I --> J[Dashboard]
    J --> K[Menu]
    J --> L[Orders]
    J --> M[Reservations]
    J --> N[Users & Staff]

    K --> O[(Browser localStorage)]
    L --> O
    M --> O
    N --> O
```

All demo changes are saved under the browser's `shivDurgaDemo.v2` local-storage key.

---

## 🧰 Tech Stack

| Area | Technology |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3, Bootstrap 5 |
| Behavior | Vanilla JavaScript |
| Icons | Font Awesome |
| Data | Browser `localStorage` |
| Deployment | GitHub Pages |
| Server Requirement | None |

---

## 📁 Project Structure

```text
Shiv-Durga-Hotel-Restaurant/
├── frontend/
│   ├── Admin/                 # Administrator pages and styles
│   ├── assets/                # Bundled fonts and Font Awesome
│   ├── css/                   # Shared application styles
│   ├── icons/                 # Restaurant feature icons
│   ├── images/                # Homepage and restaurant images
│   ├── js/
│   │   ├── app.js             # Application logic and routing
│   │   └── demo-data.js       # Menu and demo records
│   ├── uploads/               # Menu and profile images
│   ├── index.html             # Frontend entry point
│   └── index.css              # Homepage styles
└── README.md
```

---

## 💻 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/webdeveloper-sonai/Shiv-Durga-Hotel-Restaurant.git
cd Shiv-Durga-Hotel-Restaurant
```

### 2. Start a local static server

```bash
python -m http.server 8000 --directory frontend
```

### 3. Open the website

<div align="center">

**https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/**

</div>

<details>
<summary><b>Alternative options</b></summary>

- Open `frontend/index.html` directly in a browser.
- Use the **Live Server** extension in Visual Studio Code.
- Deploy the `frontend` directory to any static web host.

</details>

---

## 🗄️ Browser Data

The application uses browser `localStorage` to preserve demo changes between refreshes.

<details>
<summary><b>Reset all demo data</b></summary>

1. Open browser developer tools.
2. Select **Application** or **Storage**.
3. Open **Local Storage**.
4. Find `shivDurgaDemo.v2`.
5. Remove the entry.
6. Refresh the page.

</details>

> [!WARNING]
> Demo edits exist only in the current browser and are not shared with other devices or visitors.

---

## 🖥️ Screens & Pages

| Page | Purpose |
| --- | --- |
| Home | Restaurant introduction, menu categories, reservations, and reviews |
| Menu | Searchable and sortable categorized dishes |
| Cart | Item quantities, removal, payment, and checkout |
| Login | Customer registration and sign-in |
| Orders | Customer order history and status |
| Profile | Customer account settings |
| Dashboard | Restaurant metrics and activity |
| Admin Menu | Menu item and category administration |
| Admin Orders | Order status and payment management |
| Admin Reservations | Reservation status management |
| Admin Users | Customer account management |
| Admin Staff | Staff record management |
| Admin Reviews | Review moderation |

---

## 🧭 Roadmap

- [ ] Add product and customer photography
- [ ] Add automated frontend tests
- [ ] Improve persistent demo data validation
- [ ] Add more status filters and analytics
- [ ] Add accessible keyboard navigation improvements
- [ ] Connect to a real backend and database

---

## 🌐 GitHub Pages

The project is published at:

### **[https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/)**

---

## 👨‍💻 Author

<div align="center">

**Sonai Das**

[![GitHub](https://img.shields.io/badge/GitHub-webdeveloper--sonai-181717?style=for-the-badge&logo=github)](https://github.com/webdeveloper-sonai)
[![Live Project](https://img.shields.io/badge/Live_Project-Visit_Now-fb4a36?style=for-the-badge&logo=googlechrome&logoColor=white)](https://webdeveloper-sonai.github.io/Shiv-Durga-Hotel-Restaurant/)

</div>

---

## 📄 License

This project is available under the [MIT License](./frontend/LICENSE).

<div align="center">

### If you found this project useful, consider giving it a ⭐

**The Shiv Durga Hotel & Restaurant**

</div>
