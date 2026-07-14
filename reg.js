const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = {
    firstName: firstName,
    lastName: lastName,
    email: email,
    password: password
  };

  localStorage.setItem("user", JSON.stringify(user));

  document.getElementById("message").textContent =
    "Registration successful";

  registerForm.reset();

});