



const STORAGE_KEY = "awu-shop-cart";

const products = [
  {
    id: "1",
    title: "Modern Leather Sneaker",
    category: "Footwear",
    price: 125,
    image: "./images/1.png",
    description: "Smooth leather with a lightweight sole, ideal for casual and office wear.",
  },
  {
    id: "2",
    title: "Executive Travel Bag",
    category: "Bags",
    price: 145,
    image: "./images/2.webp",
    description: "Spacious and durable carry bag with a polished finish for business travel.",
  },
  {
    id: "3",
    title: "Essential Stretch Shirt",
    category: "Apparel",
    price: 89,
    image: "./images/3.webp",
    description: "Lightweight fabric designed to keep you comfortable and polished all day.",
  },
  {
    id: "4",
    title: "Modern Work Jacket",
    category: "Outerwear",
    price: 175,
    image: "./images/4.webp",
    description: "A tailored jacket with a comfortable fit and premium finish.",
  },
  {
    id: "5",
    title: "Signature Eyewear",
    category: "Accessories",
    price: 99,
    image: "./images/5.webp",
    description: "Minimal frames with a polished finish for everyday sophistication.",
  },
  {
    id: "6",
    title: "Premium Knit Tee",
    category: "Apparel",
    price: 55,
    image: "./images/6.webp",
    description: "Soft stretch fabric with a clean look for layered styling.",
  },
  {
    id: "7",
    title: "Refined Leather Belt",
    category: "Accessories",
    price: 49,
    image: "./images/7.webp",
    description: "Smooth leather and polished hardware made for modern outfits.",
  },
  {
    id: "8",
    title: "Everyday Carry Backpack",
    category: "Bags",
    price: 149,
    image: "./images/8.png",
    description: "Organized compartments with a clean exterior for daily use.",
  },
  {
    id: "9",
    title: "Wool Blend Overcoat",
    category: "Outerwear",
    price: 199,
    image: "./images/1.png",
    description: "Warm, elegant, and ideal for formal or weekend wear.",
  },
  {
    id: "10",
    title: "Formal Dress Shoes",
    category: "Footwear",
    price: 159,
    image: "./images/4.webp",
    description: "Polished leather shoes with a timeless silhouette for meetings.",
  },
];

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (error) {
    return {};
  }
}

function setCart(cartData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cartData));
}

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function updateHeaderCart() {
  const cartData = getCart();
  const cartCount = Object.values(cartData).reduce((sum, qty) => sum + qty, 0);
  const cartTotal = Object.entries(cartData).reduce((sum, [id, qty]) => {
    const product = products.find((item) => item.id === id);
    return product ? sum + product.price * qty : sum;
  }, 0);

  const countElement = document.querySelector(".products-number");
  if (countElement) {
    countElement.textContent = cartCount;
  }

  const cartLink = document.querySelector(".cart");
  if (cartLink) {
    const icon = '<i class="fa-solid fa-cart-shopping"></i>';
    cartLink.innerHTML = `${icon} ${formatPrice(cartTotal)} <span class="products-number">${cartCount}</span>`;
  }
}

function addToCart(productId) {
  const cartData = getCart();
  cartData[productId] = (cartData[productId] || 0) + 1;
  setCart(cartData);
  updateHeaderCart();
  const badge = document.querySelector(".products-number");
  if (badge) {
    badge.classList.add("cart-updated");
    setTimeout(() => badge.classList.remove("cart-updated"), 300);
  }
}

const USERS_KEY = "awu-shop-users";
const CURRENT_USER_KEY = "awu-shop-current-user";

function authPath(fileName) {
  return window.location.pathname.includes("/pages/") ? `./${fileName}` : `./pages/${fileName}`;
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function setUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
  } catch (error) {
    return null;
  }
}

function setCurrentUser(user) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

function clearCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

function findUserByEmail(email) {
  if (!email) return null;
  return getUsers().find((user) => user.email.toLowerCase() === email.toLowerCase());
}

function showAuthMessage(element, type, text) {
  if (!element) return;
  element.className = `message-box ${type}`;
  element.textContent = text;
  element.style.display = "block";
}

function handleRegisterPage() {
  const form = document.querySelector("#register-form");
  const message = document.querySelector("#auth-message");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#register-fullname").value.trim();
    const email = document.querySelector("#register-email").value.trim();
    const password = document.querySelector("#register-password").value;

    if (!name || !email || !password) {
      showAuthMessage(message, "error", "Please complete all fields to create your account.");
      return;
    }

    if (findUserByEmail(email)) {
      showAuthMessage(message, "error", "An account already exists with this email address.");
      return;
    }

    const users = getUsers();
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      bio: "",
      profileImage: "",
    };

    users.push(newUser);
    setUsers(users);
    setCurrentUser(newUser);
    showAuthMessage(message, "success", "Registration successful. Redirecting to your profile...");
    setTimeout(() => {
      window.location.href = authPath("profile.html");
    }, 1200);
  });
}

function handleSignInPage() {
  const form = document.querySelector("#signin-form");
  const message = document.querySelector("#auth-message");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("#signin-email").value.trim();
    const password = document.querySelector("#signin-password").value;

    if (!email || !password) {
      showAuthMessage(message, "error", "Enter both email and password to continue.");
      return;
    }

    const user = findUserByEmail(email);
    if (!user || user.password !== password) {
      showAuthMessage(message, "error", "Email or password is incorrect. Please try again.");
      return;
    }

    setCurrentUser(user);
    showAuthMessage(message, "success", "Welcome back! Redirecting to your profile...");
    setTimeout(() => {
      window.location.href = authPath("profile.html");
    }, 1000);
  });
}

function handleProfilePage() {
  const profileForm = document.querySelector(".profile-form");
  if (!profileForm) return;

  const user = getCurrentUser();
  if (!user) {
    window.location.href = authPath("signin.html");
    return;
  }

  const welcomeText = document.querySelector("#profile-welcome");
  const photo = document.querySelector(".profile-photo");
  const inputName = document.querySelector("#profile-fullname");
  const inputEmail = document.querySelector("#profile-email");
  const inputBio = document.querySelector("#profile-bio");
  const imageInput = document.querySelector("#profile-image-input");
  const message = document.querySelector("#profile-message");
  const logoutButton = document.querySelector("#logout-button");
  const updateButton = document.querySelector("#profile-update");

  if (welcomeText) {
    welcomeText.textContent = `Welcome back, ${user.name}`;
  }

  if (photo) {
    photo.src = user.profileImage || "../images/1.png";
    photo.alt = `Profile photo of ${user.name}`;
  }
  if (inputName) inputName.value = user.name;
  if (inputEmail) inputEmail.value = user.email;
  if (inputBio) inputBio.value = user.bio || "";

  if (imageInput) {
    imageInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (photo) photo.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  if (updateButton) {
    updateButton.addEventListener("click", (event) => {
      event.preventDefault();
      const updatedName = inputName.value.trim();
      const updatedEmail = inputEmail.value.trim();
      const updatedBio = inputBio.value.trim();

      if (!updatedName || !updatedEmail) {
        showAuthMessage(message, "error", "Name and email cannot be empty.");
        return;
      }

      const users = getUsers();
      const existingUser = users.find((item) => item.id === user.id);
      if (!existingUser) {
        showAuthMessage(message, "error", "Unable to update profile. Please sign in again.");
        return;
      }

      existingUser.name = updatedName;
      existingUser.email = updatedEmail;
      existingUser.bio = updatedBio;
      existingUser.profileImage = photo?.src || existingUser.profileImage;
      setUsers(users);
      setCurrentUser(existingUser);
      showAuthMessage(message, "success", "Your profile has been updated successfully.");
    });
  }

  if (logoutButton) {
    logoutButton.addEventListener("click", (event) => {
      event.preventDefault();
      clearCurrentUser();
      window.location.href = "./signin.html";
    });
  }
}

function attachAddToCartButtons() {
  const buttons = Array.from(document.querySelectorAll(".add-to-cart"));
  buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const card = button.closest("article.card");
      const title = card ? card.querySelector(".title")?.textContent.trim() : null;
      const productId = button.dataset.productId || (title && products.find((item) => item.title === title)?.id);
      if (productId) {
        addToCart(productId);
      }
    });
  });
}

function renderCartPage() {
  const cartItemsContainer = document.querySelector(".cart-items");
  const subtotalValue = document.querySelector(".subtotal-value");
  const checkoutButton = document.querySelector(".checkout");
  const cartData = getCart();

  if (!cartItemsContainer || !subtotalValue || !checkoutButton) {
    return;
  }

  const cartEntries = Object.entries(cartData);
  cartItemsContainer.innerHTML = "";

  if (!cartEntries.length) {
    cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty. Add products from the shop to continue.</p>';
    subtotalValue.textContent = formatPrice(0);
    checkoutButton.disabled = true;
    return;
  }

  let subtotal = 0;

  cartEntries.forEach(([id, qty]) => {
    const product = products.find((item) => item.id === id);
    if (!product) return;
    const productTotal = product.price * qty;
    subtotal += productTotal;

    const item = document.createElement("article");
    item.className = "cart-item flex";
    item.innerHTML = `
      <img src="${product.image.replace("./", "../")}" alt="${product.title}" />
      <div class="cart-item-info">
        <h3 class="cart-item-title">${product.title}</h3>
        <p class="cart-item-category">${product.category}</p>
        <p class="cart-item-price">${formatPrice(product.price)} each</p>
      </div>
      <div class="cart-item-controls flex">
        <button class="decrease" data-id="${product.id}">-</button>
        <div class="quantity flex">${qty}</div>
        <button class="increase" data-id="${product.id}">+</button>
      </div>
      <div class="cart-item-total">${formatPrice(productTotal)}</div>
      <button class="remove-item" data-id="${product.id}"><i class="fa-solid fa-trash-can"></i></button>
    `;

    cartItemsContainer.appendChild(item);
  });

  subtotalValue.textContent = formatPrice(subtotal);
  checkoutButton.disabled = false;

  cartItemsContainer.querySelectorAll("button.decrease").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      const currentCart = getCart();
      if (!currentCart[id]) return;
      currentCart[id] -= 1;
      if (currentCart[id] <= 0) {
        delete currentCart[id];
      }
      setCart(currentCart);
      renderCartPage();
      updateHeaderCart();
    });
  });

  cartItemsContainer.querySelectorAll("button.increase").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      const currentCart = getCart();
      currentCart[id] = (currentCart[id] || 0) + 1;
      setCart(currentCart);
      renderCartPage();
      updateHeaderCart();
    });
  });

  cartItemsContainer.querySelectorAll("button.remove-item").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      const currentCart = getCart();
      delete currentCart[id];
      setCart(currentCart);
      renderCartPage();
      updateHeaderCart();
    });
  });
}

function renderProductDetailsPage() {
  const detailsContainer = document.querySelector(".product-details");
  if (!detailsContainer) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const productId = requestedId || localStorage.getItem("awu-shop-last-product") || "1";
  const product = products.find((item) => item.id === productId) || products[0];

  localStorage.setItem("awu-shop-last-product", product.id);

  const image = document.querySelector(".product-image");
  const title = detailsContainer.querySelector("h2");
  const price = detailsContainer.querySelector(".price");
  const category = detailsContainer.querySelector(".product-category");
  const description = detailsContainer.querySelector(".description");
  const addToCartButton = detailsContainer.querySelector(".add-to-cart");

  if (image) image.src = product.image.replace("./", "../");
  if (image) image.alt = product.title;
  if (title) title.textContent = product.title;
  if (price) price.textContent = formatPrice(product.price);
  if (category) category.textContent = product.category;
  if (description) description.textContent = product.description;
  if (addToCartButton) addToCartButton.dataset.productId = product.id;
  if (addToCartButton) addToCartButton.title = `Add ${product.title} to cart`;
  if (document.title) document.title = `${product.title} - Shop`;
}

function handleScroll() {
  const header = document.querySelector("#headerElement");
  if (!header) return;
  if (window.scrollY > 100) {
    header.classList.add("scroll-down");
  } else {
    header.classList.remove("scroll-down");
  }
}

function init() {
  updateHeaderCart();
  attachAddToCartButtons();
  renderCartPage();
  renderProductDetailsPage();
  handleRegisterPage();
  handleSignInPage();
  handleProfilePage();
  window.addEventListener("scroll", handleScroll);

  const clearButton = document.querySelector("button.clear");
  if (clearButton) {
    clearButton.addEventListener("click", () => {
      setCart({});
      renderCartPage();
      updateHeaderCart();
    });
  }

  const checkoutButton = document.querySelector("button.checkout");
  if (checkoutButton) {
    checkoutButton.addEventListener("click", (event) => {
      event.preventDefault();
      const cartData = getCart();
      if (!Object.keys(cartData).length) return;
      alert("Checkout is available for all customers. Sign in is optional. This demo site does not process payments.");
    });
  }
}

document.addEventListener("DOMContentLoaded", init);




