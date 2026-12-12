# The Shiv Durga Hotel & Restaurant — standalone frontend

This folder is a frontend-only extraction of the restaurant ordering project. It uses HTML, CSS and vanilla JavaScript; all menu, account, order, reservation, review and administration data is demo data stored in the browser's `localStorage`. No PHP server, database, or API is used.

## Run locally

Open `index.html` directly, or serve this folder with any static file server. For example, from this folder:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`. Node's static server, VS Code Live Server, or another basic HTTP server works too. Internet access is not needed for the bundled styles, icons, fonts, or images.

## Demo sign-in

- Customer: `customer@shivdurga.test` / `demo123`
- Administrator: `admin@shivdurga.test` / `admin123`

Registration creates a local demo account. Customer-side cart, checkout, order history, bookings and reviews, plus administrator-side dashboard, menu, orders, reservations, users, reviews, staff and profile controls, use browser-only state. Use the browser's local storage controls to reset the demo data.

## Notes

- Original customer and administrator stylesheets, logos/illustrations, food photography and menu images are included in this folder.
- The database SQL, PHP endpoints, credentials and server-side code are not copied into the runnable frontend.
- The archive's original project was left unchanged.
