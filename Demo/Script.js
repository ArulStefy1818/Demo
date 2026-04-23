fetch("header.html")
.then(res => res.text())
.then(data => document.getElementById("header").innerHTML = data);

//Toggle Menu
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

// Load Footer
fetch("footer.html")
.then(res => res.text())
.then(data => document.getElementById("footer").innerHTML = data);

const cards = document.querySelectorAll(".card1");

function revealCards() {
    const trigger = window.innerHeight * 0.85;

    cards.forEach((card, index) => {
        const top = card.getBoundingClientRect().top;

        if (top < trigger) {
            setTimeout(() => {
                card.classList.add("show");
            }, index * 200); // delay for one-by-one
        }
    });
}

// EVENTS
window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);

function toggleMenu() {
    document.getElementById("menuList").classList.toggle("show");
}

function initMenu() {
    const menuIcon = document.querySelector(".menu-icon");
    const navLinks = document.querySelector(".link");

    if (!menuIcon || !navLinks) return;

    menuIcon.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Close when clicking link
    document.querySelectorAll(".link a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
        if (!navLinks.contains(e.target) && !menuIcon.contains(e.target)) {
            navLinks.classList.remove("active");
        }
    });

    // Reset on resize
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            navLinks.classList.remove("active");
        }
    });
}


//Message Form 
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    const msg = document.getElementById("formMsg");

    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            showMessage("Please enter your name!", "error");
            return;
        }

        
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

        if (!email.match(emailPattern)) {
            showMessage("Enter a valid email address!", "error");
            return;
        }

        
        showMessage("Message sent successfully!", "success");
        alert("Message sent successfully")

        form.reset();
    });

    function showMessage(text, type) {
        msg.style.display = "block";
        msg.className = type;
        msg.innerText = text;

        // Auto hide after 3 sec
        setTimeout(() => {
            msg.style.display = "none";
        }, 3000);
    }

});


 
function openLogin() {
  document.getElementById("loginBox").classList.add("active");
}

// close popup
function closeLogin() {
  document.getElementById("loginBox").classList.remove("active");
  window.location.href = "index.html";
}

// login function
function goHome() {

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let msg = document.getElementById("msg");
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // empty check
  if (email === "" || password === "") {
    msg.style.color = "red";
    msg.innerText = "Please fill all fields";
    alert("Please fill all fields");
    return;
  }

  // correct login check
  if (!emailPattern.test(email)) {
    msg.style.color = "red";
    msg.innerText = "Invalid email format";
    alert("Please enter a valid email (example@gmail.com)");
    return;
  }

  // password validation
  if (password.length < 8) {
    msg.style.color = "red";
    msg.innerText = "Password must be at least 8 characters";
    alert("Password must be at least 8 characters");
    return;
  }

  // success
  msg.style.color = "green";
  msg.innerText = "Login Successful";

  alert("Login Successful");

  // redirect to home page
  window.location.href = "index.html";
}

function signupUser(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let msg = document.getElementById("msg");

  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // empty check
  if (name === "" || email === "" || password === "") {
    msg.style.color = "red";
    msg.innerText = "Please fill all fields";
    alert("Please fill all fields");
    return;
  }

  // email validation
  if (!emailPattern.test(email)) {
    msg.style.color = "red";
    msg.innerText = "Invalid email format";
    alert("Enter valid email (example@gmail.com)");
    return;
  }

  // password rule
  if (password.length < 8) {
    msg.style.color = "red";
    msg.innerText = "Password must be at least 8 characters";
    alert("Password must be at least 8 characters");
    return;
  }

  // success
  msg.style.color = "green";
  msg.innerText = "Sign Up Successful";

  alert("Account created successfully!");

  // redirect to login page
  window.location.href = "login.html";
}

     

 