let registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let password = document.getElementById("password").value;

    if (password.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    if (localStorage.getItem(email)) {
      alert("User already exists");
      return;
    }

    let user = {
      name: name,
      email: email,
      mobile: mobile,
      password: password,
    };

    localStorage.setItem(email, JSON.stringify(user));

    alert("Registration Successful");

    window.location.href = "login.html";
  });
}

let loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let data = localStorage.getItem(email);

    if (data == null) {
      alert("User not found");
    } else {
      let user = JSON.parse(data);

      if (user.password == password) {
        localStorage.setItem("currentUser", user.name);

        alert("Login Successful");

        window.location.href = "home.html";
      } else {
        alert("Invalid Password");
      }
    }
  });
}

let userName = document.getElementById("userName");

if (userName) {
  let currentUser = localStorage.getItem("currentUser");

  userName.innerHTML = "Hello, " + currentUser;
}

function logout() {
  localStorage.removeItem("currentUser");

  window.location.href = "login.html";
}
