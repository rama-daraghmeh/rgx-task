const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const storedUser = localStorage.getItem("user");

  if (storedUser === null) {

    document.getElementById("loginMessage").textContent =
      "No registered user found";

    return;
  }

  const user = JSON.parse(storedUser);

  if (email === user.email && password === user.password) {

    document.getElementById("loginMessage").textContent =
      "Login successful";

  } else {

    document.getElementById("loginMessage").textContent =
      "Email or password is incorrect";

  }

});