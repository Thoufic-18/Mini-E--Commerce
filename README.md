# ShopLite — Mini E-Commerce App

A beginner-friendly front-end capstone project built with HTML, CSS and vanilla JavaScript.

## Features
- Product cards rendered dynamically from JavaScript objects
- Add products to a shopping cart
- Increase, decrease and remove cart items
- Live cart item count and total price calculation
- Responsive layout for desktop and mobile
- Modal checkout preview (demo only; no real payment)

## Project files
- `index.html` — page structure
- `style.css` — styling and responsive layout
- `script.js` — product data, rendering, cart logic and checkout preview
- `images/` — optional folder for your own product images

## How to run
1. Extract the ZIP file.
2. Open the `Mini-Ecommerce-App` folder in Visual Studio Code.
3. Open `index.html`.
4. Right-click inside the editor and choose **Open with Live Server** (if installed).
5. Or double-click `index.html` to open it in your browser.

## How to test
1. Click **+ Add** on two or more products.
2. Click **Cart** in the top-right corner.
3. Use `+` and `−` to change quantities.
4. Click **Remove** to delete an item.
5. Click **Preview checkout** to view the order summary.
6. Close the preview using `×` or the Escape key.

## Concepts demonstrated
- Arrays and JavaScript objects
- `map()`, `filter()` and `reduce()`
- DOM manipulation with `innerHTML`
- Event listeners and event delegation
- Object-based cart state
- Functions and calculations
- Modal/drawer visibility and responsive CSS

## Customization
Edit the `products` array near the top of `script.js` to change product names, prices, categories, emoji and background colors.

## Note
This is a front-end learning demo. It does not connect to a server, database, payment gateway or real order system.
