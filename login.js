const loginForm =
  document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const email =
    document.getElementById("loginEmail").value.trim();

  const password =
    document.getElementById("loginPassword").value;

  const loginMessage =
    document.getElementById("loginMessage");

  const storedUser =
    localStorage.getItem("user");


  if (email === "" || password === "") {

    loginMessage.textContent =
      "Please enter your email and password";

    loginMessage.className = "error-message";

    return;
  }


  if (storedUser === null) {

    loginMessage.textContent =
      "No registered user found";

    loginMessage.className = "error-message";

    return;
  }


  const user = JSON.parse(storedUser);


  if (
    email === user.email &&
    password === user.password
  ) {

    loginMessage.textContent =
      "Login successful. Welcome " +
      user.firstName;

    loginMessage.className = "success-message";

  } else {

    loginMessage.textContent =
      "Email or password is incorrect";

    loginMessage.className = "error-message";
  }

});