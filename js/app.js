(function () {
  "use strict";

  const STORE_KEY = "shivDurgaDemo.v2";
  const app = document.getElementById("app");
  const toast = document.getElementById("toast");
  const defaults = window.DemoData;
  const today = new Date().toISOString().slice(0, 10);
  const adminPageSize = 10;
  let toastTimer;
  let adminTablePage = 1;
  let state;

  function initialState() {
    return {
      categories: [...defaults.categories],
      menu: defaults.menu.map(item => ({ ...item })),
      currentUser: null,
      adminAccount: { ...defaults.admin },
      users: defaults.seedUsers.map(user => ({ ...user })),
      staff: defaults.seedStaff.map(person => ({ ...person })),
      orders: defaults.seedOrders.map(order => ({ ...order })),
      reservations: defaults.seedReservations.map(reservation => ({ ...reservation })),
      reviews: defaults.seedReviews.map(review => ({ ...review })),
      cart: [{ itemId: 52, quantity: 1 }, { itemId: 54, quantity: 2 }]
    };
  }

  function loadState() {
    const saved = localStorage.getItem(STORE_KEY);
    if (!saved) return initialState();
    const parsed = JSON.parse(saved);
    const initial = initialState();
    return { ...initial, ...parsed };
  }

  function save() {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    updateCartCount();
  }

  state = loadState();

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function money(value) {
    return "Rs " + Number(value || 0).toLocaleString("en-IN");
  }

  function imageUrl(name, folder) {
    if (String(name || "").startsWith("data:image/")) return name;
    return (folder || "uploads") + "/" + encodeURIComponent(name || "user-boy.jpg").replace(/%20/g, "%20");
  }

  function pageName() {
    return new URLSearchParams(location.search).get("page") || "home";
  }

  function toastMessage(message, actions) {
    toast.innerHTML = `<span>${escapeHtml(message)}</span>${(actions || []).map(action =>
      `<button type="button" data-toast-action="${escapeHtml(action.action)}">${escapeHtml(action.label)}</button>`
    ).join("")}<button type="button" data-toast-action="close" aria-label="Close">&times;</button>`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4500);
  }

  function userLabel() {
    const user = state.currentUser;
    return user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() : "Guest";
  }

  function updateCartCount() {
    const count = state.cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    document.querySelectorAll(".cart-count").forEach(element => {
      element.textContent = count || "";
      element.hidden = !count;
      element.classList.remove("bump");
      void element.offsetWidth;
      if(count) element.classList.add("bump");
    });
  }

  function nav() {
    const user = state.currentUser;
    const account = user
      ? `<li class="nav-dropdown"><a href="?page=profile"><img class="nav-profile" src="${imageUrl(user.profileImage || "user-boy.jpg")}" alt="Profile" onerror="this.src='uploads/user-boy.jpg'"></a>
          <ul class="nav-dropdown-menu"><li><a href="?page=profile">Profile</a></li><li><a href="?page=orders">Orders</a></li><li><a href="?page=bookings">Bookings</a></li><li><a href="?page=logout">Logout</a></li></ul></li>`
      : `<li><a href="?page=login">Sign in</a></li>`;
    return `<nav class="site-nav">
      <a class="site-brand" href="?page=home">The Shiv Durga Hotel &amp; Restaurant</a>
      <ul class="site-nav-links">
        <li><a href="?page=home" data-nav="home">Home</a></li>
        <li class="nav-dropdown"><a href="?page=menu" data-nav="menu">Menu</a><ul class="nav-dropdown-menu">
          ${defaults.categories.map(category => `<li><a href="?page=menu#${encodeURIComponent(category.toLowerCase())}">${escapeHtml(category)}</a></li>`).join("")}
        </ul></li>
        <li><a href="?page=home#Reservation">Reservation</a></li>
        <li><a href="?page=home#About-Us">About Us</a></li>
        <li><a href="?page=home#review">Review</a></li>
      </ul>
      ${user?`<ul class="site-nav-links">${account}</ul>`:""}
      <a class="site-cart" href="?page=cart" aria-label="Cart"><i class="fas fa-shopping-cart"></i><span class="cart-count"></span></a>
      ${user ? "" : `<a class="site-login" href="?page=login" aria-label="Login"><i class="fas fa-sign-in-alt"></i><span>LOGIN</span></a>`}
      <button class="nav-toggle" type="button" data-action="toggle-nav" aria-label="Toggle navigation"><i class="fas fa-bars"></i></button>
    </nav>
    <div class="mobile-nav" id="mobile-nav"><a href="?page=home">Home</a><a href="?page=menu">Menu</a><a href="?page=home#Reservation">Reservation</a><a href="?page=home#About-Us">About Us</a><a href="?page=home#review">Review</a>${user ? `<a href="?page=profile">Profile</a><a href="?page=orders">Orders</a><a href="?page=bookings">Bookings</a><a href="?page=logout">Logout</a>` : `<a href="?page=login">Login / Register</a>`}<a href="?page=cart">Your Cart (${state.cart.reduce((n, item) => n + item.quantity, 0)})</a></div>`;
  }

  function footer() {
    return `<footer><div class="footer-container"><div class="footer-row">
      <div class="footer-col"><h4>Contact Us</h4><p>Deuli Bazar Bus stand</p><p>Email: Theshivdurgahotel@gmail.com</p><p>Phone: +91 7384440176</p></div>
      <div class="footer-col"><h4>Follow Us</h4><div class="social-icons"><a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a><a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a><a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a><a href="#" aria-label="Youtube"><i class="fab fa-youtube"></i></a></div></div>
      <div class="footer-col"><h4>Subscribe</h4><form data-form="subscribe"><input type="email" placeholder="Your email address" required><button>Subscribe</button></form></div>
    </div><div class="footer-bottom"><h4>&copy; 2025 Developed by Sonai Das. All Rights Reserved.</h4></div></div></footer>`;
  }

  function homePage() {
    const popular = state.menu.filter(item => item.popular).slice(0, 3);
    const categories = [
      ["Fast Food", "appe-index.avif", "Start your meal with our delicious appetizers that set the tone for a delightful dining experience."],
      ["Main Course", "index-pizza.jpg", "Indulge in our wide variety of freshly prepared, satisfying meals."],
      ["Snacks", "index-burger.avif", "Savor our snacks, loaded with fresh ingredients and bursting with flavor."],
      ["Momos & Deserts", "bev-index.jpeg", "Discover sweet treats, momos and refreshing beverages."]
    ];
    return `<div class="main page-space"><section class="home-intro"><div class="container"><div class="row align-items-center">
      <div class="col-md-5 col-sm-12 main-text mb-4 mt-5"><h2>Welcome to <span style="color:#fb4a36">The Shiv Durga Hotel &amp; Restaurant,</span></h2><h4 style="color:gray;font-weight:450">"Where Hot Flavors Meet Cool Comfort."</h4>
      <p>The Shiv Durga Hotel &amp; Restaurant is a welcoming destination where delicious flavors meet warm hospitality. Inspired by the rich cultural heritage of India, we offer a delightful blend of traditional and modern dishes, freshly prepared with authentic ingredients and love in every bite. Whether you’re here for a hearty breakfast, a satisfying lunch, or a relaxing dinner, our menu is crafted to please every palate — from local favorites to signature chef’s specials. The comfortable ambiance and attentive service make it the perfect place for family gatherings, friendly meet-ups, or business lunches.</p>
      <div class="hero-actions"><a href="?page=menu"><button class="button">Start Order <i class="fas fa-shopping-cart"></i></button></a><a class="button1" href="?page=menu">Explore Menu <span>↗</span></a></div></div>
      <div class="col-md-7 d-flex justify-content-center"><img src="images/Biriyani.png" class="home-hero-img" alt="Chicken biriyani"></div></div>
      <div class="row section-pad"><div class="col-12 text-center"><h1>OUR <span style="color:#fb4a36">MENU</span></h1></div>
      ${categories.map(([name, image, copy]) => `<div class="col-lg-3 col-md-6 mb-4"><div class="category-card" style="background-image:url('images/${image}')"><div class="card-overlay"><div><h3>${name}</h3><p>${copy}</p><a class="button-cart" href="?page=menu#${encodeURIComponent(name.toLowerCase())}">Explore Variety</a></div></div><div class="card-bottom"><h3>${name}</h3><a href="?page=menu#${encodeURIComponent(name.toLowerCase())}">Explore Variety</a></div></div></div>`).join("")}
      </div></div></section></div>
      <section class="why-choose-us"><div class="container"><div class="row why-us-content">
        <div class="col-md-6"><img src="images/Why-Us.png" alt="Fast food delivery" class="w-100 d-none d-md-block"></div>
        <div class="col-md-6"><h1>WHY <span>CHOOSE US?</span></h1><p>Our restaurant offers the best food delivery service with fresh and high-quality ingredients.</p>
          <ul class="why-choose-us-list">${[["delivery-man.png","Fast Delivery","Enjoy prompt and reliable delivery to your doorstep."],["vegetables.png","Fresh Ingredients","We use only the freshest and highest quality ingredients."],["waiter (1).png","Friendly Service","Experience warm and welcoming customer service."],["tasty.png","Exceptional Taste","Indulge in flavors that are truly exceptional."]].map(([img,title,desc])=>`<li><img src="icons/${img}" alt=""><div><h4>${title}</h4><p>${desc}</p></div></li>`).join("")}</ul></div></div>
        <div class="popular"><h1 class="text-center mt-3">OUR <span>TOP PICKS</span></h1><p class="text-center" style="font-size:1.3rem">~Handpicked meals that are a hit with everyone.</p>
          <div class="popular-cards">${popular.map(item=>`<article class="popular-card"><img src="${imageUrl(item.image)}" alt="${escapeHtml(item.name)}"><div class="card-body"><h5 class="text-center">${escapeHtml(item.name)}</h5><p class="text-center">${money(item.price)}</p><button class="button-cart" data-action="add-cart" data-id="${item.id}">Add to Cart</button></div></article>`).join("")}</div></div></div></section>
      <div class="aboutus" id="About-Us" style="background-image:url(images/about-bg.png)"><section class="our-story-section p-5"><div class="container"><h1 class="text-center"><span style="color:#fb4a36">ABOUT</span> US</h1><h4 class="text-center mb-5">Crafting Memorable Meals!</h4><div class="row story-content"><div class="col-lg-6"><p>At <strong>The Shiv Durga Hotel &amp; Restaurant</strong>, we are passionate about celebrating food. Our chefs bring a touch of creativity to every dish, ensuring a feast for your senses. Join us for an extraordinary dining experience that celebrates flavor and joy.</p><p>Founded in 2010, The Shiv Durga Hotel &amp; Restaurant has been at the forefront of culinary innovation. Our commitment to using the freshest ingredients, combined with our chefs' expertise, has earned us a reputation for excellence. We believe that dining is not just about eating; it's about experiencing the art of food.</p><p>Whether you're looking for a romantic dinner, a family gathering, or a place to celebrate special occasions, The Shiv Durga Hotel &amp; Restaurant offers the perfect ambiance and exquisite cuisine to make your visit unforgettable.</p><a href="?page=menu" class="about_btn"><i class="fa-solid fa-burger"></i> Order Now</a></div><div class="col-lg-6 text-center"><img src="images/chef.png" alt="Our chef" style="width:65%"></div></div></div></section></div>
      <section class="table-reservation" id="Reservation"><div class="text-center"><h1>TABLE <span>RESERVATION</span></h1><h5 class="mb-5">Book your dining experience with us and enjoy a delightful meal.</h5></div>
        <div class="reservation row"><div class="reservation-image col-lg-7 col-md-6"><img src="images/table.jpg" alt="Restaurant table"></div><div class="reservation-section col-lg-5 col-md-6"><h2>Reserve Now!</h2><form id="reservation-form" data-form="reservation">
          <div class="form-row"><div class="form-group"><label for="res-name">Name:</label><input id="res-name" name="name" placeholder="Enter Your Full Name" value="${escapeHtml(userLabel() === "Guest" ? "" : userLabel())}" required></div><div class="form-group"><label for="res-email">Email:</label><input id="res-email" name="email" type="email" placeholder="Enter Your Login Email" value="${escapeHtml(state.currentUser ? state.currentUser.email : "")}" required></div></div>
          <div class="form-row"><div class="form-group"><label for="res-phone">Contact:</label><input id="res-phone" name="contact" type="tel" placeholder="Verification Call will be sent" required></div><div class="form-group"><label for="res-date">Date:</label><input id="res-date" name="date" type="date" min="${today}" required></div></div>
          <div class="form-row"><div class="form-group"><label for="res-time">Time:</label><input id="res-time" name="time" type="time" required></div><div class="form-group"><label for="res-guests">Number of Guests:</label><input id="res-guests" name="guests" type="number" min="1" value="2" required></div></div><button>Reserve Now</button></form></div></div></section>
      <section class="testimonial" id="review"><div class="container"><h1 class="text-center">Observations of <span>Our Happy Customers!</span></h1><div class="row">${state.reviews.filter(review=>review.status==="Published").slice(0,3).map(review=>`<div class="col-md-4"><article class="content-panel"><h4>${escapeHtml(review.name)}</h4><p style="color:#fb4a36">${"★".repeat(review.rating)}</p><p>${escapeHtml(review.text)}</p></article></div>`).join("")}</div><div class="text-center"><a class="primary-action" href="?page=review">Write a review</a></div></div></section>${footer()}`;
  }

  function menuPage() {
    const categories = ["All", ...state.categories];
    return `<div class="page-space"><div class="heading"><div class="heading-title">Our Menu</div><div class="heading-description">~Discover a feast of flavors with our exciting menu!</div></div>
      <div class="menu-filter">${categories.map(category => `<button type="button" data-filter="${escapeHtml(category)}" class="${category==="All"?"active":""}">${escapeHtml(category)}</button>`).join("")}</div>
      <div class="data-tools menu-search"><input type="search" id="menu-search" placeholder="Search menu..." aria-label="Search menu"><select id="menu-sort" aria-label="Sort menu"><option value="">Sort by</option><option value="name">Name</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option></select></div>
      <div id="menu-sections">${state.categories.map(category => `<section class="menu-section-block" id="${escapeHtml(category.toLowerCase())}"><h1>${escapeHtml(category.toUpperCase())}</h1><div class="menu-grid">${state.menu.filter(item=>item.category===category).map(menuCard).join("")}</div></section>`).join("")}</div></div>${footer()}`;
  }

  function menuCard(item) {
    return `<article class="menu-card" data-category="${escapeHtml(item.category)}" data-name="${escapeHtml(item.name.toLowerCase())}" data-price="${Number(item.price)}">
      <img src="${imageUrl(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.src='images/bev-index.jpeg'"><div class="card-body">
      <h4 class="card-title text-center mt-3">${escapeHtml(item.name)}</h4><p class="text-center description ps-3 pe-3 pt-2 pb-3">${escapeHtml(item.description)}</p>
      ${item.status==="Unavailable"?`<p class="card-status">Unavailable</p>`:""}<div class="button-container mt-2"><p class="card-text text-center">${money(item.price)}/-</p>
      <button class="addItemBtn ${item.status==="Unavailable"?"disabled-button":""}" type="button" data-action="add-cart" data-id="${item.id}" ${item.status==="Unavailable"?"disabled":""}><i class="fas fa-cart-plus"></i> &nbsp;Add to cart</button></div></div></article>`;
  }

  function cartPage() {
    if (!state.currentUser) return accessMessage("Sign in to view and manage your cart.");
    const lines = state.cart.map(line => {
      const item = state.menu.find(product=>product.id===Number(line.itemId));
      return item ? { ...item, quantity:Number(line.quantity) } : null;
    }).filter(Boolean);
    return `<div class="page-space"><div class="title"><h3>Hi ${escapeHtml(userLabel())}, Here's your cart!</h3></div><div class="cart-details">
      <div class="cart-items"><h4>Cart Items</h4><hr><ul class="list-group" id="cart-list">${lines.length ? lines.map(line=>`<li class="cart-line" data-id="${line.id}"><div class="cart-line-main"><input type="checkbox" class="selection" checked aria-label="Select ${escapeHtml(line.name)}"><img src="${imageUrl(line.image)}" alt="${escapeHtml(line.name)}"><div><div>${escapeHtml(line.name)}</div><div class="quantity"><button type="button" data-action="quantity" data-id="${line.id}" data-change="-1" aria-label="Decrease quantity">−</button><input class="itemQty" type="number" min="1" value="${line.quantity}" data-id="${line.id}" aria-label="Quantity"><button type="button" data-action="quantity" data-id="${line.id}" data-change="1" aria-label="Increase quantity">+</button></div></div></div>
      <div class="cart-line-price"><div>${money(line.price)} x <span class="line-quantity">${line.quantity}</span></div><strong class="item-total-price">${money(line.price*line.quantity)}</strong></div><button type="button" class="delete-icon" data-action="remove-cart" data-id="${line.id}" aria-label="Remove item">&times;</button></li>`).join("") : `<li class="empty-state">Your cart is empty! <a href="?page=menu">Explore our menu</a></li>`}</ul></div>
      <aside class="order-summary"><h4>Order Fee</h4><hr><div class="summary-details"><strong>Subtotal:</strong><span id="subtotal">${money(cartSubtotal(lines))}</span></div><div class="payment"><strong>Payment Method:</strong><p><label><input type="radio" name="payment_mode" value="Takeaway" checked> Takeaway</label><label><input type="radio" name="payment_mode" value="Cash"> Cash on Delivery</label><label class="small-muted"><input type="radio" name="payment_mode" value="Card" disabled> Card</label></p></div><div class="summary-details"><strong>Delivery Fee:</strong><span id="delivery-fee">Rs 0</span></div><div class="summary-details"><strong>Total:</strong><strong id="cart-total">${money(cartSubtotal(lines))}</strong></div><hr><button type="button" data-action="checkout">Checkout</button></aside></div></div>${footer()}`;
  }

  function cartSubtotal(lines) {
    return lines.reduce((total, line) => total + Number(line.price) * Number(line.quantity), 0);
  }

  function accessMessage(message) {
    return `<div class="page-space"><section class="content-panel text-center"><h2>${escapeHtml(message)}</h2><p class="small-muted">Use the demo account to explore the complete experience.</p><p><strong>Customer:</strong> customer@shivdurga.test / demo123</p><a class="primary-action" href="?page=login">Sign in</a></section></div>`;
  }

  function loginPage() {
    return `<div class="page-space"><div class="auth-shell" id="auth-shell"><div class="auth-forms">
      <form class="sign-in-form" data-form="login"><h2 class="title">Sign in</h2><div class="input-field"><i class="fas fa-envelope"></i><input name="email" type="email" placeholder="Email" value="customer@shivdurga.test" required></div><div class="input-field"><i class="fas fa-lock"></i><input name="password" type="password" placeholder="Password" value="demo123" required><button type="button" data-action="password-toggle" aria-label="Show password"><i class="fas fa-eye-slash"></i></button></div><input type="submit" value="Login" class="submit"><p class="small-muted">Demo customer: customer@shivdurga.test / demo123</p><a href="?page=admin-login" class="small-muted">Administrator sign in</a></form>
      <form class="sign-up-form" data-form="register"><h2 class="title">Sign up</h2><div class="input-field"><i class="fas fa-user"></i><input name="firstName" placeholder="First Name" required></div><div class="input-field"><i class="fas fa-user"></i><input name="lastName" placeholder="Last Name" required></div><div class="input-field"><i class="fas fa-envelope"></i><input name="email" type="email" placeholder="Email" required></div><div class="input-field"><i class="fas fa-phone"></i><input name="contact" type="tel" placeholder="Contact No" required></div><div class="input-field"><i class="fas fa-lock"></i><input name="password" type="password" placeholder="Password (at least 6 characters)" minlength="6" required></div><input type="submit" class="submit" value="Sign up"></form>
      </div><div class="auth-panels"><div class="auth-panel left-auth"><div><h3>New to Our Restaurant?</h3><p>Join us today and enjoy the convenience of online ordering. Get exclusive offers and track your orders easily.</p><button type="button" data-action="show-register">Sign up</button></div><img src="images/form-pic.png" alt=""></div><div class="auth-panel right-auth"><div><h3>Our Customer?</h3><p>Sign in to continue enjoying our delicious meals and manage your orders seamlessly.</p><button type="button" data-action="show-login">Sign in</button></div><img src="images/form-pic2.png" alt=""></div></div></div></div>${footer()}`;
  }

  function checkoutPage() {
    if (!state.currentUser) return accessMessage("Sign in to complete your order.");
    const lines = selectedCart();
    if (!lines.length) return `<div class="page-space">${accessMessage("Your cart is empty. Choose something delicious to continue.")}</div>`;
    const payment = new URLSearchParams(location.search).get("payment") || "Takeaway";
    const subtotal = cartSubtotal(lines), delivery = payment === "Takeaway" ? 0 : 30;
    return `<div class="page-space"><div class="title"><h3>Hi ${escapeHtml(userLabel())}, Complete your order!</h3></div><div class="main mt-4">
      <div class="order-fee"><h4>Order Details</h4><hr><form id="checkout-form" data-form="checkout"><div class="form-group row"><div class="col"><label>First Name:</label><input class="form-control" name="firstName" value="${escapeHtml(state.currentUser.firstName)}" required></div><div class="col"><label>Last Name:</label><input class="form-control" name="lastName" value="${escapeHtml(state.currentUser.lastName)}" required></div></div>
      <div class="form-group row"><div class="col"><label>Contact:</label><input class="form-control" name="contact" value="${escapeHtml(state.currentUser.contact)}" required></div><div class="col"><label>Email:</label><input class="form-control" value="${escapeHtml(state.currentUser.email)}" readonly></div></div>
      <div class="form-group"><label>Order Note:</label><textarea class="form-control" name="note" rows="3"></textarea></div><div class="form-group"><label>Address:</label><textarea class="form-control" name="address" rows="3" placeholder="Your address should be within 2 kilometers from Deuli Bazar." required></textarea></div></form></div>
      <aside class="order-summary"><h4>Order Summary</h4><hr>${lines.map(line=>`<div class="order-item d-flex align-items-center"><img src="${imageUrl(line.image)}" alt=""><div class="ms-2"><strong>${escapeHtml(line.name)}</strong><div>Quantity: ${line.quantity}</div></div><strong class="ms-auto">${money(line.price*line.quantity)}</strong></div>`).join("")}
      <h4>Order Fee</h4><hr><div class="fee-details"><strong>Subtotal:</strong><span>${money(subtotal)}</span></div><div class="fee-details"><strong>Payment Method:</strong><span>${escapeHtml(payment)}</span></div><div class="fee-details"><strong>Delivery Fee:</strong><span>${money(delivery)}</span></div><div class="fee-details"><strong>Total:</strong><strong>${money(subtotal+delivery)}</strong></div><hr><button type="submit" form="checkout-form" class="order-btn">Place Order</button></aside></div></div>${footer()}`;
  }

  function selectedCart() {
    const rows=Array.from(document.querySelectorAll(".cart-line"));
    if(rows.length) return rows.filter(row => row.querySelector(".selection").checked).map(row => {
      const product = state.menu.find(item => item.id === Number(row.dataset.id));
      return product ? { ...product, quantity:Number(row.querySelector(".itemQty").value) } : null;
    }).filter(Boolean);
    const selectedIds=new URLSearchParams(location.search).get("items");
    const selected=new Set(selectedIds?selectedIds.split(",").map(Number):state.cart.map(item=>Number(item.itemId)));
    return state.cart.filter(line=>selected.has(Number(line.itemId))).map(line=>{
      const product=state.menu.find(item=>item.id===Number(line.itemId));
      return product?{...product,quantity:Number(line.quantity)}:null;
    }).filter(Boolean);
  }

  function ordersPage() {
    if (!state.currentUser) return accessMessage("Sign in to view your orders.");
    const orders = state.orders.filter(order => order.email === state.currentUser.email);
    return `<div class="page-space"><div class="title"><h3>My Orders</h3></div><div class="tabs"><button class="active" data-order-tab="active">Current Orders</button><button data-order-tab="past">Order History</button></div><div class="content-panel" id="orders-list">${orders.length ? orders.map(order=>`<article class="user-order-card" data-order-status="${escapeHtml(order.status)}"><div class="user-order-header"><div>Order ID: ${escapeHtml(order.id)}</div><div>${escapeHtml(order.date)}</div></div><div class="customer-details"><span><strong>Status:</strong> <span class="status-text status-${order.status.toLowerCase().replace(/ /g,"-")}">${escapeHtml(order.status)}</span></span><span><strong>Payment:</strong> ${escapeHtml(order.payment)}</span></div><div class="order-items">${order.items.map(item=>`<div class="order-item"><span>${escapeHtml(item.name)} × ${item.quantity}</span><span>${money(item.price*item.quantity)}</span></div>`).join("")}</div><div class="order-total">Total: ${money(order.total)}</div><div class="admin-actions">${["Pending","Processing","On the Way"].includes(order.status)?`<button data-action="cancel-order" data-id="${escapeHtml(order.id)}">Cancel Order</button>`:""}${order.status==="Completed"?`<button data-action="review-order" data-id="${escapeHtml(order.id)}">Review Order</button>`:""}<button data-action="order-details" data-id="${escapeHtml(order.id)}">View Details</button></div></article>`).join(""):`<div class="empty-state">No orders yet. <a href="?page=menu">Browse the menu</a></div>`}</div></div>${footer()}`;
  }

  function bookingsPage() {
    if (!state.currentUser) return accessMessage("Sign in to view your bookings.");
    const bookings = state.reservations.filter(item => item.email === state.currentUser.email);
    return `<div class="page-space"><div class="title"><h3>My Reservations</h3></div><div class="content-panel"><div class="admin-actions"><a class="primary-action" href="?page=home#Reservation">Make a reservation</a></div><div class="table-wrap"><table><thead><tr><th>Booking ID</th><th>Date</th><th>Time</th><th>Guests</th><th>Status</th><th>Action</th></tr></thead><tbody>${bookings.length?bookings.map(item=>`<tr><td>${item.id}</td><td>${escapeHtml(item.date)}</td><td>${escapeHtml(item.time)}</td><td>${item.guests}</td><td>${escapeHtml(item.status)}</td><td>${item.status==="Pending"||item.status==="Confirmed"?`<button data-action="cancel-booking" data-id="${item.id}">Cancel</button>`:"—"}</td></tr>`).join(""):`<tr><td colspan="6">No bookings yet.</td></tr>`}</tbody></table></div></div></div>${footer()}`;
  }

  function profilePage() {
    if (!state.currentUser) return accessMessage("Sign in to update your profile.");
    const user=state.currentUser;
    return `<div class="page-space"><div class="wrapper"><div class="form-container"><h2>Profile Settings</h2><img class="profile-image" src="${imageUrl(user.profileImage||"user-boy.jpg")}" alt="Profile Image"><form data-form="profile">
      <div class="form-row"><div class="form-group"><input id="firstName" name="firstName" value="${escapeHtml(user.firstName)}" placeholder=" " required><label for="firstName">First Name:</label></div><div class="form-group"><input id="lastName" name="lastName" value="${escapeHtml(user.lastName)}" placeholder=" " required><label for="lastName">Last Name:</label></div></div>
      <div class="form-row"><div class="form-group"><input id="email" type="email" value="${escapeHtml(user.email)}" readonly placeholder=" "><label for="email">Email:</label></div><div class="form-group"><input id="contact" name="contact" value="${escapeHtml(user.contact)}" placeholder=" " required><label for="contact">Contact Number:</label></div></div>
      <div class="form-row"><div class="form-group"><input id="password" name="password" type="password" placeholder="Leave blank to keep password"><label for="password">Password:</label></div><div class="form-group"><input type="file" id="profile_image" name="profile_image" accept="image/*"><label for="profile_image">Profile Image:</label></div></div><button>Save Settings</button></form></div></div></div>${footer()}`;
  }

  function reviewPage() {
    if (!state.currentUser) return accessMessage("Sign in to share your review.");
    return `<div class="page-space"><section class="content-panel" style="max-width:720px;margin:25px auto"><h2 class="text-center">Share Your Experience</h2><form class="primary-form" data-form="review"><div class="form-group"><label>Your rating</label><select name="rating" required><option value="5">★★★★★ - Excellent</option><option value="4">★★★★ - Very good</option><option value="3">★★★ - Good</option><option value="2">★★ - Fair</option><option value="1">★ - Poor</option></select></div><div class="form-group"><label>Your review</label><textarea class="form-control" name="text" rows="5" required></textarea></div><button>Submit Review</button></form></section></div>${footer()}`;
  }

  function adminNavigation(active) {
    const links=[["admin-dashboard","Overview","fa-chart-line"],["admin-menu","Menu Management","fa-utensils"],["admin-orders","Orders","fa-shopping-cart"],["admin-reservations","Reservations","fa-calendar-alt"],["admin-users","Users","fa-users"],["admin-reviews","Reviews","fa-star"],["admin-staff","Staffs","fa-users"],["admin-profile","Profile Setting","fa-user"]];
    return `<aside class="sidebar"><button class="close-sidebar" data-action="close-sidebar">&times;</button><div class="profile-section"><img src="uploads/${escapeHtml(defaults.admin.profileImage)}" alt="Admin"><div class="info"><h3>Welcome Back!</h3><p>${escapeHtml(userLabel())}</p></div></div><ul>${links.map(([page,label,icon])=>`<li><a class="${page===active?"active":""}" href="?page=${page}"><i class="fas ${icon}"></i>${label}</a></li>`).join("")}<li><a href="?page=logout"><i class="fas fa-sign-out-alt"></i>Logout</a></li></ul></aside>`;
  }

  function adminHeader(title) {
    return `<div class="header"><button class="toggle-button" data-action="toggle-sidebar"><i class="fas fa-bars"></i></button><h2>${title}</h2></div>`;
  }

  function adminPage(page) {
    const titles={"admin-dashboard":"Overview","admin-menu":"Menu Management","admin-orders":"Orders","admin-reservations":"Reservations","admin-users":"User List","admin-reviews":"Reviews","admin-staff":"Staffs","admin-profile":"Profile Setting"};
    if (!state.currentUser || state.currentUser.role !== "admin") return adminLoginPage();
    let body="";
    if (page==="admin-dashboard") body=adminDashboard();
    if (page==="admin-menu") body=adminMenu();
    if (page==="admin-orders") body=adminOrders();
    if (page==="admin-reservations") body=adminReservations();
    if (page==="admin-users") body=adminUsers();
    if (page==="admin-reviews") body=adminReviews();
    if (page==="admin-staff") body=adminStaff();
    if (page==="admin-profile") body=adminProfile();
    return `<div class="admin-screen">${adminNavigation(page)}<main class="content">${adminHeader(`<i class="fas ${page==="admin-dashboard"?"fa-chart-line":"fa-list"}"></i>&nbsp; ${titles[page]||"Overview"}`)}${body}</main></div><div class="admin-modal" id="admin-modal"></div>${footer()}`;
  }

  function adminLoginPage() {
    return `<div class="page-space"><section class="content-panel text-center" style="max-width:600px;margin:30px auto"><h2>Administrator Sign in</h2><p>Demo administrator: admin@shivdurga.test / admin123</p><form data-form="admin-login"><div class="form-group"><label>Email</label><input class="form-control" name="email" type="email" value="admin@shivdurga.test" required></div><div class="form-group"><label>Password</label><input class="form-control" name="password" type="password" value="admin123" required></div><button class="primary-action">Sign in</button></form></section></div>${footer()}`;
  }

  function adminDashboard() {
    const gross=state.orders.filter(order=>order.paymentStatus==="Successful").reduce((sum,order)=>sum+Number(order.total),0);
    const counts=["Pending","Processing","On the Way","Completed","Cancelled"].map(status=>({status,count:state.orders.filter(order=>order.status===status).length}));
    return `<div class="metric-row">${[["Total Earnings",money(gross),"orange"],["Today's Earnings",money(Math.round(gross*.22)),"green"],["Total Orders",state.orders.length,"blue"],["Total Users",state.users.length,"pink"],["Reservations",state.reservations.length,"purple"],["Today's Orders",state.orders.filter(o=>o.date===today).length,"l-blue"]].map(([label,value,color])=>`<div class="metric-card card" data-color="${color}"><div class="card-content"><h4>${label}</h4><strong>${value}</strong><p class="positive">+ 12.5% <span class="small-muted">this month</span></p></div></div>`).join("")}</div>
      <div class="chart-area"><section class="latest-orders"><h2>Latest Orders</h2>${adminOrdersTable(state.orders.slice(0,5),true)}</section><section class="bar-chart chart-box"><h2>Order Status</h2><canvas id="status-chart" width="600" height="250" aria-label="Order status chart"></canvas><div>${counts.map(x=>`<span style="margin-right:12px">${escapeHtml(x.status)}: ${x.count}</span>`).join("")}</div></section></div>`;
  }

  function adminTools(placeholder, options) {
    return `<div class="data-tools"><div class="admin-actions"><button data-action="admin-add">${options.add||"Add New"}</button>${options.extra||""}</div><div class="filter-orders"><input id="admin-search" type="search" placeholder="${placeholder}">${options.filters||""}</div></div>`;
  }

  function adminMenu() {
    const filter=`<select id="admin-filter"><option value="">All Categories</option>${state.categories.map(c=>`<option>${escapeHtml(c)}</option>`).join("")}</select>`;
    return `${adminTools("Search menu items...",{add:"Add New Item",extra:`<button data-action="admin-category">Add New Category</button><button data-action="category-list">View Categories</button>`,filters:filter})}<div class="table-wrap"><table id="admin-table"><thead><tr><th>Item Name</th><th>Image</th><th>Description</th><th>Price</th><th>Category</th><th>Status</th><th>Popular</th><th>Actions</th></tr></thead><tbody>${state.menu.map(item=>`<tr data-search="${escapeHtml((item.name+" "+item.category).toLowerCase())}" data-category="${escapeHtml(item.category)}"><td>${escapeHtml(item.name)}</td><td><img width="50" height="50" style="object-fit:cover" src="${imageUrl(item.image)}" alt=""></td><td>${escapeHtml(item.description)}</td><td>${money(item.price)}</td><td>${escapeHtml(item.category)}</td><td>${escapeHtml(item.status)}</td><td><input type="checkbox" data-action="popular" data-id="${item.id}" ${item.popular?"checked":""} aria-label="Popular"></td><td><button data-action="admin-edit" data-kind="menu" data-id="${item.id}"><i class="fas fa-edit"></i></button> <button data-action="admin-delete" data-kind="menu" data-id="${item.id}"><i class="fas fa-trash"></i></button></td></tr>`).join("")}</tbody></table></div>`;
  }

  function adminOrdersTable(orders, compact) {
    return `<div class="table-wrap admin-orders-table"><table><thead><tr><th>Order ID</th><th>Customer Name</th><th>Contact</th><th>Total</th><th>Order Status</th><th>Payment Mode</th>${compact?"":"<th>Action</th>"}</tr></thead><tbody>${orders.map(order=>`<tr data-search="${escapeHtml((order.id+" "+order.customer+" "+order.phone+" "+order.payment).toLowerCase())}" data-status="${escapeHtml(order.status)}"><td data-label="Order ID">${escapeHtml(order.id)}</td><td data-label="Customer">${escapeHtml(order.customer)}</td><td data-label="Contact">${escapeHtml(order.phone)}</td><td data-label="Total">${money(order.total)}</td><td data-label="Order Status"><select data-action="order-status" data-id="${escapeHtml(order.id)}">${["Pending","Processing","On the Way","Completed","Cancelled"].map(status=>`<option ${status===order.status?"selected":""}>${status}</option>`).join("")}</select></td><td data-label="Payment Mode">${escapeHtml(order.payment)}</td>${compact?"":`<td data-label="Action"><button type="button" data-action="order-details" data-id="${escapeHtml(order.id)}">View Details</button></td>`}</tr>`).join("")||`<tr><td colspan="7">No Orders Found</td></tr>`}</tbody></table></div>`;
  }

  function adminOrders() {
    return `<section class="admin-orders-page">${adminTools("Search by Order ID or customer...",{add:"Refresh",filters:`<select id="status-filter"><option value="">All Orders</option>${["Pending","Processing","On the Way","Completed","Cancelled"].map(s=>`<option>${s}</option>`).join("")}</select>`})}${adminOrdersTable(state.orders)}</section>`;
  }

  function adminReservations() {
    return `<section class="admin-reservations-page"><div class="metric-row admin-reservations-stats">${[["Total",state.reservations.length],["Today",state.reservations.filter(r=>r.date===today).length],["Upcoming",state.reservations.filter(r=>r.date>=today&&r.status!=="Cancelled").length],["Cancelled",state.reservations.filter(r=>r.status==="Cancelled").length]].map(([label,value])=>`<div class="metric-card"><h4>${label}</h4><strong>${value}</strong></div>`).join("")}</div>
      ${adminTools("Search reservations...",{add:"Add Reservation",filters:`<select id="status-filter"><option value="">All Statuses</option>${["Pending","Confirmed","Completed","Cancelled"].map(s=>`<option>${s}</option>`).join("")}</select><input id="date-filter" type="date">`})}
      <div class="table-wrap admin-reservations-table"><table><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Contact</th><th>Date</th><th>Time</th><th>Guests</th><th>Status</th><th>Actions</th></tr></thead><tbody>${state.reservations.map(item=>`<tr data-search="${escapeHtml((item.name+" "+item.email).toLowerCase())}" data-status="${escapeHtml(item.status)}" data-date="${item.date}"><td data-label="ID">${item.id}</td><td data-label="Name">${escapeHtml(item.name)}</td><td data-label="Email">${escapeHtml(item.email)}</td><td data-label="Contact">${escapeHtml(item.contact)}</td><td data-label="Date">${escapeHtml(item.date)}</td><td data-label="Time">${escapeHtml(item.time)}</td><td data-label="Guests">${item.guests}</td><td data-label="Status"><select data-action="reservation-status" data-id="${item.id}">${["Pending","Confirmed","Completed","Cancelled"].map(s=>`<option ${s===item.status?"selected":""}>${s}</option>`).join("")}</select></td><td data-label="Actions"><button type="button" data-action="admin-edit" data-kind="reservation" data-id="${item.id}">Edit</button><button type="button" data-action="admin-delete" data-kind="reservation" data-id="${item.id}">Delete</button></td></tr>`).join("")||`<tr><td colspan="9">No reservations found.</td></tr>`}</tbody></table></div></section>`;
  }

  function adminUsers() {
    return `${adminTools("Search users...",{add:"Add User"})}<div class="table-wrap"><table><thead><tr><th>No</th><th>Date Created</th><th>Email</th><th>First Name</th><th>Last Name</th><th>Contact</th><th>Action</th></tr></thead><tbody>${state.users.map((user,index)=>`<tr data-search="${escapeHtml((user.email+" "+user.firstName+" "+user.lastName).toLowerCase())}"><td>${index+1}</td><td>${escapeHtml(user.created||today)}</td><td>${escapeHtml(user.email)}</td><td>${escapeHtml(user.firstName)}</td><td>${escapeHtml(user.lastName)}</td><td>${escapeHtml(user.contact)}</td><td><button data-action="admin-edit" data-kind="user" data-id="${escapeHtml(user.email)}">Edit</button> <button data-action="admin-delete" data-kind="user" data-id="${escapeHtml(user.email)}">Delete</button></td></tr>`).join("")}</tbody></table></div>`;
  }

  function adminReviews() {
    return `${adminTools("Search reviews...",{add:"Add Review",filters:`<select id="status-filter"><option value="">All Reviews</option><option>Published</option><option>Hidden</option></select>`})}<div class="table-wrap review-table"><table><thead><tr><th>ID</th><th>Customer</th><th>Rating</th><th>Review</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>${state.reviews.map(item=>`<tr data-search="${escapeHtml((item.name+" "+item.text).toLowerCase())}" data-status="${item.status}"><td class="review-id" data-label="ID">${item.id}</td><td class="review-customer" data-label="Customer">${escapeHtml(item.name)}</td><td data-label="Rating"><span class="review-stars" role="img" aria-label="${item.rating} out of 5 stars">${"★".repeat(item.rating)}${"☆".repeat(5-item.rating)}</span></td><td class="review-text" data-label="Review">${escapeHtml(item.text)}</td><td class="review-date" data-label="Date">${escapeHtml(item.date)}</td><td data-label="Status"><select class="review-status-select" data-action="review-status" data-id="${item.id}"><option ${item.status==="Published"?"selected":""}>Published</option><option ${item.status==="Hidden"?"selected":""}>Hidden</option></select></td><td class="review-actions" data-label="Actions"><button type="button" data-action="admin-edit" data-kind="review" data-id="${item.id}" title="Edit review">Edit</button><button type="button" class="delete-review" data-action="admin-delete" data-kind="review" data-id="${item.id}" title="Delete review">Delete</button></td></tr>`).join("")}</tbody></table></div>`;
  }

  function adminStaff() {
    return `${adminTools("Search staff...",{add:"Add Staff"})}<div class="table-wrap"><table><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Contact</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead><tbody>${state.staff.map(person=>`<tr data-search="${escapeHtml((person.name+" "+person.email+" "+person.role).toLowerCase())}"><td>${person.id}</td><td>${escapeHtml(person.name)}</td><td>${escapeHtml(person.email)}</td><td>${escapeHtml(person.contact)}</td><td>${escapeHtml(person.role)}</td><td>${escapeHtml(person.status)}</td><td><button data-action="admin-edit" data-kind="staff" data-id="${person.id}">Edit</button> <button data-action="admin-delete" data-kind="staff" data-id="${person.id}">Delete</button></td></tr>`).join("")}</tbody></table></div>`;
  }

  function adminProfile() {
    const admin=state.currentUser;
    return `<section class="content-panel admin-profile-panel"><form class="primary-form admin-profile-form" data-form="admin-profile"><div class="admin-profile-heading"><span class="admin-profile-avatar"><i class="fas fa-user-shield" aria-hidden="true"></i></span><div><h3>Profile Settings</h3><p>Update your administrator details and sign-in password.</p></div></div><div class="admin-profile-fields"><div class="field"><label for="admin-first-name">First Name</label><input id="admin-first-name" name="firstName" type="text" autocomplete="given-name" value="${escapeHtml(admin.firstName)}" required></div><div class="field"><label for="admin-last-name">Last Name</label><input id="admin-last-name" name="lastName" type="text" autocomplete="family-name" value="${escapeHtml(admin.lastName)}" required></div><div class="field admin-profile-email"><label for="admin-email">Email</label><input id="admin-email" type="email" autocomplete="username" value="${escapeHtml(admin.email)}" readonly><small>Your email is used as your administrator login.</small></div><div class="field admin-profile-password"><label for="admin-password">New Password</label><input id="admin-password" name="password" type="password" autocomplete="new-password" placeholder="Enter a new password"><small>Leave this blank if you do not want to change your password.</small></div></div><div class="admin-profile-submit"><button type="submit">Save Settings</button></div></form></section>`;
  }

  function listForKind(kind) {
    return ({menu:state.menu,user:state.users,staff:state.staff,reservation:state.reservations,review:state.reviews})[kind];
  }

  function fieldsFor(kind, item) {
    const specs={
      menu:[["name","Item Name"],["description","Description"],["price","Price","number"],["category","Category"],["image","Image filename"],["status","Status"]],
      user:[["firstName","First Name"],["lastName","Last Name"],["email","Email","email"],["contact","Contact"]],
      staff:[["name","Name"],["email","Email","email"],["contact","Contact"],["role","Role"],["status","Status"]],
      reservation:[["name","Name"],["email","Email","email"],["contact","Contact"],["date","Date","date"],["time","Time","time"],["guests","Guests","number"],["status","Status"]],
      review:[["name","Customer"],["rating","Rating (1–5)","number"],["text","Review"],["status","Status"]]
    };
    const values=specs[kind]||[];
    return values.map(([key,label,type])=>`<div class="field"><label for="field-${key}">${label}</label>${key==="category"?`<select name="${key}" id="field-${key}" required>${state.categories.map(c=>`<option ${item&&item[key]===c?"selected":""}>${escapeHtml(c)}</option>`).join("")}</select>`:key==="image"&&kind==="menu"?`<input id="field-${key}" name="image" type="text" value="${escapeHtml(item&&String(item.image).startsWith("data:image/")?"":item&&item.image||"bisleri.png")}" required><label for="upload-image">Or upload an image (max 1 MB)</label><input id="upload-image" name="imageFile" type="file" accept="image/*">`:key==="status"&&kind==="menu"?`<select name="${key}" id="field-${key}"><option ${item&&item.status==="Available"?"selected":""}>Available</option><option ${item&&item.status==="Unavailable"?"selected":""}>Unavailable</option></select>`:key==="status"&&kind==="reservation"?`<select name="${key}" id="field-${key}">${["Pending","Confirmed","Completed","Cancelled"].map(s=>`<option ${item&&item.status===s?"selected":""}>${s}</option>`).join("")}</select>`:key==="status"&&kind==="review"?`<select name="${key}" id="field-${key}"><option ${item&&item.status==="Published"?"selected":""}>Published</option><option ${item&&item.status==="Hidden"?"selected":""}>Hidden</option></select>`:key==="rating"&&kind==="review"?`<input id="field-${key}" name="${key}" type="number" min="1" max="5" value="${escapeHtml(item&&item[key]||5)}" required>`:key==="text"||key==="description"?`<textarea name="${key}" id="field-${key}" required>${escapeHtml(item&&item[key]||"")}</textarea>`:`<input id="field-${key}" name="${key}" type="${type||"text"}" value="${escapeHtml(item&&item[key]||"")}" ${key==="email"?"required":""} required>`}</div>`).join("");
  }

  function openAdminModal(kind, id) {
    const records=listForKind(kind)||[];
    const item=id==null?null:records.find(record=>String(record.id||record.email)===String(id));
    const modal=document.getElementById("admin-modal");
    if(!modal) return;
    modal.innerHTML=`<form data-form="admin-record" data-kind="${kind}" data-id="${item?escapeHtml(item.id||item.email):""}"><h2>${item?"Edit":"Add"} ${kind==="menu"?"Menu Item":kind}</h2>${fieldsFor(kind,item)}${kind==="menu"?`<label><input type="checkbox" name="popular" ${item&&item.popular?"checked":""}> Popular item</label>`:""}<div class="modal-buttons"><button type="button" data-action="close-modal">Cancel</button><button type="submit">Save</button></div></form>`;
    modal.classList.add("open");
  }

  function openCategoryListModal() {
    const modal=document.getElementById("admin-modal");
    modal.innerHTML=`<div class="modal-box"><h2>Menu Categories</h2><ul>${state.categories.map(category=>`<li class="category-admin-row"><span>${escapeHtml(category)}</span><button type="button" data-action="delete-category" data-category="${escapeHtml(category)}">Delete</button></li>`).join("")}</ul><div class="modal-buttons"><button type="button" data-action="close-modal">Close</button></div></div>`;
    modal.classList.add("open");
  }

  function render() {
    const page=pageName();
    const admin=page.startsWith("admin-");
    const styleLink=document.querySelector("[data-page-style]");
    const adminLayout=document.querySelector("[data-admin-layout]");
    const styles={
      home:"index.css",menu:"menu.css",cart:"cart.css",login:"login.css",profile:"profile.css",checkout:"order_review.css",
      bookings:"customer.css",orders:"customer.css",review:"customer.css", "order-success":"customer.css", "admin-dashboard":"Admin/index.css", "admin-menu":"Admin/admin_menu.css",
      "admin-orders":"Admin/admin_orders.css","admin-reservations":"Admin/admin_reservation.css","admin-users":"Admin/admin_user.css",
      "admin-reviews":"Admin/admin_review.css","admin-staff":"Admin/admin_user.css","admin-profile":"Admin/profile.css"
    };
    styleLink.href=styles[page]||"index.css";
    adminLayout.href=admin?"Admin/sidebar.css":"";
    adminLayout.disabled=!admin;
    document.body.className=admin?"admin-body":"";
    document.body.dataset.page=page;
    if(page==="logout"){state.currentUser=null;save();location.href="?page=home";return;}
    let content;
    if(page==="home") content=homePage();
    else if(page==="menu") content=menuPage();
    else if(page==="cart") content=cartPage();
    else if(page==="login") content=loginPage();
    else if(page==="admin-login") content=adminLoginPage();
    else if(page==="checkout") content=checkoutPage();
    else if(page==="orders") content=ordersPage();
    else if(page==="bookings") content=bookingsPage();
    else if(page==="profile") content=profilePage();
    else if(page==="review") content=reviewPage();
    else if(page==="order-success") content=`<div class="page-space"><section class="content-panel text-center"><div class="order-success-icon" aria-hidden="true">✓</div><h1 style="color:#16803c">Order placed successfully!</h1><p>Your demo order has been saved. Track it from your order history.</p><div class="admin-actions" style="justify-content:center"><a class="primary-action" href="?page=orders">View Orders</a><a class="primary-action" href="?page=menu">Continue Shopping</a></div></section></div>${footer()}`;
    else if(admin) content=adminPage(page);
    else content=homePage();
    app.innerHTML=(admin?"":nav())+content;
    updateCartCount();
    adminTablePage=1;
    wirePage(page);
    initPageAnimations(page);
    if(admin&&page!=="admin-dashboard")filterAdmin();
    if(location.hash && !admin) setTimeout(()=>document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(),100);
    if(page==="admin-dashboard") drawChart();
  }

  function wirePage(page) {
    const menuFilterButtons=document.querySelectorAll("[data-filter]");
    menuFilterButtons.forEach(button=>button.addEventListener("click",()=>{
      menuFilterButtons.forEach(item=>item.classList.remove("active"));
      button.classList.add("active");
      filterMenu();
    }));
    ["menu-search","menu-sort"].forEach(id=>document.getElementById(id)?.addEventListener("input",filterMenu));
    ["admin-search"].forEach(id=>document.getElementById(id)?.addEventListener("input",()=>{adminTablePage=1;filterAdmin();}));
    ["admin-filter","status-filter","date-filter"].forEach(id=>document.getElementById(id)?.addEventListener("change",()=>{adminTablePage=1;filterAdmin();}));
    document.querySelectorAll("[data-order-tab]").forEach(button=>button.addEventListener("click",()=>{
      document.querySelectorAll("[data-order-tab]").forEach(item=>item.classList.toggle("active",item===button));
      document.querySelectorAll(".user-order-card").forEach(card=>card.hidden=button.dataset.orderTab==="active"?["Completed","Cancelled"].includes(card.dataset.orderStatus):!["Completed","Cancelled"].includes(card.dataset.orderStatus));
    }));
    if(page==="home") {
      const date=document.getElementById("res-date"); if(date) date.min=today;
    }
  }

  function initPageAnimations(page) {
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;

    const appContent=document.querySelector("#app");
    appContent?.classList.remove("page-enter");
    void appContent?.offsetWidth;
    appContent?.classList.add("page-enter");

    const revealSelectors={
      home:[
        ".main-text",".home-hero-img",
        ".category-card",".why-choose-us-list li",".popular-card",
        ".story-content>*,.table-reservation>*,.testimonial .content-panel"
      ].join(","),
      menu:[".heading",".menu-filter",".menu-search",".menu-card"].join(","),
      cart:[".title",".cart-items",".order-summary"].join(","),
      login:[".auth-panel",".auth-forms"].join(","),
      profile:[".title",".content-panel"].join(","),
      orders:[".title",".user-order-card",".tabs"].join(","),
      bookings:[".title",".content-panel"].join(","),
      review:[".title",".content-panel"].join(","),
      checkout:[".title",".content-panel"].join(","),
      "order-success":[".content-panel"].join(",")
    };

    const adminAdmin=page.startsWith("admin-");
    const selectors=adminAdmin?".metric-card,.chart-box,.content-panel,.responsive-table,.admin-actions,.category-admin-row"
      :(revealSelectors[page]||".title,.content-panel,.tabs");
    const elements=Array.from(document.querySelectorAll(selectors));
    elements.forEach((element,index)=>{
      if(element.closest(".reveal-ready"))return;
      element.classList.add("reveal-ready");
      if(element.classList.contains("main-text")||element.classList.contains("story-text"))element.classList.add("reveal-left");
      if(element.classList.contains("home-hero-img")||element.classList.contains("story-image"))element.classList.add("reveal-right");
      element.style.setProperty("--reveal-delay",`${Math.min(index%5,4)*70}ms`);
    });

    if(!("IntersectionObserver" in window)){
      elements.forEach(element=>element.classList.add("reveal-visible"));
      return;
    }
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    elements.forEach(element=>observer.observe(element));
  }

  function filterMenu() {
    const selected=document.querySelector("[data-filter].active")?.dataset.filter||"All";
    const term=(document.getElementById("menu-search")?.value||"").toLowerCase();
    const sort=document.getElementById("menu-sort")?.value||"";
    document.querySelectorAll(".menu-section-block").forEach(section=>{
      const grid=section.querySelector(".menu-grid");
      const cards=Array.from(grid.querySelectorAll(".menu-card"));
      cards.forEach(card=>card.hidden=!((selected==="All"||card.dataset.category===selected)&&card.dataset.name.includes(term)));
      const visible=cards.filter(card=>!card.hidden);
      if(sort==="name") visible.sort((a,b)=>a.dataset.name.localeCompare(b.dataset.name));
      if(sort==="price-low") visible.sort((a,b)=>Number(a.dataset.price)-Number(b.dataset.price));
      if(sort==="price-high") visible.sort((a,b)=>Number(b.dataset.price)-Number(a.dataset.price));
      visible.forEach(card=>grid.appendChild(card));
      section.hidden=selected!=="All"&&section.querySelector("h1").textContent.toLowerCase()!==selected.toLowerCase();
      if(selected==="All") section.hidden=visible.length===0;
    });
  }

  function filterAdmin() {
    const term=(document.getElementById("admin-search")?.value||"").toLowerCase();
    const category=document.getElementById("admin-filter")?.value||"";
    const status=document.getElementById("status-filter")?.value||"";
    const date=document.getElementById("date-filter")?.value||"";
    const rows=Array.from(document.querySelectorAll(".admin-screen main.content table tbody tr"));
    const matches=[];
    rows.forEach(row=>{
      const search=row.dataset.search||row.textContent.toLowerCase();
      const match=search.includes(term)&&(!category||row.dataset.category===category)&&(!status||row.dataset.status===status)&&(!date||row.dataset.date===date);
      row.dataset.filterMatch=String(match);
      if(match)matches.push(row);
    });
    const pageCount=Math.max(1,Math.ceil(matches.length/adminPageSize));
    adminTablePage=Math.min(adminTablePage,pageCount);
    matches.forEach((row,index)=>{row.hidden=index<((adminTablePage-1)*adminPageSize)||index>=(adminTablePage*adminPageSize);});
    rows.filter(row=>row.dataset.filterMatch==="false").forEach(row=>{row.hidden=true;});
    const tableWrap=document.querySelector(".admin-screen main.content .table-wrap");
    if(!tableWrap)return;
    let controls=document.getElementById("table-pagination");
    if(!controls){controls=document.createElement("div");controls.id="table-pagination";controls.className="table-pagination";tableWrap.insertAdjacentElement("afterend",controls);}
    controls.innerHTML=matches.length>adminPageSize?`<span>Showing ${(adminTablePage-1)*adminPageSize+1}–${Math.min(adminTablePage*adminPageSize,matches.length)} of ${matches.length}</span><div>${Array.from({length:pageCount},(_,index)=>`<button type="button" data-action="table-page" data-page="${index+1}" class="${index+1===adminTablePage?"active":""}">${index+1}</button>`).join("")}</div>`:"";
  }

  function drawChart() {
    const canvas=document.getElementById("status-chart");
    if(!canvas) return;
    const ctx=canvas.getContext("2d");
    const labels=["Pending","Processing","On the Way","Completed","Cancelled"];
    const values=labels.map(status=>state.orders.filter(order=>order.status===status).length);
    const colors=["#fb4a36","#ffbf00","#3498db","#27ae60","#e74c3c"];
    const width=canvas.width,height=canvas.height,max=Math.max(1,...values);
    ctx.clearRect(0,0,width,height);
    ctx.font="13px Arial";
    labels.forEach((label,index)=>{
      const x=18+index*112,barHeight=(values[index]/max)*145;
      ctx.fillStyle=colors[index];ctx.fillRect(x,height-45-barHeight,58,barHeight);
      ctx.fillStyle="#333";ctx.fillText(String(values[index]),x+22,height-52-barHeight);ctx.fillText(label.split(" ")[0],x-2,height-20);
    });
  }

  function addToCart(id) {
    const product=state.menu.find(item=>item.id===Number(id));
    if(!product||product.status==="Unavailable") return;
    if(!state.currentUser) { toastMessage("You must log in to add items to the cart.",[{action:"login",label:"Sign in"}]);return; }
    const existing=state.cart.find(item=>item.itemId===product.id);
    if(existing) existing.quantity+=1; else state.cart.push({itemId:product.id,quantity:1});
    save();toastMessage(`${product.name} added to your cart.`);render();
  }

  function updatePaymentSummary() {
    const payment=document.querySelector('input[name="payment_mode"]:checked')?.value||"Takeaway";
    const subtotal=selectedCart().reduce((sum,item)=>sum+item.price*item.quantity,0),delivery=payment==="Takeaway"?0:30;
    const fee=document.getElementById("delivery-fee"),total=document.getElementById("cart-total"),sub=document.getElementById("subtotal");
    if(fee) fee.textContent=money(delivery);
    if(total) total.textContent=money(subtotal+delivery);
    if(sub) sub.textContent=money(subtotal);
  }

  function handleForm(form) {
    const data=new FormData(form),value=Object.fromEntries(data.entries());
    if(form.dataset.form==="login"||form.dataset.form==="admin-login") {
      const registered=state.users.find(user=>user.email.toLowerCase()===String(value.email).toLowerCase());
      const admin=value.email===state.adminAccount.email&&value.password===state.adminAccount.password;
      const customer=value.email===defaults.user.email&&value.password===(registered?.password||defaults.user.password);
      const validRegistered=registered&&registered.password===value.password;
      if(form.dataset.form==="admin-login"&&!admin){toastMessage("Administrator email or password is incorrect.");return;}
      if(form.dataset.form==="login"&&!admin&&!customer&&!validRegistered){toastMessage("Email or password is incorrect.");return;}
      state.currentUser=admin?{...state.adminAccount}:customer?({...defaults.user,...registered,role:"customer"}):({...registered,role:"customer",profileImage:registered.profileImage||"user-boy.jpg",password:value.password});
      save();location.href=admin?"?page=admin-dashboard":"?page=home";return;
    }
    if(form.dataset.form==="register") {
      if(state.users.some(user=>user.email.toLowerCase()===value.email.toLowerCase())){toastMessage("An account with this email already exists.");return;}
      const user={firstName:value.firstName.trim(),lastName:value.lastName.trim(),email:value.email.trim(),contact:value.contact.trim(),password:value.password,created:today,profileImage:"user-boy.jpg",role:"customer"};
      state.users.push(user);state.currentUser=user;save();location.href="?page=home";return;
    }
    if(form.dataset.form==="reservation") {
      const selected=new Date(`${value.date}T${value.time}`);
      if(selected<new Date()){toastMessage("Reservation must be for the current or a future date and time.");return;}
      state.reservations.push({id:Date.now(),name:value.name,email:value.email,contact:value.contact,date:value.date,time:value.time,guests:Number(value.guests),status:"Pending"});
      save();toastMessage("Your table has been reserved successfully.");form.reset();if(state.currentUser) location.href="?page=bookings";return;
    }
    if(form.dataset.form==="checkout") {
      const lines=selectedCart();
      if(!lines.length){toastMessage("Select at least one item to place your order.");return;}
      const payment=new URLSearchParams(location.search).get("payment")||"Takeaway";
      const subtotal=cartSubtotal(lines),delivery=payment==="Takeaway"?0:30;
      const order={id:"SD-"+Date.now().toString().slice(-8),date:today,customer:`${value.firstName} ${value.lastName}`,email:state.currentUser.email,phone:value.contact,items:lines.map(line=>({name:line.name,quantity:line.quantity,price:line.price,image:line.image})),subtotal,delivery,total:subtotal+delivery,payment,status:"Pending",paymentStatus:"Pending",address:value.address,note:value.note};
      state.orders.unshift(order);
      const purchased=new Set(lines.map(item=>item.id));
      state.cart=state.cart.filter(line=>!purchased.has(Number(line.itemId)));
      save();location.href="?page=order-success";return;
    }
    if(form.dataset.form==="profile") {
      Object.assign(state.currentUser,{firstName:value.firstName.trim(),lastName:value.lastName.trim(),contact:value.contact.trim()});
      if(value.password)state.currentUser.password=value.password;
      const file=form.querySelector('input[type="file"]').files[0];
      if(file) {
        if(file.size>2*1024*1024){toastMessage("Choose an image smaller than 2 MB.");return;}
        const reader=new FileReader();reader.onload=()=>{state.currentUser.profileImage=reader.result;save();render();toastMessage("Profile updated.");};reader.onerror=()=>toastMessage("The selected image could not be read.");reader.readAsDataURL(file);return;
      }
      syncUser();save();toastMessage("Profile settings saved.");render();return;
    }
    if(form.dataset.form==="admin-profile") {
      Object.assign(state.currentUser,{firstName:value.firstName.trim(),lastName:value.lastName.trim()});
      if(value.password)state.currentUser.password=value.password;
      state.adminAccount={...state.adminAccount,...state.currentUser};
      save();toastMessage("Profile settings saved.");render();return;
    }
    if(form.dataset.form==="review") {
      state.reviews.unshift({id:Date.now(),name:userLabel(),rating:Number(value.rating),text:value.text.trim(),date:today,status:"Published"});
      save();toastMessage("Thank you for sharing your review.");location.href="?page=home#review";return;
    }
    if(form.dataset.form==="subscribe") {toastMessage("Thank you for subscribing!");form.reset();return;}
    if(form.dataset.form==="admin-record") saveAdminRecord(form,value);
  }

  function syncUser() {
    const user=state.users.find(item=>item.email===state.currentUser.email);
    if(user) Object.assign(user,state.currentUser);
  }

  function saveAdminRecord(form,value) {
    const kind=form.dataset.kind,id=form.dataset.id;
    const records=listForKind(kind);
    const item={...value};
    if(kind==="menu"){item.id=id?Number(id):Date.now();item.price=Number(value.price);item.status=value.status||"Available";item.popular=form.elements.popular.checked;item.image=value.image||"bev-index.jpeg";}
    if(kind==="user"){item.created=id?(records.find(x=>x.email===id)?.created||today):today;item.password="demo123";}
    if(kind==="staff"){item.id=id?Number(id):Date.now();}
    if(kind==="reservation"){item.id=id?Number(id):Date.now();item.guests=Number(value.guests);}
    if(kind==="review"){item.id=id?Number(id):Date.now();item.rating=Math.max(1,Math.min(5,Number(value.rating)||5));item.date=id?(records.find(x=>String(x.id)===id)?.date||today):today;}
    if(kind==="menu") item.category=value.category||state.categories[0];
    if(kind==="user"&&id&&id!==item.email){records.splice(records.findIndex(x=>x.email===id),1);}
    const index=id?records.findIndex(x=>String(x.id||x.email)===String(id)):-1;
    if(index>=0) records[index]=item; else records.unshift(item);
    if(kind==="user"&&state.currentUser?.email===id) syncUser();
    save();document.getElementById("admin-modal").classList.remove("open");render();toastMessage(`${kind} saved.`);
  }

  function deleteAdminRecord(kind,id) {
    const records=listForKind(kind);
    if(!records) return;
    const index=records.findIndex(item=>String(item.id||item.email)===String(id));
    if(index<0) return;
    if(kind==="user"&&records[index].email===state.currentUser?.email){toastMessage("You cannot delete the active administrator account.");return;}
    records.splice(index,1);save();render();toastMessage(`${kind} deleted.`);
  }

  function handleClick(event) {
    const placeholderLink=event.target.closest('a[href="#"]');
    if(placeholderLink){event.preventDefault();toastMessage("This social link is not configured in the demo.");return;}
    const actionElement=event.target.closest("[data-action]");
    if(actionElement) {
      const action=actionElement.dataset.action,id=actionElement.dataset.id;
      if(action==="toggle-nav")document.getElementById("mobile-nav")?.classList.toggle("open");
      if(action==="show-register")document.getElementById("auth-shell")?.classList.add("signup");
      if(action==="show-login")document.getElementById("auth-shell")?.classList.remove("signup");
      if(action==="password-toggle"){const input=actionElement.parentElement.querySelector("input");input.type=input.type==="password"?"text":"password";}
      if(action==="add-cart")addToCart(id);
      if(action==="quantity"){const line=state.cart.find(item=>item.itemId===Number(id));if(line){line.quantity=Math.max(1,line.quantity+Number(actionElement.dataset.change));save();render();}}
      if(action==="remove-cart"){state.cart=state.cart.filter(item=>item.itemId!==Number(id));save();render();}
      if(action==="checkout"){const lines=selectedCart();if(!lines.length){toastMessage("Select at least one item before checkout.");return;}const payment=document.querySelector('input[name="payment_mode"]:checked')?.value||"Takeaway";location.href=`?page=checkout&payment=${encodeURIComponent(payment)}&items=${lines.map(line=>line.id).join(",")}`;}
      if(action==="login")location.href="?page=login";
      if(action==="cancel-order"){const order=state.orders.find(item=>item.id===id);if(order&&confirm(`Cancel order ${id}?`)){order.status="Cancelled";save();render();}}
      if(action==="cancel-booking"){const booking=state.reservations.find(item=>String(item.id)===id);if(booking&&confirm("Cancel this reservation?")){booking.status="Cancelled";save();render();}}
      if(action==="review-order")location.href="?page=review";
      if(action==="order-details"){const order=state.orders.find(item=>item.id===id);if(order)toastMessage(`${order.id} · ${order.status} · ${money(order.total)} · ${order.address||"Pickup"}`);}
      if(action==="toggle-sidebar")document.querySelector(".admin-screen .sidebar")?.classList.toggle("active");
      if(action==="close-sidebar")document.querySelector(".admin-screen .sidebar")?.classList.remove("active");
      if(action==="admin-add"){const page=pageName();const kind=page==="admin-menu"?"menu":page==="admin-users"?"user":page==="admin-staff"?"staff":page==="admin-reservations"?"reservation":page==="admin-reviews"?"review":null;if(kind)openAdminModal(kind,null);else if(page==="admin-orders")render();}
      if(action==="admin-category")openCategoryModal();
      if(action==="category-list")openCategoryListModal();
      if(action==="delete-category"){
        const category=actionElement.dataset.category;
        if(state.menu.some(item=>item.category===category)){toastMessage("Move or delete this category's menu items before removing the category.");return;}
        state.categories=state.categories.filter(item=>item!==category);save();render();toastMessage("Category removed.");
      }
      if(action==="admin-edit")openAdminModal(actionElement.dataset.kind,id);
      if(action==="admin-delete"){if(confirm(`Delete this ${actionElement.dataset.kind}?`))deleteAdminRecord(actionElement.dataset.kind,id);}
      if(action==="close-modal")document.getElementById("admin-modal")?.classList.remove("open");
      if(action==="popular"){const product=state.menu.find(item=>item.id===Number(id));if(product){product.popular=actionElement.checked;save();}}
      if(action==="refresh")render();
      if(action==="table-page"){adminTablePage=Number(actionElement.dataset.page)||1;filterAdmin();}
    }
    if(event.target.closest("[data-toast-action]")) {
      const toastAction=event.target.closest("[data-toast-action]").dataset.toastAction;
      toast.classList.remove("show");
      if(toastAction==="login")location.href="?page=login";
    }
    if(event.target.matches('input[name="payment_mode"]'))updatePaymentSummary();
  }

  function openCategoryModal() {
    const modal=document.getElementById("admin-modal");
    modal.innerHTML=`<form data-form="new-category"><h2>Add New Category</h2><div class="field"><label>Category Name</label><input name="category" required></div><div class="modal-buttons"><button type="button" data-action="close-modal">Cancel</button><button type="submit">Save</button></div></form>`;
    modal.classList.add("open");
  }

  function handleSubmit(event) {
    const form=event.target.closest("form[data-form]");
    if(!form)return;
    event.preventDefault();
    if(!form.reportValidity())return;
    if(form.dataset.form==="new-category") {
      const name=new FormData(form).get("category").trim();
      if(state.categories.some(item=>item.toLowerCase()===name.toLowerCase())){toastMessage("That category already exists.");return;}
      state.categories.push(name);save();render();toastMessage("Category added.");return;
    }
    handleForm(form);
  }

  document.addEventListener("click",handleClick);
  document.addEventListener("submit",handleSubmit);
  document.addEventListener("change",event=>{
    if(event.target.matches('input[name="imageFile"]')) {
      const file=event.target.files[0];
      if(!file)return;
      if(!file.type.startsWith("image/")){toastMessage("Choose an image file.");event.target.value="";return;}
      if(file.size>1024*1024){toastMessage("Choose an image smaller than 1 MB.");event.target.value="";return;}
      event.target.form.elements.image.value="";
      const reader=new FileReader();
      reader.onload=()=>{event.target.form.elements.image.value=reader.result;};
      reader.onerror=()=>toastMessage("The selected image could not be read.");
      reader.readAsDataURL(file);
    }
    if(event.target.matches('input[name="payment_mode"]'))updatePaymentSummary();
    if(event.target.matches(".selection"))updatePaymentSummary();
    if(event.target.matches('input.itemQty')) {
      const id=Number(event.target.dataset.id),line=state.cart.find(item=>item.itemId===id);
      const quantity=Math.max(1,Math.floor(Number(event.target.value)||1));
      if(line)line.quantity=quantity;save();render();
    }
    if(event.target.matches('[data-action="order-status"]')) {
      const order=state.orders.find(item=>item.id===event.target.dataset.id);
      if(order){order.status=event.target.value;if(order.status==="Completed")order.paymentStatus="Successful";const row=event.target.closest("tr");if(row)row.dataset.status=order.status;save();if(pageName()==="admin-dashboard")drawChart();else if(pageName()==="admin-orders")filterAdmin();}
    }
    if(event.target.matches('[data-action="reservation-status"]')) {
      const item=state.reservations.find(record=>String(record.id)===event.target.dataset.id);
      if(item){item.status=event.target.value;save();render();}
    }
    if(event.target.matches('[data-action="review-status"]')) {
      const item=state.reviews.find(record=>String(record.id)===event.target.dataset.id);
      if(item){item.status=event.target.value;save();render();}
    }
  });

  render();
  if(location.hash && location.hash.toLowerCase()==="#reservation") setTimeout(()=>document.getElementById("Reservation")?.scrollIntoView(),150);
})();
