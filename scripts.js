// surch button
// Search button click event
document.querySelector(".search-icon").addEventListener("click", function () {
  let searchQuery = document.querySelector(".search-input").value.trim();
  if (searchQuery === "") {
    alert("Please enter something to search.");
  } else {
    alert("Searching for: " + searchQuery);
  }
});

// Scroll to top when clicking "Back to top"
document.querySelector(".back").addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
// Login click action
document.querySelector(".login").addEventListener("click", function () {
  alert("Redirecting to Login Page...");

});// Cart button click
document.querySelector(".cart").addEventListener("click", function () {
  alert("Your cart is empty! Add items to continue.");
});
// Sign-in button click
document.querySelector(".sign").addEventListener("click", function () {
  alert("Sign-in Page is Coming Soon!");
});

// Hover effect on product boxes
const boxes = document.querySelectorAll(".box");
boxes.forEach((box) => {
  box.addEventListener("mouseover", function () {
    this.style.transform = "scale(1.05)";
    this.style.transition = "0.3s";
  });

  box.addEventListener("mouseout", function () {
    this.style.transform = "scale(1)";
  });
});

// Sign-in button click to redirect to signin.html
document.querySelector(".sign").addEventListener("click", function () {
  window.location.href = "signin.html";
});
// Login-in button click to redirect to login.html
document.querySelector(".login").addEventListener("click", function () {
  window.location.href = "login.html";
});


function toggleMenu() {
    const menu = document.getElementById('sideMenu');
    const overlay = document.getElementById('menuOverlay');
    
    if (menu.style.left === "0px") {
        menu.style.left = "-250px";
        overlay.style.display = "none";
    } else {
        menu.style.left = "0px";
        overlay.style.display = "block";
    }
}

// document.addEventListener("DOMContentLoaded", function () {
//     const allBtn = document.querySelector(".all");
//     if (allBtn) {
//         allBtn.addEventListener("click", toggleMenu);
//     }
// });


//  document.addEventListener("DOMContentLoaded", function () {
//     const searchInput = document.querySelector(".search-input");
//     const searchIcon = document.querySelector(".search-icon");

//     function performSearch() {
//         const query = searchInput.value.trim();
//         if (query) {
//             // Open new page with query string
//             window.open(`search.html?q=${encodeURIComponent(query)}`, "_blank");
//         }
//     }

//     // If user presses Enter key
//     searchInput.addEventListener("keypress", function (e) {
//         if (e.key === "Enter") {
//             performSearch();
//         }
//     });

//     // If user clicks search icon
//     searchIcon.addEventListener("click", performSearch);
// });




// const params = new URLSearchParams(window.location.search);
//     const query = params.get("q");
//     document.getElementById("result").textContent = `You searched for: ${query}`;







// document.querySelectorAll('.see-more').forEach(button => {
//     button.addEventListener('click', () => {
//         alert("More details coming soon!");
//     });
// });







document.addEventListener("DOMContentLoaded", function () {
    const signupForm = document.getElementById("signupForm");

    if (signupForm) {
        signupForm.addEventListener("submit", async function (e) {
            e.preventDefault();

            const username = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();
            const confirmPassword = document.getElementById("confirm-password").value.trim();

            if (!username || !email || !password) {
                alert("All fields are required ❌");
                return;
            }

            if (password !== confirmPassword) {
                alert("Passwords do not match ❌");
                return;
            }

            // ✅ Optional: LocalStorage save (fake signup)
            localStorage.setItem("userName", username);
            localStorage.setItem("userEmail", email);
            localStorage.setItem("userPass", password);

            alert("Signup Successful 🎉");

            // Redirect to login page
            window.location.href = "login.html";
        });
    }
});
signupForm.addEventListener("submit", function (e) {
    e.preventDefault(); // 👈 ye sabse important hai
    // ab aage ka code
});


document.addEventListener("DOMContentLoaded", function () {
    const signupForm = document.getElementById("signupForm");

    if (signupForm) {
        signupForm.addEventListener("submit", function (e) {
            e.preventDefault(); // 👈 must

            const username = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();
            const confirmPassword = document.getElementById("confirm-password").value.trim();

            if (!username || !email || !password) {
                alert("All fields are required ❌");
                return;
            }

            if (password !== confirmPassword) {
                alert("Passwords do not match ❌");
                return;
            }

            alert("Signup Successful 🎉");

            localStorage.setItem("userName", username);
            localStorage.setItem("userEmail", email);
            localStorage.setItem("userPass", password);

            window.location.href = "login.html";
        });
    }
});










// =====================
// Base API URL
// =====================
const BASE_URL = "http://127.0.0.1:8000";

// =====================
// Utility Functions
// =====================

// Get JWT Token from localStorage
function getToken() {
  return localStorage.getItem("token");
}

// Save JWT Token to localStorage
function setToken(token) {
  localStorage.setItem("token", token);
}

// Remove Token (Logout)
function clearToken() {
  localStorage.removeItem("token");
}

// =====================
// SIGNUP (signin.html)
// =====================

async function signupHandler(ev) {
  ev.preventDefault();

  const username = document.getElementById("signupUsername").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (!username || !password) {
    alert("Username and password are required!");
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Signup successful! Please login.");
      window.location.href = "login.html";
    } else {
      alert(data.detail || "Signup failed");
    }
  } catch (error) {
    console.error(error);
    alert("Error connecting to server during signup");
  }
}

const signupForm = document.getElementById("signupForm");
if (signupForm) signupForm.addEventListener("submit", signupHandler);

// =====================
// LOGIN (login.html)
// =====================

async function loginHandler(ev) {
  ev.preventDefault();

  const username = document.getElementById("login Username").value.trim();
  const password = document.getElementById("login Password").value.trim();

  if (!username || !password) {
    alert("Username and password are required!");
    return;
  }

  const params = new URLSearchParams();
  params.append("username", username);
  params.append("password", password);

  try {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString()
    });

    const data = await res.json();

    if (res.ok) {
      setToken(data.access_token);
      alert("Login successful!");
      window.location.href = "index.html";
    } else {
      alert(data.detail || "Login failed");
    }
  } catch (error) {
    console.error(error);
    alert("Error connecting to server during login");
  }
}

const loginForm = document.getElementById("loginForm");
if (loginForm) loginForm.addEventListener("submit", loginHandler);

// =====================
// LOAD BOOKS (index.html)
// =====================

async function loadBooks() {
  try {
    const res = await fetch(`${BASE_URL}/api/books`);
    const books = await res.json();

    const container = document.getElementById("bookList");
    container.innerHTML = "";

    if (books.length === 0) {
      container.innerHTML = "<p>No books available right now</p>";
      return;
    }

    books.forEach(book => {
      const card = document.createElement("div");
      card.className = "book-card";
      card.innerHTML = `
        <h3>${book.title}</h3>
        <p><strong>Author:</strong> ${book.author || "Unknown"}</p>
        <p><strong>Price:</strong> ₹${book.price}</p>
        <button onclick="buyBook(${book.id})">Buy</button>
        <button onclick="rentBook(${book.id})">Rent</button>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    console.error(error);
    alert("Error loading books");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("bookList")) {
    loadBooks();
  }
});

// =====================
// BUY BOOK
// =====================

async function buyBook(bookId) {
  const token = getToken();
  if (!token) return alert("Please login first");

  try {
    const res = await fetch(`${BASE_URL}/api/books/${bookId}/buy`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await res.json();

    if (res.ok) {
      alert(`Book bought successfully! Order ID: ${data.order_id}`);
    } else {
      alert(data.detail || "Failed to buy book");
    }
  } catch (error) {
    console.error(error);
    alert("Error connecting to server during purchase");
  }
}

// =====================
// RENT BOOK
// =====================

async function rentBook(bookId) {
  const token = getToken();
  if (!token) return alert("Please login first");

  try {
    const res = await fetch(`${BASE_URL}/api/books/${bookId}/rent`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ days: 7 })
    });

    const data = await res.json();

    if (res.ok) {
      alert(`Book rented successfully! Order ID: ${data.order_id}, Price: ₹${data.rent_price}`);
    } else {
      alert(data.detail || "Failed to rent book");
    }
  } catch (error) {
    console.error(error);
    alert("Error connecting to server during rent");
  }
}

// =====================
// SEARCH BOOKS (search.html)
// =====================

async function searchBooks() {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) {
    alert("Enter a search query");
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/api/books?q=${encodeURIComponent(query)}`);
    const books = await res.json();

    const container = document.getElementById("searchResults");
    container.innerHTML = "";

    if (books.length === 0) {
      container.innerHTML = "<p>No books found</p>";
      return;
    }

    books.forEach(book => {
      const item = document.createElement("div");
      item.className = "search-item";
      item.innerHTML = `
        <h4>${book.title}</h4>
        <p>Author: ${book.author || "Unknown"}</p>
      `;
      container.appendChild(item);
    });
  } catch (error) {
    console.error(error);
    alert("Error while searching books");
  }
}







// SIGNUP FUNCTION
document.addEventListener("DOMContentLoaded", function () {

  let signupForm = document.querySelector("form");

  // SIGNUP PAGE
  if (document.title.includes("Sign Up")) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();

      let name = document.getElementById("name").value;
      let email = document.getElementById("email").value;
      let password = document.getElementById("password").value;
      let confirm = document.getElementById("confirm-password").value;

      if (password !== confirm) {
        alert("Passwords do not match ❌");
        return;
      }

      // SAVE DATA
      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPass", password);

      alert("Signup Successful 🎉");
      
      // REDIRECT TO LOGIN
      window.location.href = "login.html";
    });
  }
  document.addEventListener("DOMContentLoaded", () => {

  const form = document.querySelector("form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // page reload rokega

    const user = {
      username: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    };

    const confirmPassword = document.getElementById("confirm-password").value;

    // ✅ Password match check
    if (user.password !== confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
      });

      const data = await res.text();
      alert(data);

    } catch (error) {
      console.log(error);
      alert("Error connecting to server ❌");
    }

  });

});
document.querySelector("form").addEventListener("submit", function(e){
  e.preventDefault();
  console.log("Signup clicked");
});

  // LOGIN PAGE
  if (document.title.includes("Login")) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();

      let username = document.getElementById("username").value;
      let password = document.getElementById("password").value;

      let savedEmail = localStorage.getItem("userEmail");
      let savedPass = localStorage.getItem("userPass");

      if (username === savedEmail && password === savedPass) {
        alert("Login Successful ✅");

        localStorage.setItem("loggedInUser", username);

        // 👉 HOME PAGE OPEN
        window.location.href = "index.html";
      } else {
        alert("Wrong Username or Password ❌");
      }
    });
  }

});







document.addEventListener("DOMContentLoaded", () => {

  const form = document.querySelector("form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    console.log("Signup clicked ✅");

    const user = {
      username: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    };

    const confirmPassword = document.getElementById("confirm-password").value;

    if (user.password !== confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
      });

      const data = await res.text();
      alert(data); // 👈 यही important है

    } catch (error) {
      console.log(error);
      alert("Error connecting to server ❌");
    }

  });

});